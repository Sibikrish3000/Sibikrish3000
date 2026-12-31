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
