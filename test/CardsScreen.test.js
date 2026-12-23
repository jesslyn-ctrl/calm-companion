import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import useWindowDimensions from 'react-native/Libraries/Utilities/useWindowDimensions';
import { cards } from '../src/cards';
import { CardsScreen } from '../src/screens/CardsScreen';

jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({ __esModule: true, default: jest.fn() }));

const size = (width, height, fontScale = 1) => useWindowDimensions.mockReturnValue({ width, height, scale: 2, fontScale });
const saved = (card, time = '18:02') => ({ id: `evt_${card}`, timestamp: `2026-12-23T${time}:00.000+07:00`, source: 'caregiver', type: 'card_request', card });

let clock;
let store;
beforeEach(() => {
  size(390, 844);
  clock = 1000;
  jest.spyOn(Date, 'now').mockImplementation(() => clock);
  store = {
    now: () => '2026-12-23T18:30:00.000+07:00',
    lastCard: jest.fn(async () => null),
    saveCard: jest.fn(async (card) => saved(card)),
    setCancelled: jest.fn(async () => {}),
  };
});
afterEach(() => jest.restoreAllMocks());

const show = () => render(<CardsScreen store={store} calm={{ startedAt: null, draft: null }} onCalm={() => {}} onTags={() => {}} />);
const tap = (name) => fireEvent.press(screen.getByRole('button', { name }));

test.each([
  ['an upright phone', 390, 844, 3],
  ['a small upright phone', 320, 568, 3],
  ['a sideways phone', 844, 390, 2],
  ['an upright tablet', 820, 1180, 2],
  ['a sideways tablet', 1180, 820, 2],
  ['a narrow split screen', 375, 1180, 3],
])('shows every card on %s', async (_, width, height, rows) => {
  size(width, height);
  await show();
  for (const card of cards) expect(screen.getByRole('button', { name: card.label })).toBeTruthy();
  expect(screen.getAllByTestId('row')).toHaveLength(rows);
});

test.each([
  ['a phone', 390, 844, 6],
  ['a tablet', 820, 1180, 3],
])('gives very large text more room on %s', async (_, width, height, rows) => {
  size(width, height, 1.6);
  await show();
  expect(screen.getAllByTestId('row')).toHaveLength(rows);
});

test('pictures are hidden from screen readers', async () => {
  await show();
  expect(screen.queryAllByTestId('picture')).toHaveLength(0);
  expect(screen.getAllByTestId('picture', { includeHiddenElements: true })).toHaveLength(cards.length);
});

test('one tap saves, and says so only when it is really saved', async () => {
  let finish;
  store.saveCard.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
  await show();
  expect(screen.getByText('Nothing saved yet.')).toBeTruthy();
  await tap('Water');
  expect(store.saveCard).toHaveBeenCalledWith('water');
  expect(screen.queryByText(/saved at/)).toBeNull();
  await act(async () => finish(saved('water')));
  expect(screen.getByText('Water saved at 18:02')).toBeTruthy();
});

test('a double tap saves once, and a later tap saves again', async () => {
  await show();
  await tap('Water');
  clock += 1199;
  await tap('Water');
  expect(store.saveCard).toHaveBeenCalledTimes(1);
  clock += 1;
  await tap('Water');
  expect(store.saveCard).toHaveBeenCalledTimes(2);
});

test.each([[1], [2]])('a failed save is always in view, outside the part that scrolls (text size %i)', async (fontScale) => {
  size(844, 390, fontScale);
  store.saveCard.mockRejectedValue(new Error('disk full'));
  await show();
  await tap('Water');
  const scrolls = within(screen.getByTestId('scroll'));
  expect(scrolls.queryByText('Water: not saved, try again')).toBeNull();
  expect(screen.getByText('Water: not saved, try again')).toBeTruthy();
});

test('two different cards quickly are both saved', async () => {
  await show();
  await tap('Water');
  await tap('Too Loud');
  expect(store.saveCard.mock.calls).toEqual([['water'], ['too_loud']]);
});

test('a failed save says so until a save works, and can be tried at once', async () => {
  store.saveCard.mockRejectedValueOnce(new Error('disk full'));
  await show();
  await tap('Water');
  expect(screen.getByText('Water: not saved, try again')).toBeTruthy();
  expect(screen.queryByText(/saved at/)).toBeNull();
  await tap('Water');
  expect(screen.getByText('Water saved at 18:02')).toBeTruthy();
  expect(screen.queryByText(/not saved/)).toBeNull();
});

test('shows the last saved card after a restart', async () => {
  store.lastCard.mockResolvedValue({ event: saved('snack', '07:15'), cancelled: false });
  await show();
  expect(screen.getByText('Hungry / Snack saved at 07:15')).toBeTruthy();
});

test('says when saved cards cannot be opened, and tries again', async () => {
  store.lastCard.mockRejectedValueOnce(new Error('locked')).mockResolvedValue({ event: saved('water'), cancelled: false });
  await show();
  expect(screen.getByText('Your saved cards could not be opened.')).toBeTruthy();
  await tap('Try again');
  expect(screen.getByText('Water saved at 18:02')).toBeTruthy();
});

test('marks the last card as a mistake and restores it', async () => {
  await show();
  expect(screen.queryByText('That was a mistake')).toBeNull();
  await tap('Water');
  await tap('That was a mistake: Water, 18:02');
  expect(store.setCancelled).toHaveBeenLastCalledWith('evt_water', true);
  expect(screen.getByText('Water, 18:02, marked as a mistake')).toBeTruthy();
  await tap('Restore: Water, 18:02');
  expect(store.setCancelled).toHaveBeenLastCalledWith('evt_water', false);
  expect(screen.getByText('Water saved at 18:02')).toBeTruthy();
});

test('a mistake that cannot be saved changes nothing', async () => {
  store.setCancelled.mockRejectedValue(new Error('disk full'));
  await show();
  await tap('Water');
  await tap('That was a mistake: Water, 18:02');
  expect(screen.getByText('That change was not saved, try again')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'That was a mistake: Water, 18:02' })).toBeTruthy();
});

describe('the pain check', () => {
  const title = 'Check for pain or illness first';

  test.each(cards.filter((c) => c.id !== 'hurt').map((c) => c.label))('does not open for %s', async (label) => {
    await show();
    await tap(label);
    expect(screen.queryByText(title)).toBeNull();
  });

  test('opens for Hurt after saving, every time, and one tap closes it', async () => {
    await show();
    for (let i = 0; i < 2; i += 1) {
      clock += 5000;
      await tap('Hurt / Uncomfortable');
      expect(screen.getByRole('header', { name: title })).toBeTruthy();
      expect(screen.getByText(/“Hurt” is saved/)).toBeTruthy();
      await tap('OK, I’ll check');
      expect(screen.queryByText(title)).toBeNull();
    }
  });

  test('still opens when saving failed, without saying it is saved', async () => {
    store.saveCard.mockRejectedValue(new Error('disk full'));
    await show();
    await tap('Hurt / Uncomfortable');
    expect(screen.getByText(title)).toBeTruthy();
    expect(screen.queryByText(/is saved/)).toBeNull();
    expect(screen.getByText(/“Hurt” was not saved/)).toBeTruthy();
  });
});
