import { cardById } from './cards';

// The card pictures, on a 48 by 48 grid. The same shapes go on the printed cards.
// fill: in the text colour. cut: on top, in the background colour. line: 4 wide, with round ends.
export const symbols = {
  break: {
    fill: 'M13 21v-6a7 7 0 0 1 7-7h8a7 7 0 0 1 7 7v6a6 6 0 0 0-3 5v3H16v-3a6 6 0 0 0-3-5zM6 27a4 4 0 0 1 8 0v4h20v-4a4 4 0 0 1 8 0v9a3 3 0 0 1-3 3v3h-4v-3H13v3H9v-3a3 3 0 0 1-3-3z',
    cut: '',
    line: '',
  },
  water: {
    fill: 'M10 6h28l-3.4 36H13.4z',
    cut: 'M13.4 9h21.2l-.9 9c-3.200 2.500-6.500-1.500-9.700 0s-6.500 2.500-9.700 0z',
    line: '',
  },
  snack: {
    fill: 'M24 16c-4-4-15-3-15 8 0 10 6 18 11 18 2 0 2.500-1 4-1s2 1 4 1c5 0 11-8 11-18 0-11-11-12-15-8zM25 12c0-5 3-8 8-8 0 5-3 8-8 8z',
    cut: '',
    line: '',
  },
  too_loud: {
    fill: 'M5 17h8l12-10v34L13 31H5z',
    cut: '',
    line: 'M31 18a8 8 0 0 1 0 12M36 12a16 16 0 0 1 0 24',
  },
  hurt: {
    fill: 'M8.200 27.600L27.600 8.200a9 9 0 0 1 12.200 12.200L20.400 39.800a9 9 0 0 1-12.200-12.200z',
    cut: 'M14.500 21.300l1.300-1.300 12.200 12.200-1.300 1.300zM20 15.800l1.300-1.300 12.200 12.200-1.300 1.300zM22.600 20.500a1.400 1.400 0 1 0 2.800 0 1.400 1.400 0 1 0-2.800 0zM22.600 27.500a1.400 1.400 0 1 0 2.800 0 1.400 1.400 0 1 0-2.800 0zM19.100 24a1.400 1.400 0 1 0 2.800 0 1.400 1.400 0 1 0-2.800 0zM26.100 24a1.400 1.400 0 1 0 2.800 0 1.400 1.400 0 1 0-2.800 0z',
    line: '',
  },
  help: {
    fill: 'M24 42S6 32 6 19a9.500 9.500 0 0 1 18-4.300A9.500 9.500 0 0 1 42 19c0 13-18 23-18 23z',
    cut: '',
    line: '',
  },
};

// Pictures for the books. Three of them, and the plaster, are the card pictures.
export const pictures = {
  sofa: { name: 'Chair', color: cardById.break.color, ink: cardById.break.ink, ...symbols.break },
  apple: { name: 'Apple', color: cardById.snack.color, ink: cardById.snack.ink, ...symbols.snack },
  heart: { name: 'Heart', color: cardById.help.color, ink: cardById.help.ink, ...symbols.help },
  car: {
    name: 'Car',
    color: '#cfdcf5',
    ink: '#243b5e',
    fill: 'M5 27a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v10H5zM11 24l4-12h18l4 12zM8 36h7v6H8zM33 36h7v6h-7z',
    cut: 'M15.500 22l2.500-7h12l2.500 7zM9 30a2 2 0 1 0 4 0 2 2 0 1 0-4 0zM35 30a2 2 0 1 0 4 0 2 2 0 1 0-4 0z',
    line: '',
  },
  tooth: {
    name: 'Tooth',
    color: '#c6ecf2',
    ink: '#164a55',
    fill: 'M24 11c-4-4-15-4-15 6 0 6 3 8 4 14 1 7 2 11 5 11 4 0 2-12 6-12s2 12 6 12c3 0 4-4 5-11 1-6 4-8 4-14 0-10-11-10-15-6z',
    cut: '',
    line: '',
  },
  house: {
    name: 'House',
    color: '#c3e3bd',
    ink: '#22492a',
    fill: 'M24 6L4 23h5v19h30V23h5z',
    cut: 'M20 29h8v13h-8z',
    line: '',
  },
  scissors: {
    name: 'Scissors',
    color: '#ffd8a3',
    ink: '#5f3a08',
    fill: '',
    cut: '',
    line: 'M10 36a5 5 0 1 0 10 0 5 5 0 1 0-10 0zM28 36a5 5 0 1 0 10 0 5 5 0 1 0-10 0zM18 32L33 6M30 32L15 6',
  },
  cross: {
    name: 'Medical cross',
    color: '#f7b9b5',
    ink: '#6e1f22',
    fill: 'M18 6h12v12h12v12H30v12H18V30H6V18h12z',
    cut: '',
    line: '',
  },
  people: {
    name: 'People',
    color: '#d9c5ef',
    ink: '#472a6b',
    fill: 'M10 14a6 6 0 1 0 12 0 6 6 0 1 0-12 0zM26 14a6 6 0 1 0 12 0 6 6 0 1 0-12 0zM5 41c0-12 4-18 11-18 3 0 5 1 6.500 3-2 4-2.500 9-2.500 15zM23 41c0-12 3-18 9-18 7 0 11 6 11 18z',
    cut: '',
    line: '',
  },
  pin: {
    name: 'Place',
    color: '#c3e3bd',
    ink: '#22492a',
    fill: 'M24 44S9 30 9 19a15 15 0 0 1 30 0c0 11-15 25-15 25z',
    cut: 'M18 19a6 6 0 1 0 12 0 6 6 0 1 0-12 0z',
    line: '',
  },
  bulb: {
    name: 'Light',
    color: '#ffd8a3',
    ink: '#5f3a08',
    fill: 'M24 5a14 14 0 0 0-8 25.500V34h16v-3.500A14 14 0 0 0 24 5zM17 36h14v3H17zM20 41h8v3h-8z',
    cut: '',
    line: '',
  },
  torch: {
    name: 'Torch',
    color: '#cfdcf5',
    ink: '#243b5e',
    fill: 'M19 23h10v21H19zM13 11h22l-6 10H19z',
    cut: '',
    line: 'M24 3v2M10 5l1.500 1.500M38 5l-1.500 1.500',
  },
  headphones: {
    name: 'Headphones',
    color: '#c6ecf2',
    ink: '#164a55',
    fill: 'M6 27h8v14H9a3 3 0 0 1-3-3zM34 27h8v11a3 3 0 0 1-3 3h-5z',
    cut: '',
    line: 'M9 29v-5a15 15 0 0 1 30 0v5',
  },
  me: {
    name: 'Me',
    color: '#ffd8a3',
    ink: '#5f3a08',
    fill: 'M17 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0zM15 19h18a4 4 0 0 1 4 4v11h-4v10h-7v-8h-4v8h-7V34h-4V23a4 4 0 0 1 4-4z',
    cut: 'M15 23.500h18V27H15zM15 30h18v2.500H15z',
    line: '',
  },
  adult: {
    name: 'Grown-up',
    color: '#d9c5ef',
    ink: '#472a6b',
    fill: 'M17 8a7 7 0 1 0 14 0 7 7 0 1 0-14 0zM16 17h16a5 5 0 0 1 5 5v13h-4v11h-7V35h-4v11h-7V35h-4V22a5 5 0 0 1 5-5z',
    cut: '',
    line: '',
  },
  door: {
    name: 'Door',
    color: '#cfdcf5',
    ink: '#243b5e',
    fill: 'M11 4h26v40H11z',
    cut: 'M28.500 24a2 2 0 1 0 4 0 2 2 0 1 0-4 0zM16 9h16v9H16z',
    line: '',
  },
  clock: {
    name: 'Clock',
    color: '#c3e3bd',
    ink: '#22492a',
    fill: 'M5 24a19 19 0 1 0 38 0 19 19 0 1 0-38 0z',
    cut: 'M22 11h4v12l8 5-2 3.400-10-6z',
    line: '',
  },
  star: {
    name: 'Star',
    color: '#ffd8a3',
    ink: '#5f3a08',
    fill: 'M24 4l6 13 14 1.700-10.400 9.600L36.500 42 24 35l-12.500 7 2.900-13.700L4 18.700 18 17z',
    cut: '',
    line: '',
  },
  plaster: { name: 'Plaster', color: cardById.hurt.color, ink: cardById.hurt.ink, ...symbols.hurt },
};

// On a 24 by 24 grid. The shape is filled in when its tab is open.
export const tabShapes = {
  cards: { shape: 'M3 8h11v13H3z', detail: 'M8 4.500V3h13v14h-3.500' },
  stories: { shape: 'M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z', detail: 'M12 8v10' },
  recent: { shape: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0z', detail: 'M12 7v5l3.500 2' },
  summary: { shape: 'M3 13h4v8H3zM10 3h4v18h-4zM17 9h4v12h-4z', detail: '' },
};
