import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cards } from './cards';

const gap = 12;

// Two columns on an upright phone or a narrow split screen, three when there is room.
export function CardsScreen() {
  const { width } = useWindowDimensions();
  const columns = width >= 600 ? 3 : 2;
  const rows = [];
  for (let i = 0; i < cards.length; i += columns) rows.push(cards.slice(i, i + columns));
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>Calm Companion</Text>
        <Text style={styles.status}>Starter version. The buttons do not save anything yet.</Text>
        {rows.map((row) => (
          <View key={row[0].id} style={styles.row} testID="row">
            {row.map((card) => (
              // Task 2 connects these to the saved events.
              <Pressable key={card.id} disabled accessibilityRole="button" style={[styles.card, { backgroundColor: card.color }]}>
                <Text style={[styles.label, { color: card.ink }]}>{card.label}</Text>
              </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f4f6f7' },
  content: { padding: 20, gap, width: '100%', maxWidth: 1000, alignSelf: 'center' },
  title: { fontSize: 24, fontWeight: '700', color: '#1f2a33' },
  status: { fontSize: 16, color: '#1f2a33' },
  row: { flexDirection: 'row', gap },
  card: { flex: 1, minHeight: 120, padding: 12, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 19, fontWeight: '600', textAlign: 'center' },
});
