// Draws the cover, a relic for each project and the waystones. Run after changing a project: node scripts/pictures/dunes.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { c, dune, moons, open, sky, spice, walker, worm } from '../../themes/dunes.mjs';

const dir = new URL('../../assets/dunes/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const shape = (d, fill = c.deep) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, colour, w = 3) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${w}" stroke-linecap="round"/>`;
const motion = `.cloak{transform-origin:-4px -52px;animation:cloak 1.800s ease-in-out infinite alternate}
@keyframes cloak{to{transform:rotate(9deg)}}
.glow{animation:glow 2.400s ease-in-out infinite alternate}
@keyframes glow{from{opacity:.3}to{opacity:1}}
.breathe{animation:breathe 5s ease-in-out infinite alternate}
@keyframes breathe{from{transform:translateY(12px)}to{transform:translateY(-8px)}}`;
const glow = (x, y, r, i = 0) => `<circle class="glow" style="animation-delay:-${i * 0.6}s" cx="${x}" cy="${y}" r="${r}" fill="${c.spice}"/>`;

// Each relic stands on the sand, drawn around x = 0 with its foot at y = 0, about 360 wide and 320 tall.
const relics = {
  strata: [0, 1, 2, 3, 4].map((i) => { const w = 250 - i * 30, y = -i * 58, dx = i === 2 ? 46 : 0; return `${shape(`M${dx - w / 2} ${y}L${dx - w / 2 + 12} ${y - 52}H${dx + w / 2 - 12}L${dx + w / 2} ${y}z`, i === 2 ? c.shade : c.deep)}${line(`M${dx - w / 2 + 12} ${y - 52}H${dx + w / 2 - 12}`, c.amber, 3)}${[-0.25, 0, 0.25].map((k) => line(`M${dx + k * w} ${y - 34}v16`, c.sand, 5)).join('')}${i === 2 ? glow(dx, y - 26, 9) : ''}`; }).join(''),
  arch: `${shape('M-200 0L-180-180-150-200-120-150-96 0z')}${shape('M200 0L186-214 150-236 118-170 96 0z')}${shape('M-176-176Q0-330 170-214L160-168Q0-264-156-136z')}${line('M-176-178Q0-332 170-216', c.amber, 4)}${[-90, -30, 30, 90].map((x, i) => glow(x, -258 + (x * x) / 260, 6, i)).join('')}${walker(-12, -250, 0.8)}`,
  wall: `${shape('M-210 0V-170h30v-26h34v26h30v0L-110-150V0z')}${shape('M210 0V-170h-30v-26h-34v26h-30L110-150V0z')}${shape('M-108 0V-214L0-300 108-214V0z', c.shade)}${line('M-108-214L0-300 108-214', c.amber, 5)}<path d="M0-252L66-216 58-110Q40-56 0-34Q-40-56-58-110L-66-216z" fill="${c.deep}" stroke="${c.sun}" stroke-width="5"/>${line('M-26-146L-6-124 30-176', c.spice, 12)}${[-176, -142, 142, 176].map((x, i) => glow(x, -120, 7, i)).join('')}`,
  dish: `${shape('M-40 0L-14-170H14L40 0z')}${line('M-34-40L22-110M34-40L-22-110', c.deep, 7)}<g transform="translate(0 -196) rotate(-28)">${shape('M-132-28Q0 96 132-28Q0 6-132-28z', c.deep)}${line('M-132-28Q0 6 132-28', c.amber, 5)}${line('M0-8V-96M-90-20L0-96 90-20', c.bone, 3)}${glow(0, -104, 13)}</g>${[1, 2, 3].map((i) => `<path class="glow" style="animation-delay:-${i * 0.5}s" d="M${-86 - i * 24} ${-316 + i * 6}q${-6 - i * 8} ${24 + i * 6} ${4 + i} ${50 + i * 12}" fill="none" stroke="${c.spice}" stroke-width="4"/>`).join('')}`,
  stones: `${[[-140, 150, 44], [-68, 238, 52], [16, 196, 48], [100, 268, 56], [174, 130, 38]].map(([x, h, w], i) => `${shape(`M${x - w / 2} 0L${x - w / 2 + 8} ${-h + 20}Q${x} ${-h - 24} ${x + w / 2 - 8} ${-h + 20}L${x + w / 2} 0z`, i % 2 ? c.shade : c.deep)}${line(`M${x} ${-h + 30}V-30`, c.sand, 2)}${glow(x, -h + 34, 8, i)}`).join('')}${[1, 2, 3].map((i) => `<path class="glow" style="animation-delay:-${i * 0.7}s" d="M${-40 - i * 40} ${-270 - i * 18}Q20 ${-330 - i * 30} ${80 + i * 40} ${-296 - i * 14}" fill="none" stroke="${c.bone}" stroke-width="3"/>`).join('')}`,
  tablets: `${[[-108, -8], [4, 2], [116, 10]].map(([x, turn], i) => `<g transform="translate(${x} ${i === 1 ? 10 : 26}) rotate(${turn})">${shape('M-46 0V-212Q0-262 46-212V0z', i === 1 ? c.shade : c.deep)}${line('M-46-212Q0-262 46-212', c.amber, 4)}${[0, 1, 2, 3, 4, 5].map((n) => line(`M-28 ${-188 + n * 26}h${30 + noise(i * 9 + n) * 26}`, c.sun, 5)).join('')}</g>`).join('')}<circle cx="70" cy="-268" r="42" fill="none" stroke="${c.spice}" stroke-width="9"/>${line('M100-238L140-198', c.spice, 13)}${glow(70, -268, 14)}`,
};

const list = [
  ['dcd', 'dcd', 'Go, BuildKit', 'The broken strata', 'strata', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.']],
  ['gowinbridge', 'gowinbridge', 'Go', 'The long arch', 'arch', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.']],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'The shield wall', 'wall', ['Scores transactions', 'for fraud in about', '30 ms at p95.']],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'The sky listener', 'dish', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.']],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'The singing stones', 'stones', ['Fetches, romanizes', 'and embeds lyrics,', 'and transcribes them', 'with Whisper.']],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'The buried archive', 'tablets', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.']],
];
list.forEach(([repo, name, tools, title, relic, words], i) => {
  const right = i % 2 === 0, mid = right ? 250 : 710, x = right ? 520 : 56;
  save(repo, `${open(500, `${name}: ${words.join(' ')} A relic called ${title}, ${i + 1} of 6.`, motion)}
${sky(960, 500)}${moons(right ? 120 : 780, 96, 34 + (i % 3) * 8)}${dune(960, 500, 340, 70, c.sand, i * 5 + 2)}<g transform="translate(${mid} 428)">${relics[relic]}</g>${dune(960, 500, 428, 30, c.shade, i * 7 + 3)}${walker(right ? 478 : 482, 452, 0.8)}${spice(960, 300, 18, i * 31)}
<rect x="${x - 24}" y="40" width="410" height="${words.length * 36 + 190}" rx="12" fill="${c.deep}" opacity=".88"/>
<text x="${x}" y="80" font-size="20" fill="${c.spice}">${title}</text><text class="big" x="${x}" y="132" font-size="${name.length > 10 ? 30 : 38}" fill="${c.sun}">${name}</text>${line(`M${x} 156h120`, c.sand, 3)}
${words.map((w, n) => `<text x="${x}" y="${198 + n * 36}" font-size="26" fill="${c.bone}">${w}</text>`).join('')}<text x="${x}" y="${words.length * 36 + 204}" font-size="19" fill="${c.sun}">${tools}</text></svg>`);
});

save('cover', `${open(720, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', motion)}
${sky(960, 720)}${Array.from({ length: 60 }, (_, i) => `<circle cx="${f(noise(i + 5) * 960)}" cy="${f(noise(i + 70) * 240)}" r="${f(0.5 + noise(i) * 1.4)}" fill="${c.bone}" opacity=".7"/>`).join('')}${moons(250, 300, 92)}
${dune(960, 720, 470, 90, c.sand, 1)}<g class="breathe">${worm(660, 590, 1.18)}</g>${dune(960, 720, 585, 50, c.shade, 8)}${dune(960, 720, 668, 44, c.deep, 13)}${walker(208, 590, 1.5)}${spice(960, 420, 60, 7)}
<text class="big" x="480" y="90" text-anchor="middle" font-size="46" fill="${c.sun}">Sibi Krishnamoorthy</text><text x="480" y="134" text-anchor="middle" font-size="25" fill="${c.bone}">Applied AI and backend engineer</text>
<text x="480" y="698" text-anchor="middle" font-size="25" fill="${c.bone}">I build AI systems and the backends that keep them fast.</text></svg>`);

// Four waystones, one for each way to reach me.
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => {
  const icon = ['M-22 0A22 22 0 1 0 22 0A22 22 0 1 0-22 0M-22 0H22M0-22Q-20 0 0 22Q20 0 0-22', 'M-20-20H20V20H-20zM-10-3V12M-10-12V-10M0 12V-3M0 4Q5-8 12 1V12', 'M-20-20H20V20H-20zM-9 0A9 9 0 1 0 9 0A9 9 0 1 0-9 0M11-12H13', 'M-19-8H12V9Q11 20-4 20T-19 9zM12-4Q25-4 23 5T12 9M-11-18V-15M0-21V-15'][i];
  save(name.toLowerCase(), `${open(240, name, motion, 240)}${sky(240, 240)}${dune(240, 240, 176, 26, c.sand, i + 20)}<path d="M64 190L74 62Q120 14 166 62L176 190z" fill="${c.deep}"/><path d="M74 62Q120 14 166 62" fill="none" stroke="${c.amber}" stroke-width="4"/><path transform="translate(120 104)" d="${icon}" fill="none" stroke="${c.spice}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${dune(240, 240, 196, 16, c.shade, i + 30)}<text class="big" x="120" y="226" text-anchor="middle" font-size="19" fill="${c.bone}">${name}</text></svg>`);
});
