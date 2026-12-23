import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CardsScreen } from './src/CardsScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <CardsScreen />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
