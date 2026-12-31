// Draws the station board for each project. Run after adding a project: node scripts/pictures/train.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { face, fallback } from '../../lib/svg.mjs';
import { c } from '../../themes/train.mjs';

// Repo, station name, and what it is built with.
const stops = [
  ['dcd', 'dcd', 'Go'],
  ['gowinbridge', 'gowinbridge', 'Go'],
  ['realtime-fraud-engine', 'PayShield', 'Python'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch'],
  ['LyricFlow', 'LyricFlow', 'Python'],
  ['rag-invoice-processor', 'Invoice RAG', 'Python'],
];

mkdirSync(new URL('../../assets/stations', import.meta.url), { recursive: true });
for (const [repo, name, tool] of stops) {
  writeFileSync(new URL(`../../assets/stations/${repo}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><style>${face('Board', 'baloo')}text{font-family:Board,${fallback};font-weight:700;text-anchor:middle;fill:${c.ink}}</style>
<path d="M50 20h16v160H50zM254 20h16v160h-16z" fill="#7b828c"/><path d="M50 20h5v160h-5zM254 20h5v160h-5z" fill="#a9b0b9"/>
<rect x="10" y="10" width="300" height="132" rx="10" fill="${c.ink}"/><rect x="15" y="15" width="290" height="122" rx="6" fill="${c.board}"/><rect x="21" y="21" width="278" height="110" rx="3" fill="none" stroke="${c.ink}" stroke-width="3"/>
<text x="160" y="80" font-size="${name.length > 8 ? 43 : 60}">${name}</text><path d="M40 95H280" stroke="${c.ink}" stroke-width="2"/><text x="160" y="121" font-size="24">${tool}</text>
<circle cx="32" cy="32" r="3" fill="${c.ink}"/><circle cx="288" cy="32" r="3" fill="${c.ink}"/></svg>\n`);
}
