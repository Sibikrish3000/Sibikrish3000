// Draws the bus stop, a spirit for each project and the lanterns. Run after changing a project: node scripts/pictures/spirits.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { c, eye, hills, open, paper, totoro } from '../../themes/spirits.mjs';

const dir = new URL('../../assets/spirits/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const edge = `stroke="${c.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff"><circle r="34"/><circle cx="40" cy="-14" r="44"/><circle cx="88" cy="-2" r="34"/><rect x="-2" y="0" width="92" height="34"/><circle cx="-6" cy="12" r="22"/><circle cx="96" cy="12" r="22"/></g>`;

function cover() {
  const H = 640;
  const umbrella = `<path d="M104-150L112-330" stroke="${c.ink}" stroke-width="8"/><path transform="translate(-40 0)" d="M10-318C60-392 220-402 292-340 262-354 232-340 220-322 196-346 158-344 146-322 118-348 82-338 74-314 60-332 30-336 10-318z" fill="${c.red}" ${edge}/><path d="M96-128C140-150 142-188 118-196 98-182 94-158 96-128z" fill="${c.greyDark}" ${edge}/>`;
  return `${open(H, 0, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `.drift{animation:drift 14s ease-in-out infinite alternate}
@keyframes drift{from{transform:translateX(0)}to{transform:translateX(40px)}}`)}
<g class="drift">${cloud(560, 110, 1.2)}${cloud(40, 320, 0.8)}</g>${hills(H, '#8dbf72', '#5e9a55')}
<path d="M524 600V330" stroke="#6b5a48" stroke-width="14"/><circle cx="524" cy="316" r="44" fill="${c.paper}" ${edge}/><text x="524" y="310" text-anchor="middle" font-size="22" fill="${c.ink}">BUS</text><text x="524" y="336" text-anchor="middle" font-size="22" fill="${c.ink}">STOP</text>
<g transform="translate(694 580)"><g class="breathe">${totoro(umbrella)}</g></g><g transform="translate(888 590) scale(.34)">${totoro()}</g>
<text class="hand" x="46" y="130" font-size="104" fill="${c.ink}">Sibi</text><text class="hand" x="48" y="226" font-size="76" fill="${c.ink}">Krishnamoorthy</text>
${paper(32, 270, 430, 200)}<text x="68" y="326" font-size="31" fill="${c.ink}">Applied AI and</text><text x="68" y="362" font-size="31" fill="${c.ink}">backend engineer</text><text x="68" y="412" font-size="26" fill="${c.red}">I build AI systems and the</text><text x="68" y="446" font-size="26" fill="${c.red}">backends that keep them fast.</text>
<text class="hand" x="60" y="540" font-size="34" fill="#fff" stroke="${c.ink}" stroke-width="6" paint-order="stroke">Walk down the path</text></svg>`;
}

// Each spirit stands on 0,0 and is about 320 wide.
const soot = (x, y, r, i) => `<g transform="translate(${x} ${y})"><g class="hop" style="animation-delay:-${f(i * 0.23)}s"><path d="M${Array.from({ length: 36 }, (_, k) => { const a = (k / 36) * Math.PI * 2, d = r * (k % 2 ? 1.28 : 0.96); return `${f(Math.cos(a) * d)} ${f(Math.sin(a) * d)}`; }).join('L')}z" fill="#17161f"/>${eye(-r * 0.34, -r * 0.1, r * 0.3)}${eye(r * 0.34, -r * 0.1, r * 0.3)}<path d="M${-r * 0.5} ${r}l-6 16M${r * 0.5} ${r}l6 16" stroke="#17161f" stroke-width="5" stroke-linecap="round"/></g></g>`;
const brick = (x, y, fill) => `<rect x="${x}" y="${y}" width="96" height="40" rx="9" fill="${fill}" ${edge}/>`;
const sprites = `${brick(-48, -40, '#8a6b52')}${brick(-48, -82, '#c9a15e')}<g class="slip">${brick(-48, -124, '#c0452f')}</g>${brick(-48, -166, '#6f9a62')}${soot(-108, -38, 34, 0)}${soot(112, -30, 26, 1)}${soot(-92, -142, 22, 2)}${soot(2, -204, 30, 3)}${soot(96, -132, 20, 4)}`;
const catbus = (() => {
  const legs = [-116, -72, -20, 30].map((x, i) => `<path class="step" style="animation-delay:-${i * 0.18}s" d="M${x} -62q-8 34 6 56h26q-2-26 4-48z" fill="#d97f2c" ${edge}/>`).join('');
  return `<path d="M-148-130C-190-150-194-214-160-232-150-196-132-182-118-170z" fill="#e8923a" ${edge}/>${legs}<rect x="-142" y="-190" width="240" height="140" rx="64" fill="#e8923a" ${edge}/><path d="M-110-188q14 22 0 40M-64-190q14 22 0 40M-18-190q14 22 0 40" fill="none" stroke="#a75a18" stroke-width="9" stroke-linecap="round"/>${[-112, -64, -16].map((x) => `<rect x="${x}" y="-140" width="38" height="52" rx="18" fill="#ffe58a" ${edge}/>`).join('')}<path d="M48-160L56-226 92-192Q112-200 132-192L168-226 174-160C190-100 160-56 112-56S34-100 48-160z" fill="#e8923a" ${edge}/>${eye(86, -146, 25, 0.3)}${eye(140, -146, 25, 0.3)}<path d="M62-110Q112-48 166-110 112-92 62-110z" fill="#fff" ${edge}/><path d="M78-102v14M96-96v20M114-94v22M132-96v20M150-102v14" stroke="${c.ink}" stroke-width="3"/><path d="M104-122l9 8 9-8z" fill="${c.ink}"/><path d="M52-122l-40-4M54-108l-36 12M172-122l24-4M170-108l22 12" stroke="${c.ink}" stroke-width="3"/>`;
})();
const kodama = (x, y, s, i) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0q-2-52 22-56 24 4 22 56h-12q0-18-10-20-10 2-10 20zM-18-42q-18 8-20 28M18-42q18 8 20 28" fill="#eef7ea" stroke="${c.ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><g class="tilt" style="animation-delay:-${i * 0.5}s;transform-origin:0 -58px"><path d="M0-142C34-142 44-110 40-88 36-66 20-54 0-54S-36-66-40-88C-44-110-34-142 0-142z" fill="#eef7ea" stroke="${c.ink}" stroke-width="4"/><g fill="${c.ink}"><ellipse cx="-15" cy="-100" rx="8" ry="11"/><ellipse cx="16" cy="-104" rx="7" ry="10"/><ellipse cx="2" cy="-74" rx="6" ry="8"/></g></g></g>`;
const kodamas = `<circle cy="-90" r="150" fill="url(#glow)" opacity=".5"/>${kodama(-96, 0, 1, 0)}${kodama(0, 0, 1.42, 1)}${kodama(100, 0, 0.9, 2)}<path d="M-24-232l48 0 0 26q-6 26-24 32-18-6-24-32z" fill="${c.gold}" ${edge}/><path d="M-11-206l8 9 16-18" fill="none" stroke="${c.ink}" stroke-width="5" stroke-linecap="round"/>`;
const calcifer = `<circle cy="-96" r="150" fill="url(#glow)"/><path d="M-110-20l220-34M-100-52l204 40" stroke="#6b4a32" stroke-width="22" stroke-linecap="round"/><g class="flame" style="transform-origin:0 -30px"><path d="M-82-50C-116-108-78-146-66-178-56-154-44-150-38-154-46-196-14-214 0-248 8-208 40-196 36-160 46-160 58-172 66-188 86-148 114-110 82-52 56-10-56-8-82-50z" fill="#f07a2a" ${edge}/><path d="M-52-52C-66-96-34-108-24-134-10-110 12-108 12-130 42-108 66-86 52-52 34-22-34-22-52-52z" fill="#ffd95e"/></g>${eye(-26, -92, 22, 0.35, 5)}${eye(30, -92, 22, 0.35, -5)}<path d="M-34-56Q2-26 38-56 2-46-34-56z" fill="#8a2a14" ${edge}/><g class="orbit"><circle r="11" fill="#fff" ${edge} cx="-118" cy="-210"/><circle r="11" fill="#9fd6ff" ${edge} cx="118" cy="-210"/></g>`;
const jiji = `<path d="M62-26C132-18 148-96 108-130 132-94 108-52 62-62z" fill="#17161f" ${edge}/><path d="M-62 0C-82-66-48-118 0-118S82-66 62 0z" fill="#17161f" ${edge}/><path d="M-70-196L-86-270-30-236Q0-244 30-236L86-270 70-196C82-140 48-108 0-108S-82-140-70-196z" fill="#17161f" ${edge}/><path d="M-70-252l8 34 22-20zM70-252l-8 34-22-20z" fill="#b76b7f"/>${eye(-32, -176, 26, 0.45, 4)}${eye(32, -176, 26, 0.45, -4)}<path d="M-6-148h12l-6 8z" fill="#f29ab0"/><path d="M0-140q-10 14-20 4M0-140q10 14 20 4M-48-146l-56-6M-48-134l-52 12M48-146l56-6M48-134l52 12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-38 0q0-26 14-28t14 28zM10 0q0-26 14-28t14 28z" fill="#17161f" stroke="#fff" stroke-width="3"/>${[[-132, -190, 0], [120, -200, 1], [-112, -96, 2]].map(([x, y, i]) => `<path class="note" style="animation-delay:-${i * 0.8}s" d="M${x} ${y}h7v36a11 11 0 1 1-7-10zm7 0q22 6 18 28-5-15-18-15z" fill="${c.gold}" stroke="${c.ink}" stroke-width="3"/>`).join('')}`;
const noface = `<path d="M-84 0C-96-90-84-200-58-246-40-282 40-282 58-246 84-200 96-90 84 0 50 14-50 14-84 0z" fill="#1c1826" stroke="${c.ink}" stroke-width="5"/><path d="M-40-232C-44-268 44-268 40-232 44-180 28-140 0-140S-44-180-40-232z" fill="#f4f1ea" ${edge}/><g fill="${c.ink}"><ellipse cx="-18" cy="-212" rx="9" ry="6"/><ellipse cx="18" cy="-212" rx="9" ry="6"/><ellipse cy="-160" rx="12" ry="4"/></g><g fill="#8c6fb0"><path d="M-27-232l9-24 9 24zM9-232l9-24 9 24zM-27-198l9 28 9-28zM9-198l9 28 9-28z"/></g><path d="M-62-122C-100-100-118-92-136-96M62-122C90-110 100-110 112-110" fill="none" stroke="#1c1826" stroke-width="22" stroke-linecap="round"/><g fill="${c.gold}" ${edge}><circle cx="-150" cy="-104" r="17"/><circle cx="-128" cy="-116" r="15"/><circle cx="-132" cy="-92" r="15"/></g><g transform="translate(112 -170)"><rect width="62" height="138" rx="6" fill="${c.paper}" ${edge}/><path d="M12 22h38M12 42h26M12 62h38M12 82h32M12 118h38" stroke="${c.greyDark}" stroke-width="6" stroke-linecap="round"/><path d="M12 100h38" stroke="${c.red}" stroke-width="8" stroke-linecap="round"/></g>`;

const spirits = [
  ['dcd', 'dcd', 'Go, BuildKit', 'Soot sprites carry the layers', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], sprites, 'Soot sprites stacking layers, one of them sliding out'],
  ['gowinbridge', 'gowinbridge', 'Go', 'Catbus goes between worlds', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], catbus, 'The Catbus on its way'],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'Kodama know what belongs', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], kodamas, 'Three tree spirits under a shield'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'Calcifer watches the sky', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], calcifer, 'A fire spirit watching two lights'],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'Jiji sings the words', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], jiji, 'A black cat among music notes'],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'No-Face checks the gold', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], noface, 'No-Face holding gold and a long bill'],
];
spirits.forEach(([repo, name, tools, caption, words, art, seen], i) => {
  const H = 440, right = i % 2 === 0, mid = right ? 238 : 722;
  const ground = ['#7fb069', '#8aa35c', '#6f8a63', '#4f6a66', '#3b5560', '#2c4256'][i];
  save(repo, `${open(H, 640 + i * 440, `${name}: ${words.join(' ')} ${seen}.`, `.hop{animation:hop .9s ease-in-out infinite alternate}
@keyframes hop{to{transform:translateY(-14px)}}
.slip{animation:slip 2.800s ease-in-out infinite alternate}
@keyframes slip{from{transform:translateX(0)}to{transform:translateX(44px)}}
.step{animation:step .5s ease-in-out infinite alternate}
@keyframes step{from{transform:translateY(0)}to{transform:translateY(-14px)}}
.tilt{animation:tilt 3s ease-in-out infinite alternate}
@keyframes tilt{0%,30%{transform:rotate(-16deg)}70%,100%{transform:rotate(16deg)}}
.flame{animation:flame .8s ease-in-out infinite alternate}
@keyframes flame{from{transform:scale(.96,.94)}to{transform:scale(1.04,1.07)}}
.orbit{animation:orbit 4s ease-in-out infinite alternate;transform-origin:0 -210px}
@keyframes orbit{from{transform:rotate(0)}to{transform:rotate(24deg)}}
.note{animation:note 3s linear infinite}
@keyframes note{from{transform:translateY(30px);opacity:0}30%{opacity:1}to{transform:translateY(-60px);opacity:0}}`)}
${Array.from({ length: i < 3 ? 0 : 26 }, (_, k) => `<circle cx="${f(noise(i * 50 + k) * 960)}" cy="${f(noise(i * 50 + k + 7) * 240)}" r="${k % 3 ? 2 : 3}" fill="#fff" opacity=".8"/>`).join('')}${hills(H, ground, ground)}<path d="M0 418Q240 390 480 420T960 412V440H0z" fill="#000" opacity=".12"/><ellipse cx="${mid}" cy="396" rx="180" ry="16" fill="#000" opacity=".2"/>
<g transform="translate(${mid} 392)">${art}</g>
${paper(right ? 462 : 30, 40, 468, 350)}<g transform="translate(${right ? 494 : 62} 0)" fill="${c.ink}"><text class="hand" y="108" font-size="54">${name}</text>${words.map((w, n) => `<text y="${156 + n * 38}" font-size="30">${w}</text>`).join('')}<text y="${164 + words.length * 38}" font-size="26" fill="${c.red}">${tools}</text><text class="hand" y="362" font-size="27" fill="${c.green}">${caption}</text></g></svg>`);
});
save('cover', cover());

// Four paper lanterns on one string, one for each way to reach me.
['Website', 'LinkedIn', 'Instagram', 'Coffee'].forEach((name, i) => {
  save(name.toLowerCase(), `${open(240, 3760, name, `.swing{transform-origin:120px 20px;animation:swing 3.200s ease-in-out infinite alternate;animation-delay:-${f(i * 0.7)}s}
@keyframes swing{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}`, 240)}<path d="M0 16Q120 30 240 16" fill="none" stroke="${c.ink}" stroke-width="4"/><g class="swing"><circle cx="120" cy="122" r="108" fill="url(#glow)"/><path d="M120 22V54" stroke="${c.ink}" stroke-width="4"/><rect x="88" y="52" width="64" height="16" rx="5" fill="${c.ink}"/><ellipse cx="120" cy="122" rx="74" ry="62" fill="#e8572f" stroke="${c.ink}" stroke-width="5"/><path d="M120 60V184M86 68Q56 122 86 176M154 68Q184 122 154 176" fill="none" stroke="#a93a1c" stroke-width="3"/><rect x="88" y="178" width="64" height="16" rx="5" fill="${c.ink}"/><text x="120" y="131" text-anchor="middle" font-size="${name === 'Instagram' ? 27 : 30}" fill="#fff3d0" class="hand" stroke="${c.ink}" stroke-width="5" paint-order="stroke">${name}</text><path d="M112 194v22M120 194v28M128 194v22" stroke="${c.gold}" stroke-width="4" stroke-linecap="round"/></g></svg>`);
});
