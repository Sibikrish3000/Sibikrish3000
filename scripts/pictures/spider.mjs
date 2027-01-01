// Draws the cover, a hero for each project and the stickers. Run after changing a project: node scripts/pictures/spider.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { c, caption, gutter, hanging, head, open, web } from '../../themes/spider.mjs';

const dir = new URL('../../assets/spider/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const sway = `.sway{animation:sway 4s ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}`;
const city = (y, h, color, seed, lit) => { let x = 12, out = ''; for (let i = 0; x < 948; i++) { const w = 60 + noise(seed + i) * 70, top = y + noise(seed + i + 9) * h; out += `<path d="M${f(x)} ${f(top)}h${f(w)}V640H${f(x)}z" fill="${color}"/>`; if (lit) for (let r = 0; r < 5; r++) for (let k = 0; k < 3; k++) if (noise(seed + i * 31 + r * 7 + k) > 0.62) out += `<path d="M${f(x + 10 + k * (w - 20) / 3)} ${f(top + 14 + r * 30)}h10v14h-10z" fill="${c.yellow}"/>`; x += w; } return out; };

// Miles swings across the cover on a web line.
function cover() {
  const H = 640;
  return `${open(H, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', c.purple, sway)}
<circle cx="800" cy="190" r="150" fill="${c.pink}"/><circle cx="800" cy="190" r="150" fill="url(#dot)" opacity=".25"/>${city(380, 120, '#2a1352', 3)}${city(470, 110, c.ink, 21, true)}${web(12, 12, 230)}
<g transform="translate(770 10)"><g class="sway" style="transform-origin:0 0"><g transform="translate(0 66) scale(0.95)">${hanging({ chest: '#1b1826', boots: '#1b1826', web: c.red, rim: c.red, emblem: c.red })}</g></g></g>
<g stroke="${c.ink}" stroke-width="14" paint-order="stroke" stroke-linejoin="round"><text class="bang" x="48" y="168" font-size="170" fill="${c.yellow}">SIBI</text><text class="bang" x="48" y="262" font-size="98" fill="#fff">KRISHNAMOORTHY</text></g>
<g stroke="${c.cyan}" stroke-width="3" fill="none" transform="translate(6 -5)" opacity=".8"><text class="bang" x="48" y="168" font-size="170">SIBI</text></g>
${caption(36, 296, 520, 196)}<text class="bang" x="62" y="348" font-size="39" fill="${c.red}">Applied AI and backend engineer</text><text x="62" y="406" font-size="29" fill="${c.ink}">I build AI systems and the</text><text x="62" y="446" font-size="29" fill="${c.ink}">backends that keep them fast.</text>
${caption(36, 536, 350, 62, c.yellow)}<text class="bang" x="58" y="580" font-size="38" fill="${c.ink}">Swing down the page!</text>${gutter(H)}</svg>`;
}

const classic = { chest: c.red, flank: c.blue, legs: c.blue, boots: c.red };
const miles = { chest: '#1b1826', boots: '#1b1826', web: c.red, rim: c.red, emblem: c.red };
const phones = `<path d="M-57 4C-68-88 68-88 57 4" fill="none" stroke="${c.paper}" stroke-width="11"/><g fill="${c.yellow}" stroke="${c.ink}" stroke-width="4"><rect x="-72" y="-12" width="25" height="46" rx="10"/><rect x="47" y="-12" width="25" height="46" rx="10"/></g>`;
const heroes = [
  ['dcd', 'dcd', 'Go, BuildKit', c.cyan, 'Spider-Man checks the layers', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], classic],
  ['gowinbridge', 'gowinbridge', 'Go', c.yellow, 'Spider-Gwen crosses worlds', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], { chest: '#fdfdff', flank: '#22202c', boots: c.cyan, web: null, rim: c.pink, emblem: '#22202c', headExtra: `<path d="M-64 40C-90-56-48-88 0-88S90-56 64 40C68-24 46-66 0-66S-68-24-64 40z" fill="#fdfdff" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-60 14C-66-42-36-71 0-71S66-42 60 14" fill="none" stroke="${c.pink}" stroke-width="6"/>` }],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', c.pink, '2099 stops the bad ones', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], { chest: '#233a8c', boots: '#233a8c', web: null, rim: c.red, emblem: c.red, extra: `<path d="M-50 252L-12 292M50 252L12 292" stroke="${c.red}" stroke-width="9" stroke-linecap="round"/>` }],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', c.blue, 'Noir watches the night', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], { chest: '#4a4a55', flank: '#2a2a33', boots: '#17171d', gloves: '#17171d', mask: '#3c3c46', web: null, emblem: '#9a9aa6', extra: `<path d="M-34 172C-58 210-92 196-108 152-82 168-60 158-48 132-46 156-34 168-18 170zM34 172C58 210 92 196 108 152 82 168 60 158 48 132 46 156 34 168 18 170z" fill="#2a2a33" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/>`, headExtra: `<path d="M-80-40C-40-56 40-56 80-40 40-26-40-26-80-40zM-46-44C-50-98-26-98 0-90 26-98 50-98 46-44z" fill="#17171d" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-45-54Q0-42 45-54" fill="none" stroke="#6a6a75" stroke-width="7"/><g fill="none" stroke="#c9c9d2" stroke-width="5"><circle cx="-27" cy="2" r="23"/><circle cx="27" cy="2" r="23"/><path d="M-4 0h8"/></g>` }],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', c.purple, 'Miles hears every line', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], { ...miles, headExtra: phones }],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', c.red, 'Spider-Ham reads the bill', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], { ...classic, chest: '#c8102e', boots: '#c8102e', headExtra: `<path d="M-48-36C-60-56-64-72-62-90-44-82-28-70-18-56zM48-36C60-56 64-72 62-90 44-82 28-70 18-56z" fill="#c8102e" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/><ellipse cy="36" rx="30" ry="22" fill="#ff9ebb" stroke="${c.ink}" stroke-width="5"/><ellipse cx="-10" cy="36" rx="5" ry="8" fill="${c.ink}"/><ellipse cx="10" cy="36" rx="5" ry="8" fill="${c.ink}"/>` }],
];
heroes.forEach(([repo, name, tools, bg, line, words, suit], i) => {
  const H = 440, right = i % 2 === 0, mid = right ? 228 : 732;
  save(repo, `${open(H, `${name}: ${words.join(' ')} ${line}.`, bg, sway)}${web(right ? 12 : 948, 12, 170, right ? 0 : 90)}
<g transform="translate(${mid} 0)"><g class="sway" style="transform-origin:0 0"><g transform="translate(0 -18) scale(1)">${hanging(suit)}</g></g></g>
${caption(right ? 450 : 30, 34, 470, 360)}<g transform="translate(${right ? 478 : 58} 0)" fill="${c.ink}"><text class="bang" y="104" font-size="62" fill="${c.red}">${name}</text>${words.map((w, n) => `<text y="${152 + n * 38}" font-size="30">${w}</text>`).join('')}<text y="${160 + words.length * 38}" font-size="27" fill="${c.blue}">${tools}</text><text class="bang" y="368" font-size="30" fill="${c.ink}">${line}</text></g>${gutter(H)}</svg>`);
});
save('cover', cover());

// Four stickers, one for each way to reach me.
[['Website', c.cyan], ['LinkedIn', c.yellow], ['Instagram', c.pink], ['Coffee', c.red]].forEach(([name, fill], i) => {
  const icon = { Website: `<circle r="38" fill="${c.paper}" stroke="${c.ink}" stroke-width="6"/><path d="M-38 0H38M0-38V38M-30-22Q0-8 30-22M-30 22Q0 8 30 22" fill="none" stroke="${c.ink}" stroke-width="5"/>`, LinkedIn: `<rect x="-40" y="-28" width="80" height="56" fill="${c.paper}" stroke="${c.ink}" stroke-width="6"/><path d="M-40-28L0 6 40-28" fill="none" stroke="${c.ink}" stroke-width="6"/>`, Instagram: `<rect x="-36" y="-34" width="72" height="68" rx="18" fill="${c.paper}" stroke="${c.ink}" stroke-width="6"/><circle r="16" fill="none" stroke="${c.ink}" stroke-width="6"/><circle cx="20" cy="-18" r="5" fill="${c.ink}"/>`, Coffee: `<path d="M-32-14h52v30q-2 22-26 22t-26-22z" fill="${c.paper}" stroke="${c.ink}" stroke-width="6"/><path d="M20-6q26 0 20 18t-22 14M-18-38v14M2-40v16" fill="none" stroke="${c.ink}" stroke-width="6" stroke-linecap="round"/>` }[name];
  save(name.toLowerCase(), `${open(240, name, c.purple, `.pop{animation:pop 2.400s ease-in-out infinite alternate;animation-delay:-${f(i * 0.6)}s}
@keyframes pop{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}`, 240)}<g transform="translate(120 120)"><g class="pop"><path d="M0-108L24-82 62-90 68-52 106-36 84-4 104 30 68 44 64 84 26 78 0 106-26 78-64 84-68 44-104 30-84-4-106-36-68-52-62-90-24-82z" fill="${fill}" stroke="${c.ink}" stroke-width="6" stroke-linejoin="round"/><g transform="translate(0-16) scale(.9)">${icon}</g><text class="bang" y="62" text-anchor="middle" font-size="32" fill="${c.paper}" stroke="${c.ink}" stroke-width="6" paint-order="stroke">${name}</text></g></g>${i === 0 ? `<path d="M0 0H12V240H0z" fill="${c.paper}"/>` : i === 3 ? `<path d="M228 0H240V240H228z" fill="${c.paper}"/>` : ''}<path d="M0 228H240V240H0z" fill="${c.paper}"/></svg>`);
});
