import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// The whole page is one very tall giraffe. scripts/pictures/tall.mjs draws the head, the neck with its helpers and the
// washing line; here are the two parts that change: header() is the body, whose patches are the past year, and music()
// is the feet, which tap along.
export const c = { ink: '#2b2145', coat: '#f4b04a', shade: '#dd9233', patch: '#a4481f', cream: '#fff6e2', red: '#e4484f', leaf: '#2f8f5b', teal: '#2a9aa5', plum: '#7a4a9c', wood: '#b9774a' };

const ends = [[0xb5, 0xe1, 0xf4], [0xff, 0xdf, 0xae]], TALL = 4900;
const sky = (y) => `rgb(${ends[0].map((v, i) => Math.round(v + (ends[1][i] - v) * (y / TALL))).join(' ')})`;
// y is how far down the page a slice starts, so the sky fades evenly from the head to the feet.
export const open = (h, y, title, extra = '', defs = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Show', 'grandstander')}${face('Body', 'dosis')}text{font-family:Body,${fallback};font-weight:800}.show{font-family:Show,Body,${fallback};font-weight:900}
.blink{animation:blink 5s infinite}
@keyframes blink{0%,93%,100%{transform:none}96%{transform:scaleY(.1)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky(y)}"/><stop offset="1" stop-color="${sky(y + h)}"/></linearGradient>${defs}</defs><rect width="${w}" height="${h}" fill="url(#sky)"/>`;
export const cloud = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-70 20A26 26 0 0 1-60-30 40 40 0 0 1 14-44 32 32 0 0 1 64-16 20 20 0 0 1 66 20z" fill="#fff" opacity=".7"/>`;

// Patches laid like loose bricks over a shape. at(u, v) turns a place in the unit square into a place on the coat.
export const patches = (at, cols, rows, seed = 0) => {
  let d = '';
  for (let r = 0; r < rows; r++) for (let i = -1; i < cols; i++) {
    const a = Math.max(0.06, (i + (r % 2) / 2 + 0.1) / cols), b = Math.min(0.94, (i + (r % 2) / 2 + 0.9) / cols);
    if (b - a < 0.12) continue;
    const j = (k) => (noise(seed + r * 7.3 + i * 3.1 + k) - 0.5) * 0.16;
    d += 'M' + [[a, 0.14], [(a + b) / 2, 0.06], [b, 0.16], [b, 0.84], [(a + b) / 2, 0.94], [a, 0.86]].map(([u, v], k) => at(Math.min(0.95, Math.max(0.05, u + j(k) * 0.5)), (r + Math.min(0.94, Math.max(0.06, v + j(k + 9)))) / rows).map(f).join(' ')).join('L') + 'z';
  }
  return `<path d="${d}" fill="${c.patch}" stroke="${c.patch}" stroke-width="7" stroke-linejoin="round"/>`;
};
const mane = (d) => `<path d="${d}" fill="none" stroke="${c.ink}" stroke-width="24" stroke-linecap="round" stroke-dasharray=".1 20"/>`;
export const neck = (h, seed) => `${mane(`M424 10V${h}`)}<path d="M424 0H536V${h}H424z" fill="${c.coat}"/><path d="M514 0H536V${h}H514z" fill="${c.shade}"/>${patches((u, v) => [424 + u * 112, v * h], 2, Math.round(h / 62), seed)}`;
export { mane };

const socks = (x) => `<path d="M${x} 0H${x + 44}V430H${x}z" fill="${c.coat}"/><path d="M${x + 32} 0H${x + 44}V430H${x + 32}z" fill="${c.shade}"/>`;
export const legs = [58, 180, 736, 858];

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 680;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 774 / weeks.length, row = 34;
  let last = -9;
  const cells = [], spots = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 93 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 312 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, s = [2, 4.8, 5.8, 6.6][level], k = i * 7 + weekday, j = (q) => (noise(k + q) - 0.5) * 2.6;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${c.coat}"><title>${counted(n, date)}</title></rect>`);
      const mx = x + step / 2, my = y + row / 2, t = s * 2.1;
      spots.push(level ? `<path d="M${f(mx - s)} ${f(my - t + j(1))}L${f(mx + j(2))} ${f(my - t - 1)} ${f(mx + s)} ${f(my - t + 3 + j(3))} ${f(mx + s)} ${f(my + t + j(4))} ${f(mx + j(5))} ${f(my + t + 1)} ${f(mx - s)} ${f(my + t - 3 + j(6))}z" fill="${['', '#cf7a2e', c.patch, '#5c1d1a'][level]}"/>` : `<circle cx="${f(mx)}" cy="${my}" r="2.200" fill="${c.shade}"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="580" font-size="25" fill="${c.ink}">${pretty(day, { month: 'short' })}</text>`); }
  });
  const left = (v) => [424 + 216 * v ** 2.2, v * 290], right = (v) => [536 + 350 * v ** 1.5, v * 330];
  const at = (u, v) => { const [a, y] = left(v * 0.99), [b] = right(y / 330); return [a + (b - a) * u, y]; };
  const side = (fn) => Array.from({ length: 21 }, (_, i) => fn(i / 20).map(f).join(' '));
  return `${open(H, 3400, `Sibi Krishnamoorthy's past year: ${total} contributions as the patches on a giraffe`, `.tail{transform-origin:66px 300px;animation:tail 2.400s ease-in-out infinite alternate}
@keyframes tail{from{transform:rotate(3deg)}to{transform:rotate(-7deg)}}
.hide rect:hover{fill:#ffd98a}.spots{pointer-events:none}`)}
<g class="tail"><path d="M70 300Q14 350 30 470" fill="none" stroke="${c.coat}" stroke-width="15" stroke-linecap="round"/><path d="M30 455Q4 510 22 548 44 536 48 500 48 474 30 455z" fill="${c.ink}"/></g>${mane(`M${side(left).join('L')}`)}
<path d="M58 600V380Q58 282 160 282H800Q902 282 902 380V${H}H858V628Q858 612 842 612H796Q780 612 780 628V${H}H736V628Q736 612 720 612H240Q224 612 224 628V${H}H180V628Q180 612 164 612H118Q102 612 102 628V${H}H58z" fill="${c.coat}"/><path d="M${side(left).join('L')}L${side(right).reverse().join('L')}z" fill="${c.coat}"/><path d="M${side((v) => right(v * 0.7)).join('L')}L${side((v) => { const [x, y] = right(v * 0.7); return [x - 22 * (1 - v), y]; }).reverse().join('L')}z" fill="${c.shade}"/>${legs.map((x) => `<path d="M${x + 32} 640L${x + 44} 618V${H}H${x + 32}z" fill="${c.shade}"/>`).join('')}${patches(at, 2, 5, 31)}
<g class="hide">${cells.join('')}</g><g class="spots">${spots.join('')}</g>${labels.join('')}<path d="M118 612H842" stroke="${c.shade}" stroke-width="8"/>
<g fill="${c.ink}"><text class="show" x="32" y="92" font-size="88">${total.toLocaleString('en-US')}</text><text class="show" x="34" y="142" font-size="46">contributions</text><text x="36" y="194" font-size="31">My past year, with a</text><text x="36" y="230" font-size="31">patch for every active day</text></g></svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 560, on = Boolean(top?.playing);
  const status = !top ? 'The feet are resting' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 17;
  const shoe = (x, i) => `<g${on ? ` class="tap" style="transform-origin:${x}px 462px;animation-delay:-${[0, 0.5, 0.25, 0.75][i]}s"` : ''}><path d="M${x - 6} 404H${x + 50}V424Q${x + 84} 430 ${x + 84} 462H${x - 6}z" fill="${i % 2 ? c.teal : c.red}"/><path d="M${x - 8} 456H${x + 86}V470H${x - 8}z" fill="${c.cream}"/><path d="M${x + 24} 420l14 6M${x + 30} 410l14 6" stroke="${c.cream}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 9} 394H${x + 53}V410H${x - 9}z" fill="${c.cream}"/></g>`;
  const chick = (x, fill, i) => `<g transform="translate(${x} 524)"><g${on ? ` class="hop" style="animation-delay:-${i * 0.2}s"` : ''}><path d="M-5 0V-10M6 0V-10" stroke="${c.ink}" stroke-width="3"/><ellipse cy="-26" rx="20" ry="19" fill="${fill}"/><path d="M16-32L30-27 16-22z" fill="${c.red}"/><circle cx="8" cy="-32" r="3" fill="${c.ink}"/></g></g>`;
  const list = rest.slice(0, 3).map((t, i) => `<text x="268" y="${354 + i * 36}" font-size="28" fill="${c.ink}">${esc(fit(t.title, 20))}<tspan fill="#9c3a1b"> ${esc(fit(t.artist, 14))}</tspan></text>`).join('');
  return `${open(H, 4320, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.tap{animation:tap 1s ease-in-out infinite}
@keyframes tap{0%,55%,100%{transform:none}30%{transform:rotate(-15deg)}}
.hop{animation:hop .5s ease-in-out infinite alternate}
@keyframes hop{from{transform:none}to{transform:translateY(-13px)}}`, '<clipPath id="side"><rect x="258" width="466" height="560"/></clipPath>')}
<path d="M0 452Q240 430 480 448T960 446V${H}H0z" fill="${c.leaf}"/><path d="M0 500Q260 480 520 500T960 494V${H}H0z" fill="#247549"/>${Array.from({ length: 30 }, (_, i) => `<path d="M${f(noise(i + 3) * 950)} ${f(478 + noise(i + 8) * 70)}l-5-14M${f(noise(i + 3) * 950)} ${f(478 + noise(i + 8) * 70)}l5-16" stroke="#5db56f" stroke-width="3.500" stroke-linecap="round"/>`).join('')}
${legs.map((x, i) => socks(x) + shoe(x, i)).join('')}${chick(330, c.coat, 0)}${chick(420, c.cream, 1)}${chick(590, c.coat, 2)}
<g clip-path="url(#side)"><rect x="268" y="28" width="150" height="150" rx="20" fill="${c.cream}"/>${art ? `<svg x="277" y="37" width="132" height="132"><image href="${art}" width="132" height="132" preserveAspectRatio="xMidYMid slice"/></svg>` : `<rect x="277" y="37" width="132" height="132" rx="13" fill="${c.red}"/><g transform="translate(320 128)" fill="${c.cream}"><circle r="14"/><circle cx="48" cy="-10" r="14"/><path d="M6 0V-58L62-70V-10H54V-50L14-41V0z"/></g>`}
<text x="440" y="${top && !on ? 94 : 112}" font-size="34" fill="#9c3a1b">${top && !on ? `Played<tspan x="440" dy="38">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Resting'}</text>
<text class="show" x="266" y="230" font-size="${long ? 34 : 46}" fill="${c.ink}">${esc(fit(title, long ? 24 : 17))}</text><text x="268" y="270" font-size="32" fill="${c.ink}">${esc(top ? fit(top.artist, 30) : 'They tap when a song is on')}</text>${list ? `<text x="268" y="318" font-size="27" fill="#9c3a1b">Before that</text>${list}` : ''}</g></svg>`;
}
