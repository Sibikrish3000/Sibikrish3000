// Draws the title screen, one level for each project, and the items. Run after changing a project: node scripts/pictures/skypost.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f } from '../../lib/svg.mjs';
import { box, c, ell, island, open, pip, poly, r, stars, weave } from '../../themes/skypost.mjs';

const dir = new URL('../../assets/skypost/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const cloud = (x, y, s = 8) => `<g transform="translate(${x} ${y})" opacity=".55">${weave([ell(8, 7, 6, 4, c.cream), ell(15, 5, 6, 5, c.cream), ell(22, 7, 5, 4, c.cream), r(2, 7, 25, 3, c.cream)], 28, 10, s)}</g>`;
// A dotted route on the map, from one point to another.
const route = (x0, y0, x1, y1, n) => `<path d="${Array.from({ length: n }, (_, i) => { const t = n > 1 ? i / (n - 1) : 0, e = t * t * (3 - 2 * t); return `M${Math.round((x0 + (x1 - x0) * e) / 4) * 4 - 4} ${Math.round((y0 + (y1 - y0) * t) / 4) * 4}h8v8h-8z`; }).join('')}" fill="${c.cream}"/>`;

function title() {
  const H = 640;
  const post = weave([...island(33, 34, 30, 17), r(8, 15, 24, 19, c.cream), r(8, 15, 3, 19, '#e3cfa8'), poly([[4, 16], [20, 3], [36, 16]], c.red), poly([[20, 3], [36, 16], [30, 16], [20, 7]], '#b7304d'), r(17, 23, 7, 11, c.soil), r(22, 28, 1, 1, c.gold), r(11, 20, 5, 5, c.sky), r(13, 20, 1, 5, c.ink), r(26, 20, 5, 5, c.sky), r(28, 20, 1, 5, c.ink), r(27, 4, 4, 7, c.soil), r(55, 24, 2, 10, c.soil), r(51, 17, 10, 7, c.teal), r(51, 17, 10, 1, '#7fe0d6'), r(53, 20, 6, 1, c.ink), r(61, 15, 1, 5, c.red), r(61, 15, 3, 2, c.red), ...pip(42, 34)], 66, 52, 6);
  const plane = weave([poly([[0, 5], [17, 0], [9, 11], [6, 7]], c.cream), poly([[17, 0], [6, 7], [7, 12], [9, 9]], '#cdb9d8')], 18, 13, 6);
  return `${open(H, 0, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `.plane{animation:plane 14s linear infinite}
@keyframes plane{from{transform:translate(-160px,60px)}to{transform:translate(1000px,-70px)}}`)}${stars(360, 60, 3)}
<g transform="translate(776 52)">${weave([ell(8, 8, 8, 8, c.cream), ell(5, 6, 1.6, 1.6, '#e3cfa8'), ell(10, 11, 2.2, 2.2, '#e3cfa8')], 16, 16, 8)}</g>${cloud(700, 236, 7)}${cloud(330, 540, 6)}<g transform="translate(0 330)"><g class="plane">${plane}</g></g>
<g fill="${c.ink}"><text x="44" y="144" font-size="169">Sibi</text><text x="46" y="234" font-size="116">Krishnamoorthy</text></g><text x="36" y="136" font-size="169" fill="${c.gold}">Sibi</text><text x="38" y="226" font-size="116" fill="${c.cream}">Krishnamoorthy</text>
<g class="float"><g transform="translate(530 306)">${post}</g></g>${box(24, 284, 488, 216)}<g fill="${c.ink}"><text x="56" y="338" font-size="41">Applied AI and</text><text x="56" y="374" font-size="41">backend engineer</text><text x="56" y="424" font-size="36" fill="#a8324a">I build AI systems and the</text><text x="56" y="458" font-size="36" fill="#a8324a">backends that keep them fast.</text></g>
<text class="wait" x="56" y="556" font-size="42" fill="${c.cream}">Scroll to start</text>${route(700, 590, 480, 628, 8)}</svg>`;
}

// Every level is drawn on a grid of 46 by 44, with its ground at y = 31. Parts that move are woven on their own.
const g = (shapes, cls = '', style = '') => `<g${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''}>${weave(shapes, 46, 44, 8)}</g>`;
const land = island(23, 31, 20, 12);
const jelly = (y, w, fill, light) => [r(28 - w, y - 5, w * 2, 6, fill), r(29 - w, y - 6, w * 2 - 2, 1, fill), r(30 - w, y - 5, 3, 1, light), r(25, y - 3, 1, 2, c.ink), r(30, y - 3, 1, 2, c.ink), r(27, y - 2, 2, 1, c.ink)];
const stack = g([...land, ...pip(8, 31), ...jelly(30, 11, c.teal, '#a5f0e6'), ...jelly(23, 10, c.leaf, '#c6f0a5'), ...jelly(9, 8, c.plum, '#e0c6f5')]) + g(jelly(16, 9, c.red, '#ffc0c5'), 'slip');
const door = (x, fill, light) => [r(x - 6, 14, 12, 17, c.ink), ell(x, 14, 6, 5, c.ink), r(x - 4, 14, 8, 17, fill), ell(x, 14, 4, 3.4, fill), r(x - 4, 27, 8, 4, light)];
const doors = g([...land, ...door(9, '#3a7be0', '#8fc0ff'), ...door(37, '#1c6b4f', '#7ff0a8'), r(6, 17, 3, 3, c.cream), r(10, 17, 3, 3, c.cream), r(6, 21, 3, 3, c.cream), r(10, 21, 3, 3, c.cream), r(34, 17, 1, 1, c.cream), r(35, 18, 1, 1, c.cream), r(36, 19, 1, 1, c.cream), r(35, 20, 1, 1, c.cream), r(34, 21, 1, 1, c.cream), r(37, 23, 3, 1, c.cream), ...pip(23, 31)]) + g([r(19, 4, 9, 6, c.cream), r(19, 4, 1, 1, c.red), r(20, 5, 1, 1, c.red), r(21, 6, 1, 1, c.red), r(22, 7, 3, 1, c.red), r(25, 6, 1, 1, c.red), r(26, 5, 1, 1, c.red), r(27, 4, 1, 1, c.red)], 'mail');
const crab = g([...land, ell(25, 23, 11, 7.5, c.red), r(17, 29, 2, 2, '#b7304d'), r(22, 29, 2, 2, '#b7304d'), r(27, 29, 2, 2, '#b7304d'), r(32, 29, 2, 2, '#b7304d'), r(20, 11, 1, 6, c.red), r(29, 11, 1, 6, c.red), ell(20.5, 10, 2.5, 2.5, c.cream), ell(29.5, 10, 2.5, 2.5, c.cream), r(20, 9, 1, 2, c.ink), r(29, 9, 1, 2, c.ink), r(22, 21, 6, 1, c.ink), r(21, 20, 1, 1, c.ink), r(28, 20, 1, 1, c.ink), r(35, 16, 2, 6, c.red), ell(38, 13, 4.5, 4.5, c.red), poly([[37, 8], [40.2, 8], [38.5, 14]], c.ink), ...[0, 1, 2].map((i) => r(36 + i * 3, 27, 2, 3, c.gold))]) + g([poly([[3, 12], [10, 10], [17, 12], [17, 23], [10, 30], [3, 23]], c.ink), poly([[4, 13], [10, 11], [16, 13], [16, 22.5], [10, 28.6], [4, 22.5]], c.gold), poly([[5.6, 14], [10, 12.6], [14.4, 14], [14.4, 22], [10, 26.6], [5.6, 22]], c.teal), r(7, 19, 1, 1, c.cream), r(8, 20, 1, 1, c.cream), r(9, 21, 1, 1, c.cream), r(10, 20, 1, 1, c.cream), r(11, 19, 1, 1, c.cream), r(12, 18, 1, 1, c.cream)], 'guard');
const sat = (fill) => weave([r(0, 2, 5, 4, c.sky), r(2, 2, 1, 4, c.ink), r(10, 2, 5, 4, c.sky), r(12, 2, 1, 4, c.ink), r(5, 1, 5, 6, fill), r(7, 0, 1, 1, c.cream)], 15, 7, 5);
const dome = g([...land, r(15, 21, 22, 10, c.cream), r(15, 21, 22, 1, c.ink), r(23, 25, 5, 6, c.soil), r(17, 24, 3, 3, c.sky), r(31, 24, 3, 3, c.sky), ell(26, 21, 11, 9, c.plum), r(14, 21, 24, 1, c.ink), r(15, 22, 22, 9, c.cream), r(23, 25, 5, 6, c.soil), r(17, 24, 3, 3, c.sky), r(31, 24, 3, 3, c.sky), poly([[22, 19], [26, 20], [34, 7], [30, 5]], c.gold), poly([[30, 5], [34, 7], [35, 5], [31, 3]], c.ink), ...pip(9, 31)]) + `<g transform="translate(184 76)">${[[0, 9, c.red], [1, 13, c.gold]].map(([i, s, fill]) => `<g class="sat${i ? ' two' : ''}" style="animation-duration:${s}s"><g transform="translate(-37 -17)">${sat(fill)}</g></g>`).join('')}</g>`;
const shroom = (x, y, s, fill, light) => [r(x - s * 0.5, y - s * 1.3, s, s * 1.3, c.cream), ell(x, y - s * 1.3, s * 1.15, s * 0.95, fill), r(x - s * 1.2, y - s * 1.3, s * 2.4, 1, fill), r(x - s * 0.5, y - s * 1.3 + 1, s, s * 1.3 - 1, c.cream), ell(x - s * 0.45, y - s * 1.75, s * 0.22, s * 0.2, light), ell(x + s * 0.5, y - s * 1.65, s * 0.22, s * 0.2, light), r(x - 2, y - s * 0.95, 1, 2, c.ink), r(x + 1, y - s * 0.95, 1, 2, c.ink), r(x - 1, y - s * 0.95 + 3, 2, 2, c.red)];
const choir = g([...land, ...pip(6, 31)]) + [[17, 7, c.teal, 0], [29, 9, c.red, 1], [40, 6, c.plum, 2]].map(([x, s, fill, i]) => g(shroom(x, 31, s, fill, c.cream), 'sing', `transform-origin:${x * 8}px 248px;animation-delay:-${i * 0.4}s`)).join('') + [[8, 4, 9, c.gold], [19, 4, 14, c.cream], [35, 4, 8, c.gold], [12, 8, 7, c.cream], [34, 8, 11, c.cream]].map(([x, y, w, fill], i) => g([r(x, y, w, 2, fill)], 'word', `animation-delay:${f(i * 0.5)}s`)).join('');
const chest = g([...land, ...pip(38, 31), r(4, 18, 26, 13, c.ink), r(5, 21, 24, 9, '#c9743f'), r(5, 25, 24, 1, c.soil), r(8, 21, 2, 9, c.gold), r(24, 21, 2, 9, c.gold), r(5, 15, 24, 6, c.ink), ...[6, 10, 14, 18, 22, 26].map((x) => poly([[x, 22], [x + 3, 22], [x + 1.5, 18]], c.cream)), r(13, 20, 8, 3, c.red), r(13, 23, 8, 10, c.cream), r(13, 33, 11, 4, c.cream), ...[24, 26, 28, 30, 34].map((y, i) => r(14, y, i % 2 ? 4 : 6, 1, i === 3 ? c.red : c.teal))]) + g([r(4, 6, 26, 9, c.ink), r(5, 7, 24, 7, '#c9743f'), r(7, 5, 20, 2, c.ink), r(7, 6, 20, 1, '#e39a5c'), r(8, 7, 2, 7, c.gold), r(24, 7, 2, 7, c.gold), ell(13, 10, 2.5, 2.5, c.cream), ell(21, 10, 2.5, 2.5, c.cream), r(13, 9, 1, 2, c.ink), r(21, 9, 1, 2, c.ink), ...[6, 10, 14, 18, 22, 26].map((x) => poly([[x, 14], [x + 3, 14], [x + 1.5, 17.5]], c.cream))], 'lid');

const levels = [
  ['dcd', 'dcd', 'Go, BuildKit', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], stack, 'Pip meets a stack of jellies with a red one sliding out'],
  ['gowinbridge', 'gowinbridge', 'Go', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], doors, 'Pip sends a letter between two magic doors'],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], crab, 'A crab with a shield guards its coins'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], dome, 'Pip visits an observatory under two satellites'],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], choir, 'Three mushrooms sing to Pip'],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], chest, 'A hungry chest reads a long bill'],
];
levels.forEach(([repo, name, tools, words, art, seen], i) => {
  const H = 440, right = i % 2 === 0, mid = right ? 732 : 228;
  save(repo, `${open(H, 640 + i * 440, `${name}: ${words.join(' ')} ${seen}.`, `.slip{animation:slip 2.400s steps(4) infinite alternate}
@keyframes slip{from{transform:none}to{transform:translateX(32px)}}
.mail{animation:mail 4s steps(12) infinite alternate}
@keyframes mail{from{transform:translateX(-104px)}50%{transform:translateY(-16px)}to{transform:translateX(104px)}}
.guard{animation:guard 2s steps(3) infinite alternate}
@keyframes guard{to{transform:translate(8px,-12px)}}
.sat{offset-path:path('M-150 30A150 44 0 0 1 150-30A150 44 0 0 1-150 30');offset-rotate:0deg;animation:sat linear infinite}.two{offset-path:path('M150 30A150 44 0 0 0-150-30A150 44 0 0 0 150 30')}
@keyframes sat{to{offset-distance:100%}}
.sing{animation:sing .8s steps(3) infinite alternate}
@keyframes sing{to{transform:scaleY(.9)}}
.word{animation:word 4s steps(3) infinite both}
@keyframes word{0%,100%{opacity:0}30%,70%{opacity:1}}
.lid{animation:lid 1.600s steps(3) infinite alternate}
@keyframes lid{from{transform:none}to{transform:translateY(-14px)}}`)}${i < 3 ? stars(H, 26 - i * 7, 20 + i * 9) : ''}${cloud(right ? 800 : 12, 336, 5)}${route(480, 8, mid, 60, 7)}${route(mid, 388, 480, 428, 7)}
<g transform="translate(${mid - 184} 36)"><g class="float">${art}</g></g>${box(right ? 24 : 456, 40, 480, 352)}
<g transform="translate(${right ? 56 : 488} 0)" fill="${c.ink}"><text y="86" font-size="33" fill="#20776f">Level ${i + 1}</text><text y="140" font-size="69">${name}</text>${words.map((w, n) => `<text y="${190 + n * 38}" font-size="42">${w}</text>`).join('')}<text y="${196 + words.length * 38}" font-size="36" fill="#a8324a">${tools}</text></g><path class="wait" d="M${right ? 456 : 888} 352h24v8h-8v8h-8v-8h-8z" fill="${c.ink}"/></svg>`);
});
save('title', title());

// Four item slots, one for each way to reach me.
const items = [
  ['Website', [ell(8, 8, 7, 7, c.sky), ell(6, 6, 3, 2.4, c.leaf), ell(11, 10, 2.4, 3, c.leaf), r(3, 10, 3, 2, c.leaf)]],
  ['LinkedIn', [r(1, 3, 14, 10, c.ink), r(2, 4, 12, 8, c.cream), ...[0, 1, 2, 3, 4].flatMap((i) => [r(2 + i, 4 + i, 1, 1, c.red), r(13 - i, 4 + i, 1, 1, c.red)]), r(7, 9, 2, 1, c.red)]],
  ['Instagram', [r(1, 4, 14, 10, c.ink), r(5, 2, 6, 2, c.ink), r(2, 5, 12, 8, c.plum), ell(8, 9, 3.6, 3.6, c.cream), ell(8, 9, 2.2, 2.2, c.ink), r(12, 6, 1, 1, c.gold)]],
  ['Coffee', [r(2, 6, 10, 8, c.red), r(12, 7, 3, 1, c.red), r(14, 8, 1, 3, c.red), r(12, 11, 3, 1, c.red), r(3, 6, 8, 1, c.soil), r(4, 1, 1, 3, c.ink), r(7, 2, 1, 3, c.ink), r(10, 1, 1, 3, c.ink)]],
];
items.forEach(([name, shapes], i) => save(name.toLowerCase(), `${open(240, 3760, name, `.bob{animation:bob 2s steps(4) infinite alternate;animation-delay:-${f(i * 0.5)}s}
@keyframes bob{to{transform:translateY(-10px)}}`, '', 240)}${box(16, 8, 208, 216)}<g transform="translate(64 44)"><g class="bob">${weave(shapes, 16, 16, 7)}</g></g><text x="120" y="194" text-anchor="middle" font-size="41" fill="${c.ink}">${name}</text></svg>`));
