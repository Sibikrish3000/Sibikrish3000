// Draws the cover, a chapter for each project and the paper charms. Run after changing a project: node scripts/pictures/ronin.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { c, frame, open, ronin, sfx, speed } from '../../themes/ronin.mjs';

const dir = new URL('../../assets/ronin/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const ink = `fill="${c.ink}" stroke="${c.paper}" stroke-width="4" stroke-linejoin="round"`;
const glare = (x, y, r = 11) => `<g class="eye"><circle cx="${x}" cy="${y}" r="${f(r * 2.1)}" fill="${c.red}" opacity=".5"/><path d="M${x - r * 1.8} ${y - r * 0.2}Q${x} ${y - r * 1.2} ${x + r * 1.8} ${y - r * 0.6}Q${x} ${y + r * 1.3} ${x - r * 1.8} ${y - r * 0.2}z" fill="${c.red}" stroke="#ff9a8a" stroke-width="2"/><path d="M${x - r} ${y}Q${x} ${y - r * 0.4} ${x + r} ${y - r * 0.2}Q${x} ${y + r * 0.35} ${x - r} ${y}z" fill="#fff"/></g>`;
const lines = (d, w = 3) => `<path d="${d}" fill="none" stroke="${c.paper}" stroke-width="${w}" stroke-linecap="round"/>`;

// Each beast stands on 0,0, is about 420 wide and 370 tall, and is looking down at her.
const golem = `${[[0, 400, 0], [-78, 336, 14], [-150, 290, 58], [-222, 250, -8]].map(([y, w, dx], i) => `<path d="M${dx - w / 2} ${y}L${dx - w / 2 + 16} ${y - 70}H${dx + w / 2 - 22}L${dx + w / 2} ${y}z" ${ink}/>${lines(`M${dx - w / 2 + 40} ${y - 50}l34 14-12 22M${dx + w / 2 - 70} ${y - 62}l-16 30 30 16`)}${i === 2 ? `<path d="M${dx - w / 2 + 6} ${y - 4}H${dx + w / 2 - 6}" stroke="${c.red}" stroke-width="9"/>` : ''}`).join('')}<path d="M-80-292L-62-366-8-340 40-372 70-292z" ${ink}/>${glare(-34, -318)}${glare(30, -322)}`;
const serpents = `${[-1, 1].map((s) => `<path d="M${s * 196} 0C${s * 240}-150 ${s * 200}-320 ${s * 80}-330C${s * 20}-336 ${s * 8}-290 ${s * 14}-250" fill="none" stroke="${c.ink}" stroke-width="66" stroke-linecap="round"/>${lines(`M${s * 206}-60q${-s * 26} 10 ${-s * 44} -4M${s * 212}-130q${-s * 26} 6 ${-s * 46} -12M${s * 186}-218q${-s * 22} 0 ${-s * 42} -24M${s * 124}-300q${-s * 8} 22 ${-s * 30} 30`, 5)}<path d="M${s * 60}-330L${s * 2}-262 ${s * 30}-258 ${s * 6}-206 ${s * 66}-250 ${s * 96}-300z" ${ink}/><path d="M${s * 80}-348L${s * 132}-404 ${s * 112}-326z" ${ink}/>${lines(`M${s * 8}-258l${s * 10} 18 ${s * 8}-14`, 4)}${glare(s * 50, -294)}`).join('')}<path d="M-240 0H-150V-40H-220zM240 0H150V-40H220z" ${ink}/>`;
const beetle = `<path d="M-220 0L-170-96-130-40M220 0L170-96 130-40M-150 0L-110-70M150 0L110-70" fill="none" stroke="${c.ink}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="M-176-40C-196-250-90-320 0-320S196-250 176-40Q0 10-176-40z" ${ink}/><path d="M-16-316L-34-410 2-364 38-410 20-316z" ${ink}/>${lines('M0-300V-20M-150-150Q-70-116 0-150Q70-116 150-150M-166-90Q-80-58 0-92Q80-58 166-90M-120-232Q-60-200 0-232Q60-200 120-232', 5)}${glare(-70, -196, 14)}${glare(70, -196, 14)}${glare(-34, -248, 8)}${glare(34, -248, 8)}<path d="M-60-40L-34 10-14-34 0 16 14-34 34 10 60-40z" ${ink}/>`;
const leviathan = `<path d="M-200-150C-150-300 40-340 150-256C190-226 196-180 170-150C110-190 30-180-10-130C-50-80-130-70-170-96L-230-40-214-120-262-178z" ${ink}/><path d="M-40-298L-6-380 20-300M50-296L108-360 100-268M-110-268L-100-340-60-292" ${ink}/>${lines('M150-200Q90-214 40-190M146-164l-14-16-16 18-16-18-18 20-16-20-20 24M-150-160q60-70 160-84M-130-130q50-50 130-62', 4)}${glare(96, -232, 13)}<g class="orbit"><circle cx="-190" cy="-330" r="13" fill="${c.red}"/><path d="M-178-342l60-46" stroke="${c.red}" stroke-width="5"/><circle cx="200" cy="-60" r="10" fill="${c.red}"/><path d="M190-50l-56 40" stroke="${c.red}" stroke-width="4"/></g>`;
const crane = `<path d="M-30 0L-10-110M50 0L22-110" stroke="${c.ink}" stroke-width="16" stroke-linecap="round"/><path d="M0-100C-90-130-190-220-232-370C-170-318-150-318-128-322C-140-296-118-282-92-286C-100-260-76-244-48-250C-48-220-20-200 14-204z" ${ink}/><path d="M-10-96C40-100 80-140 74-196C68-250 60-290 96-316L150-292 110-332C100-372 40-372 26-330C8-280 40-240 16-200C-10-170-50-150-70-110C-50-96-30-94-10-96z" ${ink}/><path d="M100-340L226-374 112-316zM108-310L196-262 98-296z" ${ink}/><path d="M40-356L6-420 62-370 60-426 82-368z" fill="${c.red}"/>${glare(72, -338, 9)}${[0, 1, 2].map((i) => `<path class="ring" style="animation-delay:-${i * 0.5}s" d="M${216 + i * 14} ${-344 - i * 8}q${26 + i * 12} ${28 + i * 6} 0 ${64 + i * 22}" fill="none" stroke="${c.red}" stroke-width="7" stroke-linecap="round"/>`).join('')}`;
const scrolls = `${[[-150, -40, -24], [-92, -88, -34], [-34, -146, -30], [10, -212, -14], [30, -282, 12]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-62 30l-26 26M62 30l26 26M-62-30l-30-14M62-30l30-14" stroke="${c.ink}" stroke-width="11" stroke-linecap="round"/><rect x="-66" y="-42" width="132" height="84" rx="12" ${ink}/>${lines(`M-42-18H38M-42 2H14M-42 22H${i % 2 ? 40 : 28}`, 5)}</g>`).join('')}<g transform="translate(62 -340)"><circle r="58" ${ink}/><path d="M-34-46q-24-44-62-40M30-50q26-40 66-32" fill="none" stroke="${c.ink}" stroke-width="9" stroke-linecap="round"/><path d="M-36 38L-14 82 0 46 14 82 36 38z" ${ink}/>${glare(-22, -6)}${glare(22, -6)}</g>`;

const chapters = [
  ['dcd', 'dcd', 'Go, BuildKit', 'The layered giant', 'KRAK', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], golem],
  ['gowinbridge', 'gowinbridge', 'Go', 'Serpents of two shores', 'HISS', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], serpents],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'The iron gatekeeper', 'CLANG', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], beetle],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'When stars cross', 'WHOOM', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], leviathan],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'The screaming crane', 'SKREE', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], crane],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'The paper devourer', 'SNAP', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], scrolls],
];
chapters.forEach(([repo, name, tools, chapter, sound, words, beast], i) => {
  const right = i % 2 === 0, side = right ? 0 : 480, mid = side + 240;
  // She always faces the beast.
  const her = right ? 'translate(86 420) scale(.72)' : 'translate(874 420) scale(-.72 .72)';
  save(repo, `${open(440, `${name}: ${words.join(' ')} Chapter ${i + 1}, ${chapter.toLowerCase()}.`, `.orbit{animation:orbit 3s ease-in-out infinite alternate}
@keyframes orbit{to{transform:translate(12px,10px)}}
.ring{animation:ring 1.500s ease-out infinite}
@keyframes ring{from{transform:translate(-14px,0);opacity:0}40%{opacity:1}to{transform:translate(18px,0);opacity:0}}`)}
<clipPath id="pane"><path d="${right ? 'M0 0H500L448 440H0z' : 'M512 0H960V440H460z'}"/></clipPath><g clip-path="url(#pane)">${speed(mid, 210, 190, i * 31)}<circle cx="${mid}" cy="200" r="150" fill="${c.red}"/><circle cx="${mid}" cy="200" r="150" fill="url(#tone)" opacity=".25"/>
<g transform="translate(${mid + (right ? 20 : -20)} 424) scale(${right ? 0.9 : -0.9} .9)">${beast}</g><path d="M${side - 20} 440V420l90-14 70 16 110-20 120 22 140-12v28z" fill="${c.ink}"/><g transform="${her}">${ronin(true)}</g></g>
<path d="${right ? 'M500 0L448 440' : 'M512 0L460 440'}" stroke="${c.ink}" stroke-width="12"/>
<g transform="translate(${right ? 520 : 38} 0)"><rect x="0" y="36" width="250" height="38" fill="${c.ink}"/><text x="14" y="63" font-size="23" fill="${c.paper}">Chapter ${i + 1}</text><text class="big" y="132" font-size="${name.length > 10 ? 38 : 46}" fill="${c.ink}">${name}</text><text y="168" font-size="23" fill="${c.red}">${chapter}</text>${words.map((w, n) => `<text y="${216 + n * 36}" font-size="29" fill="${c.ink}">${w}</text>`).join('')}<text y="392" font-size="23" fill="${c.red}">${tools}</text></g>
${sfx(right ? 392 : 566, 84, sound, 46, right ? 8 : -8)}${frame(960, 440)}</svg>`);
});

// A horned titan of her own world rises behind the mountains.
const titan = `<path d="M-268-70L-330-200-238-140-262-258-184-188M268-70L330-200 238-140 262-258 184-188" ${ink}/><path d="M-330 60C-300-130-210-190-150-200C-160-300-90-350 0-350S160-300 150-200C210-190 300-130 330 60z" ${ink}/><path d="M-108-308C-190-330-240-410-232-490C-196-420-150-396-82-372zM108-308C190-330 240-410 232-490C196-420 150-396 82-372z" ${ink}/><path d="M-40-348L-24-430 0-366 24-430 40-348z" ${ink}/>${lines('M-110-262Q-60-292 0-262Q60-292 110-262M-230-60q60-40 100-100M230-60q-60-40-100-100M-150-20q30-30 44-80M150-20q-30-30-44-80', 5)}<path d="M-104-170Q0-142 104-170Q84-72 0-66Q-84-72-104-170z" fill="${c.red}"/><path d="M-104-170L-82-116-64-158-44-104-22-150 0-96 22-150 44-104 64-158 82-116 104-170Q0-142-104-170zM-72-92L-52-122-34-80-14-116 0-70 14-116 34-80 52-122 72-92Q40-66 0-66T-72-92z" fill="${c.paper}"/><path d="M-120-286L-20-248M120-286L20-248" stroke="${c.paper}" stroke-width="9" stroke-linecap="round"/>${glare(-58, -232, 22)}${glare(58, -232, 22)}${glare(0, -300, 11)}`;
save('cover', `${open(640, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.')}
${speed(668, 250, 300, 3)}<circle cx="668" cy="250" r="232" fill="${c.red}"/><circle cx="668" cy="250" r="232" fill="url(#tone)" opacity=".28"/>
<g transform="translate(668 520)">${titan}</g><path d="M0 640V520l120-46 90 40 130-64 110 70 120-40 130 60 110-52 150 44v108z" fill="${c.ink}"/><path d="M0 640V560l170-30 130 40 150-20 60 90z" fill="${c.ink}" stroke="${c.paper}" stroke-width="4"/>
<g transform="translate(262 584) scale(.86)">${ronin(false)}</g>
<g stroke="${c.paper}" stroke-width="16" stroke-linejoin="round" paint-order="stroke" fill="${c.ink}"><text class="big" x="36" y="128" font-size="104">Sibi</text><text class="big" x="38" y="194" font-size="46">Krishnamoorthy</text></g>
<g><rect x="36" y="220" width="372" height="148" fill="#fff" stroke="${c.ink}" stroke-width="6"/><text x="58" y="256" font-size="23" fill="${c.ink}">Applied AI and backend engineer</text><text x="58" y="308" font-size="25" fill="${c.red}">I build AI systems and the</text><text x="58" y="342" font-size="25" fill="${c.red}">backends that keep them fast.</text></g>
${sfx(826, 74, 'RUMBLE', 44, 10)}<text x="930" y="616" text-anchor="end" font-size="27" fill="${c.paper}">Six beasts lie below</text>${frame(960, 640)}</svg>`);

// Four paper charms with a red seal, one for each way to reach me.
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => {
  save(name.toLowerCase(), `${open(240, name, `.hang{animation:hang 2.600s ease-in-out infinite alternate;animation-delay:-${f(noise(i) * 2)}s;transform-origin:120px 0}
@keyframes hang{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}`, 240)}<g class="hang"><path d="M120 0V30" stroke="${c.ink}" stroke-width="5"/><path d="M44 28H196L190 214 158 198 120 220 82 198 50 214z" fill="#fff" stroke="${c.ink}" stroke-width="6" stroke-linejoin="round"/><circle cx="120" cy="74" r="26" fill="${c.red}"/><circle cx="131" cy="66" r="21" fill="#fff"/><text class="big" x="120" y="146" text-anchor="middle" font-size="${name.length > 7 ? 18 : 23}" fill="${c.ink}">${name}</text></g>${frame(240, 240)}</svg>`);
});
