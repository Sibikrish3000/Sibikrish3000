import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// A tarot deck engraved in gold on midnight: rays, moons and stars, with a card for each project.
// scripts/pictures/arcana.mjs draws the cover, the cards and the coins; here are the two parts that change: header() is
// the past year as a star chart, and music() is a record turning inside a sun.
export const c = { night: '#0c0a18', ink: '#17132c', gold: '#d8b25a', pale: '#f6e7b8', ivory: '#f3ead2', red: '#b8423c', grey: '#8d84a8' };

export const star = (x, y, r, fill = c.gold) => `<path d="M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}z" fill="${fill}"/>`;
export const sky = (w, h, seed, n) => Array.from({ length: n }, (_, i) => { const x = noise(seed + i) * w, y = noise(seed + i + 200) * h, r = noise(seed + i + 400); return r > 0.9 ? `<g class="twinkle" style="animation-delay:-${f(r * 30 % 3)}s">${star(x, y, 9)}</g>` : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.6 + r * 1.3)}" fill="${c.pale}" opacity="${f(0.25 + r * 0.5)}"/>`; }).join('');
// Alternating long and short rays around a point.
export const rays = (x, y, inner, outer, n, w = 1.5) => `<path d="${Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, o = i % 2 ? inner + (outer - inner) * 0.55 : outer; return `M${f(x + Math.cos(a) * inner)} ${f(y + Math.sin(a) * inner)}L${f(x + Math.cos(a) * o)} ${f(y + Math.sin(a) * o)}`; }).join('')}" stroke="${c.gold}" stroke-width="${w}" fill="none"/>`;
export const ring = (x, y, r, w = 1.5, dash = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c.gold}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

export const open = (h, title, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Body', 'vollkorn')}${face('Big', 'grenze-gotisch')}text{font-family:Body,${fallback};font-weight:600}.big{font-family:Big,Body,${fallback};font-weight:600}
.twinkle{animation:twinkle 3s ease-in-out infinite}
@keyframes twinkle{0%,100%{opacity:1}50%{opacity:.25}}
.turn{animation:turn 90s linear infinite}
@keyframes turn{to{transform:rotate(360deg)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><rect width="${w}" height="${h}" fill="${c.night}"/>`;
// A double rule with a small diamond and fan at each corner.
export const frame = (w, h) => `<path d="M12 12H${w - 12}V${h - 12}H12zM20 20H${w - 20}V${h - 20}H20z" fill="none" stroke="${c.gold}" stroke-width="1.400"/>${[[20, 20, 1, 1], [w - 20, 20, -1, 1], [20, h - 20, 1, -1], [w - 20, h - 20, -1, -1]].map(([x, y, sx, sy]) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})"><path d="M0 34Q34 34 34 0M0 24Q24 24 24 0M0 14Q14 14 14 0" fill="none" stroke="${c.gold}" stroke-width="1.400"/>${star(0, 0, 12)}</g>`).join('')}`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], stars = [], labels = [], bright = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 160 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = x + step / 2, my = y + row / 2;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${c.night}"><title>${counted(n, date)}</title></rect>`);
      if (level === 3) bright.push([mx, my]);
      stars.push(!level ? `<circle cx="${f(mx)}" cy="${my}" r="1.300" fill="#3d3660"/>` : level === 3 ? `${star(mx, my, 15, c.pale)}<circle cx="${f(mx)}" cy="${my}" r="2.500" fill="#fff"/>` : star(mx, my, [0, 6.5, 10.5][level], level === 1 ? '#9c8348' : c.gold));
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="430" font-size="19" fill="${c.grey}">${pretty(day, { month: 'short' })}</text>`); }
  });
  // The busiest days are joined into one constellation.
  const line = bright.length > 1 ? `<path d="M${bright.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}" fill="none" stroke="${c.gold}" stroke-width=".8" opacity=".35"/>` : '';
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as a star chart`, `.board rect:hover{fill:#332a5c}.chart{pointer-events:none}`)}
<text class="big" x="480" y="88" text-anchor="middle" font-size="56" fill="${c.pale}">${total.toLocaleString('en-US')} contributions</text><text x="480" y="128" text-anchor="middle" font-size="22" fill="${c.ivory}">A star for every active day, and the brightest joined into a constellation.</text>
<g class="board">${cells.join('')}</g><g class="chart">${line}${stars.join('')}</g>${labels.join('')}${frame(960, H)}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'The record is still' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="500" y="${458 + i * 38}" font-size="23" fill="${c.ivory}">${esc(fit(t.title, 16))}<tspan fill="${c.grey}"> ${esc(fit(t.artist, 11))}</tspan></text>`).join('');
  const grooves = Array.from({ length: 10 }, (_, i) => `<circle cx="252" cy="310" r="${84 + i * 9}" fill="none" stroke="${c.gold}" stroke-width=".7" opacity=".4"/>`).join('');
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.spin{animation:turn 4s linear infinite;transform-origin:252px 310px}
.sun{transform-origin:252px 310px}
.note{animation:note 2.400s ease-out infinite}
@keyframes note{from{transform:translateY(0);opacity:0}20%{opacity:1}to{transform:translateY(-90px);opacity:0}}`)}
<clipPath id="label"><circle cx="252" cy="310" r="72"/></clipPath><clipPath id="side"><rect x="486" width="430" height="640"/></clipPath>${sky(960, 640, 3, 70)}
<g class="sun ${on ? 'turn' : ''}">${rays(252, 310, 186, 232, 72)}</g>${ring(252, 310, 184, 2)}
<g class="${on ? 'spin' : ''}"><circle cx="252" cy="310" r="174" fill="#07060e"/>${grooves}<path d="M252 136A174 174 0 0 1 402 224L315 274A72 72 0 0 0 252 238z" fill="${c.pale}" opacity=".07"/><circle cx="252" cy="310" r="74" fill="${c.gold}"/>${art ? `<g clip-path="url(#label)"><image href="${art}" x="180" y="238" width="144" height="144" preserveAspectRatio="xMidYMid slice"/></g>` : `${rays(252, 310, 20, 66, 24, 2.5).replace(c.gold, c.ink)}<circle cx="252" cy="310" r="20" fill="${c.ink}"/>`}<circle cx="252" cy="310" r="6" fill="${c.night}"/></g>
<path d="M430 118L${on ? '392 214 350 258' : '434 252 420 318'}" fill="none" stroke="${c.pale}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="430" cy="118" r="17" fill="${c.ink}" stroke="${c.gold}" stroke-width="3"/>
${on ? [0, 1, 2, 3].map((i) => `<g class="note" style="animation-delay:-${i * 0.6}s">${star(60 + i * 20, 210 - (i % 2) * 40, 12, c.pale)}</g>`).join('') : ''}
<text class="big" x="252" y="590" text-anchor="middle" font-size="32" fill="${c.gold}">${on ? 'The wheel turns' : 'The wheel rests'}</text><g clip-path="url(#side)">
<text x="500" y="130" font-size="25" fill="${c.red}">${top && !on ? `Played ${esc(top.at ? ago(top.at, now) : 'recently')}` : on ? 'Playing now' : 'Silent'}</text>
<text class="big" x="500" y="212" font-size="${long ? 40 : 52}" fill="${c.pale}">${esc(fit(title, long ? 22 : 17))}</text><text x="500" y="258" font-size="27" fill="${c.ivory}">${esc(top ? fit(top.artist, 24) : 'Waiting for a song')}</text>
<path d="M500 300H900" stroke="${c.gold}" stroke-width="1.400"/>${star(700, 300, 14)}${art ? '' : ''}${list ? `<text class="big" x="500" y="400" font-size="34" fill="${c.gold}">Before that</text>${list}` : ''}</g>${frame(960, H)}</svg>`;
}
