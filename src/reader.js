const rates = { slow: 0.7, medium: 0.85, normal: 1 };
const voiceWaitMs = 5000;
const wordMs = 450;

// Reads a book aloud, one page after another. It only starts when someone taps.
export function createReader({ speech, chime, pages }) {
  let state = { page: 0, reading: false, waiting: false, word: null, noVoice: false, finished: false };
  let options = { speed: 'slow', gap: 4000 }; // A gap of null waits for a tap.
  let turn = 0; // Every new page or stop makes older messages and timers worthless.
  let timer;
  const listeners = new Set();
  const set = (change) => {
    state = { ...state, ...change };
    listeners.forEach((listener) => listener());
  };

  function hush() {
    turn += 1;
    clearTimeout(timer);
    speech.stop();
  }

  function read(page) {
    hush();
    const mine = turn;
    const rate = rates[options.speed];
    const text = pages[page];
    let started = false;
    const current = (act) => (...args) => { if (mine === turn) act(...args); };
    set({ page, reading: true, waiting: false, word: null, finished: false });

    const done = current(() => {
      hush();
      const resting = turn;
      if (page >= pages.length - 1) return set({ reading: false, word: null, finished: true });
      chime();
      if (options.gap === null) return set({ reading: false, waiting: true, word: null });
      set({ word: null });
      timer = setTimeout(() => { if (resting === turn) read(page + 1); }, options.gap);
      return undefined;
    });
    // Keeps the pages moving, but does not guess which word is being read.
    const silently = current(() => {
      speech.stop();
      clearTimeout(timer);
      set({ noVoice: true });
      timer = setTimeout(done, (text.split(' ').length * wordMs) / rate);
    });

    if (state.noVoice) return silently();
    timer = setTimeout(silently, voiceWaitMs);
    speech.speak(text, {
      rate,
      onStart: current(() => { started = true; clearTimeout(timer); }),
      onWord: current((index) => set({ word: text.slice(0, index + 1).split(' ').length - 1 })),
      onDone: done,
      onError: current(() => (started ? done() : silently())),
    });
    return undefined;
  }

  function turnTo(page) {
    const to = Math.min(pages.length - 1, Math.max(0, page));
    if (state.reading || state.waiting) read(to);
    else set({ page: to, word: null, finished: false });
  }

  return {
    get: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    setOptions: (change) => { options = { ...options, ...change }; },
    play: () => { set({ noVoice: false }); read(state.finished ? 0 : state.page); },
    stop: () => { hush(); set({ reading: false, waiting: false, word: null }); },
    next: () => turnTo(state.page + 1),
    previous: () => turnTo(state.page - 1),
  };
}
