import design from '../docs/design/symbols.json';
import { cards } from '../src/cards';
import { symbols } from '../src/symbols';
import { colors } from '../src/theme';

const light = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [light(a), light(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

test.each(cards.map((c) => [c.label, c]))('%s is easy to read and has a picture', (_, card) => {
  expect(contrast(card.color, card.ink)).toBeGreaterThanOrEqual(4.5);
  expect(symbols[card.id].fill).toBeTruthy();
});

test('the pictures match the agreed design', () => expect(symbols).toEqual(design.cards));

test('text on the page is easy to read', () => {
  for (const color of [colors.text, colors.quiet, colors.link]) expect(contrast(colors.page, color)).toBeGreaterThanOrEqual(4.5);
});
