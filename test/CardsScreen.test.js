import { render, screen } from '@testing-library/react-native';
import useWindowDimensions from 'react-native/Libraries/Utilities/useWindowDimensions';
import { cards } from '../src/cards';
import { CardsScreen } from '../src/CardsScreen';

jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({ __esModule: true, default: jest.fn() }));

test.each([
  ['an upright phone', 390, 844, 3],
  ['a sideways phone', 844, 390, 2],
  ['an upright tablet', 820, 1180, 2],
  ['a sideways tablet', 1180, 820, 2],
  ['a narrow split screen', 375, 1180, 3],
])('shows every card on %s', async (_, width, height, rows) => {
  useWindowDimensions.mockReturnValue({ width, height, scale: 2, fontScale: 1 });
  await render(<CardsScreen />);
  expect(screen.getAllByRole('button')).toHaveLength(cards.length);
  for (const card of cards) expect(screen.getByRole('button', { name: card.label })).toBeTruthy();
  expect(screen.getAllByTestId('row')).toHaveLength(rows);
});
