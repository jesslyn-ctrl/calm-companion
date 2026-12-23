import Slider from '@react-native-community/slider';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { clockText, localTimestamp } from '../calc/time';
import { colors, fonts } from '../theme';
import { Back, Button, Quiet, Screen, Title, useNow } from '../ui';

export function CalmScreen({ calm, state, onBack, onPassed }) {
  const { height } = useWindowDimensions();
  const now = useNow(state.startedAt !== null);
  const start = new Date(state.startedAt ?? now);
  const since = localTimestamp(start, -start.getTimezoneOffset()).slice(11, 16);
  const title = state.resumed ? 'Calm mode was still on' : state.playing ? 'Soft noise is playing' : 'Sound is off';
  return (
    <Screen color={colors.calm} edges={['top', 'left', 'right', 'bottom']}>
      <Back to="Cards" onPress={onBack} />
      <View style={styles.middle}>
        <Title size={22} color={colors.calmQuiet}>{title}</Title>
        <Text numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1} style={[styles.clock, height < 500 && styles.smallClock]}>
          {clockText((now - start.getTime()) / 1000)}
        </Text>
        <Quiet color={colors.calmQuiet}>since {since}</Quiet>
        {state.resumed ? <Quiet color={colors.calmText}>The app was closed. Is it still going?</Quiet> : null}
        {state.problem ? <Text accessibilityLiveRegion="polite" style={styles.problem}>{state.problem}</Text> : null}
      </View>
      <View style={styles.volume}>
        <Text style={styles.volumeText}>Volume</Text>
        <Slider
          accessibilityLabel="Volume"
          style={styles.slider}
          minimumValue={0}
          maximumValue={1}
          value={state.volume}
          onValueChange={calm.setVolume}
          minimumTrackTintColor={colors.selectedEdge}
          maximumTrackTintColor={colors.edge}
          thumbTintColor={colors.selectedEdge}
        />
      </View>
      <Button
        label={state.playing ? 'Stop the sound' : 'Play the sound'}
        onPress={() => { calm.toggleSound(); }}
        color={colors.calm}
        ink={colors.calmText}
        edge={colors.selectedEdge}
      />
      <Button label="It has passed" onPress={() => { calm.pass(); onPassed(); }} color={colors.white} ink={colors.calmText} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  middle: { flexGrow: 1, justifyContent: 'center' },
  clock: { fontFamily: fonts.bold, fontSize: 122, color: colors.calmText, fontVariant: ['tabular-nums'] },
  smallClock: { fontSize: 72 },
  problem: { fontFamily: fonts.bold, fontSize: 17, color: colors.calmText, marginTop: 8 },
  volume: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  volumeText: { fontFamily: fonts.regular, fontSize: 17, color: colors.calmText },
  slider: { flex: 1, height: 48 },
});
