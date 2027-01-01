import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';
import { ell, poly, weave } from './silk.mjs';

// The whole page is a small adventure game about Pip, a robot who delivers the post between floating islands.
// scripts/pictures/skypost.mjs draws the title screen, the levels and the items; here are the two parts that change:
// header() is the garden of the past year, and music() is the last island, where the bellflowers sing.
export const c = { ink: '#231942', cream: '#fff3d9', gold: '#ffc94d', red: '#ef4b5f', teal: '#2fb9b3', leaf: '#4fae5a', moss: '#2f7f52', soil: '#8a5340', dark: '#5f3535', sky: '#8fd6f2', plum: '#8c5bc0' };

const stops = [[0x2b, 0x28, 0x66], [0x7a, 0x4d, 0xa3], [0xee, 0x86, 0x9c], [0xff, 0xcf, 0x8a]], LONG = 4640;
const tone = (y) => { const t = Math.min(2.999, (y / LONG) * 3), i = Math.floor(t); return `rgb(${stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * (t - i))).join(' ')})`; };
// y is how far down the page a slice starts. The sky changes in bands of 40, so every height is a multiple of 40.
export const open = (h, y, title, extra = '', defs = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Pixel', 'jersey')}text{font-family:Pixel,${fallback};font-weight:400;font-variant-ligatures:none}
.float{animation:float 4s steps(5) infinite alternate}
@keyframes float{to{transform:translateY(10px)}}
.wait{animation:wait 1.200s steps(1) infinite}
@keyframes wait{50%{opacity:0}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs>${defs}</defs>${Array.from({ length: h / 40 }, (_, i) => `<rect y="${i * 40}" width="${w}" height="41" fill="${tone(y + i * 40)}"/>`).join('')}`;
export const stars = (h, n, seed) => `<path d="${Array.from({ length: n }, (_, i) => `M${Math.round(noise(seed + i) * 118) * 8} ${Math.round(noise(seed + i + 50) * (h / 8 - 2)) * 8}h${i % 4 ? 4 : 8}v${i % 4 ? 4 : 8}h-${i % 4 ? 4 : 8}z`).join('')}" fill="${c.cream}" opacity=".75"/>`;
// A game window with stepped corners.
export const box = (x, y, w, h) => `<path d="M${x + 8} ${y}h${w - 16}v8h8v${h - 16}h-8v8h-${w - 16}v-8h-8v-${h - 16}h8z" fill="${c.ink}"/><path d="M${x + 16} ${y + 8}h${w - 32}v8h8v${h - 32}h-8v8h-${w - 32}v-8h-8v-${h - 32}h8z" fill="${c.gold}"/><path d="M${x + 16} ${y + 16}h${w - 32}v${h - 32}h-${w - 32}z" fill="${c.cream}"/>`;
const r = (x, y, w, h, color) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], color);
export { ell, poly, r, weave };

// Pip's feet stand on (x, y) of the grid. Pip is 11 wide and 16 tall.
export const pip = (x, y) => [r(x - 4, y - 2, 3, 2, c.ink), r(x + 1, y - 2, 3, 2, c.ink), r(x - 4, y - 7, 8, 5, c.teal), r(x - 4, y - 7, 8, 1, '#7fe0d6'), r(x + 2, y - 6, 4, 4, c.soil), r(x + 2, y - 6, 4, 1, c.gold), r(x - 6, y - 6, 2, 3, c.cream), r(x - 5, y - 13, 10, 6, c.cream), r(x - 4, y - 12, 8, 4, c.ink), r(x - 2, y - 11, 1, 2, '#8ff5e6'), r(x + 1, y - 11, 1, 2, '#8ff5e6'), r(x - 5, y - 15, 10, 2, c.red), r(x - 3, y - 16, 6, 1, c.red), r(x + 3, y - 13, 4, 1, c.ink)];
// Grass on top, soil below, ending in a point.
export const island = (cx, y, rx, deep) => [poly([[cx - rx, y], [cx + rx, y], [cx + rx * 0.62, y + deep * 0.45], [cx + rx * 0.2, y + deep * 0.7], [cx, y + deep], [cx - rx * 0.3, y + deep * 0.62], [cx - rx * 0.7, y + deep * 0.4]], c.soil), poly([[cx, y], [cx + rx, y], [cx + rx * 0.62, y + deep * 0.45], [cx + rx * 0.2, y + deep * 0.7], [cx + rx * 0.3, y + deep * 0.3]], c.dark), r(cx - rx - 1, y, rx * 2 + 2, 2, c.leaf), ...Array.from({ length: Math.floor(rx / 2) }, (_, i) => r(cx - rx + i * 4 + 1, y + 2, 2, 1 + (i % 3 === 0), c.moss))];

const plants = ['<path d="M0 0h2v2h-2z" fill="#a8694f"/>',
  `<path d="M0-8h2v8h-2z" fill="${c.leaf}"/><path d="M-3-8h3v2h-3zM2-6h3v2h-3z" fill="#9be07a"/>`,
  `<path d="M0-14h2v14h-2zM-3-6h3v2h-3zM2-4h3v2h-3z" fill="${c.leaf}"/><path d="M-2-19h6v6h-6z" fill="#ff8fb0"/><path d="M0-17h2v2h-2z" fill="${c.cream}"/>`,
  `<path d="M0-18h2v18h-2zM-4-6h4v3h-4zM2-9h4v3h-4z" fill="${c.leaf}"/><path d="M-3-28h8v2h2v8h-2v2h-8v-2h-2v-8h2z" fill="${c.gold}"/><path d="M-1-24h4v4h-4z" fill="${c.dark}"/>`];

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], grown = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 140 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${weekday % 2 ? '#6d3d36' : '#754339'}"><title>${counted(n, date)}</title></rect>`);
      grown.push(`<g transform="translate(${f(x + step / 2 - 1)} ${y + row - 3}) scale(1.4)">${plants[level]}</g>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="414" font-size="32" fill="${c.ink}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, 3280, `Sibi Krishnamoorthy's past year: ${total} contributions as plants in a garden`, '.board rect:hover{fill:#a8694f}.grown{pointer-events:none}')}${box(24, 8, 912, 424)}
<text x="56" y="68" font-size="63" fill="${c.ink}">${total.toLocaleString('en-US')} contributions</text><text x="56" y="106" font-size="37" fill="#a8324a">My past year, with a plant for every active day</text>
<path d="M48 132H912V386H48z" fill="${c.moss}"/><g class="board">${cells.join('')}</g><g class="grown">${grown.join('')}</g>${labels.join('')}<path d="${[444, 460].map((y) => `M476 ${y}h8v8h-8z`).join('')}" fill="${c.cream}"/></svg>`;
}

const bell = (fill, light) => weave([r(6, 9, 1, 15, c.moss), r(2, 17, 4, 2, c.leaf), r(7, 20, 4, 2, c.leaf), ell(6.5, 6, 5.5, 5.5, fill), r(0, 8, 13, 3, fill), r(1, 11, 2, 1, fill), r(5, 11, 3, 1, fill), r(10, 11, 2, 1, fill), r(3, 3, 2, 3, light), r(4, 6, 1, 2, c.ink), r(8, 6, 1, 2, c.ink), r(5, 9, 3, 2, c.ink)], 13, 24, 8);
const bells = [bell(c.red, '#ffb3ba'), bell(c.plum, '#d3b4ee'), bell(c.gold, '#fff0b8')];
const ground = weave(island(27, 1, 25, 13), 54, 15, 8), walker = weave(pip(7, 17), 14, 18, 8);

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'The flowers are asleep' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 17;
  const list = rest.slice(0, 3).map((t, i) => `<text x="496" y="${440 + i * 38}" font-size="33" fill="${c.ink}">${esc(fit(t.title, 16))}<tspan fill="#a8324a"> ${esc(fit(t.artist, 10))}</tspan></text>`).join('');
  const note = (x, y, i) => `<path class="note" style="animation-delay:-${i * 0.7}s" d="M${x} ${y}h24v8h-16v24h-8v8h-16v-16h16z" fill="${i % 2 ? c.cream : c.gold}"/>`;
  return `${open(H, 4000, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.sing{animation:sing .8s steps(3) infinite alternate}
@keyframes sing{from{transform:scaleY(1)}to{transform:scaleY(.86)}}
.hop{animation:hop .8s steps(4) infinite alternate}
@keyframes hop{to{transform:translateY(-24px)}}
.note{animation:note 2.800s steps(8) infinite}
@keyframes note{from{transform:translateY(40px);opacity:0}30%{opacity:1}to{transform:translateY(-70px);opacity:0}}`, '<clipPath id="side"><rect x="488" width="416" height="640"/></clipPath>')}
<g transform="translate(16 436)">${ground}</g>${[[28, 0], [224, 1], [326, 2]].map(([x, i]) => `<g transform="translate(${x} 250)"><g${on ? ` class="sing" style="transform-origin:52px 192px;animation-delay:-${i * 0.3}s"` : ''}>${bells[i]}</g></g>`).join('')}<g transform="translate(122 308)"><g${on ? ' class="hop"' : ''}>${walker}</g></g>${on ? [[96, 190], [276, 170], [384, 196], [196, 220]].map(([x, y], i) => note(x, y, i)).join('') : ''}
${box(464, 32, 472, 520)}<g clip-path="url(#side)"><rect x="496" y="64" width="152" height="152" fill="${c.ink}"/>${art ? `<svg x="504" y="72" width="136" height="136"><image href="${art}" width="136" height="136" preserveAspectRatio="xMidYMid slice"/></svg>` : `<rect x="504" y="72" width="136" height="136" fill="${c.teal}"/><path d="M552 96h48v16h-32v48h-16v16h-32v-32h32z" fill="${c.cream}"/>`}
<text x="668" y="${top && !on ? 132 : 150}" font-size="41" fill="#a8324a">${top && !on ? `Played<tspan x="668" dy="38">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Resting'}</text>
<text x="496" y="282" font-size="${long ? 42 : 56}" fill="${c.ink}">${esc(fit(title, long ? 23 : 17))}</text><text x="496" y="326" font-size="38" fill="#a8324a">${esc(top ? fit(top.artist, 25) : 'They sing when a song is on')}</text>${list ? `<text x="496" y="394" font-size="33" fill="#20776f">Before that</text>${list}` : ''}</g><path class="wait" d="M888 512h24v8h-8v8h-8v-8h-8z" fill="${c.ink}"/></svg>`;
}
