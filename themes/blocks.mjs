import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';
import { ell, poly, weave } from './silk.mjs';

// The whole page is one mine shaft, from the grass down to the lava. scripts/pictures/blocks.mjs draws the surface, one
// scene for each project and the chests; here are the two parts that change: header() is the ore wall of the past year,
// and music() is the jukebox. The mobs are my own pixel fan art of Minecraft by Mojang.
export const c = { ink: '#1b1b1b', panel: '#c6c6c6', light: '#fff', shade: '#555', skin: '#b98562', green: '#4fa83d', dirt: '#79553a', stone: '#7d7d7d', red: '#a32222', text: '#2b2b2b' };

// y is how far down the page a slice starts. The rock changes with depth, in blocks of 40.
const layers = [[1240, [121, 85, 58]], [2560, [112, 112, 112]], [4000, [68, 68, 76]], [9999, [46, 30, 34]]];
export const rock = (h, y, w = 960) => {
  let out = '';
  for (let row = 0; row < h / 40; row++) {
    const at = y + row * 40, base = layers.find(([to]) => at < to)[1];
    for (let col = 0; col < w / 40; col++) {
      const k = Math.round((noise(at * 0.37 + col * 7.3) - 0.5) * 22);
      out += `<path d="M${col * 40} ${row * 40}h41v41h-41z" fill="rgb(${base.map((v) => v + k).join(' ')})"/>`;
    }
  }
  return out;
};
export const open = (h, title, extra = '', body = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Pixel', 'jersey')}text{font-family:Pixel,${fallback};font-weight:400;font-variant-ligatures:none}
.bob{animation:bob 1.600s steps(4) infinite alternate}
@keyframes bob{to{transform:translateY(8px)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>${body}`;
// A grey game window with a light top edge and a dark bottom edge.
export const panel = (x, y, w, h) => `<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${c.ink}"/><path d="M${x + 6} ${y + 6}h${w - 12}v${h - 12}h-${w - 12}z" fill="${c.shade}"/><path d="M${x + 6} ${y + 6}h${w - 12}l-10 10H${x + 16}v${h - 32}L${x + 6} ${y + h - 6}z" fill="${c.light}"/><path d="M${x + 16} ${y + 16}h${w - 32}v${h - 32}h-${w - 32}z" fill="${c.panel}"/>`;
export const r = (x, y, w, h, color) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], color);
export { ell, poly, weave };

// Every character stands on the bottom row of a 16 by 32 grid.
export const mobs = {
  steve: [r(4, 0, 8, 8, c.skin), r(4, 0, 8, 2, '#3b2514'), r(4, 2, 1, 2, '#3b2514'), r(11, 2, 1, 2, '#3b2514'), r(5, 4, 2, 1, c.light), r(9, 4, 2, 1, c.light), r(6, 4, 1, 1, '#3d4aa8'), r(9, 4, 1, 1, '#3d4aa8'), r(7, 5, 2, 1, '#8a5a3c'), r(6, 6, 4, 1, '#5a3620'), r(4, 8, 8, 12, '#1fa7a7'), r(0, 8, 4, 4, '#1fa7a7'), r(12, 8, 4, 4, '#1fa7a7'), r(0, 12, 4, 8, c.skin), r(12, 12, 4, 8, c.skin), r(4, 20, 8, 10, '#3d4aa8'), r(7.6, 21, 0.8, 9, '#2c3680'), r(4, 30, 8, 2, '#5f5f5f')],
  creeper: [r(4, 2, 8, 8, '#54b947'), r(5, 4, 2, 2, c.ink), r(9, 4, 2, 2, c.ink), r(7, 6, 2, 2, c.ink), r(6, 7, 4, 3, c.ink), r(7, 9, 2, 1, '#54b947'), r(5, 10, 6, 14, '#47a23c'), r(6, 12, 2, 2, '#6fd060'), r(9, 18, 2, 2, '#2f7a2a'), r(2, 24, 6, 8, '#3f9436'), r(8, 24, 6, 8, '#54b947'), r(2, 30, 12, 2, '#2f7a2a')],
  golem: [r(4, 0, 8, 9, '#d7d2c4'), r(5, 3, 2, 1, c.red), r(9, 3, 2, 1, c.red), r(7, 4, 2, 4, '#b7b1a2'), r(2, 9, 12, 10, '#d7d2c4'), r(0, 9, 3, 20, '#c4bfb0'), r(13, 9, 3, 20, '#c4bfb0'), r(5, 19, 6, 4, '#b7b1a2'), r(4, 23, 3, 9, '#c4bfb0'), r(9, 23, 3, 9, '#c4bfb0'), r(3, 11, 1, 8, c.green), r(4, 13, 2, 1, c.green), r(6, 16, 1, 3, c.green)],
  villager: [r(4, 2, 8, 10, c.skin), r(5, 4, 6, 1, '#3b2514'), r(5, 5, 2, 1, c.light), r(9, 5, 2, 1, c.light), r(6, 5, 1, 1, c.green), r(9, 5, 1, 1, c.green), r(7, 6, 2, 6, '#9d6d4e'), r(4, 12, 8, 16, '#6b4430'), r(2, 14, 12, 4, '#7d5238'), r(5, 17, 6, 2, c.skin), r(7.4, 19, 1.2, 9, '#4d2f20'), r(5, 28, 3, 4, '#3b2a20'), r(8, 28, 3, 4, '#3b2a20')],
  enderman: [r(4, 0, 8, 7, '#161616'), r(4, 3, 3, 1, '#d77cf0'), r(9, 3, 3, 1, '#d77cf0'), r(5, 3, 1, 1, '#f4c6ff'), r(10, 3, 1, 1, '#f4c6ff'), r(5, 7, 6, 9, '#161616'), r(3, 7, 2, 18, '#161616'), r(11, 7, 2, 18, '#161616'), r(5, 16, 2, 16, '#161616'), r(9, 16, 2, 16, '#161616')],
};
export const sprite = (name, s) => weave(mobs[name], 16, 32, s);

const ores = [null, '#262626', '#f2c14e', '#5fe8e0'];
export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], gems = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 150 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, k = Math.round(noise(i * 13 + weekday) * 14);
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="rgb(${108 + k} ${108 + k} ${108 + k})"><title>${counted(n, date)}</title></rect>`);
      if (level) gems.push(`<path transform="translate(${f(x + step / 2 - 8)} ${y + 9})" d="${['', 'M4 2h5v5h-5zM9 9h4v4h-4z', 'M2 1h6v6h-6zM9 8h6v6h-6zM2 10h4v4h-4z', 'M3 0h10v4h3v8h-3v4h-10v-4h-3v-8h3z'][level]}" fill="${ores[level]}" stroke="${level === 3 ? '#1c6b70' : '#3a3a3a'}" stroke-width="1.500"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="424" font-size="32" fill="${c.text}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as ore in a mine wall`, '.board rect:hover{fill:#b8b8b8}.gems{pointer-events:none}', rock(H, 3280))}${panel(24, 16, 912, 448)}
<text x="56" y="84" font-size="66" fill="${c.text}">${total.toLocaleString('en-US')} contributions</text><text x="56" y="128" font-size="37" fill="${c.red}">My past year, mined: diamonds are my busiest days</text>
<g class="board">${cells.join('')}</g><g class="gems">${gems.join('')}</g>${labels.join('')}</svg>`;
}

const steve = sprite('steve', 10);
const jukebox = weave([r(0, 0, 16, 16, '#5a3a28'), r(1, 1, 14, 14, '#7a4f35'), r(3, 3, 10, 3, '#2b1a12'), r(4, 4, 8, 1, c.ink), ...[0, 1, 2, 3].map((i) => r(3 + i * 3, 8, 1, 6, '#5a3a28'))], 16, 16, 10);

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'The jukebox is quiet' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 17;
  const list = rest.slice(0, 3).map((t, i) => `<text x="496" y="${440 + i * 38}" font-size="33" fill="${c.text}">${esc(fit(t.title, 16))}<tspan fill="${c.red}"> ${esc(fit(t.artist, 10))}</tspan></text>`).join('');
  const note = (x, y, i) => `<path class="note" style="animation-delay:-${i * 0.7}s" d="M${x} ${y}h24v8h-16v24h-8v8h-16v-16h16z" fill="${['#ff6b6b', '#5fe8e0', '#f2c14e', '#8cf06a'][i]}"/>`;
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.dance{animation:dance .5s steps(2) infinite alternate}
@keyframes dance{from{transform:translateY(0)}to{transform:translateY(-22px)}}
.note{animation:note 2.400s steps(10) infinite}
@keyframes note{from{transform:translateY(50px);opacity:0}30%{opacity:1}to{transform:translateY(-80px);opacity:0}}`, rock(H, 4000))}
<clipPath id="side"><rect x="488" width="416" height="640"/></clipPath>
<path d="M0 560h960v80H0z" fill="#e4621b"/><path d="${Array.from({ length: 24 }, (_, i) => `M${i * 40} ${560 + (i % 3) * 16}h24v16h-24z`).join('')}" fill="#ffb21e"/>
<path d="M24 520h420v40H24z" fill="#6b6b6b" stroke="${c.ink}" stroke-width="4"/>
<g transform="translate(40 360)">${jukebox}</g><g transform="translate(240 200)"><g${on ? ' class="dance"' : ''}>${steve}</g></g>${on ? [[60, 300], [150, 250], [380, 190], [210, 150]].map(([x, y], i) => note(x, y, i)).join('') : ''}
${panel(464, 32, 472, 520)}<g clip-path="url(#side)"><rect x="496" y="64" width="152" height="152" fill="${c.ink}"/>${art ? `<svg x="504" y="72" width="136" height="136"><image href="${art}" width="136" height="136" preserveAspectRatio="xMidYMid slice"/></svg>` : `<g transform="translate(504 72)">${weave([ell(8, 8, 7.6, 7.6, '#222'), ell(8, 8, 3, 3, c.green), ell(8, 8, 0.8, 0.8, c.ink)], 16, 16, 8.5)}</g>`}
<text x="668" y="${top && !on ? 132 : 150}" font-size="40" fill="${c.red}">${top && !on ? `Played<tspan x="668" dy="40">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Quiet'}</text>
<text x="496" y="282" font-size="${long ? 44 : 58}" fill="${c.text}">${esc(fit(title, long ? 23 : 17))}</text><text x="496" y="326" font-size="38" fill="${c.red}">${esc(top ? fit(top.artist, 25) : 'Insert a disc')}</text>${list ? `<text x="496" y="394" font-size="33" fill="#2f5c9e">Before that</text>${list}` : ''}</g></svg>`;
}
