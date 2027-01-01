// Draws the cover, a card for each project and the coins. Run after changing a project: node scripts/pictures/arcana.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { c, frame, open, rays, ring, sky, star } from '../../themes/arcana.mjs';

const dir = new URL('../../assets/arcana/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const line = (d, w = 2, fill = 'none') => `<path d="${d}" fill="${fill}" stroke="${c.gold}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const waves = (y, n) => Array.from({ length: n }, (_, i) => line(`M-112 ${y + i * 13}${'q14 -9 28 0t28 0'.repeat(4)}`, 1.4)).join('');
const moon = (x, y, r) => `<path d="M${x} ${y - r}A${r} ${r} 0 1 0 ${x} ${y + r}A${f(r * 0.72)} ${r} 0 1 1 ${x} ${y - r}z" fill="${c.pale}"/>`;
// Engraved shading: thin parallel strokes inside a box.
const hatch = (x, y, w, h, gap = 6) => line(Array.from({ length: Math.floor(w / gap) }, (_, i) => `M${x + i * gap} ${y}v${h}`).join(''), 0.7);

// Each card's picture is drawn around 0,0 in a window 232 wide and 300 tall.
const art = {
  strata: `${rays(0, -82, 34, 104, 48, 1.1)}<circle cy="-82" r="30" fill="${c.red}"/>${ring(0, -82, 30, 2)}${[0, 1, 2, 3, 4].map((i) => { const w = 88 + i * 26, y = -36 + i * 36, shift = i === 2 ? 22 : 0; return `${line(`M${shift - w / 2} ${y}h${w}v28h${-w}z`, 2.4, i === 2 ? c.red : c.ink)}${line(`M${shift - w / 2} ${y}l10-9h${w}l-10 9M${shift + w / 2 + 10} ${y - 9}v28l-10 9`, 1.4)}${hatch(shift + w / 2 - 34, y + 4, 30, 20, 5)}`; }).join('')}${line('M-112 146H112', 2.4)}`,
  bridge: `${moon(0, -104, 30)}${ring(0, -104, 46, 1, '2 7')}${[-1, 1].map((s) => `${line(`M${s * 104} 70V-56h${-s * 30}V70`, 2.4, c.ink)}${line(`M${s * 110}-56L${s * 89}-92 ${s * 68}-56z`, 2.4, c.red)}${hatch(s < 0 ? -102 : 78, -46, 24, 108)}${line(`M${s * 89}-12m-7 0a7 9 0 0 1 14 0v14h-14z`, 1.6, c.night)}`).join('')}${line('M-74-40Q0 76 74-40M-74 34H74M-74 44H74', 2.4)}${line('M-48 6V34M-24 22V34M0 27V34M24 22V34M48 6V34', 1.6)}${line('M-60 70Q0 30 60 70', 2.4)}${waves(90, 5)}`,
  warden: `${rays(0, -8, 112, 138, 60, 1)}${line('M-104 132L84-130M104 132L-84-130', 5)}${line('M-116 108L-76 148M116 108L76 148M-96-138L-84-130-92-116M96-138L84-130 92-116', 3)}${line('M0-110L84-82 70 40Q46 98 0 122Q-46 98-70 40L-84-82z', 3, c.ink)}${line('M0-94L68-72 56 36Q38 82 0 102Q-38 82-56 36L-68-72z', 1.2)}${line('M-46-8Q0-52 46-8Q0 36-46-8z', 2.4)}<circle cy="-8" r="17" fill="${c.red}"/><circle cy="-8" r="6" fill="${c.night}"/>${line('M0-44V-62M-26-36L-36-52M26-36L36-52M0 28V48M-24 22L-32 38M24 22L32 38', 1.8)}`,
  stars: `${ring(0, -6, 104, 2)}${ring(0, -6, 96, 1, '2 6')}<g fill="none" stroke="${c.gold}" stroke-width="1.800"><ellipse cy="-6" rx="104" ry="36" transform="rotate(-24 0 -6)"/><ellipse cy="-6" rx="104" ry="36" transform="rotate(38 0 -6)"/><ellipse cy="-6" rx="40" ry="104"/></g><circle cy="-6" r="28" fill="${c.ink}" stroke="${c.gold}" stroke-width="2.400"/>${line('M-26-16Q0-6 26-16M-26 4Q0 14 26 4M-6-33Q-18-6-6 21', 1.2)}${star(-90, 34, 20, c.pale)}${star(80, 42, 15, c.red)}${line('M-90 34L80 42', 0.8)}${line('M0 98V126M-46 146H46M-30 146Q-24 126 0 126T30 146', 2.4)}${star(0, -132, 16)}`,
  singer: `${rays(0, -10, 96, 136, 56, 1)}${line('M-50 96C-116 40-96-70-58-110C-64-66-44-56-38-40C-56 10-40 60-20 78M50 96C116 40 96-70 58-110C64-66 44-56 38-40C56 10 40 60 20 78', 3, c.ink)}${line('M-52-62H52', 4)}${line('M-28-62V82M-14-62V86M0-62V88M14-62V86M28-62V82', 1.4)}${line('M-40 80Q0 104 40 80L30 108H-30z', 2.4, c.red)}${line('M-56 124H56M-40 138H40', 2)}${[[-70, -128], [0, -118], [72, -132]].map(([x, y], i) => `<g class="twinkle" style="animation-delay:-${i}s">${line(`M${x} ${y}v-26q14 4 16 16`, 2)}<ellipse cx="${x - 7}" cy="${y}" rx="9" ry="6" fill="${c.gold}"/></g>`).join('')}`,
  scribe: `${line('M0-134V-56M-82-112H82', 3)}${[-1, 1].map((s) => `${line(`M${s * 82}-112L${s * 106}-62M${s * 82}-112L${s * 58}-62`, 1.2)}${line(`M${s * 110}-62Q${s * 82}-30 ${s * 54}-62z`, 2, c.ink)}`).join('')}<circle cy="-134" r="9" fill="${c.red}" stroke="${c.gold}" stroke-width="2"/>${line('M0-14Q-56-42-108-18V108Q-56 84 0 112Q56 84 108 108V-18Q56-42 0-14zM0-14V112', 2.6, c.ink)}${[-1, 1].map((s) => line([0, 1, 2, 3, 4].map((i) => `M${s * 16} ${10 + i * 18}q${s * 38}-14 ${s * 76} ${i % 2 ? -2 : 0}`).join(''), 1.3)).join('')}${line('M-108 120Q-56 96 0 124Q56 96 108 120', 1.6)}${star(-86, -2, 10, c.red)}`,
};

// A whole card, centred on 0,0: 280 by 460.
const card = (numeral, title, picture) => `<rect x="-140" y="-230" width="280" height="460" rx="16" fill="${c.ink}" stroke="${c.gold}" stroke-width="4"/><rect x="-128" y="-218" width="256" height="436" rx="8" fill="none" stroke="${c.gold}" stroke-width="1.200"/><rect x="-116" y="-176" width="232" height="336" fill="${c.night}" stroke="${c.gold}" stroke-width="1.600"/>
<text x="0" y="-189" text-anchor="middle" font-size="30" fill="${c.pale}">${numeral}</text>${star(-104, -196, 10)}${star(104, -196, 10)}<g transform="translate(0 -8)">${picture}</g><text class="big" x="0" y="200" text-anchor="middle" font-size="32" fill="${c.pale}">${title}</text>`;

const cards = [
  ['dcd', 'dcd', 'Go, BuildKit', 'I', 'The Strata', 'strata', ['Tells you why a Docker layer', 'missed the build cache, down', 'to the file that changed.']],
  ['gowinbridge', 'gowinbridge', 'Go', 'II', 'The Bridge', 'bridge', ['Runs Windows binaries from', 'WSL, with path translation', 'and interactive terminals.']],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'III', 'The Warden', 'warden', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.']],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'IV', 'The Twin Stars', 'stars', ['Predicts satellite', 'conjunctions with a physics-', 'informed neural network.']],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'V', 'The Singer', 'singer', ['Fetches, romanizes and', 'embeds lyrics, and transcribes', 'them with Whisper.']],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'VI', 'The Scribe', 'scribe', ['Checks invoices against', 'reimbursement policy and', 'answers questions about them.']],
];
const float = `.float{animation:float 6s ease-in-out infinite alternate}
@keyframes float{from{transform:translateY(-7px)}to{transform:translateY(7px)}}`;
cards.forEach(([repo, name, tools, numeral, title, picture, words], i) => {
  const right = i % 2 === 0, mid = right ? 220 : 740, x = right ? 416 : 60, cx = x + 242;
  save(repo, `${open(540, `${name}: ${words.join(' ')} Card ${numeral}, ${title}.`, float)}
${sky(960, 540, i * 37, 80)}<g transform="translate(${mid} 270)"><g class="turn" opacity=".45">${rays(0, 0, 232, 262, 90, 1)}</g><g class="float" style="animation-delay:-${i}s">${card(numeral, title, art[picture])}</g></g>
<text class="big" x="${cx}" y="150" text-anchor="middle" font-size="${name.length > 10 ? 58 : 68}" fill="${c.pale}">${name}</text><path d="M${cx - 150} 180H${cx - 22}M${cx + 22} 180H${cx + 150}" stroke="${c.gold}" stroke-width="1.400"/>${star(cx, 180, 16)}
${words.map((w, n) => `<text x="${cx}" y="${236 + n * 40}" text-anchor="middle" font-size="28" fill="${c.ivory}">${w}</text>`).join('')}<text x="${cx}" y="404" text-anchor="middle" font-size="23" fill="${c.gold}">${tools}</text>${moon(cx - 4, 458, 14)}${star(cx - 46, 458, 8)}${star(cx + 40, 458, 8)}
${frame(960, 540)}</svg>`);
});

// The cover: an eye in a great sun, the moon's phases over it and three cards fanned below.
const phases = Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1.16 + i * 0.1133), x = 480 + Math.cos(a) * 246, y = 450 + Math.sin(a) * 246; return `<circle cx="${f(x)}" cy="${f(y)}" r="13" fill="${c.pale}"/><circle cx="${f(x + (i - 3) * 8.5)}" cy="${f(y)}" r="${i === 3 ? 0 : 13}" fill="${c.night}"/>${ring(f(x), f(y), 13, 1.2)}`; }).join('');
const eye = `${line('M-104 0Q0-92 104 0Q0 92-104 0z', 3, c.ink)}${line('M-86 0Q0-68 86 0Q0 68-86 0z', 1.2)}<circle r="46" fill="${c.red}"/>${ring(0, 0, 46, 2.5)}${rays(0, 0, 20, 44, 36, 1)}<circle r="17" fill="${c.night}"/><circle cx="7" cy="-7" r="5" fill="#fff"/>${line('M0-58V-76M-36-52L-48-68M36-52L48-68M-68-36L-82-48M68-36L82-48', 2)}`;
const fan = [[-1, 'strata', 'I', 'The Strata'], [1, 'scribe', 'VI', 'The Scribe'], [0, 'warden', 'III', 'The Warden']].map(([s, p, n, t]) => `<g transform="translate(${480 + s * 138} ${848 + Math.abs(s) * 14}) rotate(${s * 14}) scale(.48)">${card(n, t, art[p])}</g>`).join('');
save('cover', `${open(1010, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', float)}
${sky(960, 1010, 11, 170)}<g transform="translate(480 450)"><g class="turn">${rays(0, 0, 150, 214, 96, 1.3)}</g>${ring(0, 0, 146, 2.5)}${ring(0, 0, 134, 1, '2 8')}<g class="float">${eye}</g></g>${phases}
<text class="big" x="480" y="122" text-anchor="middle" font-size="88" fill="${c.pale}" stroke="${c.night}" stroke-width="12" paint-order="stroke">Sibi Krishnamoorthy</text>
<text x="480" y="168" text-anchor="middle" font-size="25" fill="${c.gold}" stroke="${c.night}" stroke-width="7" paint-order="stroke">Applied AI and backend engineer</text>
<text x="480" y="704" text-anchor="middle" font-size="26" fill="${c.ivory}" stroke="${c.night}" stroke-width="9" paint-order="stroke">I build AI systems and the backends that keep them fast.</text>
${fan}${frame(960, 1010)}</svg>`);

// Four coins, one for each way to reach me.
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => {
  const icon = ['M-34 0A34 34 0 1 0 34 0A34 34 0 1 0-34 0M-34 0H34M0-34Q-30 0 0 34Q30 0 0-34', 'M-30-30H30V30H-30zM-16-4V18M-16-18V-16M0 18V-4M0 6Q8-12 18 2V18', 'M-30-30H30V30H-30zM-14 0A14 14 0 1 0 14 0A14 14 0 1 0-14 0M17-18H19', 'M-28-12H18V14Q16 30-5 30T-28 14zM18-6Q38-6 34 8T18 14M-16-26V-22M0-30V-22'][i];
  save(name.toLowerCase(), `${open(240, name, '', 240)}${sky(240, 240, i * 9, 14)}<g transform="translate(120 104)"><g class="turn">${rays(0, 0, 70, 90, 48, 1.2)}</g><circle r="66" fill="${c.ink}" stroke="${c.gold}" stroke-width="3"/>${ring(0, 0, 58, 1, '2 6')}<path transform="scale(.95)" d="${icon}" fill="none" stroke="${c.pale}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></g><text class="big" x="120" y="220" text-anchor="middle" font-size="32" fill="${c.pale}">${name}</text></svg>`);
});
