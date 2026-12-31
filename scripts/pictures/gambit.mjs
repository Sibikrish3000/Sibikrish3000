// Draws the Sovereign, one chess machine for each project, and the banners. Run after changing a project: node scripts/pictures/gambit.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { c, open, pawn } from '../../themes/gambit.mjs';

const dir = new URL('../../assets/gambit/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');

// A chequered floor in perspective, vanishing at (vx, top - 160).
function floor(top, bottom, light, dark, vx = 480) {
  const rows = [0, 0.24, 0.56, 1].map((t) => top + (bottom - top) * t), at = (x, y) => f(vx + (x - vx) * (y - top + 160) / 160);
  let d = '';
  for (let r = 0; r < 3; r++) for (let i = -8; i < 24; i++) if ((i + r) % 2 === 0) { const x = i * 64; d += `M${at(x, rows[r])} ${f(rows[r])}L${at(x + 64, rows[r])} ${f(rows[r])} ${at(x + 64, rows[r + 1])} ${f(rows[r + 1])} ${at(x, rows[r + 1])} ${f(rows[r + 1])}z`; }
  return `<rect y="${top}" width="960" height="${bottom - top}" fill="${light}"/><path d="${d}" fill="${dark}"/>`;
}

function sovereign() {
  const H = 640;
  const giant = (x, s, head) => `<g transform="translate(${x} 540) scale(${s})"><path d="M-74 0C-60-50-30-90-28-190H28C30-90 60-50 74 0zM-46-190H46V-206H-46z"/>${head}</g>`;
  const pleats = Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (0.02 + i * 0.96 / 14); return `<path d="M0 0L${f(Math.cos(a - 0.1) * 104)} ${f(Math.sin(a - 0.1) * 46)}L${f(Math.cos(a + 0.1) * 104)} ${f(Math.sin(a + 0.1) * 46)}z" fill="${i % 2 ? c.bone : c.shade}"/>`; }).join('');
  return `${open(H, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `.hold{animation:hold 5s ease-in-out infinite alternate}
@keyframes hold{from{transform:none}to{transform:translateY(-9px)}}
.drift{animation:drift 16s ease-in-out infinite alternate}
@keyframes drift{from{transform:translateX(-26px)}to{transform:translateX(26px)}}`, `<linearGradient id="sky" x2="0" y2="1"><stop stop-color="${c.ink}"/><stop offset=".6" stop-color="${c.green}"/><stop offset="1" stop-color="${c.moss}"/></linearGradient>`)}
<rect width="960" height="${H}" fill="url(#sky)"/><circle cx="762" cy="226" r="186" fill="${c.red}"/>
<g fill="#2b5449">${giant(96, 1.05, '<path d="M-44-206V-262H-22V-244H-10V-262H10V-244H22V-262H44V-206z"/>')}${giant(286, 0.8, '<path d="M0-206C-46-232-30-282 0-306 30-282 46-232 0-206z"/>')}${giant(446, 0.94, '<circle cy="-240" r="40"/>')}</g>
<g class="drift" fill="${c.mist}" opacity=".22"><ellipse cx="190" cy="500" rx="290" ry="24"/><ellipse cx="620" cy="516" rx="330" ry="20"/></g>
${floor(530, H, c.bone, c.ink, 420)}<path d="M0 530H960" stroke="${c.brass}" stroke-width="5"/>
<g transform="translate(748 0)"><path d="M-70 262C-122 330-150 470-176 640H176C160 470 128 330 70 262z" fill="${c.wine}"/><path d="M-52 262C-84 350-92 480-98 640H98C92 480 84 350 52 262z" fill="#b5301f"/><path d="M-15 280L-24 640H24L15 280z" fill="${c.ink}"/><g fill="${c.brass}">${[346, 404, 462, 520, 578].map((y) => `<circle cx="-42" cy="${y}" r="7"/><circle cx="42" cy="${y}" r="7"/>`).join('')}</g><path d="M-176 640C-150 470-122 330-70 262M176 640C160 470 128 330 70 262" fill="none" stroke="${c.brass}" stroke-width="6"/>
<path d="M62 282C122 318 136 400 112 470L58 494 48 462 78 440C82 390 70 350 44 330z" fill="#96271c"/><path d="M58 494L30 500 26 470 50 460z" fill="${c.bone}"/>
<g class="hold"><path d="M-56 276C-120 296-176 330-226 384L-196 424C-150 390-100 372-44 366z" fill="#96271c"/><path d="M-232 380L-190 430-206 440-246 392z" fill="${c.brass}"/><path d="M-240 396L-210 430C-226 446-244 452-262 448L-284 462-292 452-272 434-298 438-300 426-268 416C-262 406-252 400-240 396z" fill="${c.bone}"/><g transform="translate(-294 506)">${pawn(4, c.red)}</g></g>
<g transform="translate(0 240)">${pleats}<ellipse rx="42" ry="17" fill="${c.ink}"/></g>
<path d="M-46 142C-46 208-24 246 0 254 24 246 46 208 46 142 46 112-46 112-46 142z" fill="${c.bone}"/><path d="M46 142C46 208 24 246 0 254 12 220 18 170 14 120 34 122 46 130 46 142z" fill="${c.shade}"/><path d="M-32 172Q-21 181-10 172M10 172Q21 181 32 172" fill="none" stroke="${c.ink}" stroke-width="5" stroke-linecap="round"/><path d="M-21 184V212" stroke="${c.red}" stroke-width="5" stroke-linecap="round"/><path d="M-9 225Q0 229 9 225" fill="none" stroke="${c.ink}" stroke-width="4" stroke-linecap="round"/>
<path d="M-54 138V74H-32V94H-12V74H12V94H32V74H54V138Q0 120-54 138z" fill="${c.brass}"/><path d="M-54 138Q0 120 54 138V124Q0 106-54 124z" fill="#a87322"/><circle cy="106" r="8" fill="${c.ink}"/></g>
<g fill="${c.bone}"><text class="show" x="40" y="118" font-size="104">Sibi</text><text class="show" x="40" y="200" font-size="77">Krishnamoorthy</text><text x="42" y="256" font-size="35" fill="${c.brass}">Applied AI and backend engineer</text><text x="42" y="304" font-size="28">I build AI systems and the</text><text x="42" y="338" font-size="28">backends that keep them fast.</text></g></svg>`;
}

// Each machine stands on y = 0 and is about 330 tall. b is its body, s its shade.
const legs = (b, s) => `<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M-34-86L-70-50-62-6M34-86L70-50 62-6" stroke="${s}" stroke-width="17"/><path d="M0-86V-6" stroke="${s}" stroke-width="17"/></g><g fill="${c.brass}"><circle cx="-70" cy="-50" r="10"/><circle cx="70" cy="-50" r="10"/><circle cy="-48" r="10"/></g><path d="M-86 0L-76-16H-46L-40 0zM40 0L46-16H76L86 0zM-24 0L-14-16H14L24 0z" fill="${b}"/>`;
const body = (b, s) => `<path d="M-72-78C-62-124-34-140-30-214H30C34-140 62-124 72-78z" fill="${b}"/><path d="M72-78C62-124 34-140 30-214H12C14-140 34-120 38-78z" fill="${s}"/><path d="M-78-92H78V-74H-78z" fill="${c.brass}"/><path d="M-48-226H48V-210H-48z" fill="${c.brass}"/>`;
const eye = (y, w = 40) => `<rect x="${-w / 2}" y="${y}" width="${w}" height="9" rx="4" fill="${c.ink}"/><rect class="eye" x="-7" y="${y}" width="14" height="9" rx="4" fill="${c.red}"/>`;

const rook = (b, s) => `${legs(b, s)}${[0, 1, 2, 3].map((i) => { const y = -126 - i * 42; return `<g${i === 2 ? ' class="slip"' : ''}><rect x="-58" y="${y}" width="116" height="38" fill="${i === 2 ? c.red : b}"/><rect x="26" y="${y}" width="32" height="38" fill="${i === 2 ? '#a52a1b' : s}"/><path d="M-44 ${y + 19}H6" stroke="${c.brass}" stroke-width="4"/></g>`; }).join('')}<path d="M-70-88H70V-74H-70z" fill="${c.brass}"/><path d="M-72-256V-326H-42V-302H-16V-326H16V-302H42V-326H72V-256z" fill="${b}"/><path d="M42-326H72V-256H34V-302H42z" fill="${s}"/>${eye(-286, 60)}`;
const knight = (b, s) => `<g class="leap">${legs(b, s)}${body(b, s)}<path d="M-44-226C-46-264-20-276-16-292L-66-268C-84-262-94-282-82-294L-34-338-30-364-8-344C44-338 66-290 50-226z" fill="${b}"/><path d="M-8-344C44-338 66-290 50-226H24C38-280 24-318-8-344z" fill="${s}"/><path d="M4-346L22-352 22-334 42-334 38-314 58-306 48-290 64-274 50-260" fill="none" stroke="${c.red}" stroke-width="9" stroke-linejoin="round"/><circle cx="-24" cy="-314" r="7" fill="${c.red}" class="eye"/></g>
<g transform="translate(-140 0)"><rect x="-34" y="-62" width="68" height="62" fill="${c.red}"/><path d="M-22-50h20v18h-20zM2-50h20v18H2zM-22-28h20v18h-20zM2-28h20v18H2z" fill="${c.bone}"/></g><g transform="translate(140 0)"><rect x="-34" y="-62" width="68" height="62" fill="${c.brass}"/><path d="M-20-46L-4-32-20-18M2-16H22" fill="none" stroke="${c.ink}" stroke-width="7"/></g>`;
const guard = (b, s) => `${legs(b, s)}${body(b, s)}<circle cy="-268" r="48" fill="${b}"/><path d="M16-313A48 48 0 0 1 16-223 70 70 0 0 0 16-313z" fill="${s}"/>${eye(-276, 58)}<path d="M36-190L-66-170" stroke="${s}" stroke-width="16" stroke-linecap="round"/><path d="M-128-232Q-88-222-48-232V-150Q-52-104-88-82-124-104-128-150z" fill="${c.red}" stroke="${c.brass}" stroke-width="8"/><path d="M-108-158L-92-140-66-178" fill="none" stroke="${c.bone}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
${[0, 1, 2].map((i) => `<g transform="translate(-170 ${-206 + i * 48})"><g class="coin" style="animation-delay:-${i * 0.8}s"><circle r="15" fill="${i === 1 ? c.red : c.brass}" stroke="${c.ink}" stroke-width="4"/><path d="M0-7V7" stroke="${c.ink}" stroke-width="4"/></g></g>`).join('')}`;
const bishop = (b, s) => `${legs(b, s)}${body(b, s)}<path d="M0-226C-66-250-46-318 0-352 46-318 66-250 0-226z" fill="${b}"/><path d="M0-226C36-262 30-318 0-352 46-318 66-250 0-226z" fill="${s}"/><path d="M4-330L32-292" stroke="${c.red}" stroke-width="10"/><circle cy="-358" r="10" fill="${c.brass}"/>${eye(-272, 46)}
<g fill="none" stroke="${c.brass}" stroke-width="4" stroke-dasharray="4 9" stroke-linecap="round"><path d="M-160-330L160-120M160-330L-160-120"/></g>${[[1, c.red], [-1, c.bone]].map(([d, col], i) => `<g transform="scale(${d} 1)"><g class="sat" style="animation-delay:-${i * 1.3}s"><path d="M-26-7H26V7H-26z" fill="${c.brass}"/><rect x="-10" y="-11" width="20" height="22" fill="${col}" stroke="${c.ink}" stroke-width="3"/></g></g>`).join('')}`;
const queen = (b, s) => `${legs(b, s)}${body(b, s)}<path d="M-40-226L-62-312-32-284-18-326 0-288 18-326 32-284 62-312 40-226z" fill="${b}"/><path d="M18-326L32-284 62-312 40-226H14z" fill="${s}"/><g fill="${c.red}"><circle cx="-62" cy="-314" r="9"/><circle cx="-18" cy="-330" r="9"/><circle cx="18" cy="-330" r="9"/><circle cx="62" cy="-314" r="9"/></g>${eye(-256, 46)}<path d="M26-186L74-196" stroke="${s}" stroke-width="16" stroke-linecap="round"/><path d="M62-208L124-246V-148L62-182z" fill="${c.brass}"/><ellipse cx="124" cy="-197" rx="13" ry="49" fill="${c.red}"/><g fill="none" stroke="${c.red}" stroke-width="8" stroke-linecap="round">${[0, 1, 2].map((i) => `<path class="wave" style="animation-delay:${i * 0.4}s" d="M${148 + i * 18} ${-222 - i * 12}Q${164 + i * 20}-197 ${148 + i * 18} ${-172 + i * 12}"/>`).join('')}</g>`;
const king = (b, s) => `${legs(b, s)}${body(b, s)}<path d="M-38-226L-56-296Q0-324 56-296L38-226z" fill="${b}"/><path d="M20-312Q42-306 56-296L38-226H12z" fill="${s}"/><path d="M-7-366H7V-348H24V-334H7V-306H-7V-334H-24V-348H-7z" fill="${c.red}"/>${eye(-266, 50)}<path d="M-28-186L-84-176" stroke="${s}" stroke-width="16" stroke-linecap="round"/><g class="stamp"><path d="M-100-206H-80V-160H-100zM-116-162H-64V-146H-116z" fill="${c.red}"/></g><path d="M-170-124H-52V-112H-138C-126-90-150-60-138-34Q-132-12-110 0H-170Q-184-30-172-60-160-90-170-124z" fill="${c.brass}"/><path d="M-160-124H-52V-114H-160z" fill="#f6d68b"/><path d="M-160-84H-146M-164-62H-150M-164-40H-150" stroke="${c.ink}" stroke-width="5"/>`;

const pieces = [
  ['dcd', 'dcd', 'Go, BuildKit', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], rook, 'A rook machine built from layers, with one sliding out of line'],
  ['gowinbridge', 'gowinbridge', 'Go', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], knight, 'A knight machine leaping between a window and a terminal'],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], guard, 'A pawn machine checking coins behind a red shield'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], bishop, 'A bishop machine watching two satellites cross on the diagonals'],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], queen, 'A queen machine singing through a brass horn'],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], king, 'A king machine stamping a long invoice'],
];
pieces.forEach(([repo, name, tools, words, draw, seen], i) => {
  const H = 440, light = i % 2 === 0, bg = light ? c.bone : c.green, text = light ? c.ink : c.bone;
  save(repo, `${open(H, `${name}: ${words.join(' ')} ${seen}.`, `.eye{animation:eye 5s ease-in-out infinite}
@keyframes eye{0%,100%{transform:translateX(-9px)}50%{transform:translateX(9px)}}
.slip{animation:slip 4s ease-in-out infinite alternate}
@keyframes slip{from{transform:translateX(10px)}to{transform:translateX(34px)}}
.leap{animation:leap 3s ease-in-out infinite alternate}
@keyframes leap{from{transform:none}to{transform:translateY(-12px) rotate(-3deg)}}
.coin{animation:coin 2.400s ease-in infinite}
@keyframes coin{0%{transform:translateX(-16px);opacity:0}30%{opacity:1}80%,100%{transform:translateX(22px);opacity:0}}
.sat{animation:sat 8s linear infinite}
@keyframes sat{from{transform:translate(-160px,-330px) rotate(33deg)}to{transform:translate(160px,-120px) rotate(33deg)}}
.wave{animation:wave 1.800s ease-out infinite}
@keyframes wave{0%,100%{opacity:.15}40%{opacity:1}}
.stamp{animation:stamp 2.600s ease-in-out infinite}
@keyframes stamp{0%,60%,100%{transform:none}75%{transform:translateY(22px)}}`)}
<rect width="960" height="${H}" fill="${bg}"/>${floor(356, H, light ? c.shade : c.moss, light ? c.green : c.ink)}
<g transform="translate(${light ? 730 : 230} 404)"><circle cy="-206" r="156" fill="${light ? '#e3d5b2' : '#285247'}"/><ellipse rx="128" ry="12" fill="#000" opacity=".3"/>${draw(light ? c.green : c.bone, light ? c.ink : c.shade)}</g>
<g transform="translate(${light ? 44 : 474} 0)" fill="${text}"><text class="show" y="92" font-size="68">${name}</text>${words.map((w, n) => `<text y="${142 + n * 38}" font-size="34">${w}</text>`).join('')}<text y="${152 + words.length * 38}" font-size="28" fill="${light ? '#a52a1b' : c.brass}">${tools}</text></g></svg>`);
});
save('sovereign', sovereign());

// Four banners side by side, one for each way to reach me.
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => {
  const red = i % 2 === 0, fill = red ? c.red : c.bone;
  save(name.toLowerCase(), `${open(250, name, `.sway{transform-origin:120px 30px;animation:sway 4s ease-in-out infinite alternate;animation-delay:-${i}s}
@keyframes sway{from{transform:rotate(-1.500deg)}to{transform:rotate(1.500deg)}}`, '', 240)}
<rect width="240" height="250" fill="${c.green}"/><rect y="24" width="240" height="10" fill="${c.brass}"/><g class="sway"><path d="M32 30H208V222L120 190 32 222z" fill="${fill}"/><path d="M42 30V206L120 178 198 206V30" fill="none" stroke="${red ? c.brass : c.red}" stroke-width="4"/><g transform="translate(120 114)">${pawn(3.3, c.ink)}</g><text x="120" y="156" text-anchor="middle" font-size="35" fill="${c.ink}">${name}</text></g></svg>`);
});
