import design from '../docs/design/sample-books.json';
import scenesDesign from '../docs/design/scenes.json';
import { books, helps, people } from '../src/books';
import { bookHtml, bookPages, canUse, draftBook, emptyBook, layers, printOrder } from '../src/calc/book';
import { scenes } from '../src/scenes';
import { pictures } from '../src/symbols';

test('every choice gives ten short pages with known pictures', () => {
  let count = 0;
  for (const { id } of books) for (const who of Object.keys(people)) for (const help of Object.keys(helps)) {
    const book = draftBook(id, who, help);
    count += 1;
    expect(book.pages).toHaveLength(10);
    expect(book.checked).toBe(false);
    for (const page of book.pages) {
      expect(page.text.length).toBeGreaterThan(0);
      expect(page.text.length).toBeLessThanOrEqual(80);
      expect(pictures[page.picture]).toBeTruthy();
    }
  }
  expect(count).toBe(72);
});

test('the books and scenes match the agreed design', () => {
  expect(books.map((b) => b.title)).toEqual(design.books.map((b) => b.title));
  expect(scenes).toEqual(scenesDesign.scenes);
});

test('every picture can be drawn', () => {
  for (const id of Object.keys(pictures)) {
    const drawn = layers(id);
    expect(drawn.length).toBeGreaterThan(0);
    for (const layer of drawn) expect(layer.d && (layer.fill || layer.stroke)).toBeTruthy();
  }
});

test('a book can be used only when it is checked and every page has words', () => {
  const book = draftBook('dentist', 'mum', 'snack');
  expect(canUse(book)).toBe(false);
  expect(canUse({ ...book, checked: true })).toBe(true);
  expect(canUse({ ...book, checked: true, pages: [] })).toBe(false);
  expect(canUse({ ...book, checked: true, pages: [{ ...book.pages[0], text: '  ' }] })).toBe(false);
  expect(emptyBook('dentist').pages.every((p) => p.text === '')).toBe(true);
});

test('has a front cover, the pages and a back cover', () => {
  const pages = bookPages(draftBook('dentist', 'mum', 'snack'));
  expect(pages.map((p) => p.kind)).toEqual(['cover', ...Array(10).fill('page'), 'back']);
  expect(pages[0].text).toBe('Going to the dentist');
  expect(pages[10].number).toBe(10);
});

const numbers = (book) => printOrder(book).map((side) => side.map((p) => p.number ?? p.kind));

test('prints in folding order', () => {
  expect(numbers(draftBook('dentist', 'mum', 'snack'))).toEqual([
    ['back', 'cover'], [1, 10], [9, 2], [3, 8], [7, 4], [5, 6],
  ]);
});

test('a shorter book keeps blank pages, so folding still works', () => {
  const book = draftBook('dentist', 'mum', 'snack');
  expect(numbers({ ...book, pages: book.pages.slice(0, 4) })).toEqual([
    ['back', 'cover'], [1, 'blank'], ['blank', 2], [3, 'blank'], ['blank', 4], ['blank', 'blank'],
  ]);
});

test('words are safe inside the printed page', () => {
  const book = draftBook('dentist', 'mum', 'snack');
  book.pages[0].text = '<img src=x> & "more"';
  const html = bookHtml(book);
  expect(html).not.toContain('<img');
  expect(html).toContain('&lt;img src=x&gt; &amp; &quot;more&quot;');
  expect(html.match(/class="sheet"/g)).toHaveLength(6);
});
