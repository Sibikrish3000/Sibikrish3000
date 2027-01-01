// Draws the market entrance, a stall for each project and the signboards. Run after changing a project: node scripts/pictures/market.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { f, noise } from '../../lib/svg.mjs';
import { arm, board, bulbs, c, edge, open, puff, vendor } from '../../themes/market.mjs';

const dir = new URL('../../assets/market/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');
const ground = (y, h) => `<path d="M0 ${y}H960V${h}H0z" fill="#0e1428"/>`;

// What sits on each counter. The counter top is at y=0 and the stall is 380 wide.
const stack = [0, 1, 2, 3].map((i) => `<g class="${i === 2 ? 'slide' : ''}"><rect x="56" y="${-36 - i * 34}" width="96" height="32" rx="8" fill="${i === 2 ? c.red : '#c9ced8'}" ${edge}/><path d="M74 ${-20 - i * 34}h60" stroke="${c.ink}" stroke-width="3" opacity=".4"/></g>`).join('');
const ladder = `<g ${edge}><path d="M40-6Q108-110 176-6" fill="none"/><path d="M62-36v30M108-58v52M154-36v30" fill="none"/><rect x="26" y="-132" width="56" height="44" rx="5" fill="${c.cream}"/><rect x="134" y="-132" width="56" height="44" rx="5" fill="${c.cream}"/></g><path d="M54-128v36M30-110h48M146-122l14 12-14 12M164-96h16" fill="none" stroke="${c.ink}" stroke-width="5"/>`;
const coins = `${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="86" cy="${-12 - i * 14}" rx="38" ry="11" fill="${c.yellow}" ${edge}/>`).join('')}<path d="M138-118L178-104V-70Q174-36 138-18 102-36 98-70V-104z" fill="${c.teal}" ${edge}/><path d="M118-70l16 16 28-34" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
const globe = `<path d="M110-6v-22" ${edge}/><circle cx="110" cy="-82" r="52" fill="#3e7fc4" ${edge}/><path d="M76-104q24-18 44 0t26 4M68-70q30-6 42 16t36-2" fill="none" stroke="#8fd08a" stroke-width="12" stroke-linecap="round"/><ellipse cx="110" cy="-82" rx="84" ry="30" transform="rotate(-18 110 -82)" fill="none" stroke="${c.cream}" stroke-width="3" stroke-dasharray="7 8"/><g class="swing"><circle cx="28" cy="-60" r="10" fill="${c.pink}" ${edge}/><circle cx="192" cy="-108" r="10" fill="${c.yellow}" ${edge}/></g>`;
const horn = `<path d="M44-6h70V-40H44z" fill="${c.wood}" ${edge}/><path d="M80-40Q70-100 120-104L186-146V-40L128-78Q106-74 108-40z" fill="${c.yellow}" ${edge}/><ellipse cx="186" cy="-93" rx="13" ry="53" fill="${c.ink}"/>${[[40, -118, 0], [84, -150, 1], [140, -164, 2]].map(([x, y, i]) => `<path class="rise" style="animation-delay:-${i * 0.9}s" d="M${x} ${y}h7v34a11 11 0 1 1-7-10zm7 0q22 6 18 28-5-15-18-15z" fill="${c.pink}" stroke="${c.ink}" stroke-width="3"/>`).join('')}`;
const bills = `<path d="M100-6v-96" stroke="${c.ink}" stroke-width="6"/>${[0, 1, 2].map((i) => `<path d="M${60 + i * 5} ${-22 - i * 26}h86v-20h-86z" fill="${c.cream}" ${edge}/>`).join('')}<g class="swing"><circle cx="150" cy="-100" r="34" fill="#cfe8ff" fill-opacity=".45" stroke="${c.ink}" stroke-width="8"/><path d="M174-76l24 24" stroke="${c.ink}" stroke-width="12" stroke-linecap="round"/></g><path d="M70-74h50" stroke="${c.red}" stroke-width="7" stroke-linecap="round"/>`;

const stalls = [
  ['dcd', 'dcd', 'Go, BuildKit', 'Tiffin Stack', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.'], c.red, c.teal, stack],
  ['gowinbridge', 'gowinbridge', 'Go', 'Both Sides', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.'], c.teal, c.yellow, ladder],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'Coin Check', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.'], '#6b4fb8', c.red, coins],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'Sky Maps', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.'], '#2f6fc0', c.pink, globe],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'Song Corner', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.'], c.pink, '#6b4fb8', horn],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'Bill Desk', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.'], '#2f9c6a', c.yellow, bills],
];
stalls.forEach(([repo, name, tools, sign, words, awning, shirt, goods], i) => {
  const right = i % 2 === 0, mid = right ? 244 : 716;
  const scallops = Array.from({ length: 8 }, (_, k) => `<path d="M${-200 + k * 50} 0h50v34a25 20 0 0 1-50 0z" fill="${k % 2 ? c.cream : awning}" ${edge}/>`).join('');
  save(repo, `${open(440, `${name}: ${words.join(' ')} Sold at the ${sign} stall.`, `.slide{animation:slide 2.600s ease-in-out infinite alternate}
@keyframes slide{from{transform:translateX(0)}to{transform:translateX(30px)}}
.swing{animation:swing 2.800s ease-in-out infinite alternate;transform-origin:110px -82px}
@keyframes swing{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
.rise{animation:rise 2.600s linear infinite}
@keyframes rise{from{transform:translateY(16px);opacity:0}30%{opacity:1}to{transform:translateY(-34px);opacity:0}}`)}
${bulbs(8, i)}${ground(404, 440)}<g transform="translate(${mid} 300)"><path d="M-182-198V104M182-198V104" stroke="${c.wood}" stroke-width="14"/><g transform="translate(-84 0) scale(.8)">${vendor(shirt, c.ink, arm('M46-78Q96-62 96-10'))}</g>${goods}<rect x="-190" y="0" width="380" height="104" fill="${c.wood}" ${edge}/><rect x="-204" y="-8" width="408" height="22" rx="6" fill="#a96c3f" ${edge}/><text class="show" x="0" y="70" text-anchor="middle" font-size="30" fill="${c.cream}">${sign}</text><g transform="translate(0 -232)">${scallops}</g></g>
${board(right ? 484 : 28, 62, 448, 308, awning)}<g transform="translate(${right ? 516 : 60} 0)" fill="${c.ink}"><text class="show" y="124" font-size="${name.length > 10 ? 36 : 40}">${name}</text>${words.map((w, n) => `<text y="${174 + n * 38}" font-size="33">${w}</text>`).join('')}<text y="${184 + words.length * 38}" font-size="26" fill="${c.red}">${tools}</text></g></svg>`);
});

const lantern = (x, y, fill, i) => `<g class="glow" style="animation-delay:-${i * 0.6}s"><circle cx="${x}" cy="${y}" r="52" fill="${fill}" opacity=".2"/></g><path d="M${x} 0V${y - 34}" stroke="${c.ink}" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="28" ry="34" fill="${fill}" ${edge}/>`;
save('entrance', `${open(640, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.')}
${Array.from({ length: 30 }, (_, i) => `<circle cx="${f(noise(i) * 940 + 10)}" cy="${f(noise(i + 40) * 400 + 10)}" r="${i % 3 ? 2 : 3}" fill="#fff" opacity=".6"/>`).join('')}${lantern(636, 150, c.red, 0)}${lantern(752, 206, c.yellow, 1)}${lantern(868, 150, c.pink, 2)}${ground(558, 640)}
<g transform="translate(750 470)">${vendor(c.yellow, c.red, arm('M46-84Q120-110 124-190') + arm('M-46-84Q-96-60-70-6'))}</g><rect x="590" y="470" width="320" height="100" fill="${c.wood}" ${edge}/><rect x="576" y="460" width="348" height="22" rx="6" fill="#a96c3f" ${edge}/><text class="show" x="750" y="536" text-anchor="middle" font-size="34" fill="${c.cream}">OPEN LATE</text>
<g stroke="${c.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"><text class="show" x="42" y="130" font-size="98" fill="${c.yellow}">SIBI</text><text class="show" x="44" y="206" font-size="44" fill="${c.cream}">KRISHNAMOORTHY</text></g>
${board(38, 258, 470, 196)}<text x="68" y="312" font-size="29" fill="${c.ink}">Applied AI and backend engineer</text><text x="68" y="374" font-size="31" fill="${c.red}">I build AI systems and the</text><text x="68" y="416" font-size="31" fill="${c.red}">backends that keep them fast.</text>
<text class="show" x="44" y="532" font-size="30" fill="#fff">Six stalls this way</text></svg>`);

// Four hanging signboards, one for each way to reach me.
[['Website', c.teal], ['LinkedIn', '#2f6fc0'], ['Instagram', c.pink], ['Coffee', c.red]].forEach(([name, fill], i) => {
  save(name.toLowerCase(), `${open(240, name, `.hang{animation:hang 3s ease-in-out infinite alternate;animation-delay:-${f(i * 0.7)}s;transform-origin:120px 0}
@keyframes hang{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}`, 240)}<g class="hang"><path d="M66 0L58 78M174 0L182 78" stroke="${c.wood}" stroke-width="6"/><rect x="22" y="72" width="196" height="108" rx="14" fill="${fill}" stroke="${c.cream}" stroke-width="7"/><text class="show" x="120" y="137" text-anchor="middle" font-size="${name.length > 7 ? 23 : 28}" fill="${c.cream}">${name}</text></g></svg>`);
});
