import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts } from './theme';

export const orientations = ['portrait', 'portrait-upside-down', 'landscape-left', 'landscape-right'];

// The current time, once a second, while something is running.
export function useNow(running) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!running) return undefined;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [running]);
  return now;
}

export function Screen({ children, color = colors.page, edges = ['top', 'left', 'right'] }) {
  return (
    <SafeAreaView edges={edges} style={[styles.screen, { backgroundColor: color }]}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>{children}</ScrollView>
    </SafeAreaView>
  );
}

export function Title({ children, size = 34, color = colors.text }) {
  return <Text accessibilityRole="header" style={{ fontFamily: fonts.heavy, fontSize: size, color }}>{children}</Text>;
}
export const Heading = ({ children, size = 20 }) => <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: size, color: colors.text }}>{children}</Text>;
export const Quiet = ({ children, size = 16, color = colors.quiet }) => <Text style={{ fontFamily: fonts.regular, fontSize: size, color }}>{children}</Text>;

export function Link({ label, accessibilityLabel = label, onPress, color = colors.link, plain }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress} style={styles.link}>
      <Text style={[styles.linkText, !plain && styles.underlined, { color }]}>{label}</Text>
    </Pressable>
  );
}

export const Back = ({ to, onPress, color = colors.calmText }) => (
  <View style={styles.back}><Link plain label={`‹ ${to}`} accessibilityLabel={`Back to ${to}`} onPress={onPress} color={color} /></View>
);

export function Button({ label, accessibilityLabel = label, onPress, disabled = false, color = colors.main, ink = colors.mainText, edge, style, children }) {
  const shown = disabled ? { color: colors.off, ink: colors.offText } : { color, ink };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: shown.color, borderColor: pressed ? shown.ink : edge ?? shown.color }, style]}
    >
      {children}
      <Text style={[styles.buttonText, { color: shown.ink }]}>{label}</Text>
    </Pressable>
  );
}

// One option in a group. The edge, the colour and the tick all show that it is chosen.
export function Choice({ label, accessibilityLabel = label, selected, onPress, tick, style, children }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.choice, selected && styles.chosen, style]}
    >
      {children}
      <Text style={[styles.choiceText, selected && { color: colors.calmText }]}>{label}</Text>
      {tick && selected ? <Text style={[styles.choiceText, { color: colors.calmText }]}>✓</Text> : null}
    </Pressable>
  );
}

// A panel over the bottom of the screen.
export function Sheet({ onClose, children }) {
  return (
    <Modal transparent animationType="none" onRequestClose={onClose} supportedOrientations={orientations}>
      <View style={styles.shade}>
        <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.sheet} accessibilityViewIsModal>
          <ScrollView contentContainerStyle={styles.sheetContent}>{children}</ScrollView>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1, padding: 20, gap: 16, width: '100%', maxWidth: 700, alignSelf: 'center' },
  link: { minHeight: 48, justifyContent: 'center' },
  linkText: { fontFamily: fonts.bold, fontSize: 17 },
  underlined: { textDecorationLine: 'underline' },
  back: { alignSelf: 'flex-start', marginTop: -10, marginBottom: -8 },
  button: { minHeight: 58, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 2, borderRadius: 10, flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center' },
  buttonText: { flexShrink: 1, fontFamily: fonts.bold, fontSize: 19, textAlign: 'center' },
  choice: { flexGrow: 1, minHeight: 50, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 2, borderRadius: 8, borderColor: colors.edge, backgroundColor: colors.white, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center' },
  chosen: { borderColor: colors.selectedEdge, backgroundColor: colors.selected },
  choiceText: { flexShrink: 1, fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  shade: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', backgroundColor: colors.shade },
  sheet: { width: '100%', maxWidth: 600, maxHeight: '92%', backgroundColor: colors.page, borderTopLeftRadius: 14, borderTopRightRadius: 14 },
  sheetContent: { padding: 20, gap: 14 },
});
