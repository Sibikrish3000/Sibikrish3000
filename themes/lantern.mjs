import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// The whole page is one night's walk, cut in black ink. scripts/pictures/lantern.mjs draws the Hollow Warden, the six
// guardians and the lamps; here are the two parts that change: header() is the field of candles, one for each day of
// the past year, and music() is the fiddler by the fire.
export const c = { ink: '#0e0d12', bone: '#ece3cf', ash: '#9a9182', amber: '#ffa031', rust: '#c9531a' };

const hatch = (id, gap, w, turn, color = c.bone) => `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${turn})"><path d="M0 ${gap / 2}H${gap}" stroke="${color}" stroke-width="${w}"/></pattern>`;
export const open = (h, title, extra = '', defs = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Show', 'pirata-one')}${face('Body', 'vollkorn')}text{font-family:Body,${fallback};font-weight:800}.show{font-family:Show,Body,${fallback};font-weight:400}
.flame{animation:flame .9s ease-in-out infinite alternate}
@keyframes flame{from{transform:scale(.92,.86)}to{transform:scale(1.050,1.120)}}
.scarf{animation:scarf 2.200s ease-in-out infinite alternate}
@keyframes scarf{from{transform:rotate(-5deg)}to{transform:rotate(7deg)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs>${hatch('thin', 9, 2.2, -38)}${hatch('full', 7, 4, -38)}${hatch('dark', 8, 3, 32, c.ink)}<radialGradient id="glow"><stop stop-color="${c.amber}" stop-opacity=".6"/><stop offset="1" stop-color="${c.amber}" stop-opacity="0"/></radialGradient>${defs}</defs><rect width="${w}" height="${h}" fill="${c.ink}"/>`;
// The white borders of the page: two sides, and a slanted gutter at the foot of each panel.
export const gutter = (h, up) => `<path d="M0 0H12V${h}H0zM948 0H960V${h}H948z" fill="${c.bone}"/><path d="${up ? `M0 ${h - 18}L960 ${h - 50}V${h - 37}L0 ${h - 5}z` : `M0 ${h - 50}L960 ${h - 18}V${h - 5}L0 ${h - 37}z`}" fill="${c.bone}"/>`;
// Cuts of light around a point, as if scratched out of the black.
export const rays = (x, y, from, to, n, seed = 0, color = c.bone) => `<path d="${Array.from({ length: n }, (_, i) => { const a = ((i + noise(seed + i) * 0.7) / n) * Math.PI * 2, r = from + noise(seed + i + 40) * (to - from) * 0.35, e = r + (to - r) * (0.35 + noise(seed + i + 80) * 0.65), w = 0.006 + noise(seed + i + 120) * 0.012; return `M${f(x + Math.cos(a - w) * r)} ${f(y + Math.sin(a - w) * r)}L${f(x + Math.cos(a) * e)} ${f(y + Math.sin(a) * e)}L${f(x + Math.cos(a + w) * r)} ${f(y + Math.sin(a + w) * r)}z`; }).join('')}" fill="${color}"/>`;
export const fire = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="flame"><path d="M0 0C-17-4-17-22-6-34-5-25 0-25 1-31 2-41-3-47 3-56 6-43 18-32 17-16 16-4 9 0 0 0z" fill="${c.amber}"/><path d="M1-2C-7-5-6-14 1-22 9-14 9-5 1-2z" fill="#fff2c4"/></g></g>`;
// The Lamplighter stands on 0,0 and is about 150 tall.
export const lamplighter = (x, y, s, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><circle cx="52" cy="-122" r="62" fill="url(#glow)"/><g class="scarf" style="transform-origin:-8px -84px"><path d="M4-90C-26-98-44-78-72-90-62-76-84-74-96-64-66-58-38-64-8-76z" fill="${c.rust}"/></g><path d="M-30 0L-18-80Q0-96 18-80L32 0 20-5 10 0 0-6-10 0-20-5z" fill="${c.bone}"/><path d="M-9-6L-4-74M10-4L8-72M22-6L14-60" stroke="${c.ink}" stroke-width="3"/><path d="M-20-78Q-24-116 0-128 10-134 2-142 24-132 22-104L20-78Q0-68-20-78z" fill="${c.bone}"/><path d="M4-106Q20-112 20-92 18-80 6-82-2-94 4-106z" fill="${c.ink}"/><circle cx="13" cy="-96" r="2.600" fill="${c.amber}"/><path d="M34 0V-150Q36-162 52-156V-146" fill="none" stroke="${c.bone}" stroke-width="5"/><path d="M10-60L36-70" stroke="${c.bone}" stroke-width="9" stroke-linecap="round"/><path d="M41-144H63L67-106H37z" fill="${c.ink}" stroke="${c.bone}" stroke-width="4"/>${fire(52, -110, 0.52)}</g>`;
export const skull = (x, y, s, eye = c.ink) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30-8C-34-46-16-60 0-60S34-46 30-8L20 2V20H-20V2z" fill="${c.bone}"/><path d="M8-59C26-54 34-40 30-8L20 2V20H8C14-4 18-34 8-59z" fill="url(#dark)"/><path d="M-22-18Q-14-30-4-20-4-6-14-4-24-6-22-18zM22-18Q14-30 4-20 4-6 14-4 24-6 22-18z" fill="${c.ink}"/><circle cx="-13" cy="-14" r="3.500" fill="${eye}"/><circle cx="13" cy="-14" r="3.500" fill="${eye}"/><path d="M0-4L5 6H-5zM-12 10V20M-4 10V20M4 10V20M12 10V20" fill="${c.ink}" stroke="${c.ink}" stroke-width="2.500"/></g>`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 540;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 880 / weeks.length, row = 42;
  let last = -9;
  const cells = [], candles = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 40 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 134 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = f(x + step / 2), foot = y + row - 4, tall = 7 + level * 3;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.1)}" height="${row}" fill="${c.ink}"><title>${counted(n, date)}</title></rect>`);
      candles.push(level ? `${level === 3 ? `<circle cx="${mx}" cy="${foot - tall - 7}" r="21" fill="url(#glow)"/>` : ''}<path d="M${mx} ${foot}v-${tall}" stroke="${c.bone}" stroke-width="5"/><path transform="translate(${mx} ${foot - tall - 1}) scale(${[0, 0.17, 0.24, 0.31][level]})" d="M0 0C-22-4-20-24 2-60 20-28 22-4 0 0z" fill="${[0, c.rust, c.amber, '#ffe9a8'][level]}"/>` : `<path d="M${mx} ${foot}v-5" stroke="#5a5450" stroke-width="4"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="460" font-size="25" fill="${c.ash}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as candles burning in the dark`, '.board rect:hover{fill:#4a3420}.lit{pointer-events:none}')}
<text class="show" x="38" y="70" font-size="68" fill="${c.bone}">${total.toLocaleString('en-US')} contributions</text><text x="40" y="112" font-size="29" fill="${c.amber}">My past year, with a candle for every active day</text>
<g class="board">${cells.join('')}</g><g class="lit">${candles.join('')}</g>${labels.join('')}${gutter(H, true)}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 580, on = Boolean(top?.playing);
  const status = !top ? 'The fiddler is resting' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 19;
  const list = rest.slice(0, 3).map((t, i) => `<text x="506" y="${418 + i * 37}" font-size="26" fill="${c.bone}">${esc(fit(t.title, 18))}<tspan fill="${c.ash}"> ${esc(fit(t.artist, 12))}</tspan></text>`).join('');
  const bone = (d, w = 9) => `<path d="${d}" fill="none" stroke="${c.bone}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fiddler = `<g transform="translate(150 470)"><path d="M-62 0L-54-62H58L66 0z" fill="${c.ink}" stroke="${c.bone}" stroke-width="4"/><path d="M0 0L6-62H58L66 0z" fill="url(#thin)"/><g class="${on ? 'sway' : ''}" style="transform-origin:0 -66px">${bone('M0-66V-176', 11)}${[0, 1, 2, 3].map((i) => bone(`M${-34 + i * 4} ${-150 + i * 19}Q0 ${-166 + i * 19} ${34 - i * 4} ${-150 + i * 19}`, 7)).join('')}${bone('M-36-168H36')}${skull(4, -214, 1)}<path d="M-50-250Q4-270 58-250L36-262 24-312Q4-322-16-312L-28-262z" fill="${c.ink}" stroke="${c.bone}" stroke-width="4" stroke-linejoin="round"/><path d="M-26-268Q4-280 34-268" fill="none" stroke="${c.rust}" stroke-width="8"/>
<g transform="translate(40 -174) rotate(-14)"><path d="M0-16C20-28 30-12 44-16 62-26 78-14 74 2 78 18 60 26 44 16 30 12 20 28 0 16-12 8-12-8 0-16z" fill="${c.rust}" stroke="${c.bone}" stroke-width="4"/><path d="M70 0H136" stroke="${c.bone}" stroke-width="8"/><path d="M10 0H130" stroke="${c.ink}" stroke-width="2.500"/></g>${bone('M36-168L84-118 150-206')}<g class="${on ? 'bow' : ''}">${bone('M-36-168L-58-112 44-132')}<path d="M26-106L112-234" stroke="${c.bone}" stroke-width="5"/><path d="M34-102L118-228" stroke="${c.ash}" stroke-width="2"/></g></g>${bone('M-16-62L64-50 52 0H82')}${bone('M14-62L96-58 92 0H122')}</g>`;
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.bow{animation:bow .7s ease-in-out infinite alternate}
@keyframes bow{from{transform:translate(-12px,16px)}to{transform:translate(12px,-16px)}}
.sway{animation:sway 1.400s ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.spark{animation:spark 2.400s linear infinite}
@keyframes spark{from{transform:none;opacity:1}to{transform:translate(16px,-190px);opacity:0}}`, '<clipPath id="side"><rect x="496" width="440" height="580"/></clipPath>')}
${on ? `${rays(368, 400, 80, 128, 46, 9)}<circle cx="368" cy="410" r="150" fill="url(#glow)"/>` : rays(368, 450, 46, 120, 26, 9, c.ash)}<path d="M12 470H480L470 486 380 492 300 486 180 496 60 488 12 496z" fill="${c.bone}"/><path d="M0 482H960V580H0z" fill="${c.ink}"/>
${fiddler}<path d="M318 474L420 448M318 448L420 474" stroke="${c.bone}" stroke-width="15" stroke-linecap="round"/><path d="M330 470L408 451" stroke="${c.ink}" stroke-width="3"/>${on ? `${fire(368, 458, 2.3)}${fire(342, 460, 1.3)}${fire(396, 460, 1.4)}${[0, 1, 2, 3].map((i) => `<circle class="spark" style="animation-delay:-${i * 0.6}s" cx="${344 + i * 16}" cy="360" r="3.500" fill="${c.amber}"/>`).join('')}` : fire(368, 458, 0.8)}
<g clip-path="url(#side)"><path d="M506 50L664 44 668 202 510 206z" fill="${c.bone}"/>${art ? `<svg x="516" y="56" width="142" height="140"><image href="${art}" width="142" height="142" preserveAspectRatio="xMidYMid slice"/></svg>` : `<path d="M516 58L655 53 658 193 519 197z" fill="${c.ink}"/>${skull(587, 142, 1.3, c.amber)}`}
<text x="688" y="${top && !on ? 118 : 138}" font-size="31" fill="${c.amber}">${top && !on ? `Played<tspan x="688" dy="38">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Resting'}</text>
<text class="show" x="505" y="270" font-size="${long ? 42 : 54}" fill="${c.bone}">${esc(fit(title, long ? 27 : 19))}</text><text x="506" y="314" font-size="30" fill="${c.ash}">${esc(top ? fit(top.artist, 27) : 'The fire is still warm')}</text>${list ? `<text x="506" y="376" font-size="26" fill="${c.amber}">Before that</text>${list}` : ''}</g><path d="M0 0H12V580H0zM948 0H960V580H948zM0 566H960V580H0z" fill="${c.bone}"/></svg>`;
}
