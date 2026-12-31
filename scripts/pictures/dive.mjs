// Draws the fixed slices of the dive, from the surface down. Run after adding a project: node scripts/pictures/dive.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { bubbles, c, line, open, specks, water } from '../../themes/dive.mjs';

// Water colour at the bottom of the surface slice and of each project. Day and night meet after the second project.
const depths = { light: ['#128e9a', '#0e7690', '#0d5c84'], dark: ['#174a78', '#114872', '#0d5c84'] };
const deeper = ['#0b4470', '#0a3259', '#092345', water.rag];

const dir = new URL('../../assets/dive/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');

const fish = (fill) => `<path d="M-24 0C-12-17 10-16 20-3L34-14V14L20 3C10 16-12 17-24 0z" fill="${fill}"/><path d="M-2-11Q6-2-2 10" fill="none" stroke="#000" stroke-width="2" opacity=".2"/><circle cx="-13" cy="-3" r="2.800" fill="${c.ink}"/>`;
const school = (x, y, fill, seed) => Array.from({ length: 6 }, (_, i) => `<g transform="translate(${f(x + (i % 3) * 58 + noise(seed + i) * 20)} ${f(y + Math.floor(i / 3) * 34 + noise(seed + i + 0.5) * 16)}) scale(.62)">${fish(fill)}</g>`).join('');

function surface(mode) {
  const night = mode === 'dark', H = 640, sky = night ? ['#141a44', '#4a4a86'] : ['#ffd98f', '#ff9d7d'];
  const swell = (y, h) => `M-240 ${y}${Array.from({ length: 6 }, () => `q60-${h} 120 0t120 0`).join('')}V${H}H-240z`;
  const rays = [[120, 90, 250], [330, 60, 130], [560, 110, 210], [790, 50, 120]].map(([x, w, d]) => `<path d="M${x} 330h${w}L${x + w - 60} ${330 + d}h-${w + 40}z" fill="url(#ray)"/>`).join('');
  return `${open(960, H, sky[0], sky[1], 'Sibi Krishnamoorthy, applied AI and backend engineer. A small boat on the sea, and a diver on the way down.', `.w1{animation:wave 9s linear infinite}.w2{animation:wave 6s linear infinite reverse}
@keyframes wave{to{transform:translateX(240px)}}
.boat{transform-origin:690px 300px;animation:boat 5s ease-in-out infinite alternate}
@keyframes boat{from{transform:rotate(-3deg) translateY(-3px)}to{transform:rotate(3deg) translateY(4px)}}`)}
<defs><linearGradient id="deep" gradientUnits="userSpaceOnUse" x1="0" y1="290" x2="0" y2="${H}"><stop stop-color="${night ? '#2a6796' : '#48cdc4'}"/><stop offset="1" stop-color="${depths[mode][0]}"/></linearGradient><linearGradient id="ray" x2="0" y2="1"><stop stop-color="#fff" stop-opacity="${night ? 0.12 : 0.3}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
${night ? Array.from({ length: 50 }, (_, i) => `<circle cx="${f(noise(i + 2) * 960)}" cy="${f(noise(i + 6.5) * 250)}" r="${f(0.8 + noise(i) * 1.5)}" fill="${c.cream}" opacity=".7"/>`).join('') : ''}
<circle cx="466" cy="296" r="92" fill="${night ? '#fdf0cf' : '#fff0b8'}"/>${night ? '<circle cx="440" cy="250" r="13" fill="#e6d3a8"/><circle cx="492" cy="262" r="8" fill="#e6d3a8"/>' : ''}
<g fill="${night ? '#6a689f' : '#fff'}" opacity="${night ? 0.5 : 0.75}"><path d="M60 236h150a20 20 0 0 0-22-26 34 34 0 0 0-62-8 26 26 0 0 0-44 12 14 14 0 0 0-22 22zM770 214h124a17 17 0 0 0-18-22 28 28 0 0 0-52-6 22 22 0 0 0-36 10 12 12 0 0 0-18 18z"/></g>
<text class="fat" x="44" y="108" font-size="82" fill="${night ? c.cream : '#7a2540'}">Sibi Krishnamoorthy</text><text x="48" y="160" font-size="36" fill="${night ? c.sun : '#7a2540'}">Applied AI and backend engineer</text>
<path class="w1" d="${swell(306, 26)}" fill="${night ? '#3a7bab' : '#86e0d0'}"/>
<g class="boat"><path d="M690 292V196" stroke="#5b2233" stroke-width="7"/><path d="M698 200Q764 236 758 276H698z" fill="${c.cream}"/><path d="M682 214Q640 246 640 276H682z" fill="${c.coral}"/><path d="M606 286H778Q766 330 734 332H650Q618 330 606 286z" fill="#8f2f45"/><path d="M606 286H778L775 298H609z" fill="${c.sun}"/></g>
<path class="w2" d="${swell(322, 22)}" fill="url(#deep)"/>${rays}
<path d="M734 326Q850 340 926 420V${H}" fill="none" stroke="${c.cream}" stroke-width="2.500" opacity=".5"/>
<g fill="${night ? c.cream : c.ink}"><text x="48" y="432" font-size="33">I build AI systems and the</text><text x="48" y="474" font-size="33">backends that keep them fast.</text></g><text class="fat" x="48" y="548" font-size="38" fill="${night ? c.sun : c.cream}">Dive in, it gets darker.</text><path class="bob" d="M70 574v34M54 594l16 18 16-18" fill="none" stroke="${night ? c.sun : c.cream}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(720 492)"><g class="bob"><g transform="rotate(38)"><path d="M58-10L122-30 128-14 66 6zM60 8L126 16 122 32 60 22z" fill="${c.sun}"/><rect x="-34" y="-34" width="74" height="24" rx="12" fill="${c.coral}"/><path d="M-52-14Q0-26 64-12V18Q0 28-52 14z" fill="#1c2f55"/><path d="M-20 14Q-44 44-78 40" fill="none" stroke="#1c2f55" stroke-width="15" stroke-linecap="round"/><circle cx="-80" cy="40" r="9" fill="#d99a72"/><circle cx="-68" r="27" fill="#1c2f55"/><rect x="-98" y="-14" width="34" height="27" rx="11" fill="${c.sun}"/><rect x="-93" y="-9" width="24" height="17" rx="7" fill="#bff3f5"/><path d="M-40-26Q-62-46-84-18" fill="none" stroke="${c.ink}" stroke-width="5"/></g></g></g>
${bubbles(3, 690, 500, 6)}${school(470, 560, night ? '#7fb0d8' : '#ffe08a', 8)}</svg>`;
}

const at = (x, y, body, move = 'bob') => `<g transform="translate(${x} ${y})"><g class="${move}">${body}</g></g>`;

// One creature or wreck for each project, drawn around 0,0 and about 400 wide.
const whale = `<path d="M-206 14C-196-66-96-98 8-82 88-70 136-34 166-8 178-34 182-58 174-84 158-90 146-104 146-122 172-124 194-112 202-94 212-112 236-122 260-114 254-92 236-78 212-72 212-16 164 48 74 72-18 96-152 86-190 48-202 36-208 26-206 14z" fill="#3468a8"/><path d="M-206 14C-196-66-96-98 8-82 60-73 98-56 128-37 60-62-40-66-110-40-160-22-190 0-206 14z" fill="#5590cf"/>
<path d="M-204 22C-150 46-60 48 34 24 10 66-40 88-100 82-152 78-192 60-204 22z" fill="${c.cream}"/><path d="M-196 40C-150 60-70 62 14 44M-182 54C-140 72-70 74-6 60" fill="none" stroke="#c9b48e" stroke-width="5"/><path d="M-160 68C-120 82-70 84-26 72" fill="none" stroke="${c.coral}" stroke-width="9" stroke-linecap="round"/>
<path d="M-54 34C-48 78-14 116 30 122 32 84 8 48-20 28z" fill="#234f86"/><circle cx="-128" cy="6" r="8" fill="${c.ink}"/><circle cx="-131" cy="3" r="2.600" fill="#fff"/><path d="M-146-10Q-130-20-112-10" fill="none" stroke="#1a3d6c" stroke-width="5" stroke-linecap="round"/>`;
const penguin = `<g transform="rotate(4)"><rect x="-96" y="-116" width="212" height="232" rx="12" fill="#6e4a3a"/><path d="M-80-100H4V-6H-80zM16-100H100V-6H16zM-80 6H4V100H-80zM16 6H100V100H16z" fill="#8fe3ea" opacity=".85"/><path d="M-80-60L-40-100H-14L-80-34zM16 60L64 6H86L16 86z" fill="#fff" opacity=".4"/></g>
<g transform="rotate(-14)"><path d="M100-14l68-24-12 28zM104 6l70 12-24 18z" fill="${c.sun}"/><path d="M-128 2C-104-48 40-62 148-4 52 58-92 54-128 2z" fill="#1b2542"/><path d="M-120 12C-74 40 40 40 130 4 48 52-86 54-120 12z" fill="${c.cream}"/><circle cx="-128" cy="-6" r="37" fill="#1b2542"/><path d="M-150 14q18 14 44 6l-8-26q-26-8-38 4z" fill="${c.cream}"/><path d="M-160-10L-200 4-158 12z" fill="${c.sun}"/><circle cx="-138" cy="-12" r="6" fill="#fff"/><circle cx="-140" cy="-12" r="3" fill="${c.ink}"/><path d="M-30-24C6-86 50-104 82-98 78-64 48-26 14-14z" fill="#2c3a62"/></g>`;
const guard = `${Array.from({ length: 20 }, (_, i) => { const r = Math.floor(i / 4), odd = i === 6; return odd ? '' : `<g transform="translate(${-150 + (i % 4) * 92 + (r % 2) * 34} ${-112 + r * 56})">${fish(['#6fc4d6', '#8ad4de', '#5cb0c8'][i % 3])}</g>`; }).join('')}
<g transform="translate(68 -56)">${fish(c.coral)}<path d="M-24-7H-2L-6 3H-20z" fill="${c.ink}"/><circle cx="-14" cy="-3" r="2" fill="#fff"/><g class="spin"><circle cx="4" r="46" fill="none" stroke="${c.sun}" stroke-width="7" stroke-dasharray="54 18.200"/></g></g>`;
const jelly = (fill, s) => `<g transform="scale(${s})"><path d="M-26 6q-8 30 2 58M-9 8q8 32-2 68M9 8q-8 30 2 60M26 6q8 28-2 62" fill="none" stroke="${fill}" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M-42 10C-46-52 46-52 42 10q-10 9-21 0-10 9-21 0-11 9-21 0-11 9-21 0z" fill="${fill}"/><path d="M-26-8Q-20-28 0-30" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>`;
const wreck = `<g transform="rotate(-16)"><path d="M-46-16H-190L-206 30H-46zM46-16H132L120 30H46z" fill="#2f6fa8"/><path d="M-84-16L-88 30M-122-16L-128 30M-160-16L-170 30M88-16L84 30M-46 7H-198M46 7H126" stroke="#9ccbe8" stroke-width="4"/><rect x="-48" y="-50" width="96" height="106" rx="9" fill="#d79a3c"/><path d="M-48-14H48M-10-50V56" stroke="#8f5f22" stroke-width="5"/><path d="M4-50V-78" stroke="${c.cream}" stroke-width="7"/><path d="M-40-116A46 46 0 0 0 46-100z" fill="${c.cream}"/><circle cx="8" cy="-128" r="7" fill="${c.coral}"/><path d="M-48 30q20-14 40 2t34-2 22 6V48q0 8-9 8H-39q-9 0-9-8z" fill="#3b8f7c"/></g>`;
const arms = [['M-52 26C-96 40-150 24-160 66S-120 104-112 78', 21], ['M-34 38C-64 84-114 84-104 124S-60 130-70 106', 20], ['M-10 44C-20 92-44 112-22 136', 19], ['M12 44C18 92 48 108 28 138', 19], ['M36 38C66 80 112 78 106 120S64 132 72 104', 20], ['M52 26C100 36 152 14 162 58S124 100 114 74', 21]];
const octopus = `${arms.map(([d, w]) => `<path d="${d}" fill="none" stroke="#c2456b" stroke-width="${w}" stroke-linecap="round"/>`).join('')}${arms.map(([d]) => `<path d="${d}" fill="none" stroke="#ff9fb0" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 15"/>`).join('')}<path d="M-72 22C-104-112 104-112 72 22 74 52 42 58 0 58S-74 52-72 22z" fill="#dd5c80"/><path d="M-52-26C-44-62-14-74 14-72" fill="none" stroke="#ff9fb0" stroke-width="9" stroke-linecap="round"/>
<circle cx="-27" cy="8" r="17" fill="#fff"/><circle cx="27" cy="8" r="17" fill="#fff"/><circle cx="-24" cy="11" r="8" fill="${c.ink}"/><circle cx="30" cy="11" r="8" fill="${c.ink}"/><path d="M-13 34Q0 45 13 34" fill="none" stroke="#7d2444" stroke-width="5" stroke-linecap="round"/>
<path d="M-84-8C-88-112 88-112 84-8" fill="none" stroke="${c.sun}" stroke-width="12"/><rect x="-104" y="-20" width="34" height="54" rx="15" fill="${c.sun}"/><rect x="70" y="-20" width="34" height="54" rx="15" fill="${c.sun}"/>
<g fill="${c.cream}"><path class="rise" d="M126-40V-92l34-8v50" stroke="${c.cream}" stroke-width="6" fill="none"/><g class="rise"><ellipse cx="118" cy="-40" rx="12" ry="9"/><ellipse cx="152" cy="-50" rx="12" ry="9"/></g></g>`;
const angler = `<circle cx="-112" cy="-66" r="118" fill="url(#lamp)"/><g transform="translate(-150 36) rotate(-9)"><path d="M-46-66H46V66L30 56 15 66 0 56-15 66-30 56-46 66z" fill="${c.cream}"/><path d="M-30-44H30M-30-24H12M-30 16H30M-30 36H4" stroke="#8fa3bd" stroke-width="7" stroke-linecap="round"/><rect x="-36" y="-12" width="72" height="17" rx="4" fill="${c.sun}"/><path d="M-30-4H22" stroke="${c.ink}" stroke-width="7" stroke-linecap="round"/></g>
<path d="M146-14C176-50 206-52 214-46 202-20 202 26 216 52 188 56 164 40 146 20z" fill="#35538a"/><path d="M40-78C58-120 98-124 118-112 104-96 102-78 108-58z" fill="#35538a"/><path d="M-62-22C-46-84 40-104 106-60 156-26 164 26 128 62 76 110-26 104-62 56L6 34z" fill="#4a6cab"/><path d="M-62 56L6 34C40 76 90 80 128 62 76 110-26 104-62 56z" fill="#6f8fc7"/>
<path d="M-62-22L6 34-62 56C-44 40-44 0-62-22z" fill="#1a1230"/><path d="M-54-15l2 24 12-13zM-34 1l1 23 13-12zM-52 53l5-22 12 16zM-31 46l5-20 11 14z" fill="#fff"/><circle cx="4" cy="-34" r="17" fill="#fff"/><circle cx="-3" cy="-33" r="8" fill="${c.ink}"/><path d="M-16-54L22-50" stroke="#2c4678" stroke-width="7" stroke-linecap="round"/><path d="M58 22C84 18 104 30 108 52 84 58 66 46 58 22z" fill="#35538a"/>
<path d="M8-76C-8-142-84-146-108-86" fill="none" stroke="#4a6cab" stroke-width="7" stroke-linecap="round"/><circle cx="-110" cy="-72" r="16" fill="#fff6c9"/>`;

const stops = [
  ['dcd', 'dcd', '20 m', 'Go, BuildKit', ['Tells you why a Docker layer', 'missed the build cache, down', 'to the file that changed.'], whale, 'A whale with one belly stripe out of place'],
  ['gowinbridge', 'gowinbridge', '90 m', 'Go', ['Runs Windows binaries from', 'WSL, with path translation', 'and interactive terminals.'], penguin, 'A penguin swimming through a window'],
  ['realtime-fraud-engine', 'PayShield', '200 m', 'FastAPI, Redis, XGBoost', ['Scores transactions for', 'fraud in about 30 ms at p95.'], guard, 'A shoal of fish with one masked impostor circled'],
  ['Project-Epoch-Zero', 'Epoch Zero', '500 m', 'PyTorch, SGP4, Three.js', ['Predicts satellite', 'conjunctions with a physics-', 'informed neural network.'], wreck, 'A sunken satellite with two jellyfish'],
  ['LyricFlow', 'LyricFlow', '900 m', 'Python, FastAPI, Textual', ['Fetches, romanizes and', 'embeds lyrics, and transcribes', 'them with Whisper.'], octopus, 'An octopus wearing headphones'],
  ['rag-invoice-processor', 'Invoice RAG', '1,400 m', 'FastAPI, vector search', ['Checks invoices against', 'reimbursement policy and', 'answers questions about them.'], angler, 'An anglerfish reading an invoice by its own light'],
];

stops.forEach(([repo, name, depth, tools, words, art, seen], i) => {
  const H = 380, left = i % 2 === 1; // the picture swaps sides on the way down
  const draw = (top, bottom) => `${open(960, H, top, bottom, `${name}: ${words.join(' ').replace('physics- ', 'physics-')} ${seen}.`, `.spin{transform-origin:4px 0;animation:spin 9s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}`)}
<defs><radialGradient id="lamp"><stop stop-color="#fff0a8" stop-opacity=".75"/><stop offset=".4" stop-color="#ffd25e" stop-opacity=".28"/><stop offset="1" stop-color="#ffd25e" stop-opacity="0"/></radialGradient></defs>
${specks(100 * (i + 1), 26, H)}${line(H, depth, 52)}${at(left ? 236 : art === whale ? 648 : 668, left ? 196 : 218, art)}${art === wreck ? at(70, 86, jelly('#ff9fb0', 0.8)) + at(410, 250, jelly('#b9a5ff', 0.75), 'bob slow') : ''}
<g transform="translate(${left ? 486 : 48} 0)"><text class="fat" y="142" font-size="56" fill="${c.cream}">${name}</text>${words.map((w, n) => `<text y="${190 + n * 37}" font-size="29" fill="#fff">${w}</text>`).join('')}<text y="${190 + words.length * 37 + 12}" font-size="26" fill="${c.sun}">${tools}</text></g></svg>`;
  if (i < 2) for (const mode of ['light', 'dark']) save(`${repo}-${mode}`, draw(depths[mode][i], depths[mode][i + 1]));
  else save(repo, draw([depths.light[2], ...deeper][i - 2], deeper[i - 2]));
});
for (const mode of ['light', 'dark']) save(`surface-${mode}`, surface(mode));

// Four bottles on the sand, side by side, one for each way to reach me.
const glass = ['#4fae8f', '#4a9cc4', '#e0785a', '#d9a53c'];
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => save(name.toLowerCase(), `${open(240, 230, c.sand, c.sandDark, name)}
<g fill="${c.sandDark}" opacity=".5">${Array.from({ length: 12 }, (_, n) => `<ellipse cx="${f(8 + noise(i * 20 + n) * 224)}" cy="${f(10 + noise(i * 20 + n + 0.5) * 210)}" rx="${f(2 + noise(n) * 4)}" ry="2"/>`).join('')}</g>
<ellipse cx="120" cy="136" rx="98" ry="15" fill="#5a3f33" opacity=".5"/><g transform="translate(120 96) rotate(${[-9, 7, -6, 10][i]})"><path d="M-92-30Q-92-42-80-42H28Q48-42 58-20H92V20H58Q48 42 28 42H-80Q-92 42-92 30z" fill="${glass[i]}" opacity=".85"/><rect x="88" y="-16" width="20" height="32" rx="4" fill="#8a5a38"/><rect x="-76" y="-22" width="104" height="44" rx="5" fill="${c.cream}"/><path d="M-72-14V14M20-14V14" stroke="#d9bd8c" stroke-width="5"/><path d="M-80-34H26" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>
<text x="120" y="200" text-anchor="middle" font-size="37" fill="${c.cream}">${name}</text></svg>`));
