import { createCalm } from '../src/calm';

let clock;
let settings;
let store;
let sound;
let interrupted;
const make = () => createCalm({ store, sound, now: () => clock });
beforeEach(() => {
  clock = 1_000_000;
  settings = {};
  store = {
    getSetting: jest.fn(async (key) => settings[key] ?? null),
    setSetting: jest.fn(async (key, value) => { settings[key] = JSON.parse(JSON.stringify(value)); }),
    saveSound: jest.fn(async () => {}),
    saveEpisode: jest.fn(async () => {}),
  };
  sound = { play: jest.fn(async () => {}), stop: jest.fn(), setVolume: jest.fn(), onInterrupted: (f) => { interrupted = f; } };
});

test('starting plays the sound, saves it and remembers the start', async () => {
  const calm = make();
  await calm.start();
  expect(sound.play).toHaveBeenCalledWith(0.35);
  expect(store.saveSound).toHaveBeenCalledWith(true);
  expect(calm.get()).toMatchObject({ startedAt: 1_000_000, playing: true });
  expect(settings.calm).toEqual({ startedAt: 1_000_000, playing: true });
});

test('starting twice changes nothing', async () => {
  const calm = make();
  await Promise.all([calm.start(), calm.start()]);
  expect(sound.play).toHaveBeenCalledTimes(1);
  expect(store.saveSound).toHaveBeenCalledTimes(1);
});

test('the sound can stop and start again while the time keeps running', async () => {
  const calm = make();
  await calm.start();
  await calm.toggleSound();
  expect(sound.stop).toHaveBeenCalled();
  expect(store.saveSound).toHaveBeenLastCalledWith(false);
  await calm.toggleSound();
  expect(store.saveSound.mock.calls).toEqual([[true], [false], [true]]);
  expect(calm.get().startedAt).toBe(1_000_000);
});

test('the time still runs when the sound or saving fails, and it says so', async () => {
  sound.play.mockRejectedValue(new Error('no speaker'));
  const calm = make();
  await calm.start();
  expect(calm.get()).toMatchObject({ startedAt: 1_000_000, playing: false, problem: 'The sound could not play.' });
  expect(store.saveSound).not.toHaveBeenCalled();
});

test('a failed save does not stop the sound', async () => {
  store.saveSound.mockRejectedValue(new Error('disk full'));
  const calm = make();
  await calm.start();
  expect(calm.get()).toMatchObject({ playing: true, problem: 'The sound is on, but this was not saved.' });
});

test('after a restart it asks, and never plays by itself', async () => {
  settings.calm = { startedAt: 400_000, playing: true };
  const calm = make();
  await calm.load();
  expect(sound.play).not.toHaveBeenCalled();
  expect(calm.get()).toMatchObject({ startedAt: 400_000, playing: false, resumed: true });
  expect(store.saveSound).toHaveBeenCalledWith(false);
});

test('an interruption turns the sound off until someone taps', async () => {
  const calm = make();
  await calm.start();
  await interrupted();
  expect(calm.get().playing).toBe(false);
  expect(store.saveSound).toHaveBeenLastCalledWith(false);
  expect(sound.play).toHaveBeenCalledTimes(1);
});

test('when it has passed, the sound stops and the length is fixed', async () => {
  const calm = make();
  await calm.start();
  clock += 252_900;
  await calm.pass();
  clock += 60_000;
  expect(sound.stop).toHaveBeenCalled();
  expect(calm.get()).toMatchObject({ startedAt: null, playing: false, draft: { endedAt: 1_252_900, durationSec: 252, intensity: null, helped: [], note: '' } });
});

test('a clock that moved back gives no length', async () => {
  const calm = make();
  await calm.start();
  clock -= 5000;
  await calm.pass();
  expect(calm.get().draft.durationSec).toBeNull();
});

test('choices are kept after a restart, and gone after saving', async () => {
  const calm = make();
  await calm.start();
  clock += 60_000;
  await calm.pass();
  await calm.editDraft({ intensity: 2, helped: ['water'], note: 'made up' });
  const again = make();
  await again.load();
  expect(again.get().draft).toMatchObject({ intensity: 2, helped: ['water'], durationSec: 60 });
  await again.saveDraft();
  expect(store.saveEpisode).toHaveBeenCalledWith(expect.objectContaining({ intensity: 2, durationSec: 60, note: 'made up' }));
  expect(again.get().draft).toBeNull();
  expect(settings.draft).toBeNull();
});

test('a failed save keeps the choices', async () => {
  const calm = make();
  await calm.start();
  await calm.pass();
  await calm.editDraft({ intensity: 1 });
  store.saveEpisode.mockRejectedValue(new Error('disk full'));
  await expect(calm.saveDraft()).rejects.toThrow();
  expect(calm.get().draft.intensity).toBe(1);
});

test('saving twice quickly saves one episode', async () => {
  const calm = make();
  await calm.start();
  await calm.pass();
  await calm.editDraft({ intensity: 1 });
  await Promise.all([calm.saveDraft(), calm.saveDraft()]);
  expect(store.saveEpisode).toHaveBeenCalledTimes(1);
});
