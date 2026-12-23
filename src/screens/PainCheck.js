import { useRef } from 'react';
import { AccessibilityInfo, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CardPicture } from '../CardPicture';
import { cardById } from '../cards';
import { colors, fonts } from '../theme';

const card = cardById.hurt;

// Pain can look like distress. This opens every time Hurt is tapped.
export function PainCheck({ saved, onClose }) {
  const title = useRef(null);
  const focusTitle = () => title.current && AccessibilityInfo.sendAccessibilityEvent(title.current, 'focus');
  return (
    <Modal
      transparent
      animationType="none"
      onRequestClose={onClose}
      onShow={focusTitle}
      supportedOrientations={['portrait', 'portrait-upside-down', 'landscape-left', 'landscape-right']}
    >
      <View style={styles.shade}>
        <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.sheet} accessibilityViewIsModal>
          <ScrollView contentContainerStyle={styles.content}>
            <CardPicture card={card} size={80} />
            <Text ref={title} accessibilityRole="header" style={styles.title}>Check for pain or illness first</Text>
            <Text style={styles.text}>
              {saved ? '“Hurt” is saved. ' : '“Hurt” was not saved. Try again after this. '}
              Look for something physical before you look for noise or other triggers.
            </Text>
            <Text style={styles.small}>
              This app can’t tell what is wrong. If you’re worried, call a doctor or your local emergency number.
            </Text>
            <Pressable accessibilityRole="button" onPress={onClose} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
              <Text style={styles.buttonText}>OK, I’ll check</Text>
            </Pressable>
          </ScrollView>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  shade: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', backgroundColor: colors.shade },
  sheet: { width: '100%', maxWidth: 600, maxHeight: '92%', backgroundColor: card.color, borderTopLeftRadius: 14, borderTopRightRadius: 14 },
  content: { padding: 24, gap: 14 },
  title: { fontFamily: fonts.heavy, fontSize: 32, color: card.ink },
  text: { fontFamily: fonts.regular, fontSize: 18, color: card.ink },
  small: { fontFamily: fonts.regular, fontSize: 16, color: card.ink },
  button: { minHeight: 60, padding: 12, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  pressed: { opacity: 0.7 },
  buttonText: { fontFamily: fonts.bold, fontSize: 19, color: card.ink, textAlign: 'center' },
});
