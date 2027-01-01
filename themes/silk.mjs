import { ago, counted, esc, f, face, fallback, fit, pretty, width } from '../lib/svg.mjs';

// The whole page is one silk sari coming off the loom. scripts/pictures/silk.mjs weaves the loom, the motifs and the
// mangoes; here are the two parts that change: header() is the checked cloth of the past year, and music() is the peacock.
export const c = { pink: '#b8145a', deep: '#970f49', purple: '#2c1458', gold: '#f6bd3f', cream: '#fff1d2', green: '#1f9d5b', teal: '#1cb0b0', red: '#ee3e38' };

// Shapes are tested one thread at a time, so every curve comes out stepped, as it does in woven cloth.
export const ell = (cx, cy, rx, ry, color) => [(x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, color];
export const poly = (pts, color) => [(x, y) => {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [p, q] = pts[j]; if (b > y !== q > y && x < ((p - a) * (y - b)) / (q - b) + a) inside = !inside; }
  return inside;
}, color];
export function weave(shapes, cols, rows, cell, sym) {
  const paths = {};
  for (let r = 0; r < rows; r++) {
    let start = 0, was;
    for (let i = 0; i <= cols; i++) {
      const x = i + 0.5, y = r + 0.5, color = i < cols ? shapes.findLast(([hit]) => hit(x, y) || (sym && hit(cols - x, y)))?.[1] : undefined;
      if (color === was) continue;
      if (was) paths[was] = `${paths[was] ?? ''}M${start * cell} ${r * cell}h${(i - start) * cell}v${cell}h-${(i - start) * cell}z`;
      start = i; was = color;
    }
  }
  return Object.entries(paths).map(([color, d]) => `<path d="${d}" fill="${color}"/>`).join('');
}

// Slice heights are multiples of 40, so the temple border runs on from one slice to the next.
export const open = (h, title, extra = '', defs = '', w = 960, ground = c.pink) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Show', 'yatra-one')}${face('Body', 'mukta')}text{font-family:Body,${fallback};font-weight:700}.show{font-family:Show,Body,${fallback};font-weight:400}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><pattern id="thread" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0H8V2H0z" fill="#000" opacity=".1"/><path d="M0 0H2V8H0z" fill="#fff" opacity=".05"/></pattern><pattern id="edge" width="84" height="40" patternUnits="userSpaceOnUse"><rect width="52" height="40" fill="${c.purple}"/><path d="M0 0H8V40H0zM44 0H52V40H44z" fill="${c.gold}"/><path d="M24 8H32V12H36V16H40V24H36V28H32V32H24V28H20V24H16V16H20V12H24z" fill="${c.gold}"/><path d="M26 16H30V24H26z" fill="${c.red}"/><path d="M52 0H56V4H62V8H68V12H74V16H80V24H74V28H68V32H62V36H56V40H52z" fill="${c.purple}"/><path d="M52 14H60V18H66V22H60V26H52z" fill="${c.gold}"/></pattern>${defs}</defs><rect width="${w}" height="${h}" fill="${ground}"/>`;
export const edges = (h, y = 0) => `<rect y="${y}" width="84" height="${h - y}" fill="url(#edge)"/><g transform="translate(960 0) scale(-1 1)"><rect y="${y}" width="84" height="${h - y}" fill="url(#edge)"/></g>`;
export const band = (y, from = 84, to = 876) => `<path d="M${from} ${y}H${to}V${y + 20}H${from}z" fill="${c.gold}"/><path d="M${from + 4} ${y + 10}H${to - 4}" stroke="${c.red}" stroke-width="8" stroke-dasharray="8 8"/>`;
export const threads = (w, h) => `<rect width="${w}" height="${h}" fill="url(#thread)" pointer-events="none"/>`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 440;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 742 / weeks.length, row = 30;
  let last = -9;
  const cells = [], knots = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 109 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 142 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, s = [0, 4.4, 5.8, 7][level];
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${(i + weekday) % 2 ? '#3a1c70' : c.purple}"><title>${counted(n, date)}</title></rect>`);
      if (level) knots.push(`<path d="M${f(x + step / 2)} ${f(y + 15 - s * 1.9)}l${s} ${f(s * 1.9)}-${s} ${f(s * 1.9)}-${s}-${f(s * 1.9)}z" fill="${[0, c.pink, c.teal, c.gold][level]}"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="384" font-size="23" fill="${c.cream}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions woven as diamonds in a checked cloth`, '.board rect:hover{fill:#7b4fc0}.knots{pointer-events:none}')}${edges(H)}
<text class="show" x="106" y="66" font-size="52" fill="${c.gold}">${total.toLocaleString('en-US')} contributions</text><text x="108" y="106" font-size="28" fill="${c.cream}">My past year, a diamond for every active day</text>
<path d="M97 130H863V396H97z" fill="${c.gold}"/><path d="M103 136H857V390H103z" fill="${c.purple}"/><g class="board">${cells.join('')}</g><g class="knots">${knots.join('')}</g>${labels.join('')}${band(420)}${threads(960, H)}</svg>`;
}

// The peacock faces us with its tail open. The eyes of the tail are three groups, so they can light up in turn.
const cx = 22, cy = 35, spots = [[30, 9], [22, 7], [14, 5]].map(([r, n]) => Array.from({ length: n }, (_, i) => { const a = Math.PI * (0.98 - (0.96 * (i + 0.5)) / n); return [cx + Math.cos(a) * r * 0.66, cy - Math.sin(a) * r]; }));
const hem = (x, y) => y < 41 - Math.abs(x - cx) * 0.24 + Math.abs(Math.sin(x * 0.72)) * 1.6;
const fan = weave([[(x, y) => Math.hypot((x - cx) / 0.66, y - cy) < 35 && hem(x, y), c.green], [(x, y) => hem(x, y) && Math.hypot((x - cx) / 0.66, y - cy) < 34 && Math.abs(Math.sin(Math.atan2(cy + 3 - y, x - cx) * 14)) < 0.22, '#157a45']], 44, 46, 9);
const eyes = spots.map((ring) => weave(ring.flatMap(([x, y]) => [ell(x, y, 2.4, 2.7, c.gold), ell(x, y, 1.5, 1.7, c.teal), ell(x, y + 0.4, 0.75, 0.9, c.purple)]), 44, 46, 9));
const bird = weave([ell(22, 36, 5, 8, c.teal), poly([[19, 34], [20, 20], [24, 20], [25, 34]], c.teal), ell(22, 19, 3.4, 3.2, c.teal), ell(20.4, 18.5, 0.8, 0.8, c.cream), ell(23.6, 18.5, 0.8, 0.8, c.cream), poly([[21, 20], [23, 20], [22, 23.2]], c.gold), poly([[21.4, 12], [22.6, 12], [22.6, 17], [21.4, 17]], c.gold), poly([[18, 12.5], [19.4, 12.5], [21.8, 16.5], [20.8, 17]], c.gold), poly([[26, 12.5], [24.6, 12.5], [22.2, 16.5], [23.2, 17]], c.gold), ell(22, 37, 2.6, 5, c.gold), ell(22, 37, 1.4, 3.4, c.red), poly([[18, 43], [20, 43], [20, 46], [17, 46]], c.gold), poly([[24, 43], [26, 43], [27, 46], [24, 46]], c.gold)], 44, 46, 9);

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 600, on = Boolean(top?.playing);
  const status = !top ? 'The peacock is resting' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 16;
  const list = rest.slice(0, 3).map((t, i) => `<text x="500" y="${396 + i * 34}" font-size="25" fill="${c.cream}">${esc(fit(t.title, 16))}<tspan fill="${c.gold}"> ${esc(fit(t.artist, 11))}</tspan></text>`).join('');
  const tassels = Array.from({ length: 24 }, (_, i) => `<g${on ? ' class="tassel"' : ''} style="transform-origin:${20 + i * 40}px 520px;animation-delay:-${f((i % 6) * 0.3)}s"><path d="M${8 + i * 40} 520L${20 + i * 40} 540 ${32 + i * 40} 520" fill="none" stroke="${c.gold}" stroke-width="4"/><circle cx="${20 + i * 40}" cy="543" r="7" fill="${c.red}"/><path d="M${15 + i * 40} 549H${25 + i * 40}L${29 + i * 40} 588H${11 + i * 40}z" fill="${i % 2 ? c.gold : c.pink}"/></g>`).join('');
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.dance{transform-origin:198px 414px;animation:dance 1.600s ease-in-out infinite alternate}
@keyframes dance{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.nod{animation:nod .8s ease-in-out infinite alternate}
@keyframes nod{from{transform:none}to{transform:translateY(7px)}}
.eyes{animation:eyes 1.800s ease-in-out infinite}
@keyframes eyes{0%,60%,100%{opacity:1}30%{opacity:.25}}
.tassel{animation:tassel 1.200s ease-in-out infinite alternate}
@keyframes tassel{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}`, '<clipPath id="side"><rect x="490" width="382" height="600"/></clipPath>', 960, '#1b0c38')}
<rect width="960" height="520" fill="${c.purple}"/>${edges(520)}${band(0)}${band(500, 0, 960)}
<g transform="translate(88 54)"><g${on ? ' class="dance"' : ''}>${fan}${eyes.map((e, i) => `<g${on ? ` class="eyes" style="animation-delay:-${i * 0.6}s"` : ''}>${e}</g>`).join('')}</g><g${on ? ' class="nod"' : ''}>${bird}</g></g>${tassels}
<g clip-path="url(#side)"><rect x="500" y="48" width="148" height="148" fill="${c.gold}"/>${art ? `<svg x="506" y="54" width="136" height="136"><image href="${art}" width="136" height="136" preserveAspectRatio="xMidYMid slice"/></svg>` : `<rect x="506" y="54" width="136" height="136" fill="${c.pink}"/><path d="M574 68L624 122 574 176 524 122z" fill="${c.gold}"/><path d="M574 92L602 122 574 152 546 122z" fill="${c.red}"/>`}
<text x="668" y="${top && !on ? 118 : 134}" font-size="30" fill="${c.gold}">${top && !on ? `Played<tspan x="668" dy="36">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Resting'}</text>
<text class="show" x="498" y="256" font-size="${long ? 34 : 44}" fill="${c.cream}">${esc(fit(title, long ? 23 : 16))}</text><text x="500" y="300" font-size="29" fill="${c.gold}">${esc(top ? fit(top.artist, 25) : 'It dances when a song is on')}</text>${list ? `<text x="500" y="356" font-size="25" fill="#7fe3df">Before that</text>${list}` : ''}</g>${threads(960, 520)}</svg>`;
}
