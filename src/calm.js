const quiet = 0.35; // Starts low. Only a person makes it louder.

// Calm mode for the whole app, so it keeps running while other screens are open.
export function createCalm({ store, sound, now = Date.now }) {
  let state = { startedAt: null, playing: false, resumed: false, volume: quiet, problem: null, draft: null };
  let turn = 0; // Goes up when the sound is stopped, so a slow start cannot begin afterwards.
  let saving = null;
  const listeners = new Set();
  const set = (change) => {
    state = { ...state, ...change };
    listeners.forEach((listener) => listener());
  };
  // Losing one of these only matters if the app closes, so it must not get in the way.
  const remember = (key, value) => store.setSetting(key, value).catch(() => {});
  const rememberCalm = () => remember('calm', state.startedAt === null ? null : { startedAt: state.startedAt, playing: state.playing });

  async function record(playing) {
    try {
      await store.saveSound(playing);
    } catch {
      set({ problem: `The sound is ${playing ? 'on' : 'off'}, but this was not saved.` });
    }
  }

  async function play() {
    const mine = ++turn;
    try {
      await sound.play(state.volume);
    } catch {
      if (mine === turn) set({ playing: false, problem: 'The sound could not play.' });
      return;
    }
    if (mine !== turn) {
      sound.stop();
      return;
    }
    set({ playing: true, problem: null });
    await rememberCalm();
    await record(true);
  }

  async function stopSound() {
    turn += 1;
    sound.stop();
    if (!state.playing) return;
    set({ playing: false, problem: null });
    await rememberCalm();
    await record(false);
  }
  sound.onInterrupted(stopSound);

  return {
    get: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    // After the app was closed. It never plays by itself.
    async load() {
      const [calm, draft] = [await store.getSetting('calm'), await store.getSetting('draft')];
      if (state.startedAt !== null || state.draft) return;
      set({ draft, ...(calm ? { startedAt: calm.startedAt, resumed: true } : {}) });
      if (!calm?.playing) return;
      await rememberCalm();
      await record(false);
    },
    async start() {
      if (state.startedAt !== null) return;
      set({ startedAt: now(), resumed: false, problem: null });
      await rememberCalm();
      await play();
    },
    stopSound,
    async toggleSound() {
      set({ resumed: false });
      await (state.playing ? stopSound() : play());
    },
    setVolume(volume) {
      sound.setVolume(volume);
      set({ volume });
    },
    async pass() {
      if (state.startedAt === null) return;
      const endedAt = now();
      const length = Math.floor((endedAt - state.startedAt) / 1000);
      const older = state.draft;
      const draft = { endedAt, durationSec: length < 0 ? null : length, intensity: null, helped: [], note: '' };
      const stopping = stopSound();
      set({ startedAt: null, resumed: false, draft });
      await stopping;
      await rememberCalm();
      await remember('draft', draft);
      if (older?.intensity) await store.saveEpisode(older).catch(() => {});
    },
    async editDraft(change) {
      set({ draft: { ...state.draft, ...change } });
      await remember('draft', state.draft);
    },
    saveDraft() {
      saving ??= store.saveEpisode(state.draft).then(async () => {
        set({ draft: null });
        await remember('draft', null);
      }).finally(() => { saving = null; });
      return saving;
    },
    async dropDraft() {
      set({ draft: null });
      await remember('draft', null);
    },
  };
}
