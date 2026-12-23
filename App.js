import { AtkinsonHyperlegibleNext_400Regular } from '@expo-google-fonts/atkinson-hyperlegible-next/400Regular';
import { AtkinsonHyperlegibleNext_700Bold } from '@expo-google-fonts/atkinson-hyperlegible-next/700Bold';
import { AtkinsonHyperlegibleNext_800ExtraBold } from '@expo-google-fonts/atkinson-hyperlegible-next/800ExtraBold';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createCalm } from './src/calm';
import { newId, openDatabase } from './src/ports/database';
import { printBook } from './src/ports/print';
import { chime, sound } from './src/ports/sound';
import { speech } from './src/ports/speech';
import { Main } from './src/screens/Main';
import { createStore } from './src/store';

const store = createStore({ open: openDatabase, newId });
const calm = createCalm({ store, sound });
const ports = { speech, chime, printBook };

export default function App() {
  const [ready, error] = useFonts({
    AtkinsonHyperlegibleNext_400Regular,
    AtkinsonHyperlegibleNext_700Bold,
    AtkinsonHyperlegibleNext_800ExtraBold,
  });
  // If the typeface fails, the system one is used. It must never block the cards.
  return (
    <SafeAreaProvider>
      {ready || error ? <Main store={store} calm={calm} ports={ports} /> : null}
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
