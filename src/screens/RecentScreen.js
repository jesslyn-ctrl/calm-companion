import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { recentGroups } from '../calc/recent';
import { cardById } from '../cards';
import { CardPicture, Picture } from '../Picture';
import { colors, fonts } from '../theme';
import { Heading, Link, Quiet, Screen, Title } from '../ui';

const wave = { color: colors.calm, ink: colors.calmText, line: 'M10 24c4-9 8-9 14 0s10 9 14 0' };
const pageSize = 50;

export function RecentScreen({ store }) {
  const [events, setEvents] = useState(null);
  const [limit, setLimit] = useState(pageSize);
  const [problem, setProblem] = useState(null);

  const load = useCallback(async () => {
    try {
      setEvents(await store.listRecent(limit));
      setProblem(null);
    } catch {
      setProblem('Your saved events could not be opened.');
    }
  }, [store, limit]);
  useEffect(() => { load(); }, [load]);

  async function change(row) {
    try {
      await store.setCancelled(row.id, !row.cancelled);
      await load();
    } catch {
      setProblem('Not saved, try again');
    }
  }

  const groups = events ? recentGroups(events, store.now()) : [];
  const more = events && events.filter((e) => e.type !== 'correction').length === limit;
  return (
    <Screen>
      <View>
        <Title>Recent</Title>
        <Quiet>Nothing is erased. A mistake stays here, crossed out, and is left out of the counts.</Quiet>
      </View>
      {problem ? <View style={styles.problem}><Text style={styles.problemText}>{problem}</Text>{events ? null : <Link label="Try again" onPress={load} color={cardById.hurt.ink} />}</View> : null}
      {events && groups.length === 0 ? <Quiet size={18}>Nothing here yet. Cards you tap and calm mode will show here.</Quiet> : null}
      {groups.map((group) => (
        <View key={group.title}>
          <Heading>{group.title}</Heading>
          {group.rows.map((row) => {
            const card = row.card && cardById[row.card];
            const action = row.cancelled ? 'Restore' : 'Mark as a mistake';
            return (
              <View key={row.id} style={styles.row}>
                <View style={[styles.picture, { backgroundColor: card ? card.color : colors.calm }]}>
                  {card ? <CardPicture card={card} size={30} /> : <Picture picture={wave} size={30} />}
                </View>
                <View style={styles.words}>
                  <Text style={[styles.label, row.cancelled && styles.crossed]}>{row.label}</Text>
                  <Quiet size={15}>{row.detail}</Quiet>
                </View>
                <Link plain label={row.cancelled ? 'Restore' : 'Mistake'} accessibilityLabel={`${action}: ${row.label}, ${row.time}`} onPress={() => { change(row); }} />
              </View>
            );
          })}
        </View>
      ))}
      {more ? <Link label="Show more" onPress={() => setLimit(limit + pageSize)} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  problem: { padding: 12, borderRadius: 10, backgroundColor: cardById.hurt.color },
  problemText: { fontFamily: fonts.bold, fontSize: 17, color: cardById.hurt.ink },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 9, borderTopWidth: 1, borderColor: colors.divider },
  picture: { width: 46, height: 46, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  words: { flex: 1 },
  label: { fontFamily: fonts.bold, fontSize: 17, color: colors.text },
  crossed: { textDecorationLine: 'line-through' },
});
