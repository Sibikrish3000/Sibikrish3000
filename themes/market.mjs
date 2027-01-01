import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// A street night market with a stall for every project. scripts/pictures/market.mjs draws the entrance, the stalls and
// the signboards; here are the two parts that change: header() is the past year as strings of bulbs, and music() is a
// parotta cook who tosses dough while a song plays.
export const c = { ink: '#241309', night: '#17213f', cream: '#fff1d2', red: '#d8432b', teal: '#1f9d8b', yellow: '#ffc93c', pink: '#ef5d8f', wood: '#8a5530', skin: '#b9774f' };

export const open = (h, title, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Show', 'bungee')}${face('Body', 'mukta')}text{font-family:Body,${fallback};font-weight:700}.show{font-family:Show,Body,${fallback};font-weight:400}
.glow{animation:glow 1.800s ease-in-out infinite alternate}
@keyframes glow{to{opacity:.55}}
.steam{animation:steam 3s ease-in-out infinite}
@keyframes steam{from{transform:translateY(16px);opacity:0}40%{opacity:.8}to{transform:translateY(-34px);opacity:0}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><rect width="${w}" height="${h}" fill="${c.night}"/>`;
export const edge = `stroke="${c.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
export const board = (x, y, w, h, trim = c.red) => `<rect x="${x + 6}" y="${y + 8}" width="${w}" height="${h}" rx="14" fill="#000" opacity=".3"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c.cream}" stroke="${trim}" stroke-width="9"/>`;
// A sagging string of bulbs across the full width.
export const bulbs = (y, seed = 0) => `<path d="M0 ${y}Q120 ${y + 30} 240 ${y}T480 ${y}T720 ${y}T960 ${y}" fill="none" stroke="#0b0f20" stroke-width="3"/>${Array.from({ length: 16 }, (_, i) => { const x = 30 + i * 60, sag = (1 - Math.cos((x / 240) * Math.PI * 2)) * 7.5, fill = [c.yellow, c.pink, '#6fe0c8', '#ff8a3c'][(i + seed) % 4]; return `<g class="glow" style="animation-delay:-${f(noise(i + seed) * 2)}s"><circle cx="${x}" cy="${f(y + sag + 14)}" r="17" fill="${fill}" opacity=".22"/><circle cx="${x}" cy="${f(y + sag + 13)}" r="7" fill="${fill}"/></g>`; }).join('')}`;
export const puff = (x, y, i) => `<path class="steam" style="animation-delay:-${i}s" d="M${x} ${y}q-14-14 0-28t0-28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;

// A person stands on 0,0 behind a counter: head, cap and shirt. `arms` is drawn over the shirt.
export const vendor = (shirt, cap, arms = '', happy = true) => `<path d="M-62 0C-62-82-40-112 0-112S62-82 62 0z" fill="${shirt}" ${edge}/><circle cy="-150" r="46" fill="${c.skin}" ${edge}/><path d="M-46-162Q-44-208 0-208T46-162Q0-184-46-162z" fill="${cap}" ${edge}/><g fill="${c.ink}">${happy ? '<circle cx="-16" cy="-150" r="5.500"/><circle cx="16" cy="-150" r="5.500"/>' : '<path d="M-24-150h16v4h-16zM8-150h16v4H8z"/>'}<path d="M-24-130q24 -10 48 0q-12 12-24 4q-12 8-24-4z"/></g>${arms}`;
export const arm = (d) => `<path d="${d}" fill="none" stroke="${c.ink}" stroke-width="26" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.skin}" stroke-width="17" stroke-linecap="round"/>`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], lit = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 150 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = f(x + step / 2), my = y + row / 2;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="#222f57"><title>${counted(n, date)}</title></rect>`);
      const fill = ['', '#c9603a', '#ff9a3c', c.yellow][level];
      lit.push(level ? `${level === 3 ? `<circle cx="${mx}" cy="${my}" r="16" fill="${c.yellow}" opacity=".25"/>` : ''}<circle cx="${mx}" cy="${my}" r="${[0, 4.5, 6, 7.5][level]}" fill="${fill}"/>` : `<circle cx="${mx}" cy="${my}" r="1.800" fill="#566394"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="420" font-size="25" fill="${c.ink}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as market lights`, '.board rect:hover{fill:#4b5c94}.lit{pointer-events:none}')}${board(28, 20, 904, 428, c.teal)}
<text class="show" x="58" y="88" font-size="40" fill="${c.red}">${total.toLocaleString('en-US')} contributions</text><text x="60" y="128" font-size="28" fill="${c.ink}">A bulb for every active day. The brightest were my busiest.</text>
<g class="board">${cells.join('')}</g><g class="lit">${lit.join('')}</g>${labels.join('')}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'The cook is on a break' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="494" y="${440 + i * 38}" font-size="27" fill="${c.ink}">${esc(fit(t.title, 17))}<tspan fill="${c.red}"> ${esc(fit(t.artist, 11))}</tspan></text>`).join('');
  const note = (x, y, i) => `<path class="rise" style="animation-delay:-${i * 0.7}s" d="M${x} ${y}h8v38a12 12 0 1 1-8-11zm8 0q24 6 20 30-6-16-20-16z" fill="${i % 2 ? c.cream : c.yellow}" stroke="${c.ink}" stroke-width="3"/>`;
  const dough = `<ellipse rx="78" ry="20" fill="#f3d9a4" ${edge}/><ellipse rx="40" ry="8" fill="none" stroke="#c79a5a" stroke-width="4"/>`;
  const arms = on ? `<g class="lift">${arm('M-48-84Q-110-110-100-190')}${arm('M48-84Q110-110 100-190')}</g>` : arm('M-48-84Q-92-40-40-8') + arm('M48-84Q92-40 40-8');
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.lift{animation:lift .6s ease-in-out infinite alternate}
@keyframes lift{to{transform:translateY(16px)}}
.toss{animation:toss .6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes toss{from{transform:translateY(14px) scale(.8,1.2)}to{transform:translateY(-44px) scale(1.15,.8) rotate(12deg)}}
.rise{animation:rise 2.800s linear infinite}
@keyframes rise{from{transform:translateY(40px);opacity:0}30%{opacity:1}to{transform:translateY(-80px);opacity:0}}`)}
<clipPath id="side"><rect x="484" width="428" height="640"/></clipPath>${bulbs(18, 1)}
<g transform="translate(240 470)">${vendor(c.cream, c.teal, arms, on)}</g>${on ? `<g transform="translate(240 236)"><g class="toss">${dough}</g></g>${[[36, 240], [396, 210], [60, 130], [370, 120]].map(([x, y], i) => note(x, y, i)).join('')}` : ''}
<rect x="44" y="468" width="394" height="130" fill="${c.red}" ${edge}/><rect x="28" y="452" width="426" height="30" rx="8" fill="${c.wood}" ${edge}/><text class="show" x="241" y="552" text-anchor="middle" font-size="38" fill="${c.cream}">PAROTTA</text><g transform="translate(360 444)">${[0, 1, 2].map((i) => `<ellipse cy="${-i * 11}" rx="44" ry="10" fill="#e8b768" ${edge}/>`).join('')}</g>${[[344, 400, 0], [378, 404, 1.4]].map(([x, y, i]) => puff(x, y, i)).join('')}<path d="M0 598H960V640H0z" fill="#0e1428"/>
${board(462, 84, 466, 490, c.yellow)}<g clip-path="url(#side)"><rect x="494" y="112" width="152" height="152" fill="${c.night}" stroke="${c.ink}" stroke-width="3"/>${art ? `<svg x="502" y="120" width="136" height="136"><image href="${art}" width="136" height="136" preserveAspectRatio="xMidYMid slice"/></svg>` : `<g transform="translate(570 262) scale(.62)">${vendor(c.cream, c.teal, '', true)}</g>`}
<text class="show" x="664" y="${top && !on ? 176 : 196}" font-size="23" fill="${c.red}">${top && !on ? `Played<tspan x="664" dy="38">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'On a break'}</text>
<text class="show" x="494" y="318" font-size="${long ? 27 : 34}" fill="${c.teal}">${esc(fit(title, long ? 22 : 17))}</text><text x="494" y="360" font-size="31" fill="${c.red}">${esc(top ? fit(top.artist, 24) : 'Dough flies when a song is on')}</text>${list ? `<text class="show" x="494" y="404" font-size="22" fill="${c.ink}">Before that</text>${list}` : ''}</g></svg>`;
}
