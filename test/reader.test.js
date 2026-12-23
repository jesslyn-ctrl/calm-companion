import { createReader } from '../src/reader';

jest.useFakeTimers();
let spoken;
let speech;
let chime;
const pages = ['Cover', 'We go in.', 'We go home.'];
const make = (options = {}) => {
  const reader = createReader({ speech, chime, pages });
  reader.setOptions({ speed: 'slow', gap: 4000, ...options });
  return reader;
};
const now = () => spoken[spoken.length - 1];
beforeEach(() => {
  spoken = [];
  chime = jest.fn();
  speech = { speak: jest.fn((text, on) => { spoken.push({ text, ...on }); }), stop: jest.fn() };
});

test('nothing is read until someone taps', () => {
  make();
  jest.advanceTimersByTime(60_000);
  expect(speech.speak).not.toHaveBeenCalled();
});

test('reads every page once, with a pause to turn the page, then stops', () => {
  const reader = make();
  reader.play();
  now().onStart();
  expect(now()).toMatchObject({ text: 'Cover', rate: 0.7 });
  now().onDone();
  expect(chime).toHaveBeenCalledTimes(1);
  jest.advanceTimersByTime(3999);
  expect(spoken).toHaveLength(1);
  jest.advanceTimersByTime(1);
  now().onStart(); now().onDone();
  jest.advanceTimersByTime(4000);
  now().onStart(); now().onDone();
  jest.advanceTimersByTime(60_000);
  expect(spoken.map((s) => s.text)).toEqual(pages);
  expect(reader.get()).toMatchObject({ page: 2, reading: false });
  expect(chime).toHaveBeenCalledTimes(2);
});

test('waits for a tap when asked to', () => {
  const reader = make({ gap: null });
  reader.play();
  now().onStart(); now().onDone();
  jest.advanceTimersByTime(60_000);
  expect(spoken).toHaveLength(1);
  reader.next();
  expect(now().text).toBe('We go in.');
});

test('stopping during a page or a pause never starts the next one', () => {
  const reader = make();
  reader.play();
  const old = now();
  old.onStart();
  reader.stop();
  old.onDone();
  jest.advanceTimersByTime(60_000);
  expect(spoken).toHaveLength(1);
  reader.play();
  now().onStart(); now().onDone();
  reader.stop();
  jest.advanceTimersByTime(60_000);
  expect(spoken).toHaveLength(2);
  expect(speech.stop).toHaveBeenCalled();
});

test('ignores late messages from an old page', () => {
  const reader = make();
  reader.play();
  const old = now();
  old.onStart();
  reader.next();
  old.onWord(0); old.onDone();
  jest.advanceTimersByTime(4000);
  expect(spoken.map((s) => s.text)).toEqual(['Cover', 'We go in.']);
  expect(reader.get()).toMatchObject({ page: 1, word: null });
});

test('lights up the word being read', () => {
  const reader = make();
  reader.next(); // Not reading: only turns the page.
  expect(spoken).toHaveLength(0);
  reader.play();
  now().onStart();
  now().onWord(3);
  expect(reader.get().word).toBe(1);
});

test('without a voice it moves on silently, says so and never guesses words', () => {
  const reader = make();
  reader.play();
  jest.advanceTimersByTime(6000);
  expect(reader.get()).toMatchObject({ noVoice: true, word: null, reading: true });
  jest.advanceTimersByTime(60_000);
  expect(reader.get()).toMatchObject({ page: 2, reading: false });
});

test('playing at the end starts again from the cover', () => {
  const reader = make();
  reader.next(); reader.next(); reader.next();
  expect(reader.get().page).toBe(2);
  reader.play();
  now().onStart(); now().onDone();
  expect(reader.get()).toMatchObject({ page: 2, reading: false });
  reader.play();
  expect(now().text).toBe('Cover');
});
