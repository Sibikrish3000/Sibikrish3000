import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// A midnight drag race between invented monsters. scripts/pictures/graveyard.mjs draws the start line, a car for each
// project and the number plates; here are the two parts that change: header() is the past year as a graveyard, and
// music() is the sound wagon, which revs while a song plays.
export const c = { ink: '#0d0714', night: '#1b1030', bone: '#efe8d8', lime: '#a6f23c', violet: '#8b4fd6', pink: '#ff4d8d', orange: '#ff8a2a', steel: '#6d6a80' };

export const open = (h, title, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Show', 'pirata-one')}${face('Body', 'grenze')}text{font-family:Body,${fallback};font-weight:500}.show{font-family:Show,Body,${fallback};font-weight:400}
.spin{animation:spin .6s linear infinite;transform-box:fill-box;transform-origin:center}
@keyframes spin{to{transform:rotate(360deg)}}
.shake{animation:shake .12s linear infinite alternate}
@keyframes shake{to{transform:translate(1px,-3px)}}
.fire{animation:fire .18s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:right center}
@keyframes fire{from{transform:scale(.65,.9)}to{transform:scale(1.1,1.05)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><rect width="${w}" height="${h}" fill="${c.night}"/>`;
export const edge = `stroke="${c.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
export const panel = (x, y, w, h, trim = c.lime) => `<path d="M${x + 22} ${y}H${x + w - 22}L${x + w} ${y + 22}V${y + h - 22}L${x + w - 22} ${y + h}H${x + 22}L${x} ${y + h - 22}V${y + 22}z" fill="${c.ink}" stroke="${trim}" stroke-width="4"/>`;

const wheel = (x, y, r, moving) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c.ink}" stroke="${c.steel}" stroke-width="4"/><g class="${moving ? 'spin' : ''}"><circle r="${f(r * 0.58)}" fill="${c.bone}"/><path d="M${f(-r * 0.58)} 0H${f(r * 0.58)}M0 ${f(-r * 0.58)}V${f(r * 0.58)}" stroke="${c.ink}" stroke-width="5"/><circle r="${f(r * 0.18)}" fill="${c.orange}" stroke="${c.ink}" stroke-width="3"/></g></g>`;
// Drivers are invented: a one-horned imp, a three-eyed blob, a stitched pumpkin-headed gremlin, and so on.
export const driver = (skin, horns = 1, eyes = 2) => `${horns ? Array.from({ length: horns }, (_, i) => { const x = (i - (horns - 1) / 2) * 34; return `<path d="M${x - 11} -40Q${x - 6} -66 ${x + 10} -74Q${x + 4} -56 ${x + 13} -38z" fill="${c.bone}" ${edge}/>`; }).join('') : ''}<circle r="46" fill="${skin}" ${edge}/>${Array.from({ length: eyes }, (_, i) => { const x = (i - (eyes - 1) / 2) * 27; return `<circle cx="${x}" cy="-8" r="${eyes > 2 ? 11 : 13}" fill="${c.bone}" ${edge}/><circle cx="${x + 3}" cy="-7" r="5" fill="${c.ink}"/>`; }).join('')}<path d="M-24 16Q0 38 24 16z" fill="${c.bone}" ${edge}/><path d="M-10 19v7M10 19v7" stroke="${c.ink}" stroke-width="3"/>`;
// A car faces right, stands on 0,0 and is about 330 wide. `cargo` rides behind the driver.
export const rod = (paint, who, cargo = '', moving = true) => `<g class="${moving ? 'shake' : ''}">${moving ? `<g class="fire"><path d="M-150-66C-186-92-214-70-248-80-222-56-236-40-262-30-214-34-188-20-150-46z" fill="${c.orange}" ${edge}/><path d="M-152-62C-176-70-188-54-210-56-196-46-186-42-152-50z" fill="#ffe14d"/></g>` : ''}${cargo}<g transform="translate(34 -118)">${who}</g><path d="M-150-40L-140-92H-6L12-70 60-86 150-62 172-40 160-24H-140z" fill="${paint}" ${edge}/><path d="M-128-74H-20M76-66L138-52" stroke="#fff" stroke-width="5" opacity=".4" stroke-linecap="round"/><path d="M-120-52l20-10 8 16 22-16 8 16 24-18 8 18 26-14" fill="none" stroke="${c.orange}" stroke-width="6" stroke-linejoin="round"/><path d="M96-70v-26h14v30M122-64v-30h14v34" fill="${c.steel}" ${edge}/></g>${wheel(-92, -30, 46, moving)}${wheel(118, -22, 34, moving)}`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], stones = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 150 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = f(x + step / 2), my = y + row / 2;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="#241840"><title>${counted(n, date)}</title></rect>`);
      const tall = [0, 14, 20, 26][level], fill = ['', c.steel, c.violet, c.lime][level];
      stones.push(level ? `${level === 3 ? `<circle cx="${mx}" cy="${my}" r="17" fill="${c.lime}" opacity=".22"/>` : ''}<path d="M${f(mx - 6)} ${my + 13}v-${tall - 6}a6 6 0 0 1 12 0v${tall - 6}z" fill="${fill}"/>` : `<circle cx="${mx}" cy="${my + 11}" r="1.600" fill="#5b4a80"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="420" font-size="25" fill="${c.bone}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as headstones`, '.board rect:hover{fill:#6a4fa8}.stones{pointer-events:none}')}${panel(28, 20, 904, 428)}
<text class="show" x="58" y="90" font-size="58" fill="${c.lime}">${total.toLocaleString('en-US')} contributions</text><text x="60" y="128" font-size="28" fill="${c.bone}">A headstone for every active day. The glowing ones were my busiest.</text>
<g class="board">${cells.join('')}</g><g class="stones">${stones.join('')}</g>${labels.join('')}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'The wagon is parked' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="494" y="${440 + i * 38}" font-size="28" fill="${c.bone}">${esc(fit(t.title, 17))}<tspan fill="${c.pink}"> ${esc(fit(t.artist, 11))}</tspan></text>`).join('');
  const speakers = [[-100, -148, 44], [-100, -226, 28]].map(([x, y, r]) => `<rect x="${x - r - 8}" y="${y - r - 8}" width="${r * 2 + 16}" height="${r * 2 + 16}" rx="8" fill="${c.steel}" ${edge}/><circle cx="${x}" cy="${y}" r="${r}" fill="${c.ink}"/><circle class="${on ? 'thump' : ''}" cx="${x}" cy="${y}" r="${f(r * 0.5)}" fill="${c.violet}" ${edge}/>`).join('');
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.thump{animation:thump .46s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes thump{from{transform:scale(.8)}to{transform:scale(1.4)}}
.road{animation:road .5s linear infinite}
@keyframes road{to{transform:translateX(-120px)}}`)}
<clipPath id="side"><rect x="484" width="428" height="640"/></clipPath><circle cx="104" cy="112" r="54" fill="${c.bone}"/><circle cx="88" cy="98" r="12" fill="#d6cdb8"/><circle cx="122" cy="130" r="8" fill="#d6cdb8"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${f(noise(i) * 940 + 10)}" cy="${f(noise(i + 40) * 420 + 10)}" r="${i % 3 ? 2 : 3}" fill="${c.bone}" opacity=".6"/>`).join('')}
<path d="M0 540H960V640H0z" fill="#2b2140"/><g class="${on ? 'road' : ''}">${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 120}" y="582" width="60" height="12" fill="${c.bone}"/>`).join('')}</g>
<g transform="translate(260 556)">${rod(c.violet, `${driver(c.lime, 2, 3)}`, speakers, on)}</g>
${on ? '' : `<text class="show" x="300" y="330" font-size="44" fill="${c.bone}">zzz</text>`}
${panel(462, 40, 466, 520, c.pink)}<g clip-path="url(#side)"><rect x="494" y="72" width="152" height="152" fill="${c.night}" stroke="${c.lime}" stroke-width="3"/>${art ? `<svg x="502" y="80" width="136" height="136"><image href="${art}" width="136" height="136" preserveAspectRatio="xMidYMid slice"/></svg>` : `<g transform="translate(570 150) scale(1.15)">${driver(c.lime, 2, 3)}</g>`}
<text class="show" x="664" y="${top && !on ? 136 : 160}" font-size="34" fill="${c.pink}">${top && !on ? `Played<tspan x="664" dy="40">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Parked'}</text>
<text class="show" x="494" y="288" font-size="${long ? 38 : 48}" fill="${c.lime}">${esc(fit(title, long ? 23 : 17))}</text><text x="494" y="332" font-size="31" fill="${c.pink}">${esc(top ? fit(top.artist, 24) : 'The engine starts with a song')}</text>${list ? `<text class="show" x="494" y="398" font-size="31" fill="${c.violet}">Before that</text>${list}` : ''}</g></svg>`;
}
