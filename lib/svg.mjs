import { readFileSync } from 'node:fs';

// GitHub shows README SVGs as images, which cannot load fonts, so the font travels inside.
const font = readFileSync(new URL('../assets/font.woff2', import.meta.url)).toString('base64');

export const fontFace = `@font-face{font-family:F;font-weight:400 700;src:url(data:font/woff2;base64,${font})}text{font-family:F,"Noto Sans","Noto Sans CJK JP","Noto Sans Tamil",sans-serif}`;

export const color = { sea: '#0d3b47', deep: '#0a2e38', foam: '#e8f4ef', sky: '#77c9d4', coral: '#ff8292', butter: '#ffd98a' };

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
