import { useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { bookHtml, bookPages, canUse } from '../calc/book';
import { Picture, Scene } from '../Picture';
import { pictures } from '../symbols';
import { colors, fonts } from '../theme';
import { Back, Button, Quiet, Screen } from '../ui';

const names = { cover: 'Front cover', back: 'Back cover' };

function Page({ page, width }) {
  const { color, ink } = pictures[page.picture];
  const inside = width - 32;
  return (
    <View style={[styles.page, { width, minHeight: width * 1.41 }]}>
      <View style={[styles.box, { backgroundColor: color }]}>
        {page.kind === 'cover' ? <Text style={[styles.cover, { color: ink }]}>{page.text}</Text> : null}
        {page.kind === 'back' ? (
          <View style={styles.back}>
            <Picture picture={pictures[page.picture]} size={96} />
            <Text style={[styles.backText, { color: ink }]}>For grown-ups: read this together on a calm day, before it happens. Stop whenever they want to.</Text>
          </View>
        ) : <Scene picture={page.picture} width={page.kind === 'cover' ? inside * 0.66 : inside} />}
        {page.kind === 'cover' ? <View style={styles.owner}><Text style={[styles.ownerText, { color: ink }]}>This book belongs to</Text><View style={[styles.line, { borderColor: ink }]} /></View> : null}
      </View>
      {page.kind === 'page' ? (
        <>
          <Text style={styles.words}>{page.text}</Text>
          <Text style={styles.number}>{page.number}</Text>
        </>
      ) : null}
    </View>
  );
}

export function BookScreen({ book, onChange, onBack, onListen, printBook }) {
  const window = useWindowDimensions();
  const [at, setAt] = useState(0);
  const [message, setMessage] = useState(null);
  const pages = bookPages(book);
  const page = pages[at];
  const ready = canUse(book);
  const where = names[page.kind] ?? `Page ${page.number} of ${book.pages.length}`;

  async function print() {
    setMessage('In the print window, choose both sides and “flip on short edge”. Then fold the three sheets together and staple.');
    try {
      await printBook(bookHtml(book));
    } catch {
      setMessage('Nothing was printed. You can try again.');
    }
  }

  return (
    <Screen color={colors.calm} edges={['top', 'left', 'right', 'bottom']}>
      <Back to="Edit pages" onPress={onBack} />
      <View style={styles.center}><Page page={page} width={Math.min(window.width - 40, 420)} /></View>
      <View style={styles.turn}>
        <Button label="‹ Back" accessibilityLabel="Page before" disabled={at === 0} onPress={() => setAt(at - 1)} color={colors.white} ink={colors.calmText} />
        <Text accessibilityLiveRegion="polite" style={styles.where}>{where}</Text>
        <Button label="Next ›" accessibilityLabel="Next page" disabled={at === pages.length - 1} onPress={() => setAt(at + 1)} color={colors.white} ink={colors.calmText} />
      </View>
      <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: book.checked }} onPress={() => onChange({ ...book, checked: !book.checked })} style={styles.check}>
        <View style={[styles.tickBox, book.checked && styles.ticked]}><Text style={styles.tick}>{book.checked ? '✓' : ''}</Text></View>
        <Text style={styles.checkText}>I’ve checked: every page is true for that day</Text>
      </Pressable>
      <View style={styles.actions}>
        <Button label="Print" disabled={!ready} onPress={() => { print(); }} color={colors.calmText} ink={colors.white} style={styles.action} />
        <Button label="Listen" disabled={!ready} onPress={onListen} color={colors.calmText} ink={colors.white} style={styles.action} />
      </View>
      {message ? <Quiet color={colors.calmText}>{message}</Quiet> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  page: { padding: 16, gap: 14, backgroundColor: colors.white, borderRadius: 8, borderBottomWidth: 5, borderColor: '#b3c3de' },
  box: { flexGrow: 1, borderRadius: 10, overflow: 'hidden', justifyContent: 'flex-end' },
  cover: { flexGrow: 1, padding: 22, fontFamily: fonts.heavy, fontSize: 40 },
  owner: { margin: 14, padding: 12, borderRadius: 6, backgroundColor: colors.white },
  ownerText: { fontFamily: fonts.bold, fontSize: 16 },
  line: { height: 28, borderBottomWidth: 2 },
  back: { flexGrow: 1, padding: 24, gap: 24, alignItems: 'center', justifyContent: 'center' },
  backText: { fontFamily: fonts.bold, fontSize: 16, textAlign: 'center' },
  words: { minHeight: 60, fontFamily: fonts.bold, fontSize: 25, color: colors.text },
  number: { textAlign: 'center', fontFamily: fonts.regular, fontSize: 14, color: colors.quiet },
  turn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  where: { flexShrink: 1, textAlign: 'center', fontFamily: fonts.bold, fontSize: 16, color: colors.calmText },
  check: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12 },
  tickBox: { width: 28, height: 28, borderWidth: 2, borderRadius: 6, borderColor: colors.calmText, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  ticked: { backgroundColor: colors.calmText },
  tick: { fontFamily: fonts.bold, fontSize: 18, lineHeight: 22, color: colors.white },
  checkText: { flex: 1, fontFamily: fonts.bold, fontSize: 17, color: colors.calmText },
  actions: { flexDirection: 'row', gap: 10 },
  action: { flex: 1 },
});
