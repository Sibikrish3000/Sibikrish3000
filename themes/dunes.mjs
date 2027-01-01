import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// A desert under two moons: long dunes, drifting spice and something very large beneath the sand.
// scripts/pictures/dunes.mjs draws the cover, a relic for each project and the waystones; here are the two parts that
// change: header() is the past year as spice in the sand, and music() is a thumper that calls the worm while a song plays.
export const c = { dusk: '#2a1330', rose: '#a8432f', amber: '#e8883a', sun: '#ffd58a', sand: '#c8692c', shade: '#6e2c22', deep: '#2b1016', bone: '#f4e3c1', spice: '#6fe3d2' };

export const open = (h, title, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Body', 'vollkorn')}${face('Big', 'michroma')}text{font-family:Body,${fallback};font-weight:600}.big{font-family:Big,Body,${fallback};font-weight:400}
.drift{animation:drift 9s linear infinite}
@keyframes drift{from{transform:translate(0,0);opacity:0}15%,70%{opacity:1}to{transform:translate(150px,-34px);opacity:0}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.dusk}"/><stop offset=".55" stop-color="${c.rose}"/><stop offset="1" stop-color="${c.amber}"/></linearGradient></defs>`;
export const sky = (w, h) => `<rect width="${w}" height="${h}" fill="url(#sky)"/>`;
// Two moons, the larger one with a few craters.
export const moons = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.sun}"/>${[[-0.35, -0.2, 0.2], [0.3, 0.3, 0.13], [0.15, -0.45, 0.09]].map(([dx, dy, s]) => `<circle cx="${f(x + dx * r)}" cy="${f(y + dy * r)}" r="${f(s * r)}" fill="${c.amber}" opacity=".45"/>`).join('')}<circle cx="${f(x + r * 1.7)}" cy="${f(y - r * 0.55)}" r="${f(r * 0.34)}" fill="${c.bone}"/>`;
// A dune ridge across the picture, with thin wind ripples under its crest.
export const dune = (w, h, y, amp, fill, seed) => {
  const line = (drop) => `M-40 ${y + drop}C${f(w * 0.18)} ${f(y - amp * noise(seed) + drop)} ${f(w * 0.34)} ${f(y + amp * 0.5 + drop)} ${f(w * 0.52)} ${f(y - amp * 0.3 * noise(seed + 1) + drop)}S${f(w * 0.82)} ${f(y - amp + drop)} ${w + 40} ${f(y - amp * 0.2 + drop)}`;
  return `<path d="${line(0)}V${h}H-40z" fill="${fill}"/><path d="${line(0)}" fill="none" stroke="${c.sun}" stroke-width="2" opacity=".5"/><path d="${line(14)}${line(28)}" fill="none" stroke="${c.sun}" stroke-width="1" opacity=".16"/>`;
};
export const spice = (w, y, n, seed) => Array.from({ length: n }, (_, i) => `<g transform="translate(${f(noise(seed + i) * w - 60)} ${f(y + noise(seed + i + 80) * 120)})"><circle class="drift" style="animation-delay:-${f(noise(seed + i + 40) * 9)}s" r="${f(1 + noise(seed + i + 9) * 2)}" fill="${c.sun}"/></g>`).join('');
// A small walker in a long cloak, feet at 0,0.
export const walker = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c.deep}"><circle cy="-62" r="9"/><path d="M-6-54Q-14-34-20 0L-6-3-2-20 4-1 14 0Q10-34 7-54z"/><path class="cloak" d="M-4-52Q-34-44-52-22Q-34-28-14-26z"/><path d="M13-66L19 2" stroke="${c.deep}" stroke-width="3"/></g>`;
// The worm, rising from 0,0: a segmented trunk and a ringed mouth full of teeth.
export const worm = (x, y, s) => {
  const ring = (r, n, len, turn) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + turn, d = 0.09; const p = (ang, rad) => `${f(Math.cos(ang) * rad)} ${f(Math.sin(ang) * rad * 0.82)}`; return `M${p(a - d, r)}L${p(a, r - len)} ${p(a + d, r)}`; }).join('');
  const ribs = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-132 + i * 5} ${-200 + i * 46}Q${-10 + i * 8} ${-150 + i * 46} ${128 + i * 9} ${-214 + i * 46}" fill="none" stroke="${c.deep}" stroke-width="7"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-128-232Q-150-90-104 70H176Q182-130 128-236z" fill="${c.shade}"/>${ribs}<path d="M-118-220Q-136-90-96 60" fill="none" stroke="${c.amber}" stroke-width="5" opacity=".7"/>
<g transform="translate(0 -232) rotate(-8)"><ellipse rx="142" ry="118" fill="${c.sand}"/><ellipse rx="124" ry="101" fill="${c.shade}"/><ellipse rx="104" ry="84" fill="${c.deep}"/><path d="${ring(104, 30, 38, 0)}" fill="${c.bone}"/><path d="${ring(70, 22, 30, 0.14)}" fill="${c.bone}" opacity=".7"/><path d="${ring(42, 14, 20, 0)}" fill="${c.bone}" opacity=".45"/><ellipse rx="20" ry="16" fill="#0d0408"/></g></g>`;
};

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], grains = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 166 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = x + step / 2, my = y + row / 2, r = [0, 6, 10, 15][level];
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${c.deep}"><title>${counted(n, date)}</title></rect>`);
      grains.push(!level ? `<circle cx="${f(mx)}" cy="${my}" r="1.600" fill="#6b3a34"/>` : `<path d="M${f(mx)} ${my - r}L${f(mx + r * 0.6)} ${my} ${f(mx)} ${my + r} ${f(mx - r * 0.6)} ${my}z" fill="${[0, '#b9622f', c.sun, c.spice][level]}"/><path d="M${f(mx)} ${my - r}V${my + r}" stroke="#fff" stroke-width=".8" opacity=".5"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="434" font-size="19" fill="${c.bone}" opacity=".7">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as spice in the sand`, `.board rect:hover{fill:#6e2c22}.grain{pointer-events:none}`)}<rect width="960" height="${H}" fill="${c.deep}"/>
<text class="big" x="56" y="92" font-size="38" fill="${c.sun}">${total.toLocaleString('en-US')} contributions</text><text x="56" y="134" font-size="22" fill="${c.bone}">A grain of spice for every active day. The blue ones are the busiest.</text>
<g class="board">${cells.join('')}</g><g class="grain">${grains.join('')}</g>${labels.join('')}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'The sand is quiet' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="490" y="${436 + i * 38}" font-size="23" fill="${c.bone}">${esc(fit(t.title, 15))}<tspan fill="${c.sun}" opacity=".75"> ${esc(fit(t.artist, 8))}</tspan></text>`).join('');
  const rings = [0, 1, 2].map((i) => `<ellipse class="tremor" style="animation-delay:-${i * 0.5}s" cx="150" cy="508" rx="70" ry="17" fill="none" stroke="${c.sun}" stroke-width="3"/>`).join('');
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.tremor{transform-origin:150px 508px;animation:tremor 1.500s ease-out infinite}
@keyframes tremor{from{transform:scale(.3);opacity:1}to{transform:scale(2);opacity:0}}
.beat{animation:beat .5s ease-in infinite alternate}
@keyframes beat{to{transform:translateY(16px)}}
.rise{animation:rise 3s ease-in-out infinite alternate}
@keyframes rise{from{transform:translateY(18px)}to{transform:translateY(-8px)}}`)}
<clipPath id="cover"><rect x="782" y="92" width="130" height="130" rx="8"/></clipPath><clipPath id="side"><rect x="474" width="450" height="640"/></clipPath>
${sky(960, H)}${moons(120, 110, 52)}${dune(960, H, 400, 60, c.sand, 4)}<g class="${on ? 'rise' : ''}">${worm(334, on ? 470 : 640, 0.72)}</g>${dune(960, H, 500, 34, c.shade, 9)}
${on ? rings : ''}<g class="${on ? 'beat' : ''}"><rect x="138" y="416" width="24" height="16" rx="3" fill="${c.bone}"/><path d="M150 430V476" stroke="${c.bone}" stroke-width="8"/></g><path d="M128 462H172L164 510H136z" fill="${c.deep}" stroke="${c.sun}" stroke-width="3"/>${spice(960, 380, on ? 40 : 10, 21)}
<rect x="466" y="60" width="466" height="520" rx="14" fill="${c.deep}" opacity=".9"/>${art ? `<g clip-path="url(#cover)"><image href="${art}" x="782" y="92" width="130" height="130" preserveAspectRatio="xMidYMid slice"/></g>` : ''}<g clip-path="url(#side)">
<text x="490" y="122" font-size="25" fill="${c.spice}">${top && !on ? `Played ${esc(top.at ? ago(top.at, now) : 'recently')}` : on ? 'Playing now' : 'Silent'}</text>
<text class="big" x="490" y="270" font-size="${long ? 20 : 30}" fill="${c.sun}">${esc(fit(title, long ? 19 : 15))}</text><text x="490" y="312" font-size="26" fill="${c.bone}">${esc(top ? fit(top.artist, 21) : 'Waiting for a song')}</text>
${list ? `<path d="M490 348H908" stroke="${c.sand}" stroke-width="2"/><text class="big" x="490" y="392" font-size="19" fill="${c.sun}">Before that</text>${list}` : ''}<text x="490" y="556" font-size="20" fill="${c.bone}" opacity=".7">${on ? 'The thumper beats, and the worm comes' : 'The thumper rests'}</text></g></svg>`;
}
