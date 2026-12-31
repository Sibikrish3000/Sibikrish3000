// Draws the crest beside each project. Run after adding a project: node scripts/pictures/titan.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { c } from '../../themes/titan.mjs';

// Each emblem says what the project does, on a 200 by 200 shield.
const crests = {
  dcd: '<path d="M100 48l48 22-48 22-48-22z"/><path d="M52 96l48 22 48-22M52 122l48 22 48-22" class="line"/>', // image layers
  gowinbridge: '<path d="M44 132V74M156 132V74M36 116H164" class="line"/><path d="M44 78Q100 138 156 78M72 98v18M100 108v8M128 98v18" class="line thin"/>', // a bridge
  'realtime-fraud-engine': '<path d="M40 98Q100 40 160 98Q100 156 40 98z" class="line"/><circle cx="100" cy="98" r="20"/>', // a watching eye
  'Project-Epoch-Zero': '<circle cx="100" cy="100" r="24"/><ellipse cx="100" cy="100" rx="62" ry="22" class="line thin" transform="rotate(-28 100 100)"/><circle cx="151" cy="66" r="9"/>', // a satellite in orbit
  LyricFlow: '<path d="M80 132V62l52-12v68" class="line"/><ellipse cx="68" cy="133" rx="15" ry="11"/><ellipse cx="120" cy="120" rx="15" ry="11"/>', // a note
  'rag-invoice-processor': '<path d="M66 46h68v96l-11-9-12 9-11-9-11 9-12-9-11 9z" class="line"/><path d="M82 70h36M82 90h36M82 110h22" class="line thin"/>', // a receipt
};
const fields = [[c.cloak, c.cream], [c.flesh, c.cream], [c.ink, c.gold]];

mkdirSync(new URL('../../assets/crests', import.meta.url), { recursive: true });
Object.entries(crests).forEach(([name, art], i) => {
  const [field, mark] = fields[i % 3];
  writeFileSync(new URL(`../../assets/crests/${name}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><style>.line{fill:none;stroke:${mark};stroke-width:9;stroke-linejoin:round;stroke-linecap:round}.thin{stroke-width:6}</style><path d="M100 6Q140 24 184 20V104Q180 164 100 195Q20 164 16 104V20Q60 24 100 6z" fill="${field}" stroke="${c.stone}" stroke-width="8" stroke-linejoin="round"/><g fill="${mark}">${art}</g></svg>\n`);
});
