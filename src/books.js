// The built-in books. A page is [picture, sentence]. 'who' and 'help' take the caregiver's choice.
// They are first drafts: a caregiver checks every page before a book is used.
export const people = {
  mum: { label: 'Mum', page: ['adult', 'Mum stays with me.'] },
  dad: { label: 'Dad', page: ['adult', 'Dad stays with me.'] },
  sibling: { label: 'Sibling', page: ['adult', 'My family stays with me.'] },
  carer: { label: 'Carer', page: ['adult', 'My carer stays with me.'] },
};

export const helps = {
  headphones: { label: 'Headphones', page: ['headphones', 'I can wear my headphones.'] },
  snack: { label: 'Snack', page: ['apple', 'I can have a snack.'] },
  hug: { label: 'A hug', page: ['heart', 'I can ask for a hug.'] },
};

export const books = [
  {
    id: 'dentist', label: 'Dentist', title: 'Going to the dentist', cover: 'tooth',
    pages: [
      ['car', 'We are going to the dentist.'],
      'who',
      ['door', 'We open the door and go in.'],
      ['clock', 'We sit and wait.'],
      'help',
      ['sofa', 'I sit in the big chair.'],
      ['bulb', 'There is a bright light.'],
      ['tooth', 'The dentist looks at my teeth.'],
      ['star', 'The dentist is finished.'],
      ['house', 'We go home.'],
    ],
  },
  {
    id: 'haircut', label: 'Haircut', title: 'Getting a haircut', cover: 'scissors',
    pages: [
      ['car', 'We are going to get my hair cut.'],
      'who',
      ['door', 'We open the door and go in.'],
      ['clock', 'We sit and wait.'],
      'help',
      ['sofa', 'I sit in the chair.'],
      ['scissors', 'The scissors cut my hair.'],
      ['clock', 'It takes a little while.'],
      ['star', 'My haircut is finished.'],
      ['house', 'We go home.'],
    ],
  },
  {
    id: 'doctor', label: 'Doctor', title: 'Going to the doctor', cover: 'cross',
    pages: [
      ['car', 'We are going to the doctor.'],
      'who',
      ['door', 'We open the door and go in.'],
      ['clock', 'We sit and wait.'],
      'help',
      ['cross', 'The doctor says hello.'],
      ['cross', 'The doctor checks my body.'],
      ['plaster', 'I can show where it hurts.'],
      ['star', 'The doctor is finished.'],
      ['house', 'We go home.'],
    ],
  },
  {
    id: 'visitors', label: 'Visitors', title: 'Visitors are coming', cover: 'people',
    pages: [
      ['people', 'Visitors are coming to our home.'],
      'who',
      ['door', 'They come in the door.'],
      ['people', 'They say hello.'],
      ['me', 'I can wave if I want to.'],
      'help',
      ['people', 'They sit and talk.'],
      ['sofa', 'I can go to my quiet room.'],
      ['door', 'The visitors go home.'],
      ['house', 'Our home is quiet again.'],
    ],
  },
  {
    id: 'place', label: 'New place', title: 'Going somewhere new', cover: 'pin',
    pages: [
      ['pin', 'We are going somewhere new.'],
      'who',
      ['car', 'We go in the car.'],
      ['clock', 'It takes a little while.'],
      ['pin', 'Now we are here.'],
      ['door', 'We open the door and go in.'],
      ['me', 'It looks different to home.'],
      'help',
      ['sofa', 'I can ask for a break.'],
      ['house', 'We go home.'],
    ],
  },
  {
    id: 'power', label: 'Power cut', title: 'When the lights go off', cover: 'bulb',
    pages: [
      ['bulb', 'Sometimes the lights go off.'],
      'who',
      ['me', 'It is dark for a while.'],
      ['torch', 'We use a torch.'],
      ['sofa', 'We sit together.'],
      'help',
      ['clock', 'We wait.'],
      ['bulb', 'The lights come back on.'],
      ['star', 'The power cut is finished.'],
      ['house', 'Our home is the same as before.'],
    ],
  },
];

export const bookById = Object.fromEntries(books.map((book) => [book.id, book]));
