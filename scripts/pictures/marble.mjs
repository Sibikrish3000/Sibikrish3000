// Draws the globe, one contraption for each project, and the buckets. Run after changing a project: node scripts/pictures/marble.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { ball, c, open, tube } from '../../themes/marble.mjs';

const dir = new URL('../../assets/marble/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const line = `stroke="${c.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;

function globe() {
  const H = 640, fills = [c.red, c.blue, c.green, c.white, c.sky], inside = [];
  for (let r = 0; r < 9; r++) for (let i = 0; i < 9; i++) {
    const x = -140 + i * 35 + (r % 2) * 17, y = 124 - r * 30;
    if (Math.hypot(x, y) < 124 && y > -62 + noise(i + r * 3.1) * 40) inside.push(`<g transform="translate(${x} ${y})">${ball(17, fills[Math.floor(noise(r * 9 + i + 0.7) * 5)])}</g>`);
  }
  return `${open(H, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `.look{animation:look 5s ease-in-out infinite}
@keyframes look{0%,40%,100%{transform:none}50%,90%{transform:translateX(-7px)}}`)}
${tube('M760 380V412Q760 442 726 444L104 484Q60 488 60 520Q60 550 98 552L860 584Q900 588 900 620V660', 7, 15)}
<g transform="translate(760 0)"><path d="M-62 316H62L84 396H-84z" fill="${c.red}" ${line}/><path d="M-96 392H96V414H-96z" fill="${c.blue}" ${line}/><circle cy="356" r="20" fill="${c.white}" ${line}/><path d="M-12 356H12" ${line}/>
<g transform="translate(0 186)"><circle r="146" fill="#fff" opacity=".6"/>${inside.join('')}<g transform="translate(-18 -52) scale(2.500)">${ball(12, c.red)}<circle cx="-4" cy="-1" r="3.400" fill="#fff"/><circle cx="5" cy="-1" r="3.400" fill="#fff"/><g class="look" style="animation-duration:4s"><path d="M-3-1h.1M6-1h.1" stroke="${c.ink}" stroke-width="3" stroke-linecap="round"/></g><path d="M-4 6Q0 10 5 6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g><circle r="146" fill="none" stroke="${c.ink}" stroke-width="7"/><path d="M-112-46Q-92-96-46-114" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/></g>
<path d="M-58 44Q0 14 58 44L50 62H-50z" fill="${c.blue}" ${line}/><circle cy="22" r="13" fill="${c.red}" ${line}/></g>
<g fill="${c.ink}"><text class="show" x="38" y="126" font-size="104">Sibi</text><text class="show" x="40" y="204" font-size="61">Krishnamoorthy</text><text x="42" y="262" font-size="35" fill="#a3271f">Applied AI and backend engineer</text><text x="42" y="314" font-size="30">I build AI systems and the</text><text x="42" y="352" font-size="30">backends that keep them fast.</text><text x="42" y="410" font-size="27" fill="${c.blue}">Follow the marbles down.</text></g></svg>`;
}

// Each contraption stands on 0,0, up to 170 tall, and the lower tube runs through its foot.
const cake = `<ellipse cy="14" rx="112" ry="13" fill="${c.white}" ${line}/>${[c.wood, c.white, c.red, c.wood].map((fill, i) => `<g${i === 2 ? ' class="slip"' : ''}><rect x="-84" y="${-20 - i * 31}" width="168" height="31" rx="5" fill="${fill}" ${line}/></g>`).join('')}<path d="M-90-112V-126Q-90-140-72-140H72Q90-140 90-126V-112Q78-94 66-112 54-92 40-112 26-96 12-112-2-90-16-112-30-96-44-112-56-92-68-112-80-98-90-112z" fill="${c.sky}" ${line}/><path d="M0-142V-160" stroke="${c.blue}" stroke-width="9"/><path class="flame" style="transform-origin:0 -160px" d="M0-184Q12-168 0-160-12-168 0-184z" fill="${c.red}"/>`;
const loop = `<path d="M-72-50C-72-172 72-172 72-50" fill="none" stroke="${c.ink}" stroke-width="38"/><path d="M-72-50C-72-172 72-172 72-50" fill="none" stroke="${c.white}" stroke-width="29"/><g class="m" style="offset-path:path('M72 -50C72 -172 -72 -172 -72 -50');animation-duration:2.600s">${ball(11, c.green, true)}</g>
<rect x="-122" y="-66" width="96" height="90" rx="10" fill="${c.blue}" ${line}/><path d="M-100-48h24v24h-24zM-72-48h24v24h-24zM-100-20h24V4h-24zM-72-20h24V4h-24z" fill="#fff"/><rect x="26" y="-66" width="96" height="90" rx="10" fill="${c.ink}" ${line}/><g transform="translate(74 -20) scale(-1 1)"><path d="M-26-20L-6-2-26 16M2 18H26" fill="none" stroke="#7cf0a6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const jail = `<rect x="-118" y="-50" width="236" height="74" rx="12" fill="${c.blue}" ${line}/><path d="M-78-40Q-56-32-34-40V-12Q-38 8-56 16-74 8-78-12z" fill="${c.white}" ${line}/><path d="M-66-14L-58-5-45-22" fill="none" stroke="${c.green}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="-14" r="13" fill="${c.green}" ${line}/><circle class="alarm" cx="62" cy="-14" r="13" fill="${c.red}" ${line}/>
<path d="M-92-52V-134Q-92-158-68-158H68Q92-158 92-134V-52z" fill="${c.white}" ${line}/>${[[-50, 0], [0, 1], [50, 2]].map(([x, i]) => `<g transform="translate(${x} -76)"><g class="hop" style="animation-delay:-${i * 0.5}s"><g transform="scale(1.900)"><circle r="12" fill="${c.red}"/><circle cx="-4" cy="-2" r="2" fill="#fff"/><circle cx="4" cy="-2" r="2" fill="#fff"/><path d="M-4 6Q0 2 4 6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g></g></g>`).join('')}<path d="M-74-158V-52M-25-158V-52M25-158V-52M74-158V-52" stroke="${c.ink}" stroke-width="8"/>`;
const orbit = (flip) => { const a = 118 * flip, d = `M${-a} -56C${-a} -20 ${a} -90 ${a} -122C${a} -154 ${-a} -92 ${-a} -56`; return `<path d="${d}" fill="none" stroke="${c.ink}" stroke-width="5"/><g class="m" style="offset-path:path('${d}');animation-duration:${flip > 0 ? 5 : 6.5}s"><path d="M-24-7H24V7H-24z" fill="${c.blue}" stroke="${c.ink}" stroke-width="3"/><rect x="-10" y="-11" width="20" height="22" rx="3" fill="${flip > 0 ? c.red : c.white}" stroke="${c.ink}" stroke-width="3"/></g>`; };
const orrery = `<path d="M-64 24L-44-24H44L64 24z" fill="${c.red}" ${line}/><path d="M0-26V-60" stroke="${c.ink}" stroke-width="10"/><circle cy="-90" r="38" fill="${c.sky}" ${line}/><path d="M-22-106Q-4-120 12-106T14-82Q-4-70-18-82T-22-106zM10-68Q24-80 30-74 22-60 10-68z" fill="${c.green}"/>${orbit(1)}${orbit(-1)}`;
const frog = `<path d="M-108 24V-30Q-108-104 0-104T108-30V24z" fill="${c.green}" ${line}/><circle cx="-54" cy="-106" r="31" fill="${c.green}" ${line}/><circle cx="54" cy="-106" r="31" fill="${c.green}" ${line}/><g fill="${c.white}"><circle cx="-54" cy="-108" r="18"/><circle cx="54" cy="-108" r="18"/></g><g class="look" fill="${c.ink}"><circle cx="-50" cy="-108" r="9"/><circle cx="58" cy="-108" r="9"/></g><g class="sing" style="transform-origin:0 -58px"><path d="M-66-58H66Q62 4 0 4T-66-58z" fill="${c.ink}" ${line}/><path d="M-36-16Q0-42 36-16 20 0 0 0T-36-16z" fill="${c.red}"/></g><g fill="${c.ink}"><g class="note"><path d="M-6-136V-168L18-174V-142" fill="none" ${line}/><circle cx="-12" cy="-135" r="8"/><circle cx="12" cy="-141" r="8"/></g></g>`;
const till = `<path class="paper" d="M-46-88V-164Q-36-172-26-164T-6-164 14-164 34-164V-88z" fill="${c.white}" ${line}/><path d="M-30-142H16M-30-122H4" stroke="${c.blue}" stroke-width="6" stroke-linecap="round"/><path d="M-112 24V-34L-84-92H84L112-34V24z" fill="${c.red}" ${line}/><path d="M-66-78H66V-46H-66z" fill="${c.ink}"/><path class="tick" d="M14-62L3-52-20-72" fill="none" stroke="#7cf0a6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="${-68 + i * 34}" cy="-24" r="10" fill="${i === 4 ? c.green : c.white}" ${line}/>`).join('')}<path d="M-112-4H112V24H-112z" fill="${c.blue}" ${line}/><path d="M-20 10H20" ${line}/>`;

const parts = [
  ['dcd', 'dcd', 'Go, BuildKit', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], cake, 'A layer cake with one layer sliding out'],
  ['gowinbridge', 'gowinbridge', 'Go', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], loop, 'A tube carrying marbles between a window and a terminal'],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], jail, 'Three red marbles in marble jail'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], orrery, 'A toy globe with two satellites on crossing tracks'],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], frog, 'A singing frog'],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], till, 'A cash register checking a receipt'],
];
// Marbles come in at the top right and leave at the bottom left. Every second slice is a mirror image, so the ends meet.
const run = 'M900 -20V44Q900 76 866 80L590 104Q548 108 548 146V232Q548 264 584 268L866 306Q900 311 900 340V364Q900 394 866 396L100 436Q60 439 60 470V500';
parts.forEach(([repo, name, tools, words, art, seen], i) => {
  const mirror = i % 2 === 1;
  save(repo, `${open(480, `${name}: ${words.join(' ')} ${seen}.`, `.slip{animation:slip 3s ease-in-out infinite alternate}
@keyframes slip{from{transform:none}to{transform:translateX(-30px)}}
.flame{animation:flame .7s ease-in-out infinite alternate}
@keyframes flame{from{transform:scaleY(.8)}to{transform:scaleY(1.150)}}
.alarm{animation:alarm 1.200s steps(2) infinite}
@keyframes alarm{50%{opacity:.35}}
.hop{animation:hop 1.500s ease-in-out infinite}
@keyframes hop{0%,60%,100%{transform:none}80%{transform:translateY(-22px)}}
.look{animation:look 5s ease-in-out infinite}
@keyframes look{0%,40%,100%{transform:none}50%,90%{transform:translateX(-7px)}}
.sing{animation:sing .9s ease-in-out infinite alternate}
@keyframes sing{from{transform:scaleY(.35)}to{transform:none}}
.note{animation:note 1.800s ease-in-out infinite alternate}
@keyframes note{from{transform:translateY(10px)}to{transform:translateY(-4px)}}
.tick{stroke-dasharray:60;animation:tick 3s ease-out infinite}
@keyframes tick{0%{stroke-dashoffset:60}25%,100%{stroke-dashoffset:0}}`)}
<g${mirror ? ' transform="translate(960 0) scale(-1 1)"' : ''}>${tube(run, 7, 14)}<g transform="translate(728 288)">${art}</g></g>
<g transform="translate(${mirror ? 484 : 42} 0)" fill="${c.ink}"><text class="show" y="96" font-size="58">${name}</text>${words.map((w, n) => `<text y="${148 + n * 40}" font-size="35">${w}</text>`).join('')}<text y="${156 + words.length * 40}" font-size="27" fill="#a3271f">${tools}</text></g></svg>`);
});
save('globe', globe());

// Four buckets hang from the tube, one for each way to reach me.
[['Website', c.blue, 138, 'M60 -20V26Q60 58 94 58H260'], ['LinkedIn', c.white, 120, 'M-20 58H260'], ['Instagram', c.red, 120, 'M-20 58H260'], ['Coffee', c.green, 82, 'M-20 58H146Q180 58 180 92V260']].forEach(([name, fill, x, d], i) => {
  save(name.toLowerCase(), `${open(240, name, `.swing{animation:swing 3s ease-in-out infinite alternate;animation-delay:-${i * 0.8}s}
@keyframes swing{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}`, '', 240)}
${tube(d, 2, 5)}<g class="swing" style="transform-origin:${x}px 74px"><g transform="translate(${x} 0)"><path d="M-62 116Q-50 76 0 76T62 116" fill="none" ${line}/><path d="M-70 122H70L56 204H-56z" fill="${fill}" ${line}/><rect x="-76" y="110" width="152" height="20" rx="8" fill="${c.white}" ${line}/><text y="175" text-anchor="middle" font-size="26" fill="${fill === c.white ? c.ink : '#fff'}">${name}</text></g></g></svg>`);
});
