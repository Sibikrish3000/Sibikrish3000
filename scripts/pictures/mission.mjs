// Draws the mission patch for each project. Run after adding a project: node scripts/pictures/mission.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { face, fallback } from '../../lib/svg.mjs';
import { c } from '../../themes/mission.mjs';

// Repo, title, what it is built with, colours (field, border, art), and a picture of what it does around 0,0.
const missions = [
  ['dcd', 'dcd', 'Go', ['#1f6f78', c.orange, c.cream], '<path d="M0-44L46-20 0 4-46-20z"/><path d="M-46 0L0 24 46 0M-46 20L0 44 46 20" class="line"/>'],
  ['gowinbridge', 'gowinbridge', 'Go', [c.orange, c.pine, c.cream], '<path d="M-34 34V-38M34 34V-38M-54 18H54" class="line"/><path d="M-54-14Q-44-22-34-34Q0 32 34-34Q44-22 54-14M-14 4V16M14 4V16" class="line thin"/>'],
  ['realtime-fraud-engine', 'PayShield', 'Python', [c.pine, c.mustard, c.cream], '<path d="M0-48L42-34V-4Q40 30 0 48Q-40 30-42-4V-34z" class="line"/><path d="M-19 0L-5 15 21-15" class="line"/>'],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch', ['#173a55', c.mint, c.cream], `<circle r="23" fill="#54c9b0"/><ellipse rx="56" ry="19" class="line thin" transform="rotate(-28)"/><ellipse rx="56" ry="19" class="line thin" transform="rotate(28)"/><circle cx="48" cy="-27" r="8" fill="${c.orange}"/><circle cx="-48" cy="-27" r="8" fill="${c.mustard}"/>`],
  ['LyricFlow', 'LyricFlow', 'Python', [c.mustard, '#b8401a', c.ink], '<path d="M-14 28V-36L32-46V18" class="line"/><ellipse cx="-27" cy="30" rx="16" ry="12"/><ellipse cx="19" cy="20" rx="16" ry="12"/>'],
  ['rag-invoice-processor', 'Invoice RAG', 'Python', ['#8f2f3c', c.sage, c.cream], '<path d="M-34-46H34V44L22 34 11 44 0 34-11 44-22 34-34 44z" class="line"/><path d="M-17-24H17M-17-5H17M-17 14H4" class="line thin"/>'],
];

mkdirSync(new URL('../../assets/patches', import.meta.url), { recursive: true });
for (const [repo, name, tool, [field, border, art], picture] of missions) {
  const rim = border === c.mustard || border === c.mint || border === c.sage ? c.ink : c.cream;
  writeFileSync(new URL(`../../assets/patches/${repo}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -110 220 220"><style>${face('Dial', 'b612')}text{font-family:Dial,${fallback};font-weight:700;text-anchor:middle;fill:${rim}}.line{fill:none;stroke:${art};stroke-width:9;stroke-linejoin:round;stroke-linecap:round}.thin{stroke-width:6}</style>
<defs><path id="over" d="M-76 0A76 76 0 0 1 76 0"/><path id="under" d="M-93 0A93 93 0 0 0 93 0"/></defs>
<circle r="106" fill="${rim}"/><circle r="102" fill="${border}"/><circle r="104" fill="none" stroke="${border}" stroke-width="5" stroke-dasharray="2.500 2"/>
<circle r="69" fill="${field}"/><circle r="69" fill="none" stroke="${rim}" stroke-width="4"/><circle r="62" fill="none" stroke="${art}" stroke-width="1.500" stroke-dasharray="5 4" opacity=".6"/>
<g fill="${art}" transform="scale(.86)">${picture}</g>
<text font-size="27"><textPath href="#over" startOffset="50%">${name}</textPath></text><text font-size="21"><textPath href="#under" startOffset="50%">${tool}</textPath></text></svg>\n`);
}
