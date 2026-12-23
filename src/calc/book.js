import { bookById, helps, people } from '../books';
import { hair, objectColors, people as figures, scenes, skin } from '../scenes';
import { pictures } from '../symbols';

export const maxPages = 10;
export const maxText = 80;

const numbered = (pages) => pages.map(([picture, text], i) => ({ id: i + 1, picture, text }));

export function draftBook(plan, who, help) {
  const pages = bookById[plan].pages.map((page) => (page === 'who' ? people[who].page : page === 'help' ? helps[help].page : page));
  return { plan, own: false, checked: false, pages: numbered(pages) };
}

export function emptyBook(plan) {
  return { plan, own: true, checked: false, pages: numbered(Array.from({ length: maxPages }, (_, i) => [i === maxPages - 1 ? 'house' : 'me', ''])) };
}

export const isFilled = (book) => book.pages.length > 0 && book.pages.every((page) => page.text.trim());
export const canUse = (book) => book.checked && isFilled(book);

export function bookPages(book) {
  const { title, cover } = bookById[book.plan];
  return [
    { kind: 'cover', picture: cover, text: title },
    ...book.pages.map(({ picture, text }, i) => ({ kind: 'page', number: i + 1, picture, text })),
    { kind: 'back', picture: cover, text: '' },
  ];
}

// Two pages on each side of three sheets. Printed on both sides and folded, they read in order.
export function printOrder(book) {
  const all = bookPages(book);
  const back = all.pop();
  while (all.length < maxPages + 1) all.push({ kind: 'blank' });
  all.push(back);
  return [0, 2, 4].flatMap((i) => [[all[11 - i], all[i]], [all[i + 1], all[10 - i]]]);
}

// Everything to draw for one picture, from back to front.
export function layers(picture) {
  return scenes[picture].flatMap(([shape, x, y, size]) => {
    const at = { x, y, scale: size / 48 };
    const figure = figures[shape];
    const parts = figure
      ? [
        { d: figure.body, fill: figure.bodyColor },
        { d: figure.top, fill: figure.topColor },
        { d: figure.stripes, fill: '#ffffff' },
        { d: figure.skin, fill: skin },
        { d: figure.hairAndEyes, fill: hair },
        { d: figure.smile, stroke: hair, width: figure.smileWidth },
      ]
      : [
        { d: pictures[shape].fill, fill: objectColors[shape] },
        { d: pictures[shape].cut, fill: pictures[picture].color },
        { d: pictures[shape].line, stroke: objectColors[shape], width: 4 },
      ];
    return parts.filter((part) => part.d).map((part) => ({ ...at, ...part }));
  });
}

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function drawing(picture) {
  const paths = layers(picture).map((l) => `<path transform="translate(${l.x} ${l.y}) scale(${l.scale})" d="${l.d}" ${l.fill ? `fill="${l.fill}"` : `fill="none" stroke="${l.stroke}" stroke-width="${l.width}" stroke-linecap="round"`}/>`);
  return `<svg viewBox="0 0 300 330"><rect x="-300" y="247.5" width="900" height="83" fill="${pictures[picture].ink}" opacity="0.14"/>${paths.join('')}</svg>`;
}

function pageHtml(page) {
  if (page.kind === 'blank') return '<div class="page"></div>';
  const { color, ink } = pictures[page.picture];
  const colors = `style="background:${color};color:${ink}"`;
  if (page.kind === 'cover') return `<div class="page"><div class="box cover" ${colors}><h1>${escape(page.text)}</h1><div class="art">${drawing(page.picture)}</div><div class="owner">This book belongs to<i></i></div></div></div>`;
  if (page.kind === 'back') return `<div class="page"><div class="box back" ${colors}>For grown-ups: read this together on a calm day, before it happens. Stop whenever they want to.</div></div>`;
  return `<div class="page"><div class="box" ${colors}><div class="art">${drawing(page.picture)}</div></div><p>${escape(page.text)}</p><small>${page.number}</small></div>`;
}

// Only for the printer. Sizes follow the width of the sheet, so every phone gives the same result.
export function bookHtml(book) {
  const sheets = printOrder(book).map((side) => `<div class="sheet">${side.map(pageHtml).join('')}</div>`);
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@page{size:A4 landscape;margin:0}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font-family:"Atkinson Hyperlegible Next",sans-serif;color:#2b3348}
.sheet{width:100%;aspect-ratio:297/209;container-type:inline-size;display:flex;overflow:hidden;break-after:page;break-inside:avoid}
.sheet:last-child{break-after:auto}
.page{width:50%;height:100%;padding:3.6cqw;display:flex;flex-direction:column}
.box{flex:1;min-height:0;border-radius:1cqw;overflow:hidden;display:flex;flex-direction:column}
.art{flex:1;min-height:0;display:flex}
svg{width:100%;height:100%;overflow:visible}
h1{margin:0;padding:2.4cqw 2.4cqw 0;font-size:4.6cqw;line-height:1.1}
p{margin:1.4cqw 0 0;min-height:6.6cqw;font-size:2.7cqw;line-height:1.2;font-weight:700}
small{text-align:center;font-size:1.4cqw;color:#545d73}
.owner{margin:1.4cqw;padding:1.2cqw 1.4cqw;border-radius:.6cqw;background:#fff;font-size:1.6cqw;font-weight:600}
.owner i{display:block;height:3cqw;border-bottom:.2cqw solid}
.back{padding:4cqw;align-items:center;justify-content:center;text-align:center;font-size:1.7cqw;font-weight:600}
</style></head><body>${sheets.join('')}</body></html>`;
}
