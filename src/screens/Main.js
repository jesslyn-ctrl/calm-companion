import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { BackHandler, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TabPicture } from '../Picture';
import { colors, fonts } from '../theme';
import { BookScreen } from './BookScreen';
import { CalmScreen } from './CalmScreen';
import { CardsScreen } from './CardsScreen';
import { EditBookScreen } from './EditBookScreen';
import { ListenScreen } from './ListenScreen';
import { RecentScreen } from './RecentScreen';
import { StoriesScreen } from './StoriesScreen';
import { SummaryScreen } from './SummaryScreen';
import { TagsScreen } from './TagsScreen';

const tabs = { cards: 'Cards', stories: 'Stories', recent: 'Recent', summary: 'Summary' };
// Where "back" goes from each screen that opens over the tabs.
const backTo = { calm: null, tags: null, edit: null, book: 'edit', listen: 'book' };

export function Main({ store, calm, ports }) {
  const [tab, setTab] = useState('cards');
  const [over, setOver] = useState(null);
  const [book, setBook] = useState(null);
  const calmState = useSyncExternalStore(calm.subscribe, calm.get);

  useEffect(() => {
    // The cards must work even if this fails. They show their own message.
    calm.load().then(() => { if (calm.get().resumed) setOver('calm'); }).catch(() => {});
    store.getSetting('book').then((saved) => setBook((current) => current ?? saved)).catch(() => {});
  }, [calm, store]);

  function changeBook(next) {
    setBook(next);
    store.setSetting('book', next).catch(() => {});
  }

  const goBack = useRef();
  goBack.current = () => {
    if (over) setOver(backTo[over]);
    else if (tab !== 'cards') setTab('cards');
    else return false;
    return true;
  };
  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', () => goBack.current());
    return () => listener.remove();
  }, []);

  const back = () => setOver(backTo[over]);
  if (over === 'calm' && calmState.startedAt !== null) return <CalmScreen calm={calm} state={calmState} onBack={back} onPassed={() => setOver('tags')} />;
  if (over === 'tags' && calmState.draft) return <TagsScreen key={calmState.draft.endedAt} calm={calm} draft={calmState.draft} onBack={back} onSaved={back} />;
  if (over === 'edit') return <EditBookScreen book={book} onChange={changeBook} onBack={back} onPreview={() => setOver('book')} />;
  if (over === 'book') return <BookScreen book={book} onChange={changeBook} onBack={back} onListen={() => setOver('listen')} printBook={ports.printBook} />;
  if (over === 'listen') return <ListenScreen book={book} ports={ports} onRead={() => { calm.stopSound(); }} onBack={back} />;

  return (
    <View style={styles.fill}>
      <View style={styles.fill}>
        {tab === 'cards' ? <CardsScreen store={store} calm={calmState} onCalm={() => { calm.start(); setOver('calm'); }} onTags={() => setOver('tags')} /> : null}
        {tab === 'stories' ? <StoriesScreen book={book} onMake={(next) => { changeBook(next); setOver('edit'); }} onOpen={() => setOver('edit')} /> : null}
        {tab === 'recent' ? <RecentScreen store={store} /> : null}
        {tab === 'summary' ? <SummaryScreen store={store} /> : null}
      </View>
      <TabBar tab={tab} onChange={setTab} />
    </View>
  );
}

function TabBar({ tab, onChange }) {
  const { width } = useWindowDimensions();
  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.bar} accessibilityRole="tablist">
      {Object.entries(tabs).map(([id, label]) => {
        const open = tab === id;
        const color = open ? colors.calmText : colors.quiet;
        return (
          <Pressable key={id} accessibilityRole="tab" accessibilityLabel={label} accessibilityState={{ selected: open }} onPress={() => onChange(id)} style={[styles.tab, width >= 600 && styles.wideTab]}>
            <TabPicture tab={id} open={open} color={color} page={colors.page} />
            <Text maxFontSizeMultiplier={1.4} style={{ fontFamily: open ? fonts.heavy : fonts.regular, fontSize: 15, color }}>{label}</Text>
          </Pressable>
        );
      })}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.page },
  bar: { flexDirection: 'row', borderTopWidth: 1, borderColor: colors.divider, backgroundColor: colors.page },
  tab: { flex: 1, minHeight: 58, paddingVertical: 6, gap: 3, alignItems: 'center', justifyContent: 'center' },
  wideTab: { flexDirection: 'row', gap: 10 },
});
