// Draws the notebook cover, a page for each project's creature and the specimen tags. Run after changing a project: node scripts/pictures/critters.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f } from '../../lib/svg.mjs';
import { c, drummet, edge, eye, note, open, tape } from '../../themes/critters.mjs';

const dir = new URL('../../assets/critters/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const white = '#fffdf4';

// Each creature stands on 0,0 and is about 300 wide.
// Stackle: a tower of beetle-like layers, one of which has slid out.
const stackle = [[0, 130, c.teal], [-48, 114, c.teal], [-96, 100, c.red], [-144, 84, c.teal]].map(([y, w, fill], i) => `<g class="${i === 2 ? 'slide' : ''}"><path d="M${-w + 14} ${y}l-16 14M${w - 14} ${y}l16 14" ${edge}/><rect x="${-w}" y="${y - 48}" width="${w * 2}" height="48" rx="24" fill="${fill}" ${edge}/><path d="M${-w + 30} ${y - 34}H${w - 30}" stroke="#fff" stroke-width="5" opacity=".45" stroke-linecap="round"/></g>`).join('') + `<path d="M-30-232Q-54-284-82-270M30-232Q54-284 82-270" fill="none" ${edge}/><ellipse cy="-212" rx="64" ry="40" fill="${c.sun}" ${edge}/>${eye(-24, -216, 18)}${eye(24, -216, 18)}`;
// Archel: a long arched creature with a head at each end, joining two stones.
const archel = `<g fill="#9aa39a" ${edge}><ellipse cx="-120" cy="-14" rx="52" ry="26"/><ellipse cx="120" cy="-14" rx="52" ry="26"/></g><path class="wave" d="M-120-66C-130-250 130-250 120-66" fill="none" stroke="${c.ink}" stroke-width="58" stroke-linecap="round"/><path class="wave" d="M-120-66C-130-250 130-250 120-66" fill="none" stroke="${c.sun}" stroke-width="48" stroke-linecap="round"/><path class="wave" d="M-120-66C-130-250 130-250 120-66" fill="none" stroke="${c.red}" stroke-width="48" stroke-dasharray="12 40"/>${[-1, 1].map((s) => `<circle cx="${s * 118}" cy="-74" r="46" fill="${s < 0 ? c.sky : c.sun}" ${edge}/>${eye(s * 118 - 17, -84, 13)}${eye(s * 118 + 17, -84, 13)}<path d="M${s * 118 - 14} -56q14 12 28 0" fill="none" ${edge}/>`).join('')}`;
// Shellguard: a six-plated walker behind its own crest.
const shell = `<path d="M-116-26l-26 26M-46-22v24M46-22v24M116-26l26 26" stroke="${c.ink}" stroke-width="22" stroke-linecap="round"/><path d="M-140-40C-140-190-74-232 0-232S140-190 140-40Q0-4-140-40z" fill="${c.moss}" ${edge}/><path d="M-62-210L-96-130-62-56M62-210L96-130 62-56M-96-130H-134M96-130H134M-96-130L-34-150M96-130L34-150" fill="none" stroke="${c.ink}" stroke-width="4" opacity=".55"/><path d="M-46-186Q0-166 46-186V-130Q40-92 0-74-40-92-46-130z" fill="${c.sun}" ${edge}/><path d="M-20-134l14 16 28-34" fill="none" ${edge}/><ellipse cy="-46" rx="68" ry="40" fill="${c.sky}" ${edge}/>${eye(-26, -54, 16)}${eye(26, -54, 16)}<path d="M-12-26h24" ${edge}/>`;
// Orbling: a one-eyed drifter with two small moons.
const orbling = `<g class="bob"><path d="${[-66, -22, 22, 66].map((x, i) => `M${x} -96q${i % 2 ? 24 : -24} 30 0 54t0 44`).join('')}" fill="none" stroke="${c.ink}" stroke-width="16" stroke-linecap="round"/><path d="${[-66, -22, 22, 66].map((x, i) => `M${x} -96q${i % 2 ? 24 : -24} 30 0 54t0 44`).join('')}" fill="none" stroke="${c.sky}" stroke-width="8" stroke-linecap="round"/><path d="M-108-100C-118-210-60-256 0-256S118-210 108-100Q81-76 54-100 27-76 0-100-27-76-54-100-81-76-108-100z" fill="${c.plum}" ${edge}/>${eye(0, -170, 46)}</g><ellipse cy="-170" rx="158" ry="52" fill="none" stroke="${c.ink}" stroke-width="3" stroke-dasharray="8 10" transform="rotate(-16 0 -170)"/><g class="swing"><circle cx="-150" cy="-128" r="15" fill="${c.sun}" ${edge}/><circle cx="150" cy="-214" r="12" fill="${c.red}" ${edge}/></g>`;
// Chorum: a round singer with a trumpet for a beak.
const chorum = `<path d="M-34-8v18M34-8v18" ${edge}/><ellipse cx="-26" cy="-116" rx="106" ry="108" fill="${c.red}" ${edge}/><path d="M-70-214q-6-40 24-46 2 26 14 34 6-36 36-32-6 28-22 44" fill="${c.sun}" ${edge}/><ellipse cx="-34" cy="-62" rx="62" ry="42" fill="${white}" ${edge}/><path d="M40-140L150-186V-82L40-112z" fill="${c.sun}" ${edge}/><ellipse cx="150" cy="-134" rx="14" ry="52" fill="${c.ink}"/>${eye(-52, -154, 20)}${eye(4, -160, 20)}<path d="M-118-128q-36 20-26 60 24-6 38-32z" fill="${c.plum}" ${edge}/>${[[96, -224, 0], [138, -244, 1], [-150, -228, 2]].map(([x, y, i]) => `<path class="rise" style="animation-delay:-${i * 0.8}s" d="M${x} ${y}h7v36a11 11 0 1 1-7-10zm7 0q22 6 18 28-5-15-18-15z" fill="${c.teal}" stroke="${c.ink}" stroke-width="3"/>`).join('')}`;
// Tallyworm: a segmented bookworm in glasses, reading a long slip.
const tally = [[104, -34, 36], [62, -46, 42], [14, -52, 48]].map(([x, y, r], i) => `<g class="bob" style="animation-delay:-${i * 0.35}s"><circle cx="${x}" cy="${y}" r="${r}" fill="${c.moss}" ${edge}/></g>`).join('') + `<path d="M-64-176q-14-44-44-46M-22-176q14-44 44-46" fill="none" ${edge}/><circle cx="-44" cy="-110" r="74" fill="${c.moss}" ${edge}/>${eye(-70, -122, 20)}${eye(-18, -122, 20)}<g fill="none" stroke="${c.ink}" stroke-width="5"><circle cx="-70" cy="-122" r="27"/><circle cx="-18" cy="-122" r="27"/></g><path d="M-62-76q18 14 36 0" fill="none" ${edge}/><g transform="translate(-172 -116) rotate(-6)"><rect width="70" height="124" fill="${white}" ${edge}/><path d="M12 22h46M12 40h30M12 58h46M12 100h46" stroke="#9aa39a" stroke-width="6" stroke-linecap="round"/><path d="M12 78h46" stroke="${c.red}" stroke-width="9" stroke-linecap="round"/></g>`;

const pages = [
  ['dcd', 'dcd', 'Go, BuildKit', 'Stackle', 'feels which layer slipped', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], stackle],
  ['gowinbridge', 'gowinbridge', 'Go', 'Archel', 'lives on two shores at once', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], archel],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'Shellguard', 'snaps shut on a bad coin', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], shell],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'Orbling', 'never loses sight of its moons', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], orbling],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'Chorum', 'repeats every line it hears', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], chorum],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'Tallyworm', 'reads the small print', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], tally],
];
pages.forEach(([repo, name, tools, critter, habit, words, art], i) => {
  const right = i % 2 === 0, mid = right ? 238 : 722, wash = [c.sky, '#f3d9a4', '#cfe0a8', '#d9c4e4', '#f2c4b4', '#bfe0d6'][i];
  save(repo, `${open(440, `${name}: ${words.join(' ')} Its creature is ${critter}, who ${habit}.`, `.slide{animation:slide 2.800s ease-in-out infinite alternate}
@keyframes slide{from{transform:translateX(0)}to{transform:translateX(46px)}}
.wave{animation:wave 2s ease-in-out infinite alternate}
@keyframes wave{to{transform:translateY(-8px)}}
.bob{animation:bob 1.600s ease-in-out infinite alternate}
@keyframes bob{to{transform:translateY(-14px)}}
.swing{animation:swing 4s ease-in-out infinite alternate;transform-origin:0 -170px}
@keyframes swing{from{transform:rotate(-8deg)}to{transform:rotate(14deg)}}
.rise{animation:rise 3s linear infinite}
@keyframes rise{from{transform:translateY(30px);opacity:0}30%{opacity:1}to{transform:translateY(-50px);opacity:0}}`)}
<circle cx="${mid}" cy="196" r="178" fill="${wash}"/><ellipse cx="${mid}" cy="338" rx="168" ry="16" fill="#000" opacity=".18"/><g transform="translate(${mid} 332)">${art}</g>
<text class="show" x="${mid}" y="394" text-anchor="middle" font-size="32" fill="${c.plum}">${critter}</text><text x="${mid}" y="424" text-anchor="middle" font-size="24" fill="${c.ink}">${habit}</text>
${note(right ? 462 : 30, 44, 468, 354)}<g transform="translate(${right ? 494 : 62} 0)"><text class="show" y="116" font-size="46" fill="${c.teal}">${name}</text>${words.map((w, n) => `<text y="${172 + n * 40}" font-size="32" fill="${c.ink}">${w}</text>`).join('')}<path d="M0 ${160 + words.length * 40}h404" stroke="${c.line}" stroke-width="3"/><text y="${200 + words.length * 40}" font-size="25" fill="${c.red}">${tools}</text></g></svg>`);
});

save('cover', `${open(640, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `.beat{animation:none}`)}
<circle cx="752" cy="330" r="200" fill="${c.sky}"/><ellipse cx="752" cy="502" rx="190" ry="20" fill="#000" opacity=".18"/><g transform="translate(752 488)"><g class="breathe">${drummet(false, false)}</g></g>
<text class="show" x="46" y="138" font-size="118" fill="${c.teal}">Sibi</text><text class="show" x="46" y="226" font-size="68" fill="${c.ink}">Krishnamoorthy</text>
${note(34, 270, 444, 202)}<text x="66" y="332" font-size="33" fill="${c.ink}">Applied AI and</text><text x="66" y="370" font-size="33" fill="${c.ink}">backend engineer</text><text x="66" y="416" font-size="26" fill="${c.red}">I build AI systems and the</text><text x="66" y="450" font-size="26" fill="${c.red}">backends that keep them fast.</text>
${tape(330, 560, -2)}<text class="show" x="46" y="570" font-size="36" fill="${c.plum}">Field notes on six projects</text></svg>`);

// Four specimen tags, one for each way to reach me.
[['Website', c.teal], ['LinkedIn', '#3f6fae'], ['Instagram', c.plum], ['Coffee', c.red]].forEach(([name, fill], i) => {
  save(name.toLowerCase(), `${open(240, name, `.hang{animation:hang 3s ease-in-out infinite alternate;animation-delay:-${f(i * 0.7)}s;transform-origin:120px 10px}
@keyframes hang{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}`, 240)}<g class="hang"><path d="M120 10V58" stroke="${c.ink}" stroke-width="3"/><path d="M76 58h88l30 32v124H46V90z" fill="${fill}" ${edge}/><circle cx="120" cy="82" r="9" fill="${c.paper}" ${edge}/><text class="show" x="120" y="162" text-anchor="middle" font-size="${name === 'Instagram' ? 27 : 31}" fill="#fff">${name}</text></g></svg>`);
});
