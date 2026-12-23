import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import { Alert, BackHandler } from 'react-native';
import useWindowDimensions from 'react-native/Libraries/Utilities/useWindowDimensions';
import { createCalm } from '../src/calm';
import { upgrade } from '../src/db/upgrade';
import { Main } from '../src/screens/Main';
import { createStore } from '../src/store';
import { openTestDatabase } from './helpers/sqlite';

jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({ __esModule: true, default: jest.fn() }));
jest.mock('@react-native-community/slider', () => {
  const { View } = require('react-native');
  return { __esModule: true, default: (props) => <View {...props} accessibilityRole="adjustable" /> };
});

let db;
let count;
let sound;
let ports;
beforeEach(async () => {
  useWindowDimensions.mockReturnValue({ width: 390, height: 844, scale: 2, fontScale: 1 });
  jest.useFakeTimers({ now: Date.parse('2026-12-24T11:00:00Z'), doNotFake: ['nextTick', 'setImmediate', 'queueMicrotask'] });
  count = 0;
  db = openTestDatabase();
  await upgrade(db);
  sound = { play: jest.fn(async () => {}), stop: jest.fn(), setVolume: jest.fn(), onInterrupted: () => {} };
  ports = { speech: { speak: jest.fn(), stop: jest.fn() }, chime: jest.fn(), printBook: jest.fn(async () => {}) };
});
afterEach(async () => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

async function open() {
  const store = createStore({ open: async () => db, newId: () => `evt_${++count}`, offset: () => 420 });
  await render(<Main store={store} calm={createCalm({ store, sound })} ports={ports} />);
  await act(async () => {});
  return store;
}
const tap = async (name) => {
  await fireEvent.press(screen.getByRole('button', { name }));
  await act(async () => {});
};
const tab = async (name) => {
  await fireEvent.press(screen.getByRole('tab', { name }));
  await act(async () => {});
};
const wait = (ms) => act(async () => { jest.advanceTimersByTime(ms); });
const title = (name) => screen.getByRole('header', { name });

test('has the four tabs, and shows which one is open', async () => {
  await open();
  expect(screen.getAllByRole('tab').map((t) => t.props.accessibilityLabel)).toEqual(['Cards', 'Stories', 'Recent', 'Summary']);
  expect(screen.getByRole('tab', { name: 'Cards', selected: true })).toBeTruthy();
  await tab('Summary');
  expect(screen.getByRole('tab', { name: 'Summary', selected: true })).toBeTruthy();
});

test('a tapped card clearly says it is saved, for a moment', async () => {
  await open();
  await tap('Water');
  const card = screen.getByRole('button', { name: 'Water' });
  expect(within(card).getByText('Saved', { includeHiddenElements: true })).toBeTruthy();
  await wait(2000);
  expect(within(screen.getByRole('button', { name: 'Water' })).queryByText('Saved', { includeHiddenElements: true })).toBeNull();
});

test('calm mode: sound, timer, tags, and then Recent', async () => {
  await open();
  await tap('Start calm mode');
  expect(sound.play).toHaveBeenCalledTimes(1);
  expect(title('Soft noise is playing')).toBeTruthy();
  await wait(252_000);
  expect(screen.getByText('04:12')).toBeTruthy();
  await tap('Stop the sound');
  expect(title('Sound is off')).toBeTruthy();
  await tap('It has passed');
  expect(title('How was it?')).toBeTruthy();
  expect(screen.getByText('Lasted 4 min 12 sec, from the calm timer.')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Choose 1, 2 or 3 to save' })).toBeDisabled();
  await tap('2, Loud or agitated');
  await tap('Quiet room');
  await tap('Water');
  await tap('Water');
  await tap('Save');
  expect(title('Which card?')).toBeTruthy();
  await tab('Recent');
  expect(screen.getByText('Episode, loud or agitated')).toBeTruthy();
  expect(screen.getByText('18:04, 4 min, quiet room helped')).toBeTruthy();
  expect(screen.getByText('Calm sound started')).toBeTruthy();
});

test('going back to the cards keeps calm mode on', async () => {
  await open();
  await tap('Start calm mode');
  await tap('Back to Cards');
  await wait(65_000);
  expect(screen.getByRole('button', { name: 'Calm mode is on, 01:05' })).toBeTruthy();
  expect(sound.stop).not.toHaveBeenCalled();
});

test('after the app was closed in calm mode it asks, and stays silent', async () => {
  const store = createStore({ open: async () => db, newId: () => `evt_${++count}`, offset: () => 420 });
  await store.setSetting('calm', { startedAt: Date.now() - 60_000, playing: true });
  await open();
  expect(title('Calm mode was still on')).toBeTruthy();
  expect(screen.getByText('01:00')).toBeTruthy();
  expect(sound.play).not.toHaveBeenCalled();
});

test('a very long timer asks for the length', async () => {
  await open();
  await tap('Start calm mode');
  await wait(4 * 3600_000);
  await tap('It has passed');
  await tap('About 15 min');
  await tap('1, Uneasy');
  await tap('Save');
  await tab('Recent');
  expect(screen.getByText('22:00, 15 min')).toBeTruthy();
});

test('an accidental calm mode does not have to be saved', async () => {
  await open();
  await tap('Start calm mode');
  await tap('It has passed');
  await tap('Don’t save this');
  await tab('Recent');
  expect(screen.queryByText(/Episode/)).toBeNull();
});

test('unfinished tags can be finished later', async () => {
  await open();
  await tap('Start calm mode');
  await tap('It has passed');
  await tap('Back to Cards');
  await tap('Finish the last episode');
  expect(title('How was it?')).toBeTruthy();
});

test('Recent marks a mistake and restores it', async () => {
  await open();
  await tap('Water');
  await tab('Recent');
  await tap('Mark as a mistake: Water, 18:00');
  expect(screen.getByText('18:00, marked as a mistake')).toBeTruthy();
  await tap('Restore: Water, 18:00');
  expect(screen.getByText('18:00')).toBeTruthy();
});

test('Recent and Summary say what to do when they are empty', async () => {
  await open();
  await tab('Recent');
  expect(screen.getByText(/Nothing here yet/)).toBeTruthy();
  await tab('Summary');
  expect(screen.getByText(/Nothing to count yet/)).toBeTruthy();
});

test('Summary shows an example, clearly marked, without saving it', async () => {
  const store = await open();
  await tab('Summary');
  await tap('See an example');
  expect(title('Half were evenings')).toBeTruthy();
  expect(screen.getByText('Example with made-up data')).toBeTruthy();
  expect(screen.getByText('18 episodes on 11 days')).toBeTruthy();
  expect(screen.getByLabelText('Evening: 9 episodes')).toBeTruthy();
  expect(await store.listRecent()).toEqual([]);
  await tap('Back to my own');
  expect(screen.queryByText('Example with made-up data')).toBeNull();
});

describe('story books', () => {
  const make = async () => {
    await open();
    await tab('Stories');
    await tap('Haircut');
    await tap('Dad');
    await tap('Make the book');
  };

  test('makes a book from the choices, which must be checked before it is used', async () => {
    await make();
    expect(title('Getting a haircut')).toBeTruthy();
    expect(screen.getByDisplayValue('Dad stays with me.')).toBeTruthy();
    await tap('See the book');
    expect(screen.getByText('Front cover')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Print' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Listen' })).toBeDisabled();
    await tap('Next page');
    expect(screen.getByText('Page 1 of 10')).toBeTruthy();
    await fireEvent.press(screen.getByRole('checkbox'));
    await tap('Print');
    expect(ports.printBook).toHaveBeenCalledWith(expect.stringContaining('Getting a haircut'));
  });

  test('any change has to be checked again', async () => {
    await make();
    await tap('See the book');
    await fireEvent.press(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox', { checked: true })).toBeTruthy();
    await tap('Back to Edit pages');
    await fireEvent.changeText(screen.getByLabelText('Page 1'), 'We walk there.');
    await tap('See the book');
    expect(screen.getByRole('checkbox', { checked: false })).toBeTruthy();
  });

  test('pages can be removed, added and given another picture', async () => {
    await make();
    await tap('Remove page 1');
    expect(screen.queryByLabelText('Page 10')).toBeNull();
    await tap('Add a page');
    expect(screen.getByRole('button', { name: 'Fill in every page first' })).toBeDisabled();
    await tap('Change picture for page 1, Grown-up');
    await tap('Star');
    expect(screen.getByRole('button', { name: 'Change picture for page 1, Star' })).toBeTruthy();
  });

  test('reads aloud only after a tap, and stops when leaving', async () => {
    await make();
    await tap('See the book');
    await fireEvent.press(screen.getByRole('checkbox'));
    await tap('Listen');
    expect(ports.speech.speak).not.toHaveBeenCalled();
    await tap('Read aloud');
    expect(ports.speech.speak).toHaveBeenCalledWith('Getting a haircut', expect.objectContaining({ rate: 0.7 }));
    ports.speech.stop.mockClear();
    await tap('Back to Book');
    expect(ports.speech.stop).toHaveBeenCalled();
  });

  test('the book is still there after the app was closed', async () => {
    await make();
    await fireEvent.changeText(screen.getByLabelText('Page 1'), 'We walk there.');
    await act(async () => {});
    await screen.unmount();
    await open();
    await tab('Stories');
    await tap('Open my book: Getting a haircut');
    expect(screen.getByDisplayValue('We walk there.')).toBeTruthy();
  });

  test('asks before replacing a book someone changed', async () => {
    jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await make();
    await fireEvent.changeText(screen.getByLabelText('Page 1'), 'We walk there.');
    await tap('Back to Stories');
    await tap('Make the book');
    expect(Alert.alert).toHaveBeenCalled();
    expect(title('What’s coming up?')).toBeTruthy();
  });

  test('reading aloud and the calm sound never play together', async () => {
    await open();
    await tap('Start calm mode');
    await tap('Back to Cards');
    await tab('Stories');
    await tap('Make the book');
    await tap('See the book');
    await fireEvent.press(screen.getByRole('checkbox'));
    await tap('Listen');
    await tap('Read aloud');
    expect(sound.stop).toHaveBeenCalled();
  });
});

test('the Android back button goes one step back', async () => {
  let back;
  jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_, f) => { back = f; return { remove() {} }; });
  await open();
  await tab('Stories');
  await tap('Make the book');
  await act(async () => { expect(back()).toBe(true); });
  expect(title('What’s coming up?')).toBeTruthy();
  await act(async () => { back(); });
  expect(title('Which card?')).toBeTruthy();
  expect(back()).toBe(false);
});
