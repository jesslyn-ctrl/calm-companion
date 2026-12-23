// The order, words and colours match the printed cards. Keep both the same.
export const cards = [
  { id: 'break', label: 'Break / Quiet', color: '#a9c0ee', ink: '#1f3568' },
  { id: 'water', label: 'Water', color: '#c6ecf2', ink: '#164a55' },
  { id: 'snack', label: 'Hungry / Snack', color: '#c3e3bd', ink: '#22492a' },
  { id: 'too_loud', label: 'Too Loud', color: '#ffd8a3', ink: '#5f3a08' },
  { id: 'hurt', label: 'Hurt / Uncomfortable', color: '#f7b9b5', ink: '#6e1f22' },
  { id: 'help', label: 'Help / Hug', color: '#d9c5ef', ink: '#472a6b' },
];

export const cardById = Object.fromEntries(cards.map((card) => [card.id, card]));
