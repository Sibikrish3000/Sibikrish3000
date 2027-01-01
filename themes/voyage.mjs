import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';
import { ell, poly, weave } from './silk.mjs';

// The whole page is one voyage. scripts/pictures/voyage.mjs draws the ship, one crew member for each project and the
// signposts; here are the two parts that change: header() is the treasure chart of the past year, and music() is Brook.
// The crew are my own pixel fan art of characters from One Piece by Eiichiro Oda.
export const c = { ink: '#1d1a2b', paper: '#f3dfae', paperDark: '#d9bd7e', red: '#c8372d', gold: '#f6b93b', skin: '#f5c9a0', wood: '#8a5330', woodDark: '#5c3520', foam: '#eafaff', green: '#3f9d58', blue: '#2f63b8' };

const stops = [[0x5c, 0xc4, 0xee], [0x2a, 0x95, 0xcf], [0x14, 0x5c, 0x9c], [0x0b, 0x2c, 0x5a]], LONG = 4640;
const tone = (y) => { const t = Math.min(2.999, (y / LONG) * 3), i = Math.floor(t); return `rgb(${stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * (t - i))).join(' ')})`; };
// y is how far down the page a slice starts, so the sea gets deeper from one slice to the next. Heights are multiples of 40.
export const open = (h, y, title, extra = '', defs = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Show', 'pirata-one')}${face('Body', 'vollkorn')}text{font-family:Body,${fallback};font-weight:800}.show{font-family:Show,Body,${fallback};font-weight:400}
.bob{animation:bob 3s ease-in-out infinite alternate}
@keyframes bob{to{transform:translateY(8px)}}
.roll{animation:roll 5s linear infinite}
@keyframes roll{to{transform:translateX(-80px)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs>${defs}</defs>${Array.from({ length: h / 40 }, (_, i) => `<rect y="${i * 40}" width="${w}" height="41" fill="${tone(y + i * 40)}"/>`).join('')}`;
// Rows of wave crests. They slide left by one period, so they never jump.
export const waves = (h, w = 960) => `<g class="roll" opacity=".35">${Array.from({ length: Math.floor(h / 120) }, (_, i) => `<path d="M${(i % 2) * 40} ${70 + i * 120}${' q20-14 40 0t40 0'.repeat(Math.ceil(w / 80) + 2)}" fill="none" stroke="${c.foam}" stroke-width="5"/>`).join('')}</g>`;
export const scroll = (x, y, w, h) => `<path d="M${x} ${y}h${w}l-8 ${h / 3} 8 ${h / 3} -6 ${h / 3}h-${w - 4}l8-${h / 3}-10-${h / 3}z" fill="${c.paper}" stroke="${c.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M${x + 14} ${y + 14}h${w - 30}v${h - 28}h-${w - 30}z" fill="none" stroke="${c.paperDark}" stroke-width="3"/>`;
const r = (x, y, w, h, color) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], color);
export { ell, poly, r, weave };

// A crew member is drawn on a 24 by 32 grid and stands on y = 31. `back` goes behind the head, `front` over it.
export function chibi({ back = [], front = [], shirt, pants = c.ink, shoes = c.woodDark, skin = c.skin, eyes = true, arms = skin }) {
  return [...back, r(8, 28, 3, 3, shoes), r(13, 28, 3, 3, shoes), r(8, 24, 3, 4, pants), r(13, 24, 3, 4, pants), r(7, 17, 10, 8, shirt), r(4, 18, 3, 6, arms), r(17, 18, 3, 6, arms), ell(12, 11, 8, 7.5, skin), ...(eyes ? [r(8, 11, 2, 3, c.ink), r(14, 11, 2, 3, c.ink), r(10, 16, 4, 1, c.ink)] : []), ...front];
}
const hair = (color, top = 4) => [ell(12, 7, 8.6, 3.8, color), r(3.5, 7, 2, 7, color), r(18.5, 7, 2, 7, color), r(5, top + 2, 14, 2, color)];
export const crew = {
  luffy: chibi({ shirt: c.red, pants: c.blue, front: [...hair(c.ink, 3), ell(12, 4.5, 7, 4.5, c.gold), ell(12, 7.6, 11, 1.6, c.gold), r(5.5, 5.4, 13, 1.6, c.red), r(8, 14.5, 3, 0.8, c.red), r(11, 19, 2, 6, c.skin), r(10, 24, 4, 1, c.gold)] }),
  zoro: chibi({ shirt: '#2e6b43', arms: '#2e6b43', back: [r(0, 20, 8, 1.4, c.ink), r(0, 23, 8, 1.4, c.ink), r(0, 17, 8, 1.4, c.foam)], front: [...hair(c.green, 3), r(14.6, 9, 0.8, 6, c.red), r(14, 12, 2, 1, c.ink), r(7, 22, 10, 2.5, c.red), r(11, 17, 2, 4, c.skin)] }),
  nami: chibi({ shirt: '#fdf6e8', pants: c.blue, back: [ell(12, 13, 10, 9.5, '#f08a24')], front: [...hair('#f08a24', 3), r(7, 19, 10, 1.4, c.blue), r(7, 22, 10, 1.4, c.blue), r(5, 20, 2, 1.4, c.blue)] }),
  usopp: chibi({ shirt: '#b98a3e', pants: '#6a4a2a', back: [ell(12, 10, 10.6, 8.6, c.ink), ell(3, 14, 3, 3.5, c.ink), ell(21, 14, 3, 3.5, c.ink)], front: [r(5, 4, 14, 2, c.ink), r(6, 5, 5, 3, c.gold), r(13, 5, 5, 3, c.gold), r(7, 6, 3, 1.4, c.foam), r(14, 6, 3, 1.4, c.foam), r(11, 13.4, 8, 2, '#e0a878')] }),
  chopper: [r(9, 28, 2.5, 3, c.woodDark), r(13, 28, 2.5, 3, c.woodDark), r(8, 21, 8, 7, c.wood), r(8, 25, 8, 3, c.blue), r(6, 22, 2, 4, c.wood), r(16, 22, 2, 4, c.wood), r(1, 5, 1.6, 7, c.woodDark), r(3, 7, 2, 1.6, c.woodDark), r(21.4, 5, 1.6, 7, c.woodDark), r(19, 7, 2, 1.6, c.woodDark), ell(5, 14, 2.4, 2, c.wood), ell(19, 14, 2.4, 2, c.wood), ell(12, 16, 7, 5.5, c.wood), ell(12, 18, 4, 3, '#e0b48a'), r(8.5, 14.5, 2, 2.5, c.ink), r(13.5, 14.5, 2, 2.5, c.ink), r(11, 16.6, 2, 1.6, '#4aa3ff'), r(10.5, 19.6, 3, 0.8, c.ink), ell(12, 7.5, 7.5, 6, '#e96a8d'), ell(12, 11.5, 9, 1.6, '#e96a8d'), r(11, 3, 2, 7, c.foam), r(8.5, 5.5, 7, 2, c.foam)],
  franky: chibi({ shirt: '#d94c3d', pants: '#2b2b3a', front: [ell(12, 4, 6, 4, '#37b7e6'), ell(15, 2.5, 4, 2.4, '#37b7e6'), r(5, 6, 14, 2, '#37b7e6'), r(6, 10, 12, 4, c.ink), r(7, 11, 4, 2, '#7fe0ff'), r(13, 11, 4, 2, '#7fe0ff'), r(11, 17, 2, 7, c.skin), r(9, 20, 2, 1.4, c.gold), r(14, 22, 2, 1.4, c.gold), ell(3.5, 24, 3.4, 3, '#a9b4c2'), ell(20.5, 24, 3.4, 3, '#a9b4c2')] }),
  robin: chibi({ shirt: '#6d4b9c', pants: '#3f2b63', arms: '#6d4b9c', back: [ell(12, 13, 10, 10, c.ink), r(3, 14, 18, 9, c.ink)], front: [...hair(c.ink, 3), r(6, 8.5, 12, 1, '#2f7fd0')] }),
  brook: chibi({ shirt: c.ink, pants: c.ink, arms: c.ink, skin: c.foam, eyes: false, back: [ell(12, 8, 12, 9, c.ink)], front: [ell(9, 12, 2.2, 2.6, c.ink), ell(15, 12, 2.2, 2.6, c.ink), r(11.4, 14, 1.2, 1.6, c.ink), r(8, 16.6, 8, 0.8, c.ink), r(9.5, 15.8, 0.6, 2.4, c.ink), r(12, 15.8, 0.6, 2.4, c.ink), r(14.5, 15.8, 0.6, 2.4, c.ink), r(8, 0, 8, 6, c.ink), r(6, 5, 12, 1.6, c.ink), r(8, 3.6, 8, 1.2, c.red), r(11, 18, 2, 2, c.gold), r(9, 20, 6, 1, c.red)] }),
};
export const sprite = (name, s) => weave(crew[name], 24, 32, s);

const coin = (x, y, s, fill) => `<circle cx="${x}" cy="${y}" r="${s}" fill="${fill}" stroke="${c.ink}" stroke-width="2"/>`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], loot = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 150 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = f(x + step / 2), my = y + row / 2;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${c.paper}"><title>${counted(n, date)}</title></rect>`);
      loot.push(!level ? `<circle cx="${mx}" cy="${my}" r="2" fill="${c.paperDark}"/>` : level === 3 ? `<path d="M${f(mx - 8)} ${my - 8}l16 16m0-16l-16 16" stroke="${c.red}" stroke-width="5" stroke-linecap="round"/>` : coin(mx, my, [0, 4, 6.5][level], [0, c.wood, c.gold][level]));
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="418" font-size="24" fill="${c.woodDark}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, 3520, `Sibi Krishnamoorthy's past year: ${total} contributions marked on a treasure chart`, '.board rect:hover{fill:#fff1c7}.loot{pointer-events:none}')}${waves(H)}${scroll(28, 16, 904, 448)}
<text class="show" x="58" y="84" font-size="62" fill="${c.ink}">Bounty: ${total.toLocaleString('en-US')} contributions</text><text x="60" y="122" font-size="27" fill="${c.red}">My past year, marked on a treasure chart</text>
<g class="board">${cells.join('')}</g><g class="loot">${loot.join('')}</g>${labels.join('')}</svg>`;
}

const brook = sprite('brook', 11), fiddle = weave([ell(7, 8, 6, 4.4, c.red), ell(15, 8, 5, 3.6, c.red), r(18, 7, 10, 2, c.woodDark), r(3, 7.4, 22, 1, c.ink), r(8, 5.5, 1, 5, c.ink)], 30, 16, 6);

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'Brook is resting' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="492" y="${446 + i * 38}" font-size="26" fill="${c.ink}">${esc(fit(t.title, 17))}<tspan fill="${c.red}"> ${esc(fit(t.artist, 11))}</tspan></text>`).join('');
  const note = (x, y, i) => `<path class="note" style="animation-delay:-${i * 0.7}s" d="M${x} ${y}h8v40a12 12 0 1 1-8-11zm8 0q24 6 20 30-6-16-20-16z" fill="${i % 2 ? c.foam : c.gold}" stroke="${c.ink}" stroke-width="3"/>`;
  return `${open(H, 4000, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.sway{transform-origin:200px 520px;animation:sway 1.200s ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.note{animation:note 2.800s linear infinite}
@keyframes note{from{transform:translateY(40px);opacity:0}30%{opacity:1}to{transform:translateY(-80px);opacity:0}}`, '<clipPath id="side"><rect x="484" width="428" height="640"/></clipPath>')}${waves(H)}
<path d="M24 524H436L404 600H60z" fill="${c.wood}" stroke="${c.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M44 548H418M56 574H408" stroke="${c.woodDark}" stroke-width="5"/>
<g${on ? ' class="sway"' : ''}><g transform="translate(62 174)">${brook}</g><g transform="translate(104 384) rotate(-12)">${fiddle}</g></g>${on ? [[60, 190], [320, 140], [390, 230], [250, 90]].map(([x, y], i) => note(x, y, i)).join('') : ''}
${scroll(456, 36, 476, 512)}<g clip-path="url(#side)"><rect x="492" y="72" width="152" height="152" fill="${c.ink}"/>${art ? `<svg x="500" y="80" width="136" height="136"><image href="${art}" width="136" height="136" preserveAspectRatio="xMidYMid slice"/></svg>` : `<g transform="translate(498 78)">${weave([ell(12, 11, 9, 8, c.foam), r(8, 16, 8, 5, c.foam), ell(9, 11, 2.4, 2.8, c.ink), ell(15, 11, 2.4, 2.8, c.ink)], 24, 24, 5.8)}</g>`}
<text x="662" y="${top && !on ? 136 : 156}" font-size="30" fill="${c.red}">${top && !on ? `Played<tspan x="662" dy="38">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Yohohoho'}</text>
<text class="show" x="492" y="290" font-size="${long ? 40 : 52}" fill="${c.ink}">${esc(fit(title, long ? 25 : 18))}</text><text x="492" y="334" font-size="29" fill="${c.red}">${esc(top ? fit(top.artist, 24) : 'Brook plays when a song is on')}</text>${list ? `<text x="492" y="400" font-size="25" fill="${c.blue}">Before that</text>${list}` : ''}</g></svg>`;
}
