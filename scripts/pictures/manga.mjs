// Draws the book spine for each project. Run after adding a project: node scripts/pictures/manga.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { c, fontFace } from '../../themes/manga.mjs';

const books = [
  ['dcd', 'dcd', 'Go'], ['gowinbridge', 'gowinbridge', 'Go'], ['realtime-fraud-engine', 'PayShield', 'Python'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch'], ['LyricFlow', 'LyricFlow', 'Python'], ['rag-invoice-processor', 'Invoice RAG', 'Python'],
];
const save = (name, svg) => writeFileSync(new URL(`../../assets/${name}`, import.meta.url), svg + '\n');

mkdirSync(new URL('../../assets/books', import.meta.url), { recursive: true });
const looks = [[c.ink, c.paper], [c.paper, c.ink], [c.spot, c.ink]];
books.forEach(([repo, name, tool], i) => {
  const [cover, text] = looks[i % 3], top = [0, 26, 10, 34, 16, 4][i], h = 420 - top;
  const art = [
    `<path d="M75 ${top + 34}l8 17 19-3-12 15 12 15-19-3-8 17-8-17-19 3 12-15-12-15 19 3z" fill="${c.spot}" stroke="${text}" stroke-width="3"/>`,
    `<circle cx="75" cy="${top + 63}" r="26" fill="url(#t)" stroke="${text}" stroke-width="4"/>`,
    `<path d="M48 ${top + 86}l27-50 27 50z" fill="${c.paper}" stroke="${text}" stroke-width="4" stroke-linejoin="round"/>`,
  ][i % 3];
  save(`books/${repo}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 420"><style>${fontFace}</style><defs><pattern id="t" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4" cy="4" r="2.4" fill="${c.ink}"/></pattern></defs>
<rect x="4" y="${top + 3}" width="142" height="${h - 6}" rx="4" fill="${cover}" stroke="${c.ink}" stroke-width="5"/><path d="M4 ${top + 20}h142M4 372h142" stroke="${text}" stroke-width="3"/>${art}
<text class="big" transform="translate(${90} 356) rotate(-90)" font-size="${name.length > 10 ? 27 : name.length > 9 ? 29 : 34}" style="fill:${text}">${name}</text><text x="75" y="401" text-anchor="middle" font-size="22" style="fill:${text}">${tool}</text></svg>`);
});
