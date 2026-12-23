import { useState } from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, TextInput, View } from 'react-native';
import { lengthText } from '../calc/time';
import { helped as helpedIds } from '../event';
import { colors, fonts } from '../theme';
import { Back, Button, Choice, Heading, Link, Quiet, Screen, Title } from '../ui';
import { helpedLabels, strengths } from '../words';

const longest = 3 * 3600; // Longer than this, someone probably forgot to stop the timer.
const guesses = [5, 15, 30, 60];

export function TagsScreen({ calm, draft, onBack, onSaved }) {
  const [asks] = useState(draft.durationSec === null || draft.durationSec > longest);
  const [answered, setAnswered] = useState(!asks);
  const [failed, setFailed] = useState(false);
  const { intensity, helped, note, durationSec } = draft;

  const setLength = (seconds) => { setAnswered(true); calm.editDraft({ durationSec: seconds }); };
  const toggle = (id) => calm.editDraft({ helped: helped.includes(id) ? helped.filter((h) => h !== id) : [...helped, id] });
  async function save() {
    setFailed(false);
    try {
      if (!answered) await calm.editDraft({ durationSec: null });
      await calm.saveDraft();
      onSaved();
    } catch {
      setFailed(true);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.fill}>
      <Screen edges={['top', 'left', 'right', 'bottom']}>
        <Back to="Cards" onPress={onBack} />
        <View>
          <Title>How was it?</Title>
          {asks ? <Quiet>The timer ran for a long time. About how long did it last?</Quiet> : <Quiet>Lasted {lengthText(durationSec)}, from the calm timer.</Quiet>}
        </View>
        {asks ? (
          <View style={styles.row}>
            {guesses.map((m) => <Choice key={m} label={`${m} min`} accessibilityLabel={`About ${m} min`} selected={answered && durationSec === m * 60} onPress={() => setLength(m * 60)} />)}
            <Choice label="Not sure" selected={answered && durationSec === null} onPress={() => setLength(null)} />
          </View>
        ) : null}
        <View style={styles.levels}>
          {Object.entries(strengths).map(([key, label]) => {
            const n = Number(key);
            return (
              <Choice key={key} label={label} accessibilityLabel={`${n}, ${label}`} selected={intensity === n} onPress={() => calm.editDraft({ intensity: n })} style={[styles.level, { minHeight: 84 + n * 14 }]}>
                <Text style={styles.number}>{n}</Text>
              </Choice>
            );
          })}
        </View>
        <Heading>What helped?</Heading>
        <View style={styles.row}>
          {helpedIds.map((id) => <Choice key={id} tick label={helpedLabels[id]} selected={helped.includes(id)} onPress={() => toggle(id)} style={styles.half} />)}
        </View>
        <View>
          <Heading>Note, if you want</Heading>
          <Quiet size={15}>Stays on this device. Never sent to AI.</Quiet>
          <TextInput
            accessibilityLabel="Note, if you want"
            multiline
            maxLength={280}
            defaultValue={note}
            onChangeText={(text) => { calm.editDraft({ note: text }); }}
            placeholder="What happened just before?"
            placeholderTextColor={colors.quiet}
            style={styles.note}
          />
        </View>
        {failed ? <Text accessibilityLiveRegion="assertive" style={styles.failed}>Not saved, try again</Text> : null}
        <Button label={intensity ? 'Save' : 'Choose 1, 2 or 3 to save'} disabled={!intensity} onPress={() => { save(); }} />
        <View style={styles.center}><Link label="Don’t save this" onPress={() => { calm.dropDraft(); onSaved(); }} /></View>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.page },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  levels: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  level: { flex: 1, flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'space-between' },
  number: { fontFamily: fonts.bold, fontSize: 30, color: colors.text },
  half: { flexBasis: '45%', justifyContent: 'space-between' },
  note: { minHeight: 72, marginTop: 8, padding: 12, borderWidth: 2, borderRadius: 8, borderColor: colors.edge, backgroundColor: colors.white, fontFamily: fonts.regular, fontSize: 17, color: colors.text, textAlignVertical: 'top' },
  failed: { fontFamily: fonts.bold, fontSize: 17, color: colors.text },
  center: { alignItems: 'center' },
});
