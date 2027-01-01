// Draws the start line, a car for each project and the number plates. Run after changing a project: node scripts/pictures/graveyard.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { c, driver, edge, open, panel, rod } from '../../themes/graveyard.mjs';

const dir = new URL('../../assets/graveyard/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const stars = (seed, h) => Array.from({ length: 24 }, (_, i) => `<circle cx="${f(noise(seed + i) * 940 + 10)}" cy="${f(noise(seed + i + 40) * h + 10)}" r="${i % 3 ? 2 : 3}" fill="${c.bone}" opacity=".6"/>`).join('');
const road = (y, h) => `<path d="M0 ${y}H960V${h}H0z" fill="#2b2140"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 130 + 20}" y="${y + (h - y) / 2 - 5}" width="64" height="10" fill="${c.bone}" opacity=".8"/>`).join('')}`;

// What each car carries behind its driver.
const layers = [0, 1, 2, 3].map((i) => `<g class="${i === 2 ? 'slide' : ''}"><rect x="-130" y="${-130 - i * 40}" width="104" height="36" rx="6" fill="${i === 2 ? c.pink : c.steel}" ${edge}/><path d="M-116 ${-112 - i * 40}h40" stroke="${c.bone}" stroke-width="5" stroke-linecap="round"/></g>`).join('');
const span = `<path d="M-150-92V-200M-14-92V-200" ${edge} fill="none"/><path d="M-150-196Q-82-128-14-196" fill="none" stroke="${c.lime}" stroke-width="8"/><path d="M-150-196v-24M-14-196v-24" ${edge}/><g fill="${c.bone}" ${edge}><rect x="-170" y="-252" width="44" height="34" rx="4"/><rect x="-36" y="-252" width="44" height="34" rx="4"/></g><path d="M-148-250v30M-170-235h44M-26-242l10 7-10 7M-12-228h10" fill="none" stroke="${c.ink}" stroke-width="4"/>`;
const vault = `<path d="M-142-90V-190Q-142-238-82-238T-22-190V-90z" fill="${c.steel}" ${edge}/><circle cx="-82" cy="-166" r="42" fill="${c.bone}" ${edge}/><path d="M-102-166l16 18 30-36" fill="none" stroke="#3f9c3a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="${c.ink}"><circle cx="-126" cy="-204" r="5"/><circle cx="-38" cy="-204" r="5"/><circle cx="-126" cy="-112" r="5"/><circle cx="-38" cy="-112" r="5"/></g>`;
const scope = `<path d="M-92-92V-140" ${edge}/><path d="M-134-178L-40-232-20-198-114-144z" fill="${c.violet}" ${edge}/><ellipse cx="-30" cy="-215" rx="11" ry="24" transform="rotate(-30 -30 -215)" fill="${c.bone}" ${edge}/><g class="swing"><g fill="${c.bone}" ${edge}><circle cx="-130" cy="-274" r="11"/><circle cx="66" cy="-264" r="11"/></g><path d="M-155-274h50M41-264h50" stroke="${c.lime}" stroke-width="6"/></g>`;
const organ = `${[0, 1, 2, 3, 4].map((i) => `<path d="M${-146 + i * 28} -90V${-170 - [30, 60, 90, 56, 24][i]}a11 11 0 0 1 22 0V-90z" fill="${i % 2 ? c.bone : c.orange}" ${edge}/>`).join('')}${[[-150, -226, 0], [-70, -262, 1], [4, -224, 2]].map(([x, y, i]) => `<path class="rise" style="animation-delay:-${i * 0.8}s" d="M${x} ${y}h7v34a11 11 0 1 1-7-10zm7 0q22 6 18 28-5-15-18-15z" fill="${c.lime}" stroke="${c.ink}" stroke-width="3"/>`).join('')}`;
const register = `<path d="M-138-90V-156L-118-188H-36L-22-156V-90z" fill="${c.orange}" ${edge}/><rect x="-118" y="-176" width="76" height="26" rx="4" fill="${c.ink}"/><text x="-80" y="-156" text-anchor="middle" font-size="22" fill="${c.lime}">TOTAL</text><g fill="${c.bone}" ${edge}>${[-112, -86, -60].map((x) => `<circle cx="${x}" cy="-124" r="9"/>`).join('')}</g><g class="wave"><path d="M-100-188Q-150-250-196-224T-262-226V-188Q-226-170-188-186T-122-164z" fill="${c.bone}" ${edge}/><path d="M-244-212l22 2M-206-212l30-4M-164-208l24 12" stroke="${c.steel}" stroke-width="5" stroke-linecap="round"/><path d="M-232-196l34 0" stroke="${c.pink}" stroke-width="7" stroke-linecap="round"/></g>`;

const racers = [
  ['dcd', 'dcd', 'Go, BuildKit', 'The Layer Hauler', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], c.violet, driver(c.lime, 1, 2), layers],
  ['gowinbridge', 'gowinbridge', 'Go', 'The Crossover', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], '#2f8fd6', driver(c.orange, 2, 2), span],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'The Vault Runner', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], '#2f9c6a', driver(c.violet, 0, 1), vault],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'The Sky Watcher', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], '#3d4fb8', driver('#7fd8e8', 0, 3), scope],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'The Pipe Screamer', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], c.pink, driver('#ffd24a', 3, 2), organ],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'The Toll Collector', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], '#c9462f', driver(c.bone, 2, 1), register],
];
racers.forEach(([repo, name, tools, car, words, paint, who, cargo], i) => {
  const right = i % 2 === 0, mid = right ? 262 : 744;
  save(repo, `${open(440, `${name}: ${words.join(' ')} Driven in ${car}.`, `.slide{animation:slide 2.600s ease-in-out infinite alternate}
@keyframes slide{from{transform:translateX(0)}to{transform:translateX(34px)}}
.swing{animation:swing 3s ease-in-out infinite alternate;transform-origin:-32px -215px}
@keyframes swing{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.wave{animation:wave .7s ease-in-out infinite alternate}
@keyframes wave{to{transform:translateY(-8px)}}
.rise{animation:rise 2.600s linear infinite}
@keyframes rise{from{transform:translateY(20px);opacity:0}30%{opacity:1}to{transform:translateY(-40px);opacity:0}}`)}
${stars(i * 90, 270)}${road(346, 440)}<g transform="translate(${mid} 376)">${rod(paint, who, cargo)}</g>
<text class="show" x="${mid}" y="426" text-anchor="middle" font-size="34" fill="${c.lime}" stroke="${c.ink}" stroke-width="7" paint-order="stroke">${car}</text>
${panel(right ? 486 : 24, 26, 450, 304, i % 2 ? c.pink : c.lime)}<g transform="translate(${right ? 516 : 54} 0)"><text class="show" y="92" font-size="56" fill="${i % 2 ? c.pink : c.lime}">${name}</text>${words.map((w, n) => `<text y="${138 + n * 38}" font-size="34" fill="${c.bone}">${w}</text>`).join('')}<text y="${152 + words.length * 38}" font-size="27" fill="${c.orange}">${tools}</text></g></svg>`);
});

const lamps = [c.orange, '#ffd24a', c.lime].map((fill, i) => `<circle class="lamp" style="animation-delay:${i * 0.5}s" cx="394" cy="${478 + i * 50}" r="19" fill="${fill}"/>`).join('');
save('start', `${open(640, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.', `.lamp{animation:lamp 2s steps(1) infinite backwards}
@keyframes lamp{0%{opacity:.18}25%{opacity:1}}`)}
<circle cx="792" cy="150" r="96" fill="${c.bone}"/><circle cx="764" cy="122" r="20" fill="#d6cdb8"/><circle cx="824" cy="182" r="13" fill="#d6cdb8"/>${stars(7, 420)}
<path d="M470 460V340q0-22 22-22t22 22v120zM560 460V386q0-18 18-18t18 18v74zM860 460V372q0-20 20-20t20 20v88z" fill="#2b2140"/>${road(510, 640)}
<g transform="translate(752 544) scale(1.18)">${rod(c.violet, driver(c.lime, 2, 3), '', true)}</g>
<g fill="${c.lime}" stroke="${c.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"><text class="show" x="42" y="138" font-size="132">Sibi</text><text class="show" x="46" y="228" font-size="90">Krishnamoorthy</text></g>
${panel(34, 262, 456, 178, c.pink)}<text x="64" y="314" font-size="33" fill="${c.bone}">Applied AI and backend engineer</text><text x="64" y="366" font-size="30" fill="${c.orange}">I build AI systems and the</text><text x="64" y="404" font-size="30" fill="${c.orange}">backends that keep them fast.</text>
<rect x="362" y="450" width="64" height="164" rx="14" fill="${c.ink}" stroke="${c.steel}" stroke-width="4"/>${lamps}
<text class="show" x="40" y="572" font-size="46" fill="${c.bone}" stroke="${c.ink}" stroke-width="8" paint-order="stroke">Race to the bottom</text></svg>`);

// Four number plates hung on chains, one for each way to reach me.
[['Website', c.lime], ['LinkedIn', '#7fd8e8'], ['Instagram', c.pink], ['Coffee', c.orange]].forEach(([name, fill], i) => {
  save(name.toLowerCase(), `${open(240, name, `.hang{animation:hang 2.800s ease-in-out infinite alternate;animation-delay:-${f(i * 0.6)}s;transform-origin:120px 0}
@keyframes hang{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}`, 240)}<g class="hang"><path d="M70 0V74M170 0V74" stroke="${c.steel}" stroke-width="7" stroke-dasharray="12 6"/><rect x="22" y="70" width="196" height="112" rx="16" fill="${fill}" ${edge}/><rect x="34" y="82" width="172" height="88" rx="9" fill="none" stroke="${c.ink}" stroke-width="3"/><g fill="${c.ink}"><circle cx="70" cy="74" r="6"/><circle cx="170" cy="74" r="6"/></g><text class="show" x="120" y="142" text-anchor="middle" font-size="${name === 'Instagram' ? 40 : 46}" fill="${c.ink}">${name}</text></g></svg>`);
});
