import { ago, counted, esc, f, face, fallback, fit, pretty, width } from '../lib/svg.mjs';

// The whole page is one marble run. scripts/pictures/marble.mjs draws the globe, the contraptions and the buckets;
// here are the two parts that change: header() is the peg board of the past year, and music() is the xylophone.
export const c = { wall: '#ffcb2e', peg: '#eeb00f', ink: '#1b2250', white: '#fffaf0', blue: '#2b5be3', sky: '#86c5ff', red: '#ee4035', green: '#16a66a', wood: '#d98f4e' };

export const open = (h, title, extra = '', defs = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Show', 'titan-one')}${face('Body', 'outfit')}text{font-family:Body,${fallback};font-weight:700}.show{font-family:Show,Body,${fallback};font-weight:400}
.m{offset-rotate:0deg;animation:run linear infinite}
@keyframes run{from{offset-distance:0%}to{offset-distance:100%}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><pattern id="pegs" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="3.500" fill="${c.peg}"/></pattern>${defs}</defs><rect width="${w}" height="${h}" fill="${c.wall}"/><rect width="${w}" height="${h}" fill="url(#pegs)"/>`;

export const ball = (r, fill, smile) => `<circle r="${r}" fill="${fill}"/><circle cx="${f(-r * 0.35)}" cy="${f(-r * (smile ? 0.62 : 0.4))}" r="${f(r * (smile ? 0.16 : 0.25))}" fill="#fff" opacity=".7"/>${smile ? `<circle cx="-3.500" cy="-1" r="1.800" fill="#fff"/><circle cx="4" cy="-1" r="1.800" fill="#fff"/><path d="M-4 4Q0 8 4.500 4" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>` : ''}`;
const colors = [c.red, c.blue, c.green, c.ink];
export const marbles = (d, count, seconds, r = 11) => Array.from({ length: count }, (_, i) => `<g class="m" style="offset-path:path('${d}');animation-duration:${seconds}s;animation-delay:-${f((i * seconds) / count)}s">${ball(r, colors[i % 4], i === 0)}</g>`).join('');
// A clear tube with marbles rolling through it.
export const tube = (d, count = 4, seconds = 9) => `<g fill="none"><path d="${d}" stroke="${c.ink}" stroke-width="38"/><path d="${d}" stroke="${c.white}" stroke-width="29"/></g>${marbles(d, count, seconds)}`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 792 / weeks.length, row = 28;
  let last = -9;
  const cells = [], balls = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 54 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 128 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step)}" height="${row}" fill="${c.white}"><title>${counted(n, date)}</title></rect>`);
      balls.push(`<circle cx="${f(x + step / 2)}" cy="${y + row / 2}" r="${[2.6, 5.4, 6.6, 7.4][level]}" fill="${['#d5cdbb', c.sky, c.blue, c.red][level]}"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="349" font-size="21" fill="${c.white}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as marbles on a peg board`, '.board rect:hover{fill:#ffe48f}.balls{pointer-events:none}')}
${tube('M900 -20V360Q900 396 864 398L100 416Q60 418 60 450V500', 4, 10)}
<text class="show" x="40" y="62" font-size="50" fill="${c.ink}">${total.toLocaleString('en-US')} contributions</text><text x="42" y="98" font-size="27" fill="${c.ink}">My past year, one marble for every active day</text>
<rect x="38" y="112" width="824" height="250" rx="16" fill="${c.ink}"/><g class="board">${cells.join('')}</g><g class="balls">${balls.join('')}</g>${labels.join('')}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 560, on = Boolean(top?.playing);
  const status = !top ? 'The xylophone is resting' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 17;
  const bars = [c.red, c.blue, c.green, c.white, c.red, c.blue].map((fill, i) => ({ x: 872 - i * 56, y: 150 + i * 44, w: 96 - i * 7, fill }));
  const hop = `M900 -20V40Q900 70 ${bars[0].x} ${bars[0].y - 20}${bars.slice(1).map((b) => `Q${b.x + 32} ${b.y - 108} ${b.x} ${b.y - 20}`).join('')}Q560 330 548 470`;
  const xylo = bars.map(({ x, y, w, fill }, i) => `<path d="M${x} ${y}V516" stroke="${c.wood}" stroke-width="12"/><g transform="translate(${x} ${y}) rotate(-9)"><g${on ? ` class="ring" style="animation-delay:${f(i * 0.36)}s"` : ''}><rect x="${-w / 2}" y="-9" width="${w}" height="20" rx="8" fill="${fill}" stroke="${c.ink}" stroke-width="4"/></g></g>`).join('');
  const pile = [[-30, -28], [0, -30], [30, -28], [-15, -51], [15, -52]].map(([x, y], i) => `<g transform="translate(${548 + x} ${462 + y})">${ball(13, colors[i % 4], i === 3)}</g>`).join('');
  const list = rest.slice(0, 3).map((t, i) => `<text x="42" y="${404 + i * 36}" font-size="25" fill="${c.ink}">${esc(fit(t.title, 17))}<tspan fill="#a3271f"> ${esc(fit(t.artist, 12))}</tspan></text>`).join('');
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.ring{animation:ring 2.160s ease-out infinite}
@keyframes ring{0%{transform:translateY(7px)}14%{transform:translateY(-3px)}24%,100%{transform:none}}`, '<clipPath id="side"><rect width="478" height="560"/></clipPath>')}
<path d="M0 512H960V560H0z" fill="${c.green}"/><path d="M0 512H960" stroke="${c.ink}" stroke-width="6"/>
${xylo}${on ? marbles(hop, 4, 8.64, 13) : ''}${pile}<path d="M494 446H602L590 514H506z" fill="${c.red}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M486 440H610V458H486z" fill="${c.white}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/>
<path d="M881 0H919V46H881z" fill="${c.ink}"/><path d="M885.500 0H914.500V46H885.500z" fill="${c.white}"/><rect x="872" y="42" width="56" height="16" rx="6" fill="${c.blue}" stroke="${c.ink}" stroke-width="4"/>
<g clip-path="url(#side)"><rect x="42" y="36" width="168" height="168" rx="20" fill="${c.ink}"/>${art ? `<svg x="51" y="45" width="150" height="150"><image href="${art}" width="150" height="150" preserveAspectRatio="xMidYMid slice"/></svg>` : `<rect x="51" y="45" width="150" height="150" rx="12" fill="${c.sky}"/><g transform="translate(126 120) scale(4)">${ball(12, c.red, true)}</g>`}
<text x="232" y="${top && !on ? 110 : 130}" font-size="30" fill="${c.ink}">${top && !on ? `Played<tspan x="232" dy="36">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Resting'}</text>
<text class="show" x="40" y="266" font-size="${long ? 33 : 44}" fill="${c.ink}">${esc(fit(title, long ? 23 : 17))}</text><text x="42" y="308" font-size="29" fill="#a3271f">${esc(top ? fit(top.artist, 27) : 'More marbles are on the way')}</text>${list ? `<text x="42" y="366" font-size="25" fill="${c.blue}">Before that</text>${list}` : ''}</g></svg>`;
}
