// Draws the ship, a wanted poster for each project and the signposts. Run after changing a project: node scripts/pictures/voyage.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { c, ell, open, poly, r, scroll, sprite, waves, weave } from '../../themes/voyage.mjs';

const dir = new URL('../../assets/voyage/', import.meta.url);
mkdirSync(dir, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, dir), svg.trim() + '\n');

// The ship: a lion figurehead, one big sail with a straw-hat jolly roger, and Luffy on deck.
const jolly = `<g stroke="${c.ink}" stroke-width="5"><path d="M-52-36l104 84M52-36l-104 84" stroke="${c.ink}" stroke-width="16" stroke-linecap="round"/><path d="M-52-36l104 84M52-36l-104 84" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle r="38" cy="6" fill="#fff"/><path d="M-22 26h44v26h-44z" fill="#fff"/><circle cx="-14" cy="8" r="9" fill="${c.ink}"/><circle cx="14" cy="8" r="9" fill="${c.ink}"/><path d="M-10 36v14M4 36v14M-22 40h44" fill="none"/><ellipse cy="-26" rx="56" ry="10" fill="${c.gold}"/><path d="M-34-28C-32-66 32-66 34-28z" fill="${c.gold}"/><path d="M-34-30h68v-9h-68z" fill="${c.red}" stroke="none"/></g>`;
function title() {
  const H = 640;
  return `${open(H, 0, 'Sibi Krishnamoorthy, applied AI and backend engineer. I build AI systems and the backends that keep them fast.')}
${waves(H)}<circle cx="860" cy="86" r="52" fill="${c.gold}"/><g fill="#fff" opacity=".9"><ellipse cx="640" cy="70" rx="80" ry="24"/><ellipse cx="690" cy="54" rx="50" ry="30"/><ellipse cx="80" cy="288" rx="70" ry="20"/></g>
<g stroke="${c.ink}" stroke-width="12" paint-order="stroke" stroke-linejoin="round"><text class="show" x="44" y="138" font-size="140" fill="${c.gold}">Sibi</text><text class="show" x="46" y="236" font-size="100" fill="#fff">Krishnamoorthy</text></g>
<g class="bob"><path d="M690 190V480" stroke="${c.woodDark}" stroke-width="14"/><path d="M548 240Q690 212 832 240Q806 336 832 410Q690 436 548 410Q574 336 548 240z" fill="${c.paper}" stroke="${c.ink}" stroke-width="6"/><g transform="translate(690 322) scale(.95)">${jolly}</g><path d="M690 188l70 18-70 18z" fill="${c.red}" stroke="${c.ink}" stroke-width="5"/>
<path d="M500 462H880L836 566Q694 590 552 566z" fill="${c.wood}" stroke="${c.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M518 500H864M536 534H848" stroke="${c.woodDark}" stroke-width="6"/><circle cx="880" cy="458" r="36" fill="${c.gold}" stroke="${c.ink}" stroke-width="6"/><circle cx="888" cy="458" r="22" fill="#f5d98a" stroke="${c.ink}" stroke-width="4"/><circle cx="894" cy="452" r="4" fill="${c.ink}"/><path d="M886 466q8 6 16 0" fill="none" stroke="${c.ink}" stroke-width="3"/>
<g transform="translate(506 310)">${sprite('luffy', 5)}</g></g>
<g>${scroll(28, 306, 440, 196)}<text x="60" y="362" font-size="33" fill="${c.ink}">Applied AI and</text><text x="60" y="400" font-size="33" fill="${c.ink}">backend engineer</text><text x="60" y="448" font-size="26" fill="${c.red}">I build AI systems and the</text><text x="60" y="482" font-size="26" fill="${c.red}">backends that keep them fast.</text></g>
<text class="show" x="56" y="590" font-size="42" fill="#fff">Set sail down the page</text></svg>`;
}

const posters = [
  ['dcd', 'dcd', 'Go, BuildKit', 'chopper', 'Chopper diagnoses', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.']],
  ['gowinbridge', 'gowinbridge', 'Go', 'franky', 'Franky builds the bridge', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.']],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', 'zoro', 'Zoro stands guard', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.']],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', 'usopp', 'Usopp watches the sky', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.']],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', 'robin', 'Robin reads the script', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.']],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', 'nami', 'Nami checks every bill', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.']],
];
const island = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="170" ry="34" fill="${c.foam}" opacity=".5"/><ellipse rx="150" ry="28" cy="-6" fill="#f2d58c" stroke="${c.ink}" stroke-width="5"/><path d="M96-14q14-70 2-118" fill="none" stroke="${c.woodDark}" stroke-width="12" stroke-linecap="round"/><path d="M98-132q-50-26-76 10 40-14 76-10q-10-46-56-46 38 14 56 46q14-46 60-40-40 10-60 40q38-24 68 4-38-6-68-4z" fill="${c.green}" stroke="${c.ink}" stroke-width="4" stroke-linejoin="round"/></g>`;
posters.forEach(([repo, name, tools, who, caption, words], i) => {
  const H = 440, right = i % 2 === 0, x = right ? 590 : 40, mid = right ? 250 : 720;
  save(repo, `${open(H, 640 + i * 440, `${name}: ${words.join(' ')} ${caption}.`)}${waves(H)}${island(mid, 372)}<g class="bob"><g transform="translate(${mid - 156} 74)">${sprite(who, 9)}</g></g>
<g>${scroll(right ? 456 : 24, 32, 480, 376)}<g transform="translate(${right ? 490 : 58} 0)" fill="${c.ink}"><text class="show" y="98" font-size="58">${name}</text>${words.map((w, n) => `<text y="${148 + n * 38}" font-size="30">${w}</text>`).join('')}<text y="${156 + words.length * 38}" font-size="26" fill="${c.red}">${tools}</text><text y="376" font-size="24" fill="${c.blue}">${caption}</text></g></g></svg>`);
});
save('title', title());

// Four signposts on a pier, one for each way to reach me.
const icons = [
  ['Website', [ell(8, 8, 7, 7, '#8fd6f2'), ell(6, 6, 3, 2.4, c.green), ell(11, 10, 2.4, 3, c.green)]],
  ['LinkedIn', [r(1, 3, 14, 10, c.ink), r(2, 4, 12, 8, '#fff'), ...[0, 1, 2, 3, 4].flatMap((i) => [r(2 + i, 4 + i, 1, 1, c.red), r(13 - i, 4 + i, 1, 1, c.red)])]],
  ['Instagram', [r(1, 4, 14, 10, c.ink), r(5, 2, 6, 2, c.ink), r(2, 5, 12, 8, '#8c5bc0'), ell(8, 9, 3.6, 3.6, '#fff'), ell(8, 9, 2.2, 2.2, c.ink)]],
  ['Coffee', [r(2, 6, 10, 8, c.red), r(12, 7, 3, 1, c.red), r(14, 8, 1, 3, c.red), r(12, 11, 3, 1, c.red), r(4, 1, 1, 3, c.ink), r(8, 2, 1, 3, c.ink)]],
];
icons.forEach(([name, shapes], i) => save(name.toLowerCase(), `${open(240, 4000 - 480, name, '', '', 240)}<path d="M112 150h16v90h-16z" fill="${c.woodDark}"/>${scroll(20, 18, 200, 170)}<g transform="translate(70 36)"><g class="bob">${weave(shapes, 16, 16, 6)}</g></g><text class="show" x="120" y="166" text-anchor="middle" font-size="38" fill="${c.ink}">${name}</text></svg>`));
