// Draws the surface, one scene for each project and the chests. Run after changing a project: node scripts/pictures/blocks.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { c, ell, mobs, open, panel, r, rock, sprite, weave } from '../../themes/blocks.mjs';

const dir = new URL('../../assets/blocks/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');

function title() {
  const H = 640;
  const cloud = (x, y) => `<path d="M${x} ${y}h80v-24h64v24h48v32h-192z" fill="#fff" opacity=".9"/>`;
  const tree = weave([r(6, 9, 4, 11, '#6b4a2a'), r(1, 2, 14, 7, '#3f8f34'), r(3, 0, 10, 4, '#4fa83d'), r(4, 3, 2, 2, '#68c452'), r(10, 5, 2, 2, '#68c452')], 16, 20, 12);
  return `${open(H, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', '', `<rect width="960" height="560" fill="#79c2ff"/>`)}
<path d="M816 48h80v80h-80z" fill="#fff4a8"/>${cloud(560, 90)}${cloud(40, 290)}
<g transform="translate(776 320)">${tree}</g><g transform="translate(560 320)"><g class="bob">${sprite('steve', 7.5)}</g></g><g transform="translate(690 368)">${sprite('creeper', 6)}</g>
<g transform="translate(0 560)">${rock(80, 560)}<path d="M0 0h960v20H0z" fill="#5aa83c"/><path d="${Array.from({ length: 48 }, (_, i) => `M${i * 20} 20h10v${8 + (i % 3) * 6}h-10z`).join('')}" fill="#4d9133"/></g>
<g stroke="${c.ink}" stroke-width="12" paint-order="stroke"><text x="44" y="138" font-size="176" fill="#fff">Sibi</text><text x="46" y="246" font-size="126" fill="#ffd94a">Krishnamoorthy</text></g>
${panel(28, 296, 460, 214)}<text x="60" y="354" font-size="42" fill="${c.text}">Applied AI and</text><text x="60" y="394" font-size="42" fill="${c.text}">backend engineer</text><text x="60" y="446" font-size="34" fill="${c.red}">I build AI systems and the</text><text x="60" y="480" font-size="34" fill="${c.red}">backends that keep them fast.</text>
<text x="510" y="316" font-size="38" fill="#143d66">Dig down to start</text></svg>`;
}

// Scenes are drawn on a grid of 36 by 36 with the floor at y = 32.
const g = (shapes, cls = '', style = '') => `<g${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''}>${weave(shapes, 36, 36, 9)}</g>`;
const mob = (name, x, y, k = 1) => mobs[name].map(([inside, color]) => [(px, py) => inside((px - x) / k, (py - y) / k), color]);
const floor = [r(0, 32, 36, 4, '#5f5f5f'), ...Array.from({ length: 9 }, (_, i) => r(i * 4, 32, 2, 2, '#8a8a8a'))];
const block = (x, y, fill, top) => [r(x, y, 8, 8, c.ink), r(x + 0.5, y + 0.5, 7, 7, fill), r(x + 0.5, y + 0.5, 7, 2, top)];
const cache = g([...floor, ...mob('creeper', 2, 0), ...block(22, 24, c.dirt, '#5aa83c'), ...block(22, 16, '#c7ad6e', '#dcc68a'), ...block(22, 0, '#8a8a8a', '#a5a5a5')]) + g(block(22, 8, '#c0392b', '#e0584a'), 'slip');
const portal = g([...floor, r(8, 4, 20, 28, '#1a1028'), r(11, 8, 14, 20, '#7b2fd1'), ...[[13, 10], [19, 13], [15, 18], [21, 22], [12, 24], [22, 9]].map(([x, y]) => r(x, y, 2, 2, '#c58cff')), ...mob('steve', 1, 16, 0.5), r(29, 24, 6, 8, '#12402b'), r(30, 25, 4, 1, '#7ff0a8'), r(30, 27, 2, 1, '#7ff0a8')]) + g([r(15, 14, 2, 2, '#f0d6ff'), r(20, 20, 2, 2, '#f0d6ff'), r(13, 22, 1, 1, '#f0d6ff')], 'wink');
const guard = g([...floor, ...mob('golem', 16, 0), ...block(1, 24, '#d8b13a', '#f5d35a'), r(3, 27, 4, 3, '#f5d35a')]) + g([r(2, 10, 8, 8, c.ink), r(3, 11, 6, 6, '#f5f0e0'), r(4, 12, 1, 1, c.red), r(5, 13, 1, 1, c.red), r(6, 14, 1, 1, c.red), r(7, 15, 1, 1, c.red), r(7, 12, 1, 1, c.red), r(6, 13, 1, 1, c.red), r(4, 15, 1, 1, c.red)], 'bob');
const sat = (fill) => [r(0, 1, 4, 3, '#8fd6f2'), r(8, 1, 4, 3, '#8fd6f2'), r(4, 0, 4, 5, fill)];
const watch = g([...floor, ...mob('enderman', 0, 0), r(13, 14, 5, 3, '#d8b13a'), r(18, 13, 3, 5, '#5f5f5f')]) + g(sat('#e0584a').map(([inside, color]) => [(x, y) => inside(x - 23, y - 1), color]), 'left') + g(sat('#f5d35a').map(([inside, color]) => [(x, y) => inside(x - 21, y - 22), color]), 'right');
const noteBlock = (x) => [...block(x, 24, '#6b4430', '#8a5a40'), r(x + 3, 27, 1, 3, c.ink), r(x + 4, 27, 2, 1, c.ink), r(x + 2, 29, 2, 1, c.ink)];
const parrot = [ell(18, 15, 6, 8, '#d23b2e'), ell(18, 8, 5, 5, '#d23b2e'), ell(14, 17, 3, 6, '#2d6fd1'), ell(22, 17, 3, 6, '#2d6fd1'), r(16, 7, 2, 2, c.light), r(17, 7.6, 1, 1, c.ink), r(20, 8, 3, 3, '#5f5f5f'), r(17, 22, 1.4, 2, '#5f5f5f'), r(20, 22, 1.4, 2, '#5f5f5f'), r(15, 22, 3, 6, '#f5d35a')];
const song = g([...floor, ...noteBlock(6), ...noteBlock(14), ...noteBlock(22)]) + g(parrot, 'bob') + [[2, 4, '#5fe8e0'], [27, 6, '#f5d35a'], [29, 16, '#8cf06a']].map(([x, y, fill], i) => g([r(x + 2, y, 1, 6, fill), r(x + 3, y, 2, 2, fill), r(x, y + 5, 3, 2, fill)], 'float', `animation-delay:-${i * 0.9}s`)).join('');
const trade = g([...floor, ...mob('villager', 2, 0), ...block(26, 24, '#8a5a30', '#a8743f'), r(28, 27, 4, 2, '#2fbf6a'), r(20, 2, 10, 24, c.ink), r(21, 3, 8, 22, '#f5f0e0'), ...[6, 9, 12, 15, 18].map((y, i) => r(22, y, i % 2 ? 4 : 6, 1, i === 3 ? c.red : '#555'))]) + g([r(30, 8, 4, 6, '#2fbf6a'), r(31, 7, 2, 8, '#2fbf6a'), r(31, 9, 1, 2, '#a5f0c0')], 'bob');

const levels = [
  ['dcd', 'dcd', 'Go, BuildKit', 'A creeper is near the cache', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], cache, 'A creeper beside a stack of blocks with a red one sliding out'],
  ['gowinbridge', 'gowinbridge', 'Go', 'A portal between two worlds', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], portal, 'Steve beside a Nether portal'],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'The golem guards the gold', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], guard, 'An iron golem guarding gold and stopping a bad slip'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'An enderman with a spyglass', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], watch, 'An enderman watching two satellites'],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'The parrot sings along', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], song, 'A parrot singing over note blocks'],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'The villager reads the bill', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], trade, 'A villager reading a long bill beside emeralds'],
];
levels.forEach(([repo, name, tools, caption, words, art, seen], i) => {
  const H = 440, right = i % 2 === 0, mid = right ? 240 : 720, y = 640 + i * 440;
  save(repo, `${open(H, `${name}: ${words.join(' ')} ${seen}.`, `.slip{animation:slip 2.400s steps(4) infinite alternate}
@keyframes slip{from{transform:none}to{transform:translateX(36px)}}
.wink{animation:wink 1.200s steps(2) infinite}
@keyframes wink{50%{opacity:.2}}
.left{animation:left 4s steps(16) infinite alternate}
@keyframes left{from{transform:none}to{transform:translate(-45px,45px)}}
.right{animation:right 4s steps(16) infinite alternate}
@keyframes right{from{transform:none}to{transform:translate(45px,-45px)}}
.float{animation:float 2.700s steps(8) infinite}
@keyframes float{from{transform:translateY(24px);opacity:0}30%{opacity:1}to{transform:translateY(-50px);opacity:0}}`, rock(H, y))}<ellipse cx="${mid}" cy="380" rx="190" ry="26" fill="#000" opacity=".25"/><g transform="translate(${mid - 162} 60)">${art}</g>
${panel(right ? 456 : 24, 28, 480, 384)}<g transform="translate(${right ? 490 : 58} 0)" fill="${c.text}"><text y="92" font-size="68">${name}</text>${words.map((w, n) => `<text y="${142 + n * 38}" font-size="40">${w}</text>`).join('')}<text y="${150 + words.length * 38}" font-size="35" fill="${c.red}">${tools}</text><text y="372" font-size="32" fill="#2f5c9e">${caption}</text></g></svg>`);
});
save('title', title());

// Four chests, one for each way to reach me.
const icons = [
  ['Website', [ell(8, 8, 7, 7, '#8fd6f2'), ell(6, 6, 3, 2.4, c.green), ell(11, 10, 2.4, 3, c.green)]],
  ['LinkedIn', [r(1, 3, 14, 10, c.ink), r(2, 4, 12, 8, '#fff'), ...[0, 1, 2, 3, 4].flatMap((i) => [r(2 + i, 4 + i, 1, 1, c.red), r(13 - i, 4 + i, 1, 1, c.red)])]],
  ['Instagram', [r(1, 4, 14, 10, c.ink), r(5, 2, 6, 2, c.ink), r(2, 5, 12, 8, '#8c5bc0'), ell(8, 9, 3.6, 3.6, '#fff'), ell(8, 9, 2.2, 2.2, c.ink)]],
  ['Coffee', [r(2, 6, 10, 8, c.red), r(12, 7, 3, 1, c.red), r(14, 8, 1, 3, c.red), r(12, 11, 3, 1, c.red), r(4, 1, 1, 3, c.light), r(8, 2, 1, 3, c.light)]],
];
icons.forEach(([name, shapes], i) => save(name.toLowerCase(), `${open(240, name, '', rock(240, 3760, 240), 240)}${panel(16, 12, 208, 216)}<g transform="translate(64 40)"><g class="bob" style="animation-delay:-${i * 0.4}s">${weave(shapes, 16, 16, 7)}</g></g><text x="120" y="196" text-anchor="middle" font-size="44" fill="${c.text}">${name}</text></svg>`));
