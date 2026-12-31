// Draws the small kolam beside each project. Run after adding a project: node scripts/pictures/kolam.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { fromName, path } from '../../lib/kolam.mjs';
import { c } from '../../themes/kolam.mjs';

const projects = ['dcd', 'gowinbridge', 'realtime-fraud-engine', 'Project-Epoch-Zero', 'LyricFlow', 'rag-invoice-processor'];
const save = (name, svg) => writeFileSync(new URL(`../../assets/${name}`, import.meta.url), svg + '\n');

mkdirSync(new URL('../../assets/projects', import.meta.url), { recursive: true });
const fields = [[c.floor, c.flour, c.turmeric], [c.turmeric, c.floor, c.floor], [c.leaf, c.flour, c.turmeric]];
projects.forEach((name, i) => {
  const [ground, thread, dot] = fields[i % 3], n = 5, s = 32, o = 20;
  const spots = Array.from({ length: n * n }, (_, k) => `<circle cx="${o + ((k % n) + 0.5) * s}" cy="${o + (Math.floor(k / n) + 0.5) * s}" r="3.6"/>`).join('');
  save(`projects/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="14" fill="${ground}"/><g fill="none" stroke="${thread}" stroke-width="3.4" stroke-linejoin="round">${fromName(name, n).map((l) => `<path d="${path(l, s, o, o)}"/>`).join('')}</g><g fill="${dot}">${spots}</g></svg>`);
});
