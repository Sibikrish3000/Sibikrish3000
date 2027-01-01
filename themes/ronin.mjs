import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// An action manga in black ink and one red: a swordswoman in a straw hat against colossal beasts. She and the beasts
// are original. scripts/pictures/ronin.mjs draws the cover, a chapter for each project and the paper charms; here are
// the two parts that change: header() is the past year as sword cuts, and music() is her war drum.
export const c = { ink: '#0b0a0d', paper: '#f6f1e6', red: '#d9232e', grey: '#8d8892' };

export const open = (h, title, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Body', 'zen-maru')}${face('Big', 'dela')}text{font-family:Body,${fallback};font-weight:700}.big{font-family:Big,Body,${fallback};font-weight:400}
.wind{animation:wind 1.100s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:100% 60%}
@keyframes wind{from{transform:skewY(-4deg) scaleX(.94)}to{transform:skewY(5deg) scaleX(1.05)}}
.eye{animation:eye 3.200s ease-in-out infinite}
@keyframes eye{0%,100%{opacity:1}50%{opacity:.82}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><pattern id="tone" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.700" fill="${c.ink}"/></pattern></defs><rect width="${w}" height="${h}" fill="${c.paper}"/>`;
export const frame = (w, h) => `<rect x="5" y="5" width="${w - 10}" height="${h - 10}" fill="none" stroke="${c.ink}" stroke-width="10"/>`;
// Speed lines that rush in towards one point.
export const speed = (x, y, inner, seed, fill = c.ink, n = 90) => `<path d="${Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + noise(seed + i) * 0.05, r = inner * (0.8 + noise(seed + i + 200) * 0.9), w = 0.004 + noise(seed + i + 400) * 0.01, p = (d, b) => `${f(x + Math.cos(b) * d)} ${f(y + Math.sin(b) * d)}`; return `M${p(r, a)}L${p(1300, a - w)}L${p(1300, a + w)}z`; }).join('')}" fill="${fill}"/>`;
export const sfx = (x, y, word, size = 64, turn = -10) => `<text class="big" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c.red}" stroke="${c.paper}" stroke-width="12" stroke-linejoin="round" paint-order="stroke" transform="rotate(${turn} ${x} ${y})">${word}</text>`;

// She stands on 0,0 facing right, about 240 tall. `raised` lifts the blade overhead.
export function ronin(raised = false) {
  const [arm, blade, edge] = raised ? ['M10-150L44-184', 'M44-184Q104-232 190-262', 'M52-192Q108-232 182-259'] : ['M12-150L48-112', 'M48-112Q100-66 176-30', 'M58-108Q104-70 168-36'];
  return `<path d="${arm}" stroke="${c.paper}" stroke-width="26" stroke-linecap="round"/><path d="${blade}" fill="none" stroke="${c.paper}" stroke-width="18" stroke-linecap="round"/><path class="wind" d="M-2-166C-48-196-96-150-188-182C-142-156-160-138-196-128C-128-126-70-142-8-150z" fill="${c.red}"/>
<g fill="${c.ink}" stroke="${c.paper}" stroke-width="3" stroke-linejoin="round"><path d="M-48 0L-34-96 20-98 58 0 28-2 4-58-18 2z"/><path class="wind" d="M-6-170C-58-150-84-92-142-66C-108-70-100-54-124-30C-80-46-46-56-24-94z"/><path d="M-36-92Q-44-158-10-174Q30-170 30-94z"/><circle cx="4" cy="-190" r="18"/><path d="M-64-182L4-236 72-182Q4-200-64-182z"/></g>
<path d="${arm}" stroke="${c.ink}" stroke-width="19" stroke-linecap="round"/><path d="${blade}" fill="none" stroke="${c.ink}" stroke-width="11" stroke-linecap="round"/><path d="${edge}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
}

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], cuts = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 158 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = x + step / 2, my = y + row / 2;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${c.ink}"><title>${counted(n, date)}</title></rect>`);
      const len = [0, 7, 11, 17][level], thick = [0, 2.2, 3.6, 5][level];
      cuts.push(level ? `<path d="M${f(mx - len)} ${f(my + len)}Q${f(mx - thick)} ${f(my - thick)} ${f(mx + len)} ${f(my - len)}Q${f(mx + thick)} ${f(my + thick)} ${f(mx - len)} ${f(my + len)}z" fill="${level === 3 ? c.red : c.paper}"/>` : `<circle cx="${f(mx)}" cy="${my}" r="1.500" fill="#4a4652"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="430" font-size="23" fill="${c.ink}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as sword cuts`, '.board rect:hover{fill:#5a2a33}.cuts{pointer-events:none}')}
<text class="big" x="54" y="92" font-size="52" fill="${c.ink}">${total.toLocaleString('en-US')} contributions</text><text x="58" y="134" font-size="27" fill="${c.red}">One cut for every active day. The red ones went deepest.</text>
<g class="board">${cells.join('')}</g><g class="cuts">${cuts.join('')}</g>${labels.join('')}${frame(960, H)}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'The drum is silent' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="510" y="${446 + i * 38}" font-size="25" fill="${c.ink}">${esc(fit(t.title, 16))}<tspan fill="${c.red}"> ${esc(fit(t.artist, 11))}</tspan></text>`).join('');
  const drum = `<path d="M90 520L150 400M330 520L270 400M100 520H320" stroke="${c.ink}" stroke-width="18" stroke-linecap="round"/><g class="${on ? 'boom' : ''}"><circle cx="210" cy="310" r="132" fill="${c.ink}"/><circle cx="210" cy="310" r="108" fill="${c.paper}"/><circle cx="210" cy="310" r="62" fill="none" stroke="${c.red}" stroke-width="16"/><g fill="${c.paper}">${Array.from({ length: 20 }, (_, i) => `<circle cx="${f(210 + Math.cos((i / 20) * Math.PI * 2) * 120)}" cy="${f(310 + Math.sin((i / 20) * Math.PI * 2) * 120)}" r="5"/>`).join('')}</g></g>`;
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.boom{animation:boom .5s ease-in infinite alternate;transform-origin:210px 310px}
@keyframes boom{from{transform:scale(1)}to{transform:scale(1.06)}}
.strike{animation:strike .5s ease-in infinite alternate;transform-origin:350px 300px}
@keyframes strike{from{transform:rotate(22deg)}to{transform:rotate(-16deg)}}`)}
<clipPath id="side"><rect x="496" width="424" height="640"/></clipPath>${on ? speed(210, 310, 190, 7, c.ink, 70) : `<circle cx="210" cy="300" r="200" fill="url(#tone)" opacity=".35"/>`}${drum}
<g transform="translate(376 560) scale(-1.15 1.15)">${ronin(false)}</g>${on ? `<g class="strike"><path d="M350 300L282 262" stroke="${c.ink}" stroke-width="14" stroke-linecap="round"/><circle cx="278" cy="260" r="17" fill="${c.red}"/></g>${sfx(150, 130, 'DOOM', 72)}${sfx(330, 190, 'DOOM', 44, 12)}` : ''}<path d="M0 556H480V640H0z" fill="${c.ink}"/>
<rect x="480" y="46" width="450" height="548" fill="#fff" stroke="${c.ink}" stroke-width="8"/><g clip-path="url(#side)"><rect x="510" y="76" width="152" height="152" fill="${c.ink}"/>${art ? `<svg x="516" y="82" width="140" height="140"><image href="${art}" width="140" height="140" preserveAspectRatio="xMidYMid slice"/></svg>` : `<circle cx="586" cy="152" r="46" fill="${c.red}"/>`}
<text class="big" x="682" y="${top && !on ? 138 : 162}" font-size="26" fill="${c.red}">${top && !on ? `Played<tspan x="682" dy="38">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Silent'}</text>
<text class="big" x="510" y="296" font-size="${long ? 28 : 36}" fill="${c.ink}">${esc(fit(title, long ? 22 : 17))}</text><text x="510" y="340" font-size="29" fill="${c.red}">${esc(top ? fit(top.artist, 24) : 'She drums when a song is on')}</text>${list ? `<text class="big" x="510" y="406" font-size="23" fill="${c.ink}">Before that</text>${list}` : ''}</g>${frame(960, H)}</svg>`;
}
