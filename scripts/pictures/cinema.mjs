// Draws the film poster for each project. Run after adding a project: node scripts/pictures/cinema.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { c, latin, lettering, rays } from '../../themes/cinema.mjs';

// Repo, title, what it is built with, and a picture of what it does on a 200 by 200 square.
const films = [
  ['dcd', 'dcd', 'Go', '<path d="M100 40l56 26-56 26-56-26z"/><path d="M44 96l56 26 56-26M44 126l56 26 56-26" class="line"/>'],
  ['gowinbridge', 'gowinbridge', 'Go', '<path d="M44 146V66M156 146V66M28 126H172" class="line"/><path d="M44 72Q100 146 156 72M72 104v20M100 116v8M128 104v20" class="line thin"/>'],
  ['realtime-fraud-engine', 'PayShield', 'Python', '<path d="M30 98Q100 30 170 98Q100 166 30 98z" class="line"/><circle cx="100" cy="98" r="24"/>'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch', '<circle cx="100" cy="100" r="30"/><ellipse cx="100" cy="100" rx="76" ry="27" class="line thin" transform="rotate(-28 100 100)"/><circle cx="163" cy="58" r="11"/>'],
  ['LyricFlow', 'LyricFlow', 'Python', '<path d="M76 144V58l66-15v86" class="line"/><ellipse cx="61" cy="146" rx="19" ry="14"/><ellipse cx="127" cy="131" rx="19" ry="14"/>'],
  ['rag-invoice-processor', 'Invoice RAG', 'Python', '<path d="M58 32h84v122l-14-11-14 11-14-11-14 11-14-11-14 11z" class="line"/><path d="M78 62h44M78 86h44M78 110h28" class="line thin"/>'],
];
const looks = [[c.pink, c.orange, c.gold], [c.teal, '#0c7f86', c.cream], [c.orange, c.gold, c.night], [c.plum, c.pink, c.gold], [c.gold, '#ffb01f', c.pink], ['#1f58b0', c.teal, c.cream]];

mkdirSync(new URL('../../assets/posters', import.meta.url), { recursive: true });
films.forEach(([repo, name, tool, art], i) => {
  const [field, ray, mark] = looks[i];
  writeFileSync(new URL(`../../assets/posters/${repo}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><style>${latin}.line{fill:none;stroke:${mark};stroke-width:12;stroke-linejoin:round;stroke-linecap:round}.thin{stroke-width:8}</style>
<rect x="4" y="4" width="192" height="292" fill="${c.cream}"/><svg x="11" y="11" width="178" height="278" viewBox="11 11 178 278"><rect width="200" height="300" fill="${field}"/><path d="${rays(100, 108, 280, 16)}" fill="${ray}"/><g transform="translate(9 14) scale(.91)" fill="${mark}">${art}</g>
<path d="M0 252L200 242V300H0z" fill="${c.night}"/></svg>
<g transform="rotate(-5 100 220)">${lettering(name, 100, 224, name.length > 9 ? 27 : name.length > 8 ? 31 : 62, { fill: c.cream, edge: c.night, depth: 4, anchor: 'middle' })}</g>
<text x="100" y="280" text-anchor="middle" font-size="22" style="fill:${c.cream}">${tool}</text></svg>\n`);
});
