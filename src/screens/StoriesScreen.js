import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { bookById, books, helps, people } from '../books';
import { draftBook, emptyBook } from '../calc/book';
import { Picture } from '../Picture';
import { pictures } from '../symbols';
import { colors, fonts } from '../theme';
import { Button, Choice, Heading, Link, Quiet, Screen, Title } from '../ui';

export function StoriesScreen({ book, onMake, onOpen }) {
  const [plan, setPlan] = useState(book?.plan ?? 'dentist');
  const [who, setWho] = useState('mum');
  const [help, setHelp] = useState('headphones');

  function make(next) {
    if (!book?.changed) return onMake(next);
    return Alert.alert('Replace your book?', `You changed “${bookById[book.plan].title}”. Only one book is kept.`, [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Replace it', style: 'destructive', onPress: () => onMake(next) },
    ]);
  }

  return (
    <Screen>
      <View>
        <Title>What’s coming up?</Title>
        <Quiet>Make a 10-page picture book to print and read together first.</Quiet>
      </View>
      {book ? <Button label="Open my book" accessibilityLabel={`Open my book: ${bookById[book.plan].title}`} onPress={onOpen} color={colors.calm} ink={colors.calmText} /> : null}
      <View style={styles.grid}>
        {books.map(({ id, label, cover }) => {
          const { color, ink } = pictures[cover];
          return (
            <Choice key={id} label="" accessibilityLabel={label} selected={plan === id} onPress={() => setPlan(id)} style={[styles.plan, { backgroundColor: color, borderColor: plan === id ? colors.calmText : color }]}>
              <View style={styles.planInside}>
                <Picture picture={pictures[cover]} size={48} />
                <Text style={[styles.planText, { color: ink }]}>{plan === id ? `✓ ${label}` : label}</Text>
              </View>
            </Choice>
          );
        })}
      </View>
      <Heading>Who will be there?</Heading>
      <View style={styles.grid}>
        {Object.entries(people).map(([id, { label }]) => <Choice key={id} label={label} selected={who === id} onPress={() => setWho(id)} />)}
      </View>
      <Heading>What can help?</Heading>
      <View style={styles.grid}>
        {Object.entries(helps).map(([id, { label }]) => <Choice key={id} label={label} selected={help === id} onPress={() => setHelp(id)} />)}
      </View>
      <Quiet size={15}>Uses ready-made sentences that you can change. Works offline, without AI.</Quiet>
      <Button label="Make the book" onPress={() => make(draftBook(plan, who, help))} />
      <View style={styles.center}><Link label="Write it myself" onPress={() => make(emptyBook(plan))} /></View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  plan: { flexBasis: '30%', minHeight: 108, borderWidth: 3, borderRadius: 10, paddingHorizontal: 4 },
  planInside: { alignItems: 'center', gap: 6 },
  planText: { fontFamily: fonts.bold, fontSize: 16, textAlign: 'center' },
  center: { alignItems: 'center' },
});
