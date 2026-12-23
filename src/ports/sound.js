import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

let calm;
let note;
let wanted = false; // Someone asked for the sound, and has not stopped it.
let heard = false; // It has really started.
let interrupted = () => {};

const useSpeaker = () => setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: true, interruptionMode: 'doNotMix' });

export const sound = {
  onInterrupted: (listener) => { interrupted = listener; },
  async play(volume) {
    await useSpeaker();
    if (!calm) {
      calm = createAudioPlayer(require('../../assets/calm.wav'));
      calm.loop = true;
      calm.addListener('playbackStatusUpdate', (status) => {
        if (status.playing) heard = wanted;
        // A call, another app or a lost speaker stopped it. It waits for a tap.
        else if (wanted && heard && !status.isBuffering) interrupted();
      });
    }
    wanted = true;
    heard = false;
    calm.volume = volume;
    calm.play();
  },
  stop() {
    wanted = false;
    calm?.pause();
  },
  setVolume(volume) {
    if (calm) calm.volume = volume;
  },
};

// The soft note between pages. A missing note must not stop the book.
export async function chime() {
  try {
    await useSpeaker();
    note ??= createAudioPlayer(require('../../assets/page.wav'));
    await note.seekTo(0);
    note.play();
  } catch {
    // Reading goes on without it.
  }
}
