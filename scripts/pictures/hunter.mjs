// Draws the cover, a gate for each project and the rune cards. Run after changing a project: node scripts/pictures/hunter.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { c, frame, glare, hunter, motes, open, panel } from '../../themes/hunter.mjs';

const dir = new URL('../../assets/hunter/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const rim = `fill="${c.void}" stroke="${c.blue}" stroke-width="3.500" stroke-linejoin="round"`;
const vein = (d, w = 3) => `<path d="${d}" fill="none" stroke="${c.ice}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`;

// Each shadow stands on 0,0 inside its gate, about 300 wide and 320 tall.
const colossus = `${[[0, 300, 0], [-68, 248, 10], [-132, 214, -12], [-192, 172, 8]].map(([y, w, dx]) => `<path d="M${dx - w / 2} ${y}L${dx - w / 2 + 14} ${y - 60}H${dx + w / 2 - 18}L${dx + w / 2} ${y}z" ${rim}/>${vein(`M${dx - w / 4} ${y - 46}l22 14-8 18M${dx + w / 4} ${y - 50}l-14 18 20 12`)}`).join('')}<path d="M-56-252L-70-330-22-296 0-340 22-296 70-330 56-252z" ${rim}/>${glare(-20, -276)}${glare(26, -276)}`;
const hydra = `${[[-118, -214, -1], [0, -292, 1], [118, -206, 1]].map(([x, y, s]) => `<path d="M${x * 0.3} 0C${x * 1.5}-60 ${x * 0.4} ${y * 0.6} ${x} ${y + 24}" fill="none" stroke="${c.blue}" stroke-width="49" stroke-linecap="round"/><path d="M${x * 0.3} 0C${x * 1.5}-60 ${x * 0.4} ${y * 0.6} ${x} ${y + 24}" fill="none" stroke="${c.void}" stroke-width="42" stroke-linecap="round"/><g transform="translate(${x} ${y}) scale(${s} 1)"><path d="M-34 22L-42-18-22-48-14-24 10-30 58 2 30 12 54 30 0 40z" ${rim}/>${vein('M22 14l6 12 8-9 5 11', 2.5)}${glare(2, -8, 8)}</g>`).join('')}<path d="M-120 0Q0-90 120 0z" ${rim}/>`;
const knight = `<path d="M-130 0L-108-188-62-212H62L108-188 130 0 70 0 40-70-40-70-70 0z" ${rim}/><path d="M-62-212L-150-232-166-158-104-150zM62-212L150-232 166-158 104-150z" ${rim}/><path d="M-42-206V-278Q0-318 42-278V-206Q0-186-42-206z" ${rim}/><path d="M-42-272L-84-330-22-300M42-272L84-330 22-300" ${rim}/>${vein('M-28-252H28M0-252V-214', 5)}<path d="M-70-172Q0-196 70-172L62-62Q40-14 0 8Q-40-14-62-62z" fill="${c.deep}" stroke="${c.ice}" stroke-width="5"/>${vein('M-30-92L-6-66 36-124', 9)}${glare(-16, -256, 7)}${glare(18, -256, 7)}`;
const wyrm = `<path d="M-20-120C-110-150-150-240-196-268C-150-262-138-282-104-262C-108-294-80-290-66-250C-56-276-34-266-28-214zM20-120C110-150 150-240 196-268C150-262 138-282 104-262C108-294 80-290 66-250C56-276 34-266 28-214z" ${rim}/>${vein('M-34-140L-150-244M34-140L150-244M-40-170L-96-252M40-170L96-252', 2.5)}<path d="M-46 0C-90-40-50-90-22-108C-46-150-40-200-28-226L-58-272-22-256-26-306 0-268 26-306 22-256 58-272 28-226C40-200 46-150 22-108C60-90 70-50 20-26C50-22 74-34 88-56C90-6 20 24-46 0z" ${rim}/>${vein('M-14-190Q0-180 14-190M-18-160Q0-148 18-160M-18-130Q0-118 18-130', 2.5)}${glare(-14, -232, 7)}${glare(16, -232, 7)}<g class="orbit"><circle cx="-150" cy="-120" r="11" fill="${c.ice}"/><circle cx="-150" cy="-120" r="26" fill="url(#glow)"/><circle cx="160" cy="-150" r="8" fill="${c.ice}"/><circle cx="160" cy="-150" r="20" fill="url(#glow)"/></g>`;
const siren = `<path class="flame" d="M-140 0Q-120-90-70-130Q-150-190-96-286Q-92-226-52-214Q-70-292 0-322Q70-292 52-214Q92-226 96-286Q150-190 70-130Q120-90 140 0Q80-30 60 0Q30-40 0 0Q-30-40-60 0Q-80-30-140 0z" ${rim}/><path d="M-40-208C-44-262-26-284 0-284S44-262 40-208Q20-172 0-166Q-20-172-40-208z" ${rim}/>${glare(-16, -232, 7)}${glare(18, -232, 7)}<ellipse cx="0" cy="-194" rx="11" ry="17" fill="${c.ice}"/>${[0, 1, 2].map((i) => [-1, 1].map((s) => `<path class="ring" style="animation-delay:-${i * 0.5}s" d="M${s * (58 + i * 30)} ${-222 - i * 10}q${s * (18 + i * 6)} ${28 + i * 8} 0 ${56 + i * 18}" fill="none" stroke="${c.ice}" stroke-width="5" stroke-linecap="round"/>`).join('')).join('')}`;
const lich = `<path d="M-120 0Q-84-120-66-196Q0-232 66-196Q84-120 120 0L72-22 40 4 0-24-40 4-72-22z" ${rim}/><path d="M-52-196C-56-262-32-296 0-300S56-262 52-196Q0-170-52-196z" ${rim}/><path d="M-30-248Q0-276 30-248L24-214 10-220 0-202-10-220-24-214z" fill="#000" stroke="${c.blue}" stroke-width="2"/>${glare(-13, -238, 6)}${glare(15, -238, 6)}${[[-142, -208, -18], [136, -232, 16], [-128, -96, 10], [134, -110, -12], [0, -96, -4]].map(([x, y, r], i) => `<g class="orbit" style="animation-delay:-${i * 0.6}s"><g transform="translate(${x} ${y}) rotate(${r})"><rect x="-30" y="-40" width="60" height="80" fill="${c.deep}" stroke="${c.ice}" stroke-width="3"/>${vein('M-18-20H18M-18-4H10M-18 12H18M-18 26H2', 3)}</g></g>`).join('')}`;

const gates = [
  ['dcd', 'dcd', 'Go, BuildKit', 'E', 'Layer Colossus', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], colossus],
  ['gowinbridge', 'gowinbridge', 'Go', 'D', 'Bridge Hydra', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], hydra],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'C', 'Vault Knight', ['Scores transactions', 'for fraud in about', '30 ms at p95.'], knight],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'B', 'Orbit Wyrm', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], wyrm],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'A', 'Hollow Siren', ['Fetches, romanizes', 'and embeds lyrics,', 'and transcribes them', 'with Whisper.'], siren],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'S', 'Ledger Lich', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], lich],
];
gates.forEach(([repo, name, tools, rank, boss, words, beast], i) => {
  const right = i % 2 === 0, mid = right ? 250 : 710, x = right ? 502 : 30;
  save(repo, `${open(460, `${name}: ${words.join(' ')} A rank ${rank} gate guarded by the ${boss}.`, `.orbit{animation:orbit 3s ease-in-out infinite alternate}
@keyframes orbit{to{transform:translate(8px,-14px)}}
.ring{animation:ring 1.500s ease-out infinite}
@keyframes ring{0%,100%{opacity:.15}50%{opacity:1}}
.gate{animation:gate 22s linear infinite;transform-origin:${mid}px 222px}
@keyframes gate{to{transform:rotate(360deg)}}`)}
<ellipse cx="${mid}" cy="222" rx="230" ry="230" fill="url(#glow)"/><g class="gate" fill="none" stroke="${c.blue}"><circle cx="${mid}" cy="222" r="196" stroke-width="3" stroke-dasharray="90 22 18 22"/><circle cx="${mid}" cy="222" r="176" stroke-width="12" stroke-dasharray="4 26" opacity=".6"/></g>
<g transform="translate(${mid} 400)">${beast}</g><ellipse cx="${mid}" cy="406" rx="190" ry="18" fill="url(#glow)"/>${motes(mid - 180, 420, 360, 18, i * 17)}
${panel(x, 40, 428, 380)}<text x="${x + 28}" y="82" font-size="19" fill="${c.ice}">Rank ${rank} gate</text><text class="big" x="${x + 28}" y="136" font-size="${name.length > 10 ? 36 : 44}" fill="${c.white}">${name}</text><text x="${x + 28}" y="172" font-size="21" fill="${c.blue}">${boss}</text>
${words.map((w, n) => `<text x="${x + 28}" y="${222 + n * 38}" font-size="26" fill="${c.white}">${w}</text>`).join('')}<text x="${x + 28}" y="392" font-size="19" fill="${c.ice}">${tools}</text>
<text class="big" x="${x + 400}" y="92" text-anchor="end" font-size="52" fill="${c.blue}" stroke="${c.ice}" stroke-width="1.500">${rank}</text>${frame(960, 460)}</svg>`);
});

// The shadow army: horned knights with spears, rising behind the hunter. s flips or scales each one.
const soldier = (x, y, s, i, spear) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="flame" style="animation-delay:-${f(noise(i) * 1.7)}s" d="M-92 0Q-110-130-66-200Q-70-256-24-282Q-12-310 4-322Q8-292 30-284Q74-252 66-200Q110-130 92 0z" fill="url(#glow)"/>
<path d="M${spear * 92} 0V-288" stroke="${c.blue}" stroke-width="6"/><path d="M${spear * 92}-340L${spear * 92 + 15}-292 ${spear * 92}-276 ${spear * 92 - 15}-292z" fill="${c.ice}"/>
<g ${rim}><path d="M-64 0Q-70-80-48-142L-84-150-78-192-34-196Q0-214 34-196L78-192 84-150 48-142Q70-80 64 0z"/><path d="M-30-204V-244Q0-278 30-244V-204L0-186z"/><path d="M-28-242Q-62-252-66-292Q-46-268-18-264zM28-242Q62-252 66-292Q46-268 18-264z"/></g>
${vein('M-48-142L0-108 48-142M0-108V-30M-62-176L-38-170M62-176L38-170', 2.500)}<path d="M-22-236H22L14-222H-14z" fill="#000"/>${glare(-9, -229, 4)}<g transform="scale(-1 1)">${glare(-9, -229, 4)}</g></g>`;
save('cover', `${open(660, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.')}
<circle cx="660" cy="260" r="340" fill="url(#glow)"/><g fill="none" stroke="${c.blue}"><circle cx="660" cy="260" r="224" stroke-width="3" stroke-dasharray="120 24 20 24"/><circle cx="660" cy="260" r="200" stroke-width="14" stroke-dasharray="4 30" opacity=".5"/></g>
${soldier(524, 520, 0.95, 1, -1)}${soldier(832, 520, 0.95, 2, 1)}${soldier(566, 590, 1.08, 3, -1)}${soldier(762, 590, 1.08, 4, 1)}<g transform="translate(660 622) scale(1.3)">${hunter()}</g><ellipse cx="660" cy="632" rx="320" ry="30" fill="url(#glow)"/>${motes(380, 650, 560, 40, 2)}
<text class="big" x="40" y="132" font-size="108" fill="${c.white}" stroke="${c.blue}" stroke-width="3">Sibi</text><text class="big" x="42" y="196" font-size="43" fill="${c.white}">Krishnamoorthy</text>
${panel(40, 236, 380, 150)}<text x="62" y="276" font-size="19" fill="${c.ice}">Applied AI and backend engineer</text><text x="62" y="328" font-size="22" fill="${c.white}">I build AI systems and the</text><text x="62" y="362" font-size="22" fill="${c.white}">backends that keep them fast.</text>
<text x="42" y="440" font-size="22" fill="${c.blue}">Six gates have opened below</text>${frame(960, 660)}</svg>`);

// Four rune cards, one for each way to reach me.
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => {
  const rune = ['M-26 0H26M0-26V26M-18-18L18 18', 'M-20-24V24L20-24V24', 'M0-28L24 0 0 28-24 0zM0-10V10', 'M-22-18H22L12 24H-12zM-6-30V-24M8-32V-24'][i];
  save(name.toLowerCase(), `${open(240, name, '', 240)}<g class="eye" style="animation-delay:-${f(noise(i) * 2)}s"><circle cx="120" cy="100" r="84" fill="url(#glow)"/></g>${panel(30, 28, 180, 184)}<path transform="translate(120 100) scale(1.300)" d="${rune}" fill="none" stroke="${c.ice}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text class="big" x="120" y="186" text-anchor="middle" font-size="${name.length > 7 ? 18 : 21}" fill="${c.white}">${name}</text></svg>`);
});
