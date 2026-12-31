import { readFileSync } from 'node:fs';

// GitHub shows README SVGs as images, which cannot load fonts, so the fonts travel inside.
export const face = (name, file) => `@font-face{font-family:${name};font-weight:400 700;src:url(data:font/woff2;base64,${readFileSync(new URL(`../assets/fonts/${file}.woff2`, import.meta.url)).toString('base64')})}`;
export const fallback = '"Noto Sans","Noto Sans CJK JP","Noto Sans Tamil",sans-serif';

export const esc = (s) => String(s)
  .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
  .replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Width in Latin-letter units; CJK glyphs take about two.
const units = (ch) => (/[\u1100-\u11ff\u2e80-\ud7ff\uf900-\ufaff\uff00-\uff60]|\p{Extended_Pictographic}/u.test(ch) ? 2 : 1);
export const width = (s) => [...String(s)].reduce((n, ch) => n + units(ch), 0);

export function fit(s, max) {
  let used = 0, out = '';
  for (const ch of String(s)) {
    used += units(ch);
    if (used > max) return out.trimEnd() + '…';
    out += ch;
  }
  return out;
}

export function ago(at, now = Date.now() / 1000) {
  const m = Math.max(0, Math.round((now - at) / 60));
  return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.floor(m / 60)} h ago` : `${Math.floor(m / 1440)} d ago`;
}

export const pretty = (d, o = { day: 'numeric', month: 'long', year: 'numeric' }) => new Date(d).toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
export const counted = (n, date) => `${n || 'No'} contribution${n === 1 ? '' : 's'} on ${pretty(date)}`;

export const f = (n) => +n.toFixed(1);
export const noise = (n) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1; // fixed scatter, same every run

// One brush stroke: a sliver pointed at both ends.
export const sliver = (x, y, angle, long, w) => {
  const dx = Math.cos(angle) * long / 2, dy = Math.sin(angle) * long / 2, nx = -Math.sin(angle) * w, ny = Math.cos(angle) * w;
  return `M${f(x - dx)} ${f(y - dy)}L${f(x - dx * 0.2 + nx)} ${f(y - dy * 0.2 + ny)} ${f(x + dx)} ${f(y + dy)} ${f(x + dx * 0.3 - nx * 0.7)} ${f(y + dy * 0.3 - ny * 0.7)}z`;
};
// Fills an area with brush strokes, dark to light across the palette.
export const paint = (palette, seed, count, [x0, y0, x1, y1], angle, light, size) => Array.from({ length: count }, (_, i) => {
  const s = seed + i * 1.7, x = x0 + noise(s) * (x1 - x0), y = y0 + noise(s + 0.31) * (y1 - y0);
  const shade = Math.max(0, Math.min(palette.length - 1, Math.floor(light(x, y) * palette.length + (noise(s + 0.57) - 0.5) * 3.4)));
  return `<path fill="${palette[shade]}" d="${sliver(x, y, angle(x, y) + (noise(s + 0.83) - 0.5) * 0.5, size * (0.5 + noise(s + 0.91)), 1.6 + noise(s + 0.13) * size * 0.09)}"/>`;
}).join('');
