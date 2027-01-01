// Draws the Hollow Warden, one guardian for each project, and the lamps. Run after changing a project: node scripts/pictures/lantern.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { c, fire, gutter, lamplighter, open, rays, skull } from '../../themes/lantern.mjs';

const dir = new URL('../../assets/lantern/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const edge = `stroke="${c.bone}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
// Long cuts of cloth or stone that run from one line to another and get wider on the way down.
const folds = (top, foot, n, seed, color = c.bone) => `<path d="${Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n, k = noise(seed + i), [a, b] = top(u), [x, y] = foot(u), t = k * 0.5, e = 0.72 + noise(seed + i + 30) * 0.28, w = 1.5 + noise(seed + i + 60) * 5, sx = a + (x - a) * t, sy = b + (y - b) * t, ex = a + (x - a) * e, ey = b + (y - b) * e; return `M${f(sx)} ${f(sy)}L${f(ex - w)} ${f(ey)}L${f(ex + w)} ${f(ey + 8)}z`; }).join('')}" fill="${color}"/>`;
const ragged = (x0, x1, y, n, seed, deep = 40) => Array.from({ length: n + 1 }, (_, i) => `${f(x0 + ((x1 - x0) * i) / n)} ${f(y + (i % 2 ? -deep : 0) * (0.5 + noise(seed + i) * 0.5))}`).join('L');
const branch = (x, y, a, len, w, depth, seed) => { const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len; return `<path d="M${f(x)} ${f(y)}L${f(ex)} ${f(ey)}" stroke-width="${f(w)}"/>` + (depth ? branch(ex, ey, a - 0.28 - noise(seed) * 0.34, len * 0.76, w * 0.7, depth - 1, seed + 1.3) + branch(ex, ey, a + 0.3 + noise(seed + 5) * 0.4, len * 0.68, w * 0.62, depth - 1, seed + 2.7) : ''); };
const antlers = (x, y, len, w, depth) => { const one = `<g fill="none" stroke="${c.bone}" stroke-linecap="round">${branch(0, 0, -0.85, len, w, depth, 3)}</g>`; return `<g transform="translate(${x + 26} ${y})">${one}</g><g transform="translate(${x - 26} ${y}) scale(-1 1)">${one}</g>`; };

function warden() {
  const H = 800, beak = `<path d="M-62-20C-70-92-34-120 0-120S70-92 62-20C58 18 26 40 18 86L0 176-18 86C-26 40-58 18-62-20z" fill="${c.bone}"/><path d="M10-119C50-112 68-80 62-20 58 18 26 40 18 86L0 176C8 90 22 60 26 10 32-40 26-90 10-119z" fill="url(#dark)"/><path d="M-50-34Q-34-62-10-40-8-12-28-8-50-10-50-34zM50-34Q34-62 10-40 8-12 28-8 50-10 50-34z" fill="${c.ink}"/><g class="stare" fill="${c.amber}"><circle cx="-28" cy="-30" r="7"/><circle cx="28" cy="-30" r="7"/></g><path d="M-7 46L-3 74M7 46L3 74M0-112L-5-86 3-74-2-58" fill="none" stroke="${c.ink}" stroke-width="4" stroke-linecap="round"/>`;
  const bell = (x, y, d) => `<g transform="translate(${x} ${y})"><g class="ring" style="animation-delay:-${d}s"><path d="M0 0V34" ${edge}/><path d="M-15 62Q-12 34 0 34T15 62z" fill="${c.ink}" ${edge}/><circle cy="67" r="5" fill="${c.amber}"/></g></g>`;
  return `${open(H, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `.stare{animation:stare 6s infinite}
@keyframes stare{0%,88%,94%,100%{opacity:1}91%{opacity:.1}}
.ring{animation:ring 2.800s ease-in-out infinite alternate}
@keyframes ring{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
.loom{animation:loom 7s ease-in-out infinite alternate}
@keyframes loom{from{transform:none}to{transform:translateY(10px)}}`)}
${rays(690, 250, 200, 330, 96, 2)}
<path d="M690 200C560 260 500 420 ${ragged(440, 936, 716, 16, 4, 60)}C900 440 820 260 690 200z" fill="${c.ink}" ${edge}/>${folds((u) => [620 + u * 140, 320], (u) => [470 + u * 440, 660], 26, 11)}
<g class="loom">${antlers(690, 196, 74, 15, 4)}${bell(586, 120, 0)}${bell(806, 116, 1)}<path d="M578 384C600 320 640 292 690 292S780 320 802 384C770 372 740 420 690 424 640 420 610 372 578 384z" fill="${c.ink}" ${edge}/><path d="M592 372Q690 300 788 372" fill="none" stroke="${c.ash}" stroke-width="3" stroke-dasharray="3 9"/><g transform="translate(690 286)">${beak}</g></g>
<path d="M12 664L120 648 250 660 330 640 372 668 420 716 600 742 948 726V800H12z" fill="${c.bone}"/><path d="M12 674L120 658 250 670 328 652 364 678 412 726 600 752 948 736V800H12z" fill="${c.ink}"/>${folds((u) => [30 + u * 340, 672], (u) => [20 + u * 380, 738], 26, 21, c.ash)}
${lamplighter(250, 660, 1.25)}
<g fill="${c.bone}" stroke="${c.ink}" stroke-width="12" paint-order="stroke" stroke-linejoin="round"><text class="show" x="36" y="130" font-size="142">Sibi</text><text class="show" x="38" y="226" font-size="92">Krishnamoorthy</text><text x="40" y="288" font-size="35" fill="${c.amber}">Applied AI and</text><text x="40" y="328" font-size="35" fill="${c.amber}">backend engineer</text><text x="40" y="384" font-size="28">I build AI systems and the</text><text x="40" y="420" font-size="28">backends that keep them fast.</text></g>${gutter(H)}</svg>`;
}

// Every guardian stands on y = 0, is about 340 wide, and reaches up to 380.
const rock = (x, y, rx, ry, seed, hot) => { const pts = (k, dx, dy) => Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2, r = 0.84 + noise(seed + i) * 0.24; return `${f(x + dx + Math.cos(a) * rx * r * k)} ${f(y + dy + Math.sin(a) * ry * r * k)}`; }).join('L'); return `${hot ? `<circle cx="${x}" cy="${y}" r="${rx * 1.5}" fill="url(#glow)"/>` : ''}<path d="M${pts(1, 0, 0)}z" fill="${hot ? c.amber : c.ink}" ${edge}/><path d="M${pts(0.74, rx * 0.16, ry * 0.14)}z" fill="url(#${hot ? 'dark' : 'full'})"/>`; };
const cairn = `${rays(0, -210, 150, 250, 50, 5)}${rock(-62, -30, 48, 30, 1)}${rock(62, -30, 50, 32, 2)}${rock(0, -84, 92, 34, 3)}${rock(-128, -116, 30, 42, 8)}${rock(-132, -186, 34, 38, 9)}${rock(130, -112, 32, 44, 10)}${rock(128, -186, 36, 38, 11)}${rock(-4, -144, 84, 32, 4)}<g class="slip">${rock(14, -200, 76, 31, 5, true)}</g>${rock(0, -256, 98, 34, 6)}${rock(0, -318, 52, 38, 7)}<g class="stare" fill="${c.amber}" stroke="${c.ink}" stroke-width="5"><circle cx="-18" cy="-320" r="9"/><circle cx="18" cy="-320" r="9"/></g>`;
const cliff = (s, seed, sign) => `<g transform="scale(${s} 1)"><path d="M62-186L92-212 170-220V20H100L112-40 84-84 100-130z" fill="${c.ink}" ${edge}/>${folds((u) => [84 + u * 84, -190], (u) => [112 + u * 56, 6], 12, seed)}</g><g transform="translate(${s * 128} -268)"><path d="M-46 54V-50Q0-96 46-50V54z" fill="${c.bone}"/>${sign}</g>`;
const crossing = `${rays(0, -84, 22, 104, 34, 8)}${cliff(-1, 3, `<path d="M-27-28H-4V-4H-27zM4-28H27V-4H4zM-27 4H-4V28H-27zM4 4H27V28H4z" fill="${c.ink}"/>`)}${cliff(1, 6, `<path d="M-26-22L-2 0-26 22M4 24H28" fill="none" stroke="${c.ink}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`)}<path d="M-72-190Q0-130 72-190M-80-236Q0-186 80-236" fill="none" ${edge}/><path d="${Array.from({ length: 11 }, (_, i) => { const t = i / 10, x = -70 + t * 140; return `M${f(x)} ${f(-188 + t * (1 - t) * 120)}V${f(-234 + t * (1 - t) * 100)}`; }).join('')}" stroke="${c.ash}" stroke-width="3"/><g class="cross">${lamplighter(0, -160, 0.62)}</g>`;
const gate = `<path d="M-158 0V-230Q-150-366 0-376 150-366 158-230V0z" fill="${c.ink}" ${edge}/>${folds((u) => { const a = Math.PI * (1 + u); return [Math.cos(a) * 112, -236 + Math.sin(a) * 92]; }, (u) => { const a = Math.PI * (1 + u); return [Math.cos(a) * 158, -234 + Math.sin(a) * 140]; }, 40, 14)}<path d="M-108 0V-196Q-100-160 0-160T108-196V0z" fill="${c.ink}" ${edge}/><path d="M-100-256Q0-350 100-256 0-176-100-256z" fill="${c.bone}"/><g class="look"><circle cy="-258" r="38" fill="${c.amber}"/><path d="M0-292Q12-258 0-224-12-258 0-292z" fill="${c.ink}"/></g><path d="M-100-256Q0-350 100-256" fill="none" stroke="${c.ink}" stroke-width="7"/><g class="bite">${[-84, -50, -17, 17, 50, 84].map((x, i) => `<path d="M${x - 17} ${-180 + Math.abs(x) * -0.1}H${x + 17}L${x} ${i % 2 ? -92 : -76}z" fill="${c.bone}"/>`).join('')}</g>${[-67, -33, 0, 33, 67].map((x, i) => `<path d="M${x - 16} 0H${x + 16}L${x} ${i % 2 ? -66 : -50}z" fill="${c.bone}"/>`).join('')}<circle cx="-4" cy="-72" r="40" fill="url(#glow)"/><circle cx="-4" cy="-72" r="15" fill="${c.amber}"/><path d="M-9-78l10 12M1-78l-10 12" stroke="${c.ink}" stroke-width="4"/>`;
const finger = (d) => `<path d="${d}" fill="none" stroke="${c.ink}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c.bone}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`;
const sphere = `${rays(0, -238, 142, 210, 70, 4)}<path d="M-44 20L-52-70H54L44 20z" fill="${c.bone}"/><path d="M6 20L10-70H54L44 20z" fill="url(#dark)"/>${finger('M-44-76L-118-124-132-190')}${finger('M46-76L112-116 134-176')}<circle cy="-238" r="122" fill="${c.ink}" ${edge}/><g fill="none" stroke="${c.bone}" stroke-width="7"><ellipse cy="-238" rx="122" ry="40" transform="rotate(24 0 -238)"/><ellipse cy="-238" rx="122" ry="40" transform="rotate(-24 0 -238)"/><ellipse cy="-238" rx="40" ry="122" stroke-width="3"/></g><circle cy="-238" r="34" fill="${c.bone}"/><path d="M8-271A34 34 0 0 1 8-205Q24-238 8-271z" fill="url(#dark)"/>${[[24, 9, c.amber], [-24, 13, '#fff2c4']].map(([t, s, fill]) => `<g transform="translate(0 -238) rotate(${t})"><g class="orbit" style="animation-duration:${s}s"><circle r="26" fill="url(#glow)"/><circle r="12" fill="${fill}" stroke="${c.ink}" stroke-width="4"/></g></g>`).join('')}${finger('M-22-78L-52-122-40-164')}${finger('M20-78L44-118 34-158')}${[[-118, -124], [112, -116], [-52, -122], [44, -118]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c.ink}"/>`).join('')}`;
const raven = `<path d="M-90 20V-34Q-10-56 110-34V20z" fill="${c.ink}" ${edge}/><path d="M10 20V-44Q70-44 110-34V20z" fill="url(#thin)"/><path d="M-20-40L-28-74M22-42L30-76" stroke="${c.bone}" stroke-width="9"/><path d="M-52-276C-30-316 30-312 50-268 90-236 112-176 116-120L164-26 120-42 112-20 84-54C40-50-20-58-46-100-70-150-62-206-64-232z" fill="${c.ink}" ${edge}/>${folds((u) => [-20 + u * 84, -236 + u * 30], (u) => [10 + u * 134, -76 + u * 40], 26, 17)}<path d="M-40-206Q-50-150-24-106M-22-204Q-32-160-8-116" fill="none" stroke="${c.ash}" stroke-width="4" stroke-dasharray="14 7"/><path d="M-50-280L-142-268-60-250z" fill="${c.bone}"/><g class="caw" style="transform-origin:-58px -244px"><path d="M-62-244L-128-226-58-228z" fill="${c.bone}"/></g><path d="M-96-274L-142-268-60-250z" fill="url(#dark)"/><circle cx="-18" cy="-272" r="12" fill="${c.amber}"/><circle cx="-20" cy="-272" r="5" fill="${c.ink}"/><path d="M4-304L22-334 24-302 46-322 42-286" fill="${c.ink}" ${edge}/>${[[-150, -330, 40], [-98, -330, 62], [-150, -304, 70], [-158, -204, 30], [-158, -180, 56], [-158, -156, 42]].map(([x, y, w], i) => `<rect class="word" style="animation-delay:${f(i * 0.5)}s" x="${x}" y="${y}" width="${w}" height="12" fill="${i % 3 === 1 ? c.amber : c.bone}"/>`).join('')}`;
const judge = `<path d="M0-340C-76-334-84-260-92-210L${ragged(-150, 150, 12, 14, 6, 30)}L92-210C84-260 76-334 0-340z" fill="${c.ink}" ${edge}/>${folds((u) => [-70 + u * 140, -190], (u) => [-130 + u * 260, -14], 20, 8)}<path d="M0-322C-52-316-62-262-52-222-30-198 30-198 52-222 62-262 52-316 0-322z" fill="${c.ink}" stroke="${c.ash}" stroke-width="3"/>${skull(0, -240, 1.05, c.amber)}<path d="M-60-180L-122-226" stroke="${c.bone}" stroke-width="11" stroke-linecap="round"/><g class="weigh" style="transform-origin:-122px -236px"><path d="M-176-236H-68M-122-250V-226M-176-236L-194-176H-158zM-68-236L-86-176H-50z" fill="none" ${edge}/><path d="M-200-176H-152Q-176-152-200-176z" fill="${c.bone}"/><path d="M-92-176H-44Q-68-152-92-176z" fill="${c.bone}"/><circle cx="-176" cy="-184" r="9" fill="${c.amber}"/><path d="M-80-196H-56V-178H-80z" fill="${c.bone}"/></g><path d="M58-176L104-150" stroke="${c.bone}" stroke-width="11" stroke-linecap="round"/><path d="M76-164H152V-20Q154 8 128 8H100Q78 4 78-24z" fill="${c.bone}" stroke="${c.ink}" stroke-width="5"/><path d="M90-142H138M90-122H124M90-102H138M90-82H130M90-42H138M90-22H116" stroke="${c.ink}" stroke-width="5"/><path d="M90-62H138" stroke="${c.rust}" stroke-width="8"/>`;

const guardians = [
  ['dcd', 'dcd', 'Go, BuildKit', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], cairn, 'A giant of stacked stones, with one burning stone out of line'],
  ['gowinbridge', 'gowinbridge', 'Go', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], crossing, 'The Lamplighter crosses a rope bridge between two cliffs'],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], gate, 'A gate with one great eye and teeth, stopping a false coin'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], sphere, 'A hand of bone holding a sphere where two lights cross paths'],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], raven, 'A huge raven calling out lines of words'],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], judge, 'A hooded judge with scales and a long bill'],
];
guardians.forEach(([repo, name, tools, words, art, seen], i) => {
  const H = 500, right = i % 2 === 0;
  save(repo, `${open(H, `${name}: ${words.join(' ')} ${seen}.`, `.stare{animation:stare 6s infinite}
@keyframes stare{0%,88%,94%,100%{opacity:1}91%{opacity:.1}}
.slip{animation:slip 3.500s ease-in-out infinite alternate}
@keyframes slip{from{transform:none}to{transform:translateX(24px)}}
.cross{animation:cross 9s ease-in-out infinite alternate}
@keyframes cross{from{transform:translate(-46px,-16px)}50%{transform:none}to{transform:translate(40px,-14px)}}
.look{animation:look 5s ease-in-out infinite}
@keyframes look{0%,30%,100%{transform:translateX(-20px)}50%,80%{transform:translateX(20px)}}
.bite{animation:bite 3s ease-in-out infinite alternate}
@keyframes bite{0%,60%{transform:none}100%{transform:translateY(10px)}}
.orbit{offset-path:path('M-122 0A122 40 0 0 1 122 0A122 40 0 0 1-122 0');animation:orbit linear infinite}
@keyframes orbit{to{offset-distance:100%}}
.caw{animation:caw 1.400s ease-in-out infinite alternate}
@keyframes caw{from{transform:rotate(12deg)}to{transform:rotate(-8deg)}}
.word{animation:word 4s ease-in-out infinite both}
@keyframes word{0%,100%{opacity:.15}30%,70%{opacity:1}}
.weigh{animation:weigh 3.600s ease-in-out infinite alternate}
@keyframes weigh{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}`)}
<g transform="translate(${right ? 744 : 222} 424)">${art}</g>
<g transform="translate(${right ? 38 : 496} 0)" fill="${c.bone}" stroke="${c.ink}" stroke-width="10" paint-order="stroke" stroke-linejoin="round"><text class="show" y="112" font-size="76">${name}</text>${words.map((w, n) => `<text y="${172 + n * 42}" font-size="34">${w}</text>`).join('')}<text y="${184 + words.length * 42}" font-size="28" fill="${c.amber}">${tools}</text></g>${gutter(H, right)}</svg>`);
});
save('warden', warden());

// Four lamps on one chain, one for each way to reach me.
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => {
  save(name.toLowerCase(), `${open(280, name, `.sway{transform-origin:120px 20px;animation:sway 3.400s ease-in-out infinite alternate;animation-delay:-${f(i * 0.8)}s}
@keyframes sway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}`, '', 240)}<path d="M0 20Q120 34 240 20" fill="none" stroke="${c.ash}" stroke-width="7" stroke-dasharray="12 5"/>
<g class="sway"><circle cx="120" cy="124" r="112" fill="url(#glow)"/><path d="M120 26V48" ${edge}/><path d="M84 72L120 44 156 72z" fill="${c.bone}"/><path d="M78 72H162L174 176H66z" fill="${c.ink}" ${edge}/>${fire(120, 164, 1.45)}<path d="M100 74L94 174M140 74L146 174" ${edge}/><path d="M58 174H182V190H58z" fill="${c.bone}"/></g><text x="120" y="240" text-anchor="middle" font-size="34" fill="${c.bone}">${name}</text>${i === 0 ? `<path d="M0 0H12V280H0z" fill="${c.bone}"/>` : i === 3 ? `<path d="M228 0H240V280H228z" fill="${c.bone}"/>` : ''}<path d="M0 266H240V280H0z" fill="${c.bone}"/></svg>`);
});
