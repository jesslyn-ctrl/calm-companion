import { useEffect, useState, useSyncExternalStore } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { bookPages } from '../calc/book';
import { Scene } from '../Picture';
import { createReader } from '../reader';
import { pictures } from '../symbols';
import { colors, fonts } from '../theme';
import { Back, Button, Choice, Heading, Screen, Sheet, Title } from '../ui';

const speeds = { slow: 'Slow', medium: 'Medium', normal: 'Normal' };
const gaps = [[2000, '2 seconds'], [4000, '4 seconds'], [null, 'I tap Next']];
const shapes = {
  before: 'M34 7v26L14 20zM8 7h5v26H8z',
  play: 'M10 4l26 16-26 16z',
  pause: 'M9 5h8v30H9zM23 5h8v30h-8z',
  next: 'M6 7v26l20-13zM27 7h5v26h-5z',
};

function Round({ label, shape, size, onPress, disabled = false, color, ink }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={onPress} style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: color, opacity: disabled ? 0.3 : 1 }}>
      <Svg width={size * 0.46} height={size * 0.46} viewBox="0 0 40 40"><Path d={shapes[shape]} fill={ink} /></Svg>
    </Pressable>
  );
}

export function ListenScreen({ book, ports, onRead, onBack }) {
  const { width, height } = useWindowDimensions();
  const [sides] = useState(() => bookPages(book).filter((page) => page.kind !== 'back'));
  const [reader] = useState(() => createReader({ speech: ports.speech, chime: ports.chime, pages: sides.map((page) => page.text) }));
  const [speed, setSpeed] = useState('slow');
  const [gap, setGap] = useState(4000);
  const [settings, setSettings] = useState(false);
  const state = useSyncExternalStore(reader.subscribe, reader.get);
  useEffect(() => reader.stop, [reader]); // Leaving the screen stops the voice.
  useEffect(() => { reader.setOptions({ speed, gap }); }, [reader, speed, gap]);

  const page = sides[state.page];
  const { color, ink } = pictures[page.picture];
  const pictureWidth = Math.min(width - 40, height * 0.4, 440);
  const gapText = gap === null ? 'waits for Next' : `${gap / 1000} seconds to turn the page`;
  return (
    <Screen color={color} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.top}>
        <Back to="Book" onPress={onBack} color={ink} />
        <Text accessibilityLiveRegion="polite" style={[styles.where, { color: ink }]}>{page.kind === 'cover' ? 'Front cover' : `Page ${page.number} of ${sides.length - 1}`}</Text>
      </View>
      <Scene picture={page.picture} width={pictureWidth} />
      <Text style={[styles.words, { color: ink }]}>
        {page.text.split(' ').map((word, i) => <Text key={i}>{i ? ' ' : ''}<Text style={i === state.word && styles.now}>{word}</Text></Text>)}
      </Text>
      {state.noVoice ? <Text style={[styles.where, { color: ink }]}>This phone has no voice ready. You can read the words yourself.</Text> : null}
      <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={styles.track}>
        {sides.map((_, i) => <View key={i} style={[styles.step, { backgroundColor: ink, opacity: i <= state.page ? 1 : 0.25 }]} />)}
      </View>
      <View style={styles.controls}>
        <Round label="Page before" shape="before" size={64} disabled={state.page === 0} onPress={reader.previous} color="transparent" ink={ink} />
        <Round label={state.reading ? 'Pause' : 'Read aloud'} shape={state.reading ? 'pause' : 'play'} size={92} onPress={() => { if (state.reading) reader.stop(); else { onRead(); reader.play(); } }} color={ink} ink={color} />
        <Round label="Next page" shape="next" size={64} disabled={state.page === sides.length - 1} onPress={reader.next} color="transparent" ink={ink} />
      </View>
      <Button label={`${speeds[speed]} voice, ${gapText}`} onPress={() => { reader.stop(); setSettings(true); }} color={color} ink={ink} edge={ink} />
      {settings ? (
        <Sheet onClose={() => setSettings(false)}>
          <Title size={24}>How it sounds</Title>
          <Heading size={17}>Reading speed</Heading>
          <View style={styles.row}>{Object.entries(speeds).map(([id, label]) => <Choice key={id} label={label} selected={speed === id} onPress={() => setSpeed(id)} />)}</View>
          <Heading size={17}>Time to turn the page</Heading>
          <View style={styles.row}>{gaps.map(([ms, label]) => <Choice key={label} label={label} selected={gap === ms} onPress={() => setGap(ms)} />)}</View>
          <Button label="Done" onPress={() => setSettings(false)} />
        </Sheet>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  where: { fontFamily: fonts.bold, fontSize: 16 },
  words: { minHeight: 76, fontFamily: fonts.bold, fontSize: 30 },
  now: { backgroundColor: colors.white },
  track: { flexDirection: 'row', gap: 4 },
  step: { flex: 1, height: 6 },
  controls: { flexGrow: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 28 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
