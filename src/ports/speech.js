import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

// Android accepts only the language, without the country.
const language = Platform.OS === 'ios' ? 'en-US' : 'en';

// The phone's own voice. Nothing is sent anywhere by the app.
export const speech = {
  speak: (text, { rate, onStart, onWord, onDone, onError }) => Speech.speak(text, {
    language, rate, onStart, onDone, onError, onBoundary: (event) => onWord(event.charIndex),
  }),
  stop: () => { Speech.stop(); },
};
