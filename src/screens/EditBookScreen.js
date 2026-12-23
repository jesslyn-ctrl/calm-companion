import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { bookById } from '../books';
import { isFilled, maxPages, maxText } from '../calc/book';
import { Picture } from '../Picture';
import { pictures } from '../symbols';
import { colors, fonts } from '../theme';
import { Back, Button, Link, Quiet, Screen, Sheet, Title } from '../ui';

export function EditBookScreen({ book, onChange, onBack, onPreview }) {
  const [picking, setPicking] = useState(null); // The id of the page that gets a new picture.
  const change = (pages) => onChange({ ...book, pages, checked: false, changed: true });
  const update = (id, part) => change(book.pages.map((page) => (page.id === id ? { ...page, ...part } : page)));
  const add = () => change([...book.pages, { id: Math.max(0, ...book.pages.map((p) => p.id)) + 1, picture: 'me', text: '' }]);
  const filled = isFilled(book);

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.fill}>
      <Screen edges={['top', 'left', 'right', 'bottom']}>
        <Back to="Stories" onPress={onBack} />
        <View>
          <Title size={30}>{bookById[book.plan].title}</Title>
          <Quiet>{book.own ? 'Your own book, up to 10 pages.' : 'A first draft. Fix anything that isn’t right.'} Tap a picture to change it.</Quiet>
        </View>
        <View>
          {book.pages.map((page, i) => {
            const picture = pictures[page.picture];
            return (
              <View key={page.id} style={styles.row}>
                <Pressable accessibilityRole="button" accessibilityLabel={`Change picture for page ${i + 1}, ${picture.name}`} onPress={() => setPicking(page.id)} style={[styles.picture, { backgroundColor: picture.color }]}>
                  <Picture picture={picture} size={42} />
                </Pressable>
                <TextInput
                  accessibilityLabel={`Page ${i + 1}`}
                  multiline
                  maxLength={maxText}
                  value={page.text}
                  onChangeText={(text) => update(page.id, { text: text.replace(/\n/g, ' ') })}
                  placeholder="Write one short sentence"
                  placeholderTextColor={colors.quiet}
                  style={styles.input}
                />
                <Pressable accessibilityRole="button" accessibilityLabel={`Remove page ${i + 1}`} onPress={() => change(book.pages.filter((p) => p.id !== page.id))} style={styles.remove}>
                  <Text style={styles.cross}>✕</Text>
                </Pressable>
              </View>
            );
          })}
          {book.pages.length < maxPages ? <Link label="Add a page" onPress={add} /> : null}
        </View>
        <Button label={filled ? 'See the book' : 'Fill in every page first'} disabled={!filled} onPress={onPreview} />
      </Screen>
      {picking === null ? null : (
        <Sheet onClose={() => setPicking(null)}>
          <Title size={24}>Choose a picture</Title>
          <View style={styles.grid}>
            {Object.entries(pictures).map(([id, picture]) => (
              <Pressable key={id} accessibilityRole="button" accessibilityLabel={picture.name} onPress={() => { update(picking, { picture: id }); setPicking(null); }} style={[styles.option, { backgroundColor: picture.color }]}>
                <Picture picture={picture} size={50} />
              </Pressable>
            ))}
          </View>
          <Link label="Cancel" onPress={() => setPicking(null)} />
        </Sheet>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.page },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 7, borderTopWidth: 1, borderColor: colors.divider },
  picture: { width: 60, height: 60, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, minHeight: 60, paddingHorizontal: 10, paddingVertical: 6, borderWidth: 2, borderRadius: 8, borderColor: colors.edge, backgroundColor: colors.white, fontFamily: fonts.regular, fontSize: 17, color: colors.text },
  remove: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  cross: { fontSize: 20, color: colors.quiet },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: { flexGrow: 1, flexBasis: '22%', height: 78, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
});
