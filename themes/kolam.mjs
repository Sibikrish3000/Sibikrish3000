import { ago, counted, esc, face, fallback, fit, width } from '../lib/svg.mjs';
import { loops, path } from '../lib/kolam.mjs';

export const c = { floor: '#8f2a1c', flour: '#fff6ea', turmeric: '#f4b731', leaf: '#1d5a41', bark: '#43130b' };
const fontFace = `${face('F', 'arima')}text{font-family:F,${fallback}}`;

// A braid one dot wide around the cover: mirrors on the edge of the 5 by 5 hole turn the line back.
const n = 7, cell = 28;
const hole = new Map();
for (let k = 3; k < 2 * n - 2; k += 2) for (const e of [2, 2 * n - 2]) { hole.set(`${e},${k}`, 'V'); hole.set(`${k},${e}`, 'H'); }
const braid = loops(n, n, hole)
  .filter((l) => l.some(([x, y]) => x === 0 || y === 0 || x === 2 * n || y === 2 * n))
  .map((l) => `<path pathLength="1200" d="${path(l, cell, 22, 22)}"/>`).join('');
const beads = Array.from({ length: n * n }, (_, k) => [k % n, Math.floor(k / n)])
  .filter(([x, y]) => x === 0 || y === 0 || x === n - 1 || y === n - 1)
  .map(([x, y]) => `<circle cx="${22 + (x + 0.5) * cell}" cy="${22 + (y + 0.5) * cell}" r="3.4"/>`).join('');

export function header(cal) {
  // 26 and 7 share no factor, so the line around them is always a single loop.
  const weeks = cal.weeks.slice(-26), size = 33.6, ox = 43, oy = 158;
  const days = weeks.flatMap((w, i) => w.contributionDays.map((d) => ({ ...d, i })));
  const total = days.reduce((n, d) => n + d.contributionCount, 0);
  const max = Math.max(1, ...days.map((d) => d.contributionCount));
  const line = path(loops(weeks.length, 7)[0], size, ox, oy);

  const dots = days.map(({ date, weekday, contributionCount: n, i }) => {
    const share = Math.sqrt(n / max);
    return `<circle cx="${(ox + (i + 0.5) * size).toFixed(1)}" cy="${(oy + (weekday + 0.5) * size).toFixed(1)}" r="${n ? (3 + share * 6).toFixed(1) : 1.8}"${share > 0.5 ? ' class="busy"' : n ? '' : ' class="rest"'}><title>${counted(n, date)}</title></circle>`;
  }).join('');

  let shown = '';
  const months = weeks.map((w, i) => {
    const m = new Date(w.contributionDays[0].date).toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' });
    // The first column can be the tail of a month, too close to the next label.
    if (m === shown || (i === 0 && new Date(w.contributionDays[0].date).getUTCDate() > 14)) return '';
    shown = m;
    return i > 23 ? '' : `<text x="${(ox + i * size + 4).toFixed(1)}" y="${oy + 7 * size + 28}" font-size="17">${m}</text>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 500" role="img" aria-labelledby="t d">
<title id="t">Sibi Krishnamoorthy, applied AI and backend engineer</title>
<desc id="d">A kolam: one unbroken white line looping around a dot for every day of the last ${weeks.length} weeks, ${total} contributions in total. Busier days have bigger dots.</desc>
<style>${fontFace}
text{fill:${c.flour}}
.line{fill:none;stroke:${c.flour};stroke-width:2.6;stroke-linejoin:round;stroke-dasharray:1;animation:draw 14s cubic-bezier(.45,.05,.4,1)}
circle{fill:${c.flour}}.busy{fill:${c.turmeric}}.rest{opacity:.55}
circle:hover{fill:${c.turmeric};stroke:${c.turmeric};stroke-width:5;opacity:1}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){.line{animation:none}}
</style>
<rect width="960" height="500" rx="14" fill="${c.floor}"/>
<text x="40" y="82" font-size="58" font-weight="700" letter-spacing="-1">Sibi Krishnamoorthy</text>
<text x="42" y="120" font-size="24">Applied AI and backend engineer</text>
<path class="line" pathLength="1" d="${line}"/>
${dots}${months}
<text x="42" y="${oy + 7 * size + 74}" font-size="20">One unbroken line around every day of the last ${weeks.length} weeks, ${total.toLocaleString('en-US')} contributions in all.</text>
</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks;
  const status = !top ? 'The house is quiet' : top.playing ? 'Playing now' : `Last played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing';
  const long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<g transform="translate(652 ${84 + i * 50})"><text font-size="19" font-weight="700">${esc(fit(t.title, 27))}</text><text y="20" font-size="16">${esc(fit(t.artist, 20))}${t.at ? `, ${ago(t.at, now)}` : ''}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 240" role="img" aria-labelledby="t">
<title id="t">${esc(top ? `${status}: ${top.title} by ${top.artist}` : status)}</title>
<style>${fontFace}
text{fill:${c.bark}}
.braid{fill:none;stroke:${c.floor};stroke-width:3;stroke-linejoin:round}
.run{stroke:${c.flour};stroke-dasharray:60 240;animation:run 6s linear infinite}
@keyframes run{to{stroke-dashoffset:-300}}
@media(prefers-reduced-motion:reduce){.run{animation:none}}
</style>
<rect width="960" height="240" rx="14" fill="${c.turmeric}"/>
<g class="braid">${braid}</g>${top?.playing ? `<g class="braid run">${braid}</g>` : ''}<g fill="${c.floor}">${beads}</g>
<rect x="54" y="54" width="132" height="132" rx="6" fill="${c.floor}"/>
${art ? `<svg x="54" y="54" width="132" height="132"><image href="${art}" width="132" height="132" preserveAspectRatio="xMidYMid slice"/></svg>` : `<path d="M104 146V96l38-8v48" fill="none" stroke="${c.flour}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="96" cy="146" rx="10" ry="8" fill="${c.flour}"/><ellipse cx="134" cy="137" rx="10" ry="8" fill="${c.flour}"/>`}
<text x="256" y="80" font-size="19">${esc(status)}</text>
<text x="256" y="${long ? 118 : 122}" font-size="${long ? 27 : 38}" font-weight="700" letter-spacing="-.4">${esc(fit(title, long ? 26 : 18))}</text>
<text x="256" y="154" font-size="22">${esc(top ? fit(top.artist, 32) : 'Check back in a while')}</text>
${list ? `<path d="M626 48v144" stroke="${c.floor}" stroke-opacity=".45"/><text x="652" y="52" font-size="16">Before that</text>${list}` : ''}
</svg>`;
}
