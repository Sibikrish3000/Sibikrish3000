// Draws the cover, a blueprint sheet for each project and the hatches. Run after changing a project: node scripts/pictures/mecha.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { c, frame, mech, open, plate } from '../../themes/mecha.mjs';

const dir = new URL('../../assets/mecha/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const ink = '#dcfbf5', faint = '#8fd0c8';

// A worn blueprint: grid, stains, a double border.
const defs = `<defs><radialGradient id="paper" cx=".4" cy=".4" r=".8"><stop offset="0" stop-color="#2f6f70"/><stop offset="1" stop-color="#0b2a2e"/></radialGradient><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="${ink}" stroke-width=".6" opacity=".16"/></pattern><pattern id="mesh" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="${ink}" fill-opacity=".05"/><path d="M9 0H0V9M0 9L9 0" fill="none" stroke="${ink}" stroke-width=".5" opacity=".28"/></pattern></defs>`;
const sheet = (w, h, seed) => `<rect width="${w}" height="${h}" fill="url(#paper)"/><rect width="${w}" height="${h}" fill="url(#grid)"/>${Array.from({ length: 5 }, (_, i) => `<ellipse cx="${f(noise(seed + i) * w)}" cy="${f(noise(seed + i + 9) * h)}" rx="${f(40 + noise(seed + i + 3) * 110)}" ry="${f(20 + noise(seed + i + 5) * 60)}" fill="${i % 2 ? '#000' : '#c9b26a'}" opacity=".07"/>`).join('')}<path d="M14 14H${w - 14}V${h - 14}H14zM22 22H${w - 22}V${h - 22}H22z" fill="none" stroke="${ink}" stroke-width="1.200" opacity=".55"/>`;
// The machine redrawn as white linework over a mesh; these rules beat the fill and stroke on its own shapes.
const wire = `.wire path,.wire circle{fill:url(#mesh);stroke:${ink};stroke-width:1.500;opacity:1}`;

// A leader line from a part to its label.
const call = (x1, y1, x2, y2, label, anchor = 'start') => { const s = anchor === 'start' ? 1 : -1; return `<path d="M${x1} ${y1}L${x2} ${y2}h${s * 22}" fill="none" stroke="${ink}" stroke-width="1.200"/><circle cx="${x1}" cy="${y1}" r="4" fill="none" stroke="${ink}" stroke-width="1.500"/><text x="${x2 + s * 28}" y="${y2 + 5}" text-anchor="${anchor}" font-size="16" fill="${ink}">${label}</text>`; };

const icons = {
  layers: [0, 1, 2, 3].map((i) => `<rect x="${-28 + (i === 1 ? 14 : 0)}" y="${-30 + i * 16}" width="56" height="12"/>`).join(''),
  bridge: '<path d="M-38 20V-20M38 20V-20M-38-14Q0 30 38-14M-18 3V20M0 8V20M18 3V20M-48 20H48"/>',
  shield: '<path d="M0-36L32-24 26 16 0 36-26 16-32-24zM-13 0L-2 12 16-12"/>',
  sat: '<path d="M-9-9H9V9H-9zM-42-7H-14V7H-42zM14-7H42V7H14zM0-9V-26M-10-30Q0-20 10-30"/>',
  sound: '<path d="M-34-10H-18L0-28V28L-18 10H-34zM12-14Q24 0 12 14M22-26Q46 0 22 26"/>',
  scan: '<path d="M-26-34H14L26-22V34H-26zM-14-14H14M-14 0H8M-14 14H14"/>',
};

const sheets = [
  ['dcd', 'dcd', 'Go, BuildKit', 'Strata', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], 'v', 'layers', 'Layer sensor'],
  ['gowinbridge', 'gowinbridge', 'Go', 'Ferryman', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], 'ears', 'bridge', 'Two-shore link'],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'Bulwark', ['Scores transactions', 'for fraud in about', '30 ms at p95.'], 'horn', 'shield', 'Fraud shield'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'Skywatch', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], 'dish', 'sat', 'Orbit tracker'],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'Cantor', ['Fetches, romanizes', 'and embeds lyrics,', 'and transcribes them', 'with Whisper.'], 'ears', 'sound', 'Voice array'],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'Auditor', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], 'v', 'scan', 'Ledger scanner'],
];
sheets.forEach(([repo, name, tools, unit, words, crest, icon, system], i) => {
  const right = i % 2 === 0, mid = right ? 250 : 710, x = right ? 524 : 44, ruler = right ? 44 : 916, s = right ? 1 : -1;
  const ticks = Array.from({ length: 33 }, (_, n) => `M${ruler} ${96 + n * 13}h${s * (n % 4 ? 7 : 15)}`).join('');
  save(repo, `${open(560, `${name}: ${words.join(' ')} Blueprint of the machine ${unit}.`, `${wire}
.scan{animation:scan 5s linear infinite}
@keyframes scan{from{transform:translateY(0);opacity:.8}90%{opacity:.8}to{transform:translateY(420px);opacity:0}}`)}${defs}${sheet(960, 560, i * 13)}
<text x="44" y="56" font-size="16" fill="${faint}">Machine blueprint, sheet ${i + 1} of 6</text><path d="${ticks}M${ruler} 96V512" stroke="${ink}" stroke-width="1.200" opacity=".8"/>
<path d="M${mid} 64V534" stroke="${ink}" stroke-dasharray="6 8" opacity=".45"/><circle cx="${mid}" cy="74" r="9" fill="none" stroke="${ink}"/>
<g class="wire" transform="translate(${mid} 520) scale(1.06)">${mech('#fff', { crest })}</g><path class="scan" d="M${mid - 190} 90H${mid + 190}" stroke="${c.cyan}" stroke-width="2"/>
${right ? call(262, 248, 368, 96, 'Reactor') + call(112, 452, 86, 528, 'Fist') : call(698, 248, 592, 96, 'Reactor', 'end') + call(848, 452, 874, 528, 'Fist', 'end')}
<text class="big" x="${x}" y="172" font-size="${name.length > 10 ? 28 : 38}" fill="${ink}">${name}</text><path d="M${x} 190h392" stroke="${ink}" stroke-width="2"/>
${words.map((w, n) => `<text x="${x}" y="${232 + n * 35}" font-size="24" fill="${ink}">${w}</text>`).join('')}
<g transform="translate(${x} 390)"><rect width="104" height="104" fill="#000" fill-opacity=".18" stroke="${ink}" stroke-width="1.200"/><g transform="translate(52 52)" fill="none" stroke="${ink}" stroke-width="2.500" stroke-linejoin="round">${icons[icon]}</g>
<g font-size="14" fill="${faint}"><text x="122" y="14">Designation</text><text x="122" y="52">System</text><text x="122" y="90">Built with</text></g><g font-size="17" fill="${ink}"><text x="122" y="33">${unit}</text><text x="122" y="71">${system}</text><text x="122" y="109">${tools}</text></g></g>
</svg>`);
});

// The cover: the flagship's head up close in the repair hangar, two pilots out on the gantry.
const steel = `fill="url(#gun)" stroke="#0a0f14" stroke-width="5" stroke-linejoin="round"`;
const dark = `fill="#1b242e" stroke="#0a0f14" stroke-width="5" stroke-linejoin="round"`;
const edge = (d) => `<path d="${d}" fill="none" stroke="#c3d2de" stroke-width="2.500" opacity=".55" stroke-linecap="round"/>`;
const both = (s) => `${s}<g transform="scale(-1 1)">${s}</g>`;
const visor = 'M-132-66H132L121-14H30L16 5H-16L-30-14H-121z';
const head = `${both(`<path d="M-440 340L-384 120-214 84-132 196 0 244V340z" ${steel}/><path d="M-250 170L-238-52-176-70-150 40-140 180z" ${dark}/>${edge('M-380 132L-220 98M-232-46L-182-60')}<path d="M-356 200L-220 186-176 240-330 262z" ${dark}/><path d="M-330 218h84M-320 236h96" stroke="#0a0f14" stroke-width="7"/>`)}
<path d="M-158 40C-182-130-122-232 0-242C122-232 182-130 158 40L112 150 0 196-112 150z" ${steel}/>
${both(`<path d="M-44-232L-176-318-128-190-96-214z" ${dark}/>${edge('M-164-306L-70-242')}<path d="M-170-60L-140-66-134 60-164 44z" ${dark}/><path d="M-118 44L-42 70-40 118-96 104z" ${dark}/><path d="M-106 62l52 18M-102 78l48 16" stroke="${c.orange}" stroke-width="5"/>`)}
<path d="M-142-74H142L128-6H34L20 14H-20L-34-6H-128z" fill="#06222b" stroke="#0a0f14" stroke-width="9" stroke-linejoin="round"/><path class="visor" d="${visor}" fill="url(#visor)"/><path d="${visor}" fill="url(#hex)"/>
${edge('M-128-150Q-70-222 0-228Q70-222 128-150M-136-96H136M0-228V-96')}<path d="M-46 38H46L34 150 0 168-34 150z" ${dark}/><path d="M-22 60V128M0 60V136M22 60V128" stroke="#0a0f14" stroke-width="7"/><circle cx="0" cy="-122" r="13" ${dark}/><circle class="beacon" cx="0" cy="-122" r="5" fill="${c.orange}"/>
${Array.from({ length: 70 }, (_, i) => `<path d="M${f(-380 + noise(i) * 760)} ${f(110 + noise(i + 90) * 210)}l${f(noise(i + 40) * 26 - 13)} ${f(noise(i + 70) * 10)}" stroke="${i % 3 ? '#c3d2de' : '#7a4a22'}" stroke-width="${f(1 + noise(i + 11) * 2.5)}" opacity=".45"/>`).join('')}`;
const pilot = (x) => `<g transform="translate(${x} 428)" fill="#05080b"><circle cx="0" cy="-48" r="7"/><path d="M-11-40H11L14-16 8-16 9 0H2L0-14-2 0H-9L-8-16-14-16z"/></g>`;
const gantry = `<path d="M-10 428H486V446H-10zM0 446H300V492H250L220 520H0z" fill="#11171d" stroke="#05080b" stroke-width="3"/><path d="M0 396H486M0 411H486${Array.from({ length: 17 }, (_, i) => `M${6 + i * 30} 396V428`).join('')}" stroke="${c.orange}" stroke-width="3" fill="none"/>${pilot(424)}${pilot(456)}${Array.from({ length: 11 }, (_, i) => `<circle cx="${30 + i * 43}" cy="452" r="11" fill="url(#lamp)"/><circle cx="${30 + i * 43}" cy="452" r="3" fill="#fff"/>`).join('')}`;
const sparks = (x, y, seed) => `<circle cx="${x}" cy="${y}" r="90" fill="url(#fire)"/>${Array.from({ length: 46 }, (_, i) => `<path class="spark" style="animation-delay:-${f(noise(seed + i) * 1.8)}s" d="M${f(x + noise(seed + i + 20) * 70 - 35)} ${y}l${f(noise(seed + i + 40) * 160 - 80)} ${f(noise(seed + i + 60) * 60)}" stroke="${i % 3 ? '#ffb13b' : '#fff1c2'}" stroke-width="2" stroke-dasharray="7 200"/>`).join('')}`;
const girders = `<path d="${[20, 130, 820, 930].map((x) => `M${x} 0V660M${x + 40} 0V660${Array.from({ length: 11 }, (_, i) => `M${x} ${i * 62}L${x + 40} ${i * 62 + 62}M${x} ${i * 62}H${x + 40}`).join('')}`).join('')}M0 96H960M0 130H960" stroke="#3d4a3f" stroke-width="5" fill="none" opacity=".75"/>`;
const over = (size, fill) => `class="big" font-size="${size}" fill="${fill}" stroke="#0a0f10" stroke-width="8" paint-order="stroke"`;

save('cover', `${open(660, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `.spark{animation:spark 1.800s linear infinite}
@keyframes spark{from{stroke-dashoffset:0;opacity:1}to{stroke-dashoffset:-150;opacity:0;transform:translateY(90px)}}
.steam{animation:steam 6s ease-in-out infinite alternate}
@keyframes steam{to{transform:translate(18px,-22px)}}`)}
<defs><linearGradient id="gun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c8c9a"/><stop offset=".45" stop-color="#465563"/><stop offset="1" stop-color="#212b35"/></linearGradient><linearGradient id="visor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9fff4"/><stop offset=".4" stop-color="${c.cyan}"/><stop offset="1" stop-color="#0b6d6a"/></linearGradient><pattern id="hex" width="18" height="10.400" patternUnits="userSpaceOnUse"><path d="M0 5.200L3 0H9L12 5.200 9 10.400H3L0 5.200M12 5.200H18" fill="none" stroke="#063a3a" stroke-width="1.100" opacity=".7"/></pattern><radialGradient id="fire"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient><radialGradient id="lamp"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="mist"><stop offset="0" stop-color="#dfe8ee" stop-opacity=".38"/><stop offset="1" stop-color="#dfe8ee" stop-opacity="0"/></radialGradient><radialGradient id="room" cx=".65" cy=".3" r=".8"><stop offset="0" stop-color="#4a4630"/><stop offset="1" stop-color="#0a0f10"/></radialGradient></defs>
<rect width="960" height="660" fill="url(#room)"/>${girders}${sparks(420, 60, 3)}${sparks(850, 150, 50)}
<g class="steam"><circle cx="300" cy="360" r="130" fill="url(#mist)"/><circle cx="880" cy="340" r="150" fill="url(#mist)"/></g>
<g transform="translate(628 332)">${head}</g>${gantry}
<path d="M872 0C860 150 900 300 950 360M900 0C884 190 920 260 960 270M930 0V96" fill="none" stroke="#1a2a40" stroke-width="7"/><path d="M918 96h24l-4 30q10 24-12 30t-22-14" fill="none" stroke="#8d6a2a" stroke-width="7" stroke-linecap="round"/>
<text x="36" y="112" ${over(84, c.white)}>Sibi</text><text x="40" y="162" ${over(30, c.orange)}>Krishnamoorthy</text><text x="42" y="204" font-size="21" fill="#c9fff4" stroke="#0a0f10" stroke-width="6" paint-order="stroke">Applied AI and backend engineer</text>
${plate(36, 546, 392, 90)}<text x="60" y="582" font-size="22" fill="${c.white}">I build AI systems and the</text><text x="60" y="614" font-size="22" fill="${c.white}">backends that keep them fast.</text>
${frame(960, 660)}</svg>`);

// Four hatches, one for each way to reach me.
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => {
  const icon = ['M-34 0A34 34 0 1 0 34 0A34 34 0 1 0-34 0M-34 0H34M0-34Q-30 0 0 34Q30 0 0-34', 'M-30-30H30V30H-30zM-16-4V18M-16-18V-16M0 18V-4M0 6Q8-12 18 2V18', 'M-30-30H30V30H-30zM-14 0A14 14 0 1 0 14 0A14 14 0 1 0-14 0M17-18H19', 'M-28-12H18V14Q16 30-5 30T-28 14zM18-6Q38-6 34 8T18 14M-16-26V-22M0-30V-22'][i];
  save(name.toLowerCase(), `${open(240, name, '', 240)}${defs}${sheet(240, 240, i * 7)}<path transform="translate(120 104)" d="${icon}" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text class="big" x="120" y="194" text-anchor="middle" font-size="${name.length > 7 ? 16 : 18}" fill="${ink}">${name}</text><circle class="beacon" style="animation-delay:-${f(noise(i))}s" cx="196" cy="50" r="7" fill="${c.cyan}"/></svg>`);
});
