import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { enoughEpisodes, summarize } from '../calc/summary';
import { lengthText } from '../calc/time';
import { cardById } from '../cards';
import { exampleEvents } from '../exampleEvents';
import { colors, fonts } from '../theme';
import { Choice, Heading, Link, Quiet, Screen, Title } from '../ui';
import { helpedLabels, strengths } from '../words';

const timeLabels = { morning: 'Morning', midday: 'Midday', evening: 'Evening', night: 'Night' };
const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function SummaryScreen({ store }) {
  const [days, setDays] = useState(30);
  const [events, setEvents] = useState(null);
  const [failed, setFailed] = useState(false);
  const [example, setExample] = useState(false);

  const load = useCallback(async () => {
    try {
      setEvents(await store.listDays(days));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [store, days]);
  useEffect(() => { load(); }, [load]);

  if (failed && !example) {
    return <Screen><Title>Summary</Title><Quiet>Your saved events could not be opened.</Quiet><Link label="Try again" onPress={load} /></Screen>;
  }
  if (!events && !example) return <Screen><Title>Summary</Title></Screen>;
  const s = summarize(example ? exampleEvents : events);
  const empty = s.episodes === 0 && s.cards.length === 0;
  const most = Math.max(...Object.values(s.times), 1);
  const mostCards = s.cards[0]?.count ?? 1;
  return (
    <Screen>
      {example ? (
        <View style={styles.example}>
          <Text style={styles.exampleText}>Example with made-up data</Text>
          <Link label="Back to my own" onPress={() => setExample(false)} color={cardById.too_loud.ink} />
        </View>
      ) : null}
      <View>
        <Title>{s.title}</Title>
        <Quiet>{many(s.episodes, 'episode')} on {many(s.days, 'day')}</Quiet>
      </View>
      {example ? null : (
        <View style={styles.row}>
          {[7, 30].map((n) => <Choice key={n} label={`Last ${n} days`} selected={days === n} onPress={() => setDays(n)} />)}
        </View>
      )}
      {empty ? <Quiet size={18}>Nothing to count yet. Tap a card, or use calm mode and choose how it was. Then this fills in by itself.</Quiet> : null}
      {s.episodes > 0 ? (
        <View style={styles.times}>
          {Object.entries(s.times).map(([id, n]) => (
            <View key={id} accessible accessibilityLabel={`${timeLabels[id]}: ${many(n, 'episode')}`} style={styles.time}>
              <Text style={styles.number}>{n}</Text>
              <View style={{ height: (n / most) * 64, backgroundColor: n === most ? '#8fa9dc' : '#d5dff1' }} />
              <Quiet size={14}>{timeLabels[id]}</Quiet>
            </View>
          ))}
        </View>
      ) : null}
      {s.cards.length ? (
        <View style={styles.group}>
          <Heading>Cards used</Heading>
          {s.cards.map(({ id, count }) => (
            <View key={id} accessible accessibilityLabel={`${cardById[id].label}: ${count}`} style={styles.bar}>
              <Text style={styles.barLabel}>{cardById[id].label}</Text>
              <View style={styles.track}><View style={{ height: 18, width: `${(count / mostCards) * 100}%`, backgroundColor: cardById[id].color }} /></View>
              <Text style={styles.barCount}>{count}</Text>
            </View>
          ))}
        </View>
      ) : null}
      {s.episodes > 0 ? (
        <View style={styles.group}>
          <Heading>What helped</Heading>
          {s.helped ? (
            <>
              <Quiet size={15}>Only the {s.helped.episodes} “{strengths[s.helped.intensity].toLowerCase()}” episodes, so like is compared with like.</Quiet>
              {s.helped.rows.map((row) => (
                <View key={row.id} accessible style={styles.helped}>
                  <Text style={styles.helpedLabel}>{helpedLabels[row.id]}</Text>
                  <Quiet size={15}>{many(row.count, 'episode')}</Quiet>
                  <Text style={styles.middle}>{row.middleSec === null ? 'no length' : lengthText(Math.round(row.middleSec / 60) * 60 || Math.round(row.middleSec))}</Text>
                </View>
              ))}
              <Quiet size={14}>Middle length of those episodes, from the calm timer. Possible patterns only, not a cause or medical advice.</Quiet>
            </>
          ) : <Quiet>Not enough yet to compare: {s.episodes} of {enoughEpisodes} episodes.</Quiet>}
        </View>
      ) : null}
      {example ? null : <Link label="See an example" onPress={() => setExample(true)} />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  example: { paddingHorizontal: 14, paddingTop: 10, borderRadius: 10, backgroundColor: cardById.too_loud.color },
  exampleText: { fontFamily: fonts.bold, fontSize: 17, color: cardById.too_loud.ink },
  row: { flexDirection: 'row', gap: 8 },
  times: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  time: { flex: 1, gap: 4 },
  number: { fontFamily: fonts.bold, fontSize: 20, color: colors.text },
  group: { gap: 8 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  barLabel: { width: '36%', fontFamily: fonts.regular, fontSize: 15, color: colors.text },
  track: { flex: 1 },
  barCount: { minWidth: 24, textAlign: 'right', fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  helped: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', gap: 10, paddingVertical: 7, borderTopWidth: 1, borderColor: colors.divider },
  helpedLabel: { flex: 1, fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  middle: { minWidth: 62, textAlign: 'right', fontFamily: fonts.bold, fontSize: 16, color: colors.text },
});
