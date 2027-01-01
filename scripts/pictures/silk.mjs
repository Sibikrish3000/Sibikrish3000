// Weaves the loom, one motif for each project, and the mangoes. Run after changing a project: node scripts/pictures/silk.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { band, c, edges, ell, open, poly, threads, weave } from '../../themes/silk.mjs';

const dir = new URL('../../assets/silk/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const { gold, cream, green, teal, red, purple, pink, deep } = c;

// A mango (paisley) on a 20 by 24 grid.
const mango = (a, b, d) => [ell(11, 15.5, 8.6, 8.4, a), poly([[19.4, 14], [17.5, 8], [13, 3], [7, 0.4], [2, 1.4], [0.6, 5], [3, 6.6], [4.6, 4.6], [6.6, 5.6], [5.4, 9], [2.6, 14]], a), ell(11.4, 15.8, 5.8, 5.6, b), poly([[16, 13], [13.6, 8], [9.6, 5.6], [9.4, 9], [7, 13]], b), ell(11.6, 16.4, 3, 3.2, d)];

function loom() {
  const H = 640, warp = Array.from({ length: 80 }, (_, i) => { const x = 4 + i * 12; return `<path d="M${x} 52V200" stroke="${x < 52 || x > 908 ? gold : i % 2 ? '#d94b86' : '#7a4fb8'}" stroke-width="3"/>`; }).join('');
  return `${open(H, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `.shuttle{animation:shuttle 3.200s ease-in-out infinite alternate}
@keyframes shuttle{0%,8%{transform:none}92%,100%{transform:translateX(730px)}}
.heddle{animation:heddle 3.200s ease-in-out infinite alternate}
@keyframes heddle{0%,45%{transform:none}55%,100%{transform:translateY(12px)}}`, '', 960, '#1b0c38')}
${warp}<rect y="18" width="960" height="38" fill="#9a5a34"/><path d="M0 26H960" stroke="#c98350" stroke-width="6"/><g class="heddle"><rect x="20" y="88" width="920" height="14" rx="4" fill="#c98350"/><rect x="20" y="118" width="920" height="10" rx="4" fill="#9a5a34"/></g>
<g class="shuttle"><path d="M-700 178H70" stroke="${gold}" stroke-width="4"/><path d="M36 178Q70 154 115 154T194 178Q160 200 115 200T36 178z" fill="#c98350"/><rect x="82" y="166" width="66" height="22" rx="8" fill="#6b3a20"/><rect x="90" y="170" width="50" height="14" rx="5" fill="${gold}"/></g>
<rect y="200" width="960" height="440" fill="${purple}"/>${edges(H, 200)}${band(200, 0, 960)}
${[[gold, red, green], [teal, gold, red], [gold, green, purple], [teal, red, gold]].map((set, i) => `<g transform="translate(${396 + i * 118} 236)">${weave(mango(...set), 20, 24, 5)}</g>`).join('')}
<text class="show" x="106" y="330" font-size="112" fill="${gold}">Sibi</text><text class="show" x="106" y="424" font-size="80" fill="${gold}">Krishnamoorthy</text><text x="108" y="480" font-size="38" fill="${cream}">Applied AI and backend engineer</text><text x="108" y="526" font-size="28" fill="#f3a9c6">I build AI systems and the backends that keep them fast.</text>
${Array.from({ length: 13 }, (_, i) => `<g transform="translate(${104 + i * 58} 552)">${weave([poly([[7, 0], [14, 7], [7, 14], [0, 7]], i % 2 ? teal : gold), poly([[7, 3], [11, 7], [7, 11], [3, 7]], i % 2 ? gold : red)], 14, 14, 4)}</g>`).join('')}${band(620)}${threads(960, H)}</svg>`;
}

// Every motif is woven on a grid of 40 by 40. A true at the end means the right half mirrors the left.
const tiers = Array.from({ length: 6 }, (_, i) => { const y = 33 - i * 4.4, w = 16 - i * 1.9, x = i === 3 ? 23.5 : 20; return [poly([[x - w, y], [x - w + 1.2, y - 3.6], [x + w - 1.2, y - 3.6], [x + w, y]], i === 3 ? red : i % 2 ? teal : gold), ...[-0.55, 0, 0.55].map((k) => ell(x + k * w, y - 1.7, 1, 1.2, i === 3 ? cream : purple))]; }).flat();
const gopuram = weave([poly([[1, 38], [39, 38], [39, 34], [1, 34]], gold), poly([[16, 38], [24, 38], [24, 29], [16, 29]], purple), ...tiers, poly([[16.5, 38], [23.5, 38], [23.5, 31], [16.5, 31]], purple), ell(20, 8, 6, 2.2, gold), ...[15, 20, 25].map((x) => poly([[x - 0.8, 7], [x + 0.8, 7], [x + 0.8, 2.5], [x - 0.8, 2.5]], red))], 40, 40, 8);
const twins = weave([poly([[20, 28], [8, 39], [20, 36]], green), poly([[20, 30], [14, 39], [20, 38]], gold),
  poly([[16, 19], [3, 9], [0, 20], [2, 27], [5, 32], [9, 32], [12, 34], [17, 29]], teal), ...[0, 1, 2].map((i) => poly([[13 - i, 20 + i * 3.4], [3 + i * 2, 15 + i * 5], [4 + i * 2, 17.5 + i * 5], [13 - i, 21.6 + i * 3.4]], gold)),
  ell(20, 24, 6.2, 8.5, gold), ell(20, 25, 3.4, 5.4, red), poly([[20, 18], [15, 19], [11, 10], [11, 5], [15, 5], [16, 10]], gold), ell(12, 5.6, 4, 3.4, gold), poly([[9, 3.6], [3, 7], [9, 8]], cream), ell(11.5, 5, 1.1, 1.1, purple), poly([[12, 3], [15, 0], [17, 1], [15, 4]], red)], 40, 40, 8, true);
const rays = Array.from({ length: 16 }, (_, i) => { const a = (i + 0.5) * Math.PI / 8, p = (r, d) => [20 + Math.cos(a + d) * r, 20 + Math.sin(a + d) * r]; return poly([p(13, -0.24), p(20, 0), p(13, 0.24)], i % 2 ? gold : red); });
const yali = weave([...rays, ell(20, 20, 15.5, 15.5, gold), ell(20, 21, 12.4, 12.6, green), poly([[6, 9], [9, 3], [14, 8]], gold), poly([[8, 13], [17, 15], [17, 17.5], [8, 15.6]], gold), ell(14, 18.6, 3.5, 2.9, cream), ell(14.8, 18.6, 1.5, 1.9, purple), poly([[17.5, 16], [20, 14], [20, 24], [16.6, 24]], gold), ell(18.4, 23.6, 1.1, 0.9, purple), poly([[10, 26], [20, 27.4], [20, 34], [14, 33]], purple), poly([[12, 26.4], [15, 26.8], [13.6, 30.6]], cream), poly([[16.4, 27], [19.6, 27.3], [19.6, 29], [16.4, 29]], cream), ell(20, 32, 3.4, 2, red)], 40, 40, 8, true);
const ring = (tilt, color) => [(x, y) => { const a = tilt * Math.PI / 180, dx = x - 20, dy = y - 20, u = (dx * Math.cos(a) + dy * Math.sin(a)) / 18.6, v = (-dx * Math.sin(a) + dy * Math.cos(a)) / 7; return Math.abs(Math.hypot(u, v) - 1) < 0.075; }, color];
const orbits = weave([...[[5, 5], [35, 5], [5, 35], [35, 35], [20, 3], [20, 37]].flatMap(([x, y]) => [poly([[x, y - 2.6], [x + 2.6, y], [x, y + 2.6], [x - 2.6, y]], cream), ell(x, y, 0.9, 0.9, red)]), ring(28, gold), ring(-28, teal), ell(20, 20, 7.5, 7.5, '#2f7de0'), ell(18, 17.5, 3.6, 2.8, green), ell(23, 23, 2.8, 2.6, green)], 40, 40, 8)
  + [[28, 9, red], [-28, 13, gold]].map(([tilt, s, color]) => `<g transform="translate(160 160) rotate(${tilt})"><g class="fly" style="animation-duration:${s}s"><path d="M-28-8H28V8H-28z" fill="${cream}"/><path d="M-10-14H10V14H-10z" fill="${color}"/></g></g>`).join('');
const parrot = weave([poly([[2, 34], [39, 32], [39, 35], [2, 37]], gold), poly([[21, 28], [28, 25], [38, 39], [33, 39.8]], teal), ell(21, 21, 8, 11, green), poly([[27, 14], [31, 22], [28, 32], [22, 29], [21, 18]], teal), ...[0, 1, 2].map((i) => poly([[22.5, 19 + i * 3.6], [29.5, 19.6 + i * 3.6], [29.5, 21.2 + i * 3.6], [22.5, 20.6 + i * 3.6]], gold)), ell(17, 9.5, 7, 6.4, green), poly([[10, 13.6], [23, 13.6], [24, 16.2], [11, 16.2]], gold), poly([[12, 5], [7, 6.5], [4.6, 11], [8, 10.6], [12, 11.4]], red), poly([[8, 12], [12, 12], [11.4, 14]], red), ell(15, 8, 2, 2, cream), ell(14.7, 8, 1, 1, purple), poly([[16, 32], [18, 32], [18, 36], [15, 36]], red), poly([[21, 32], [23, 32], [23, 35.6], [20, 35.6]], red)], 40, 40, 8)
  + [[-6, 44], [16, 4], [-34, 92]].map(([x, y], i) => `<path class="word" style="animation-delay:-${i}s" d="M${x} ${y}h8v-8h8v8h8v8h-8v8h-8v-8h-8z" fill="${i === 1 ? teal : cream}"/>`).join('');
const swan = weave([poly([[0, 36], [40, 36], [40, 39], [0, 39]], teal), ...[4, 14, 24, 34].map((x) => ell(x, 36, 3.4, 1.4, cream)), poly([[21, 30], [31, 32], [39, 22], [38, 12], [34, 7], [30, 9], [34, 13], [33, 20], [27, 23]], gold), ell(21, 28, 12, 7.6, cream), poly([[9, 28], [6, 20], [7, 12], [11, 7], [15, 9], [12, 14], [12, 19], [16, 25]], cream), ell(13, 8, 4.4, 3.4, cream), poly([[16.5, 6.4], [22, 8.4], [16.5, 10.4]], gold), ell(13.6, 7.4, 1, 1, purple), poly([[10, 5], [8, 1], [11, 2.6], [13, 0.6], [14, 5]], red), poly([[8, 18], [13, 18], [13, 20], [8, 20]], red), ell(24, 27.6, 7.4, 4.4, teal), ell(25, 27.4, 4.4, 2.2, gold), poly([[20, 9], [29, 9], [29, 21], [27.5, 20], [26, 21], [24.5, 20], [23, 21], [21.5, 20], [20, 21]], '#ffd9e6'), ...[11.5, 14, 16.5].map((y) => poly([[21.5, y], [27, y], [27, y + 1.1], [21.5, y + 1.1]], purple))], 40, 40, 8);

const motifs = [
  ['dcd', 'dcd', 'Go, BuildKit', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], gopuram, 'A woven temple tower with one red tier out of line'],
  ['gowinbridge', 'gowinbridge', 'Go', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], twins, 'A woven bird with two heads and one body'],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], yali, 'The woven face of a temple guardian'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], orbits, 'Two woven satellites on crossing orbits'],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], parrot, 'A woven parrot repeating what it hears'],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], swan, 'The woven swan that can tell milk from water, holding an invoice'],
];
motifs.forEach(([repo, name, tools, words, art, seen], i) => {
  const H = 440, right = i % 2 === 0;
  save(repo, `${open(H, `${name}: ${words.join(' ')} ${seen}.`, `.fly{offset-path:path('M-149 0A149 56 0 0 1 149 0A149 56 0 0 1-149 0');offset-rotate:0deg;animation:fly linear infinite}
@keyframes fly{to{offset-distance:100%}}
.word{animation:word 3s steps(6) infinite}
@keyframes word{0%,100%{opacity:0}30%,70%{opacity:1}}
.glint{animation:glint 6s ease-in-out infinite}
@keyframes glint{0%,35%{transform:translateX(-260px) skewX(-20deg)}75%,100%{transform:translateX(560px) skewX(-20deg)}}`, '<clipPath id="patch"><rect width="320" height="320"/></clipPath>')}${edges(H)}
<g transform="translate(${right ? 530 : 110} 50)"><path d="M160-26L346 160 160 346-26 160z" fill="${deep}"/>${art}<g clip-path="url(#patch)"><rect class="glint" width="60" height="320" fill="#fff" opacity=".13"/></g></g>
<g transform="translate(${right ? 108 : 470} 0)" fill="${cream}"><text class="show" y="98" font-size="${name.length > 10 ? 58 : 64}" fill="${gold}">${name}</text>${words.map((w, n) => `<text y="${152 + n * 40}" font-size="34">${w}</text>`).join('')}<text y="${160 + words.length * 40}" font-size="28" fill="#ffc3da">${tools}</text></g>${band(420)}${threads(960, H)}</svg>`);
});
save('loom', loom());

// Four mangoes side by side, one for each way to reach me. The borders run through the outer two.
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => {
  const x = [162, 120, 120, 78][i], colors = [[gold, red, green], [teal, purple, gold], [gold, purple, teal], [green, gold, red]][i];
  save(name.toLowerCase(), `${open(240, name, `.sway{animation:sway 3s ease-in-out infinite alternate;animation-delay:-${i * 0.7}s}
@keyframes sway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}`, '', 240)}${i === 0 ? '<rect width="84" height="240" fill="url(#edge)"/>' : i === 3 ? '<g transform="translate(240 0) scale(-1 1)"><rect width="84" height="240" fill="url(#edge)"/></g>' : ''}
<g class="sway" style="transform-origin:${x}px 160px"><g transform="translate(${x - 58} 20)">${weave(mango(...colors), 20, 24, 6)}</g></g><text x="${x}" y="210" text-anchor="middle" font-size="31" fill="${cream}">${name}</text>${threads(240, 240)}</svg>`);
});
