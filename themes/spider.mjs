import { ago, counted, esc, f, face, fallback, fit, pretty, width } from '../lib/svg.mjs';

// The whole page is one comic. scripts/pictures/spider.mjs draws the cover, a hero for each project and the stickers;
// here are the two parts that change: header() is the past year in halftone dots, and music() is Miles with his
// headphones on. The heroes are my own fan art of characters owned by Marvel.
export const c = { ink: '#14101f', paper: '#fff7e8', red: '#e5243f', blue: '#1f4fd1', yellow: '#ffd23f', cyan: '#1fd0e0', pink: '#ff4fa3', purple: '#3b1d6e' };

const dots = (id, color, gap, r) => `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><circle cx="${gap / 2}" cy="${gap / 2}" r="${r}" fill="${color}"/></pattern>`;
export const open = (h, title, bg, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Bang', 'bangers')}${face('Comic', 'comic')}text{font-family:Comic,${fallback};font-weight:700}.bang{font-family:Bang,Comic,${fallback};font-weight:400;letter-spacing:1px}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs>${dots('dot', '#000', 16, 3)}</defs><rect width="${w}" height="${h}" fill="${bg}"/><rect width="${w}" height="${h}" fill="url(#dot)" opacity=".16"/>`;
// The white borders of the comic page: two sides and a gutter at the foot.
export const gutter = (h) => `<path d="M0 0H12V${h}H0zM948 0H960V${h}H948zM0 ${h - 12}H960V${h}H0z" fill="${c.paper}"/>`;
export const caption = (x, y, w, h, fill = c.paper) => `<path d="M${x + 10} ${y + 10}h${w}v${h}h-${w}z" fill="${c.ink}"/><path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${fill}" stroke="${c.ink}" stroke-width="5"/>`;
export const web = (x, y, radius, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn})" fill="none" stroke="${c.paper}" stroke-width="2.500" opacity=".55">${[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (i / 6) * Math.PI / 2; return `<path d="M0 0L${f(Math.cos(a) * radius)} ${f(Math.sin(a) * radius)}"/>`; }).join('')}${[0.28, 0.46, 0.64, 0.82, 1].map((k) => `<path d="M${Array.from({ length: 7 }, (_, i) => { const a = (i / 6) * Math.PI / 2, x2 = f(Math.cos(a) * radius * k), y2 = f(Math.sin(a) * radius * k); return i ? `Q${f(Math.cos(a - 0.13) * radius * k * 0.88)} ${f(Math.sin(a - 0.13) * radius * k * 0.88)} ${x2} ${y2}` : `${x2} ${y2}`; }).join('')}"/>`).join('')}</g>`;

// A masked head, centred on 0,0, about 100 wide and 126 tall. Webbing fans out from the bridge of the nose.
const SKULL = 'M0-62C36-62 53-36 51-6C49 28 24 54 0 65C-24 54-49 28-51-6C-53-36-36-62 0-62z';
const webbing = (cx, cy, reach, color, w = 1.8) => {
  const spokes = 14, at = (i, k) => { const a = (i / spokes) * Math.PI * 2 - Math.PI / 2; return `${f(cx + Math.cos(a) * reach * k)} ${f(cy + Math.sin(a) * reach * k)}`; };
  return `<g fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round">${Array.from({ length: spokes }, (_, i) => `<path d="M${cx} ${cy}L${at(i, 1)}"/>`).join('')}${[0.14, 0.27, 0.42, 0.59, 0.79, 1].map((k) => `<path d="M${at(0, k)}${Array.from({ length: spokes }, (_, i) => `Q${at(i + 0.5, k * 0.84)} ${at(i + 1, k)}`).join('')}"/>`).join('')}</g>`;
};
const lens = (side, rim) => `<g transform="scale(${side} 1)"><path d="M6 2C12-10 28-22 46-24C50-2 44 20 26 24C14 26 7 16 6 2z" fill="${rim}" stroke="${c.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M13 3C18-6 29-14 40-16C42-1 37 13 26 16C18 17 14 11 13 3z" fill="#fff"/><path d="M18 9C24 13 32 10 37 0C37 10 31 15 25 15C21 15 19 12 18 9z" fill="#cfe4f2"/></g>`;
export const head = (mask, rim = c.ink, web = c.ink) => `<clipPath id="skull"><path d="${SKULL}"/></clipPath><path d="${SKULL}" fill="${mask}" stroke="${c.ink}" stroke-width="7"/><g clip-path="url(#skull)">${web ? webbing(0, 0, 78, web) : ''}<path d="M18-62C44-52 55-30 51-6C49 28 24 54 0 65C20 42 34 16 34-8C34-30 28-48 18-62z" fill="#000" opacity=".24"/><path d="M-38-34C-32-48-20-55-8-57" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/></g>${lens(1, rim)}${lens(-1, rim)}`;

// A limb is a smooth shape through points [x, y, width], so muscles swell and joints pinch.
const along = (pts, per = 10) => {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]];
    for (let s = 0; s < per || (i === pts.length - 2 && s === per); s++) {
      const t = s / per, t2 = t * t, t3 = t2 * t;
      out.push([0, 1, 2].map((k) => 0.5 * (2 * p[1][k] + (p[2][k] - p[0][k]) * t + (2 * p[0][k] - 5 * p[1][k] + 4 * p[2][k] - p[3][k]) * t2 + (3 * p[1][k] - p[0][k] - 3 * p[2][k] + p[3][k]) * t3)));
    }
  }
  return out;
};
const side = (line, i, k) => { const [x, y, w] = line[i], a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return `${f(x - (dy / l) * w * k)} ${f(y + (dx / l) * w * k)}`; };
const band = (line, from, to, k1, k2) => { const ids = Array.from({ length: to - from + 1 }, (_, i) => from + i); return `M${ids.map((i) => side(line, i, k1)).join('L')}L${ids.reverse().map((i) => side(line, i, k2)).join('L')}z`; };
function limb(pts, color, web, from = 0, to = 1) {
  const line = along(pts), a = Math.round((line.length - 1) * from), b = Math.round((line.length - 1) * to), cap = (i) => `<circle cx="${f(line[i][0])}" cy="${f(line[i][1])}" r="${f(line[i][2] / 2)}"/>`;
  const rings = web ? Array.from({ length: Math.floor((b - a) / 3) }, (_, n) => { const i = a + 2 + n * 3; return i < b ? `M${side(line, i, 0.5)}Q${f(line[i + 1][0])} ${f(line[i + 1][1])} ${side(line, i, -0.5)}` : ''; }).join('') : '';
  return `<g fill="${c.ink}" stroke="${c.ink}" stroke-width="9" stroke-linejoin="round"><path d="${band(line, a, b, 0.5, -0.5)}"/>${cap(a)}${cap(b)}</g><g fill="${color}"><path d="${band(line, a, b, 0.5, -0.5)}"/>${cap(a)}${cap(b)}</g>${web ? `<path d="${rings}M${Array.from({ length: b - a + 1 }, (_, n) => side(line, a + n, 0)).join('L')}" fill="none" stroke="${web}" stroke-width="1.800"/>` : ''}<path d="${band(line, a, b, -0.16, -0.5)}" fill="#000" opacity=".22"/><path d="M${Array.from({ length: Math.max(2, b - a - 5) }, (_, n) => side(line, a + 3 + n, 0.3)).join('L')}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3"/>`;
}
// An arm shares the torso's outline: `under` goes behind the torso and `over` on top, with no line across the shoulder.
function arm(pts, color, web) {
  const line = along(pts), end = line.length - 1, out = Math.round(end * 0.3);
  const shape = `<path d="${band(line, 0, end, 0.5, -0.5)}"/>${[0, end].map((i) => `<circle cx="${f(line[i][0])}" cy="${f(line[i][1])}" r="${f(line[i][2] / 2)}"/>`).join('')}`;
  const path = (from, to, k) => `M${Array.from({ length: to - from + 1 }, (_, n) => side(line, from + n, k)).join('L')}`;
  const rings = web ? Array.from({ length: Math.floor((end - out) / 3) }, (_, n) => { const i = out + 1 + n * 3; return `M${side(line, i, 0.5)}Q${f(line[i + 1][0])} ${f(line[i + 1][1])} ${side(line, i, -0.5)}`; }).join('') + path(out, end, 0) : '';
  return {
    under: `<g fill="${c.ink}" stroke="${c.ink}" stroke-width="9" stroke-linejoin="round">${shape}</g>`,
    over: `<g fill="${color}">${shape}</g>${web ? `<path d="${rings}" fill="none" stroke="${web}" stroke-width="1.800"/>` : ''}<path d="${band(line, out, end, -0.18, -0.5)}" fill="#000" opacity=".22"/><path d="${path(out, end, 0.5)}${path(out, end, -0.5)}" fill="none" stroke="${c.ink}" stroke-width="4.500" stroke-linecap="round"/><path d="${path(out + 2, end - 4, 0.28)}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3"/>`,
  };
}
const fist = (x, y, turn, color) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M-15-9C-12-18 10-19 15-10L16 8C12 18-9 19-15 10z" fill="${color}" stroke="${c.ink}" stroke-width="4.500" stroke-linejoin="round"/><path d="M-14-2H4M-14 5H4M5-14C12-6 12 5 5 12" fill="none" stroke="${c.ink}" stroke-width="2.500" stroke-linecap="round"/></g>`;
const spider = (y, color, s = 1) => `<g transform="translate(0 ${y}) scale(${s})" fill="${color}" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><ellipse cy="-6" rx="6" ry="9" stroke="none"/><ellipse cy="10" rx="8" ry="13" stroke="none"/><path d="M-4-6L-18-14-22-30M4-6L18-14 22-30M-5 0L-24-2-33-16M5 0L24-2 33-16M-5 6L-24 12-31 30M5 6L24 12 31 30M-4 12L-14 26-16 42M4 12L14 26 16 42" fill="none"/></g>`;

// A hero hanging head down, feet and hands on the web. x is centred on the thread; the head is centred at y = 345.
export function hanging({ chest, flank = chest, legs = flank, boots = chest, gloves = chest, mask = chest, web = c.ink, rim = c.ink, emblem = c.ink, extra = '', headExtra = '' }) {
  const torso = 'M-30 176C-14 166 14 166 30 176C28 204 34 222 52 246C66 262 66 286 52 298C32 308 18 304 0 306C-18 304-32 308-52 298C-66 286-66 262-52 246C-34 222-28 204-30 176z';
  const leg = (s) => [[14 * s, 192, 42], [62 * s, 160, 44], [106 * s, 110, 28], [68 * s, 96, 32], [12 * s, 72, 17]];
  const arms = [[[-24, 270, 40], [-62, 270, 40], [-86, 222, 22], [-52, 198, 28], [-10, 166, 16]], [[24, 270, 40], [68, 280, 38], [114, 268, 22], [128, 236, 27], [142, 204, 16]]].map((pts) => arm(pts, chest, web));
  return `<path d="M0-420V150" stroke="${c.ink}" stroke-width="8"/><path d="M0-420V150" stroke="#fff" stroke-width="4"/>${[1, -1].map((s) => limb(leg(s), legs, legs === boots ? web : null) + limb(leg(s), boots, web, 0.58, 1)).join('')}${[1, -1].map((s) => `<g transform="scale(${s} 1)"><path d="M3 44C18 42 26 54 24 70L20 84C14 92 0 90-1 80z" fill="${boots}" stroke="${c.ink}" stroke-width="4.500" stroke-linejoin="round"/></g>`).join('')}
${arms.map((a) => a.under).join('')}<clipPath id="torso"><path d="${torso}"/></clipPath><path d="${torso}" fill="${chest}" stroke="${c.ink}" stroke-width="8" stroke-linejoin="round"/><g clip-path="url(#torso)">${web ? webbing(0, 258, 104, web) : ''}<path d="M-70 158H-30C-24 200-30 236-48 272L-70 300zM70 158H30C24 200 30 236 48 272L70 300z" fill="${flank}" stroke="${c.ink}" stroke-width="3"/><path d="M22 160C20 210 44 240 40 310H80V160z" fill="#000" opacity=".22"/><path d="M-34 262Q-16 246 0 262Q16 246 34 262" fill="none" stroke="#000" stroke-width="3" opacity=".3"/></g>${spider(244, emblem, 0.95)}${extra}
${arms.map((a) => a.over).join('')}<clipPath id="yoke"><path d="M-70 268H70V320H-70z"/></clipPath><g clip-path="url(#torso)"><g clip-path="url(#yoke)">${web ? webbing(0, 258, 104, web) : ''}</g></g>${fist(-4, 154, 52, gloves)}<path d="M150 188L330-60M150 188L262-70" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M186 138L178 128M218 94L208 86M190 120L200 108" stroke="#fff" stroke-width="3"/><g transform="translate(146 194) rotate(-58)"><path d="M-14-10C-6-18 8-16 12-8L34-16C40-14 39-8 34-7L16 0 34 6C40 8 38 15 32 14L8 10C-2 16-14 12-16 4z" fill="${gloves}" stroke="${c.ink}" stroke-width="4.500" stroke-linejoin="round"/><path d="M-8 0H8" stroke="${c.ink}" stroke-width="2.500"/></g>
<g transform="translate(0 345) rotate(180)">${head(mask, rim, web)}${headExtra}</g>`;
}

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], marks = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 148 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = f(x + step / 2), my = y + row / 2;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${c.paper}"><title>${counted(n, date)}</title></rect>`);
      marks.push(`<circle cx="${mx}" cy="${my}" r="${[2, 4.5, 7, 10][level]}" fill="${['#c9bda8', c.blue, c.pink, c.red][level]}"${level === 3 ? ` stroke="${c.ink}" stroke-width="2.500"` : ''}/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="418" font-size="24" fill="${c.ink}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as halftone dots`, c.cyan, '.board rect:hover{fill:#ffd23f}.marks{pointer-events:none}')}${web(948, 0, 190, 90)}${caption(28, 20, 894, 420)}
<text class="bang" x="56" y="90" font-size="66" fill="${c.red}">${total.toLocaleString('en-US')} contributions!</text><text x="58" y="124" font-size="28" fill="${c.ink}">My past year. The big red dots are my busiest days.</text>
<g class="board">${cells.join('')}</g><g class="marks">${marks.join('')}</g>${labels.join('')}${gutter(H)}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'Headphones off' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 17;
  const list = rest.slice(0, 3).map((t, i) => `<text x="492" y="${440 + i * 38}" font-size="27" fill="${c.ink}">${esc(fit(t.title, 16))}<tspan fill="${c.red}"> ${esc(fit(t.artist, 10))}</tspan></text>`).join('');
  const wave = (x, dir, i) => `<path class="wave" style="animation-delay:-${i * 0.4}s" d="M${x} ${250}q${dir * 34} 50 0 100" fill="none" stroke="${c.yellow}" stroke-width="12" stroke-linecap="round"/>`;
  const miles = `<g transform="translate(232 300)"><path d="M-130 276Q-128 120-52 108H52Q128 120 130 276z" fill="${c.red}" stroke="${c.ink}" stroke-width="7"/><path d="M-56 108Q0 196 56 108L36 276H-36z" fill="${c.ink}"/><path d="M-36 130L-44 190M36 130L44 190" stroke="${c.paper}" stroke-width="7" stroke-linecap="round"/>
<g${on ? ' class="nod"' : ''}><g transform="scale(2.1)">${head(c.ink, c.red, c.red)}</g><path d="M-112 8C-132-168 132-168 112 8" fill="none" stroke="${c.paper}" stroke-width="20" stroke-linecap="round"/><g stroke="${c.ink}" stroke-width="6" fill="${c.yellow}"><rect x="-140" y="-22" width="46" height="80" rx="18"/><rect x="94" y="-22" width="46" height="80" rx="18"/></g></g></g>`;
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', c.purple, `.nod{animation:nod .5s ease-in-out infinite alternate}
@keyframes nod{from{transform:rotate(-5deg)}to{transform:rotate(5deg) translateY(10px)}}
.wave{animation:wave 1s steps(3) infinite}
@keyframes wave{0%,100%{opacity:0}50%{opacity:1}}`)}
<clipPath id="side"><rect x="480" width="420" height="640"/></clipPath>${web(12, 12, 210)}${on ? [[76, -1, 0], [40, -1, 1], [388, 1, 0], [424, 1, 1]].map(([x, d, i]) => wave(x, d, i)).join('') : ''}${miles}
${caption(460, 40, 468, 520)}<g clip-path="url(#side)"><rect x="492" y="70" width="152" height="152" fill="${c.ink}"/>${art ? `<svg x="500" y="78" width="136" height="136"><image href="${art}" width="136" height="136" preserveAspectRatio="xMidYMid slice"/></svg>` : `<g transform="translate(568 146) scale(.95)">${head(c.red)}</g>`}
<text class="bang" x="662" y="${top && !on ? 132 : 158}" font-size="38" fill="${c.red}">${top && !on ? `Played<tspan x="662" dy="40">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now!' : 'Headphones off'}</text>
<text class="bang" x="492" y="290" font-size="${long ? 40 : 54}" fill="${c.ink}">${esc(fit(title, long ? 22 : 17))}</text><text x="492" y="332" font-size="30" fill="${c.red}">${esc(top ? fit(top.artist, 24) : 'Miles is waiting for a song')}</text>${list ? `<text class="bang" x="492" y="396" font-size="30" fill="${c.blue}">Before that</text>${list}` : ''}</g>${gutter(H)}</svg>`;
}
