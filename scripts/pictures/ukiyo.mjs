// Draws the cover, a woodblock print for each project and the seals. Run after changing a project: node scripts/pictures/ukiyo.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { blossom, c, frame, open, petals, seal } from '../../themes/ukiyo.mjs';

const dir = new URL('../../assets/ukiyo/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const ink = (d, fill, w = 3) => `<path d="${d}" fill="${fill}" stroke="${c.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const stroke = (d, colour, w = 3) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${w}" stroke-linecap="round"/>`;

// A claw of foam: a hook with three little drops.
const claw = (x, y, turn, s) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">${ink('M-26 14C-22-22 14-34 34-12C18-18 6-12 8-2C16-6 26-2 28 8C14 0-2 6-6 18z', c.cream, 2.5)}<circle cx="42" cy="-6" r="5" fill="${c.cream}"/><circle cx="40" cy="12" r="3.500" fill="${c.cream}"/><circle cx="26" cy="-28" r="3.500" fill="${c.cream}"/></g>`;
// The great wave, about 520 wide and 480 tall with its foot on 0,0.
const wave = `${ink('M0 0V-250C70-280 130-440 280-470C410-494 512-418 505-326C470-384 398-390 356-348C402-348 440-306 428-262C394-300 336-296 306-244C268-176 310-66 520 0z', c.deep, 4)}
${[0, 1, 2, 3, 4].map((i) => stroke(`M${18 + i * 30} 0V${-180 + i * 12}C${90 + i * 20} ${-250 + i * 20} ${140 + i * 22} ${-410 + i * 34} ${296 + i * 12} ${-440 + i * 30}`, i % 2 ? c.pale : c.blue, 9)).join('')}
${[[150, -360, -55, 1], [200, -420, -38, 1.1], [270, -462, -14, 1.25], [350, -466, 10, 1.3], [430, -436, 36, 1.2], [488, -382, 70, 1.05], [500, -326, 108, 0.9], [356, -350, 150, 0.8], [420, -274, 120, 0.75]].map((a) => claw(...a)).join('')}
${Array.from({ length: 40 }, (_, i) => `<circle cx="${f(290 + noise(i) * 260)}" cy="${f(-500 + noise(i + 50) * 190)}" r="${f(1.5 + noise(i + 99) * 3.5)}" fill="${c.cream}"/>`).join('')}`;
const swell = (y, h, fill, w = 960, seed = 0) => `<path class="swell" style="animation-delay:-${seed}s" d="M-80 ${y}${'q30-26 60 0t60 0'.repeat(Math.ceil(w / 120) + 2)}V${y + h}H-80z" fill="${fill}" stroke="${c.cream}" stroke-width="3"/>`;
const peak = (x, y, w, h) => `${ink(`M${x - w} ${y}Q${x - w * 0.34} ${y - h * 0.4} ${x - w * 0.13} ${y - h}H${x + w * 0.13}Q${x + w * 0.34} ${y - h * 0.4} ${x + w} ${y}z`, c.blue)}<path d="M${x - w * 0.27} ${y - h * 0.62}L${x - w * 0.13} ${y - h}H${x + w * 0.13}L${x + w * 0.27} ${y - h * 0.62}L${x + w * 0.15} ${y - h * 0.72} ${x + w * 0.06} ${y - h * 0.56} ${x - w * 0.04} ${y - h * 0.72} ${x - w * 0.15} ${y - h * 0.58}z" fill="${c.cream}"/>`;
const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-90 12Q-96-8-68-8Q-64-30-36-24Q-24-46 8-34Q36-46 46-20Q82-28 84-4Q108 0 92 12z" fill="${c.cream}" stroke="${c.ink}" stroke-width="2"/>`;

// One print for each project, drawn in a window 440 wide and 420 tall whose top left is 0,0.
const sky = (top, sun, x, y, r) => `<rect width="440" height="420" fill="${top}"/><rect width="440" height="150" fill="${c.ink}" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="${sun}"/>`;
const prints = {
  pagoda: `${sky(c.paper, c.red, 330, 110, 66)}${cloud(330, 140, 0.9)}${peak(90, 360, 170, 190)}${[0, 1, 2, 3, 4].map((i) => { const w = 250 - i * 34, y = 330 - i * 56, dx = i === 2 ? 28 : 0; return `${ink(`M${220 + dx - w * 0.3} ${y}h${w * 0.6}v-34h${-w * 0.6}z`, i === 2 ? c.red : c.cream)}${ink(`M${220 + dx - w * 0.62} ${y - 28}Q${220 + dx - w * 0.34} ${y - 34} ${220 + dx - w * 0.28} ${y - 54}H${220 + dx + w * 0.28}Q${220 + dx + w * 0.34} ${y - 34} ${220 + dx + w * 0.62} ${y - 28}z`, c.ink)}`; }).join('')}${stroke('M220 52V22M208 34h24M211 44h18', c.ink, 5)}${swell(356, 70, c.deep, 440)}`,
  bridge: `${sky('#cfe0de', c.cream, 90, 90, 44)}${peak(300, 300, 190, 170)}${cloud(330, 150, 1)}<rect y="290" width="440" height="130" fill="${c.deep}"/>${[0, 1, 2, 3].map((i) => stroke(`M${20 + i * 30} ${326 + i * 26}q30-8 60 0t60 0M${240 - i * 14} ${338 + i * 24}q30-8 60 0t60 0`, c.pale, 3)).join('')}
${ink('M-20 300Q220 128 460 300L460 338Q220 184-20 338z', c.red, 4)}${[40, 100, 160, 220, 280, 340, 400].map((x) => { const y = 300 - 4 * 86 * ((x + 20) / 480) * (1 - (x + 20) / 480); return `${stroke(`M${x} ${f(y)}V${f(y - 46)}`, c.ink, 8)}<circle cx="${x}" cy="${f(y - 50)}" r="7" fill="${c.red}" stroke="${c.ink}" stroke-width="2"/>`; }).join('')}${stroke('M-20 268Q220 96 460 268', c.red, 9)}${stroke('M110 262V420M330 262V420', c.ink, 14)}`,
  torii: `${sky(c.paper, c.red, 220, 170, 112)}${peak(60, 340, 150, 130)}${peak(390, 340, 150, 100)}<rect y="330" width="440" height="90" fill="${c.deep}"/>${ink('M60 78Q220 112 380 78L392 118Q220 146 48 118z', c.red, 4)}${ink('M80 150H360V176H80z', c.red, 4)}${ink('M112 112L100 372H130L140 112zM328 112L340 372H310L300 112z', c.red, 4)}${ink('M198 122h44v28h-44z', c.cream)}${stroke('M100 384q15-10 30 0M310 384q15-10 30 0M150 392q30-10 60 0t60 0', c.pale, 3)}${swell(394, 40, c.blue, 440, 1)}`,
  comets: `${sky(c.ink, c.cream, 106, 104, 50)}<circle cx="128" cy="92" r="44" fill="${c.ink}"/>${Array.from({ length: 46 }, (_, i) => `<circle cx="${f(noise(i + 7) * 440)}" cy="${f(noise(i + 60) * 250)}" r="${f(0.8 + noise(i + 3) * 2)}" fill="${c.cream}"/>`).join('')}<g class="comet">${stroke('M420 30Q330 70 250 160', c.pink, 9)}<circle cx="246" cy="164" r="13" fill="${c.cream}"/></g><g class="comet" style="animation-delay:-1.500s">${stroke('M60 200Q180 150 268 176', c.pale, 6)}<circle cx="272" cy="178" r="9" fill="${c.cream}"/></g>${peak(220, 420, 300, 220)}${swell(390, 50, c.deep, 440, 2)}`,
  cranes: `${sky('#cfe0de', c.red, 110, 130, 74)}${cloud(320, 90, 1)}${cloud(90, 230, 0.8)}${[[250, 150, 1.25], [140, 268, 0.8], [330, 280, 0.62]].map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="glide" style="animation-delay:-${i}s">${ink('M-8 0Q-60-74-140-78Q-96-56-108-44Q-74-40-84-24Q-52-22-16 12z', c.cream)}${ink('M8 0Q56-82 138-96Q98-68 114-56Q78-50 90-34Q56-28 18 12z', c.cream)}${ink('M-140-78L-108-44-116-66zM138-96L114-56 120-82z', c.ink, 1)}${ink('M-40 16Q0-14 34 4Q56 10 70-8L82-14 108-8 82-4Q66 30 26 30Q-10 34-40 16z', c.cream)}<circle cx="80" cy="-13" r="6" fill="${c.red}"/>${stroke('M-38 20L-92 46M-34 24L-82 58', c.ink, 3)}</g></g>`).join('')}${swell(356, 40, c.blue, 440)}${swell(384, 50, c.deep, 440, 2)}`,
  lanterns: `${sky(c.deep, c.cream, 340, 92, 46)}${stroke('M0 50Q220 120 440 40', c.ink, 5)}${[[66, 70, 1], [188, 88, 1.3], [320, 78, 0.95]].map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="sway" style="animation-delay:-${i}s">${stroke('M0 0V26', c.ink, 3)}<ellipse cy="82" rx="44" ry="54" fill="${c.red}" stroke="${c.ink}" stroke-width="3"/>${[-26, 0, 26].map((d) => stroke(`M${d} ${34 + Math.abs(d) / 3}Q${d * 1.7} 82 ${d} ${130 - Math.abs(d) / 3}`, c.ink, 1.500)).join('')}${ink('M-22 26h44v10h-44zM-22 130h44v10h-44z', c.ink, 1)}</g></g>`).join('')}${ink('M96 314h248v70H96z', c.cream)}${ink('M82 314a16 35 0 1 0 28 0v70a16 35 0 1 1-28 0zM344 314a16 35 0 1 0 0 70z', c.paper)}${stroke('M128 332h180M128 348h150M128 364h168', c.ink, 4)}${seal(312, 356, 34, '印')}${swell(392, 40, c.ink, 440, 1)}`,
};

const motion = `.swell{animation:swell 4s ease-in-out infinite alternate}
@keyframes swell{from{transform:translateX(0)}to{transform:translateX(50px)}}
.glide{animation:glide 2.600s ease-in-out infinite alternate}
@keyframes glide{from{transform:translateY(-6px)}to{transform:translateY(8px)}}
.sway{animation:sway 3s ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
.comet{animation:comet 3s ease-in-out infinite}
@keyframes comet{0%,100%{opacity:.35}50%{opacity:1}}`;

const list = [
  ['dcd', 'dcd', 'Go, BuildKit', '層', 'Tower of Layers', 'pagoda', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.']],
  ['gowinbridge', 'gowinbridge', 'Go', '橋', 'Bridge of Two Shores', 'bridge', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.']],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', '守', 'The Guarded Gate', 'torii', ['Scores transactions', 'for fraud in about', '30 ms at p95.']],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', '星', 'Meeting of Stars', 'comets', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.']],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', '歌', 'Song of the Cranes', 'cranes', ['Fetches, romanizes', 'and embeds lyrics,', 'and transcribes them', 'with Whisper.']],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', '帳', 'Lanterns and Ledger', 'lanterns', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.']],
];
list.forEach(([repo, name, tools, kanji, title, print, words], i) => {
  const right = i % 2 === 0, px = right ? 40 : 480, x = right ? 522 : 52;
  save(repo, `${open(480, `${name}: ${words.join(' ')} A print called ${title}.`, motion)}
<clipPath id="w"><rect width="440" height="420"/></clipPath><g transform="translate(${px} 30)"><g clip-path="url(#w)">${prints[print]}</g><rect width="440" height="420" fill="url(#grain)"/><rect width="440" height="420" fill="none" stroke="${c.ink}" stroke-width="5"/></g>
<text x="${x}" y="82" font-size="20" fill="${c.red}">${title}</text><text class="big" x="${x}" y="144" font-size="${name.length > 10 ? 42 : 54}" fill="${c.ink}">${name}</text>${stroke(`M${x} 174q25-14 50 0t50 0 50 0`, c.blue, 4)}
${words.map((w, n) => `<text x="${x}" y="${230 + n * 38}" font-size="27" fill="${c.ink}">${w}</text>`).join('')}<text x="${x}" y="424" font-size="19" fill="${c.deep}">${tools}</text>${seal(x + 348, 100, 66, kanji)}
${petals(px, 20, 440, 7, i * 23)}${frame(960, 480)}</svg>`);
});

save('cover', `${open(700, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `${motion}
.rise{animation:rise 5s ease-in-out infinite alternate}
@keyframes rise{from{transform:translateY(6px)}to{transform:translateY(-10px)}}`)}
<rect x="19" y="19" width="922" height="200" fill="${c.ink}" opacity=".1"/><circle cx="694" cy="300" r="112" fill="${c.red}"/>${peak(660, 560, 250, 230)}${cloud(860, 250, 1.1)}${cloud(520, 330, 0.9)}
${swell(520, 180, c.blue, 960, 2)}<g class="rise"><g transform="translate(-10 660)">${wave}</g></g>${swell(590, 110, c.deep, 960, 1)}${swell(646, 60, c.ink, 960, 3)}
${petals(260, 180, 640, 16, 5)}
<text class="big" x="926" y="104" text-anchor="end" font-size="76" fill="${c.ink}">Sibi Krishnamoorthy</text><text x="926" y="148" text-anchor="end" font-size="25" fill="${c.red}">Applied AI and backend engineer</text>
${seal(894, 210, 68, '技')}
<g transform="translate(430 436)"><rect width="496" height="92" fill="${c.cream}" stroke="${c.ink}" stroke-width="4"/><text x="248" y="40" text-anchor="middle" font-size="24" fill="${c.ink}">I build AI systems and the backends</text><text x="248" y="72" text-anchor="middle" font-size="24" fill="${c.ink}">that keep them fast.</text></g>
${frame(960, 700)}</svg>`);

// Four red seals, one for each way to reach me.
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => {
  const kanji = ['家', '縁', '写', '茶'][i];
  save(name.toLowerCase(), `${open(240, name, '', 240)}${blossom(48, 56, 17, i * 20)}${blossom(192, 160, 13, i * 31)}${seal(120, 106, 124, kanji)}<text class="big" x="120" y="212" text-anchor="middle" font-size="30" fill="${c.ink}">${name}</text>${petals(40, 20, 160, 3, i * 9)}${frame(240, 240)}</svg>`);
});
