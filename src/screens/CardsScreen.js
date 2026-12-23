import { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { describeTime } from '../calc/time';
import { CardPicture } from '../CardPicture';
import { cardById, cards } from '../cards';
import { colors, fonts } from '../theme';
import { PainCheck } from './PainCheck';

const doubleTapMs = 1200;
const say = (message) => AccessibilityInfo.announceForAccessibility(message);

// Two columns on an upright phone or a narrow split screen, three when there is room.
// Large text gets one column fewer, so words are not broken in the middle.
function columnsFor(width, largeText) {
  const columns = width >= 600 ? 3 : 2;
  return largeText ? columns - 1 : columns;
}

export function CardsScreen({ store }) {
  const { width, height, fontScale } = useWindowDimensions();
  const [last, setLast] = useState(null); // { event, cancelled }
  const [loaded, setLoaded] = useState(false);
  const [problem, setProblem] = useState(null); // { text, canReopen }
  const [painCheck, setPainCheck] = useState(null); // { saved }
  const lastTap = useRef({});
  const hurtButton = useRef(null);

  const load = useCallback(async () => {
    try {
      const found = await store.lastCard();
      setLast((current) => current ?? found); // A card tapped meanwhile is newer.
      setProblem((current) => (current?.canReopen ? null : current));
      setLoaded(true);
    } catch {
      setProblem({ text: 'Your saved cards could not be opened.', canReopen: true });
    }
  }, [store]);
  useEffect(() => { load(); }, [load]);

  async function tap(card) {
    const time = Date.now();
    if (lastTap.current.id === card.id && time - lastTap.current.time < doubleTapMs) return;
    const thisTap = { id: card.id, time };
    lastTap.current = thisTap;
    let saved = false;
    try {
      const event = await store.saveCard(card.id);
      saved = true;
      setLast({ event, cancelled: false });
      setProblem(null);
      setLoaded(true);
      say(`${card.label} saved`);
    } catch {
      if (lastTap.current === thisTap) lastTap.current = {}; // Trying again must work at once.
      const text = `${card.label}: not saved, try again`;
      setProblem({ text });
      say(text);
    }
    if (card.id === 'hurt') setPainCheck({ saved });
  }

  async function setCancelled(cancelled) {
    const { event } = last;
    try {
      await store.setCancelled(event.id, cancelled);
      setLast((current) => (current.event.id === event.id ? { event, cancelled } : current));
      setProblem(null);
      say(cancelled ? 'Marked as a mistake' : 'Restored');
    } catch {
      const text = 'That change was not saved, try again';
      setProblem({ text });
      say(text);
    }
  }

  function closePainCheck() {
    setPainCheck(null);
    if (hurtButton.current) AccessibilityInfo.sendAccessibilityEvent(hurtButton.current, 'focus');
  }

  const largeText = fontScale > 1.2;
  const columns = columnsFor(width, largeText);
  const roomy = width >= 600 && height >= 500;
  const pictureSize = roomy ? 100 : height < 500 ? 56 : 80;
  const rows = [];
  for (let i = 0; i < cards.length; i += columns) rows.push(cards.slice(i, i + columns));

  const lastCard = <LastCard last={last} loaded={loaded} now={store.now()} onChange={setCancelled} />;

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView testID="scroll" contentContainerStyle={styles.content}>
        <View>
          <Text accessibilityRole="header" style={styles.title}>Which card?</Text>
          <Text style={styles.quiet}>Tap the one they pointed to or handed you.</Text>
        </View>
        {rows.map((row) => (
          <View key={row[0].id} style={styles.row} testID="row">
            {row.map((card) => (
              <Pressable
                key={card.id}
                ref={card.id === 'hurt' ? hurtButton : undefined}
                accessibilityRole="button"
                accessibilityLabel={card.label}
                onPress={() => { tap(card); }}
                style={({ pressed }) => [styles.card, { backgroundColor: card.color, borderColor: pressed ? card.ink : card.color }]}
              >
                <CardPicture card={card} size={pictureSize} />
                <Text style={[styles.label, roomy && styles.largeLabel, { color: card.ink }]}>{card.label}</Text>
              </Pressable>
            ))}
          </View>
        ))}
        {largeText ? lastCard : null}
      </ScrollView>
      {/* Always in view, so nobody misses a card that was not saved. */}
      <View style={styles.footer}>
        {problem ? (
          <View style={styles.problem}>
            <Text style={styles.problemText}>{problem.text}</Text>
            {problem.canReopen ? <Link label="Try again" onPress={load} color={cardById.hurt.ink} /> : null}
          </View>
        ) : null}
        {largeText ? null : lastCard}
      </View>
      {painCheck ? <PainCheck saved={painCheck.saved} onClose={closePainCheck} /> : null}
    </SafeAreaView>
  );
}

function LastCard({ last, loaded, now, onChange }) {
  if (!last) return <View style={styles.last}><Text style={styles.quiet}>{loaded ? 'Nothing saved yet.' : ''}</Text></View>;
  const { event, cancelled } = last;
  const { label } = cardById[event.card];
  const time = describeTime(event.timestamp, now);
  const action = cancelled ? 'Restore' : 'That was a mistake';
  return (
    <View style={styles.last}>
      <Text style={styles.lastText}>
        <Text style={[styles.lastLabel, cancelled && styles.crossed]}>{label}</Text>
        {cancelled ? `, ${time}, marked as a mistake` : ` saved at ${time}`}
      </Text>
      <Link label={action} accessibilityLabel={`${action}: ${label}, ${time}`} onPress={() => { onChange(!cancelled); }} />
    </View>
  );
}

function Link({ label, accessibilityLabel = label, onPress, color = colors.link }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress} style={styles.link}>
      <Text style={[styles.linkText, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.page },
  content: { flexGrow: 1, padding: 16, gap: 12, width: '100%', maxWidth: 1000, alignSelf: 'center' },
  footer: { paddingHorizontal: 16, paddingVertical: 4, gap: 4, width: '100%', maxWidth: 1000, alignSelf: 'center' },
  title: { fontFamily: fonts.heavy, fontSize: 34, color: colors.text },
  quiet: { fontFamily: fonts.regular, fontSize: 16, color: colors.quiet },
  row: { flexGrow: 1, flexDirection: 'row', gap: 10 },
  // The edge is always there, so nothing moves when a card is pressed.
  card: { flex: 1, minHeight: 120, padding: 6, gap: 6, borderWidth: 3, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: fonts.bold, fontSize: 20, textAlign: 'center' },
  largeLabel: { fontSize: 25 },
  problem: { padding: 12, borderRadius: 10, backgroundColor: cardById.hurt.color },
  problemText: { fontFamily: fonts.bold, fontSize: 17, color: cardById.hurt.ink },
  last: { minHeight: 48, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 12 },
  lastText: { flexShrink: 1, fontFamily: fonts.regular, fontSize: 16, color: colors.text },
  lastLabel: { fontFamily: fonts.bold },
  crossed: { textDecorationLine: 'line-through' },
  link: { minHeight: 48, justifyContent: 'center' },
  linkText: { fontFamily: fonts.bold, fontSize: 16, textDecorationLine: 'underline' },
});
