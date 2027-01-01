import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// The whole page is one walk from a sunny afternoon into a lantern-lit night. scripts/pictures/spirits.mjs draws the bus
// stop, a spirit for each project and the lanterns; here are the two parts that change: header() is the past year as
// lanterns, and music() is Totoro with an ocarina. The spirits are my own fan art of Studio Ghibli characters.
export const c = { ink: '#2b2a3a', paper: '#fbf3dc', edge: '#d9c49a', red: '#c0452f', green: '#3f7a4f', grey: '#8b95a3', greyDark: '#6c7684', cream: '#efe6cc', gold: '#f4bd3f' };

const stops = [[0x9d, 0xd7, 0xf0], [0xf6, 0xc6, 0x9b], [0x7b, 0x5f, 0x9e], [0x1c, 0x23, 0x4a]], LONG = 4640;
const tone = (y) => { const t = Math.min(2.999, (y / LONG) * 3), i = Math.floor(t); return `rgb(${stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * (t - i))).join(' ')})`; };
export const open = (h, y, title, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Hand', 'kalam')}${face('Body', 'vollkorn')}text{font-family:Body,${fallback};font-weight:800}.hand{font-family:Hand,Body,${fallback};font-weight:700}
.breathe{animation:breathe 3s ease-in-out infinite alternate}
@keyframes breathe{from{transform:scale(1,1)}to{transform:scale(1.015,.975)}}
.blink{animation:blink 5s infinite}
@keyframes blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><radialGradient id="glow"><stop stop-color="#ffd98a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>${Array.from({ length: h / 40 }, (_, i) => `<rect y="${i * 40}" width="${w}" height="41" fill="${tone(y + i * 40)}"/>`).join('')}`;
export const paper = (x, y, w, h) => `<rect x="${x + 6}" y="${y + 8}" width="${w}" height="${h}" rx="22" fill="#000" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${c.paper}" stroke="${c.ink}" stroke-width="4"/><rect x="${x + 11}" y="${y + 11}" width="${w - 22}" height="${h - 22}" rx="14" fill="none" stroke="${c.edge}" stroke-width="3" stroke-dasharray="12 7"/>`;
const eye = (x, y, r, pupil = 0.4, dx = 0) => `<g class="blink" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${c.ink}" stroke-width="3"/><circle cx="${x + dx}" cy="${y}" r="${f(r * pupil)}" fill="${c.ink}"/></g>`;
export { eye };

// Totoro stands on 0,0, about 250 wide and 300 tall.
export function totoro(hands = '') {
  return `<path d="M-62-250Q-82-306-64-330Q-40-304-34-262Q0-272 34-262Q40-304 64-330Q82-306 62-250C108-214 136-140 128-76C120-14 70 4 0 4S-120-14-128-76C-136-140-108-214-62-250z" fill="${c.grey}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M0-156C60-156 96-112 96-68C96-22 52-6 0-6S-96-22-96-68C-96-112-60-156 0-156z" fill="${c.cream}"/><path d="M-48-126q12-14 24 0M-12-132q12-14 24 0M24-126q12-14 24 0M-66-100q12-14 24 0M-30-104q12-14 24 0M6-104q12-14 24 0M42-100q12-14 24 0" fill="none" stroke="${c.greyDark}" stroke-width="6" stroke-linecap="round"/>${eye(-46, -216, 17)}${eye(46, -216, 17)}<path d="M-13-208q13-11 26 0q-13 12-26 0z" fill="${c.ink}"/><path d="M-26-190Q0-178 26-190" fill="none" stroke="${c.ink}" stroke-width="3.500" stroke-linecap="round"/><path d="M-70-200l-58-8M-70-188l-60 6M-68-176l-54 20M70-200l58-8M70-188l60 6M68-176l54 20" stroke="${c.ink}" stroke-width="3" stroke-linecap="round"/><path d="M-64 2l-6 14M-48 4v14M-32 2l6 14M32 2l-6 14M48 4v14M64 2l6 14" stroke="${c.paper}" stroke-width="7" stroke-linecap="round"/>${hands || `<path d="M-116-150C-140-110-134-60-110-42-92-52-92-110-116-150zM116-150C140-110 134-60 110-42 92-52 92-110 116-150z" fill="${c.greyDark}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/>`}`;
}
export const hills = (h, a, b) => `<path d="M0 ${h - 70}Q160 ${h - 140} 330 ${h - 80}T660 ${h - 96}T960 ${h - 70}V${h}H0z" fill="${a}"/><path d="M0 ${h - 40}Q220 ${h - 90} 460 ${h - 40}T960 ${h - 52}V${h}H0z" fill="${b}"/>`;

const lantern = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5-11h10v3h-10zM-5 8h10v3h-10z" fill="${c.ink}"/><ellipse rx="8" ry="9" fill="${fill}" stroke="${c.ink}" stroke-width="1.500"/></g>`;
export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], lit = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 148 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = f(x + step / 2), my = y + row / 2;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="#27335f"><title>${counted(n, date)}</title></rect>`);
      lit.push(level ? `${level === 3 ? `<circle cx="${mx}" cy="${my}" r="22" fill="url(#glow)"/>` : ''}${lantern(mx, my, [0, 0.6, 0.85, 1.15][level], [0, '#d9633f', '#f08c3c', '#ffd95e'][level])}` : `<circle cx="${mx}" cy="${my}" r="2" fill="#5a68a0"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="414" font-size="24" fill="${c.ink}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, 3280, `Sibi Krishnamoorthy's past year: ${total} contributions as festival lanterns`, '.board rect:hover{fill:#4a5a96}.lit{pointer-events:none}')}${paper(28, 20, 904, 420)}
<text class="hand" x="58" y="88" font-size="54" fill="${c.ink}">${total.toLocaleString('en-US')} contributions</text><text x="60" y="126" font-size="27" fill="${c.red}">My past year, with a lantern for every active day</text>
<rect x="50" y="142" width="860" height="250" rx="10" fill="#27335f"/><g class="board">${cells.join('')}</g><g class="lit">${lit.join('')}</g>${labels.join('')}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'Totoro is napping' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="494" y="${440 + i * 38}" font-size="26" fill="${c.ink}">${esc(fit(t.title, 17))}<tspan fill="${c.red}"> ${esc(fit(t.artist, 11))}</tspan></text>`).join('');
  const note = (x, y, i) => `<path class="note" style="animation-delay:-${i * 0.8}s" d="M${x} ${y}h7v36a11 11 0 1 1-7-10zm7 0q22 6 18 28-5-15-18-15z" fill="${i % 2 ? c.paper : c.gold}" stroke="${c.ink}" stroke-width="3"/>`;
  const ocarina = `<path d="M-116-140C-140-100-112-60-56-118L-34-128-52-152z" fill="${c.greyDark}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M116-140C140-100 112-60 56-118L34-128 52-152z" fill="${c.greyDark}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-52-158C-30-188 40-186 62-166 70-150 40-126 0-128-36-130-56-140-52-158z" fill="#b76b3f" stroke="${c.ink}" stroke-width="5"/><g fill="${c.ink}"><circle cx="-20" cy="-158" r="5"/><circle cx="4" cy="-164" r="5"/><circle cx="28" cy="-160" r="5"/></g><path d="M-6-184l-4-16h20l-4 16z" fill="#b76b3f" stroke="${c.ink}" stroke-width="4"/>`;
  return `${open(H, 4000, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.sway{animation:sway 1.400s ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.note{animation:note 3s linear infinite}
@keyframes note{from{transform:translateY(40px);opacity:0}30%{opacity:1}to{transform:translateY(-90px);opacity:0}}
.fly{animation:fly 3s ease-in-out infinite alternate}
@keyframes fly{from{transform:translate(0,0);opacity:.3}to{transform:translate(14px,-22px);opacity:1}}`)}
<clipPath id="side"><rect x="484" width="428" height="640"/></clipPath><path d="M390 46a60 60 0 1 0 54 90a50 50 0 0 1-54-90z" fill="#fdf3c4"/>
${Array.from({ length: 14 }, (_, i) => `<circle class="fly" style="animation-delay:-${f(i * 0.37)}s" cx="${f(20 + noise(i) * 400)}" cy="${f(150 + noise(i + 9) * 380)}" r="4" fill="#ffe58a"/>`).join('')}
<path d="M0 548Q220 518 480 556T960 548V640H0z" fill="#1e3b2e"/><path d="M-10 528C120 502 300 512 460 540L444 566C300 546 140 540-10 566z" fill="#5c4230" stroke="${c.ink}" stroke-width="5"/>
<g transform="translate(228 522)"><g${on ? ' class="sway"' : ''}><g class="breathe">${totoro(on ? ocarina : '')}${on ? '' : `<path d="M-64-216q18 10 36 0M28-216q18 10 36 0" stroke="${c.ink}" stroke-width="5" fill="none"/>`}</g></g></g>${on ? [[60, 250], [370, 220], [96, 150], [330, 320]].map(([x, y], i) => note(x, y, i)).join('') : ''}
${paper(462, 40, 466, 520)}<g clip-path="url(#side)"><rect x="494" y="72" width="152" height="152" rx="10" fill="${c.ink}"/>${art ? `<svg x="502" y="80" width="136" height="136"><image href="${art}" width="136" height="136" preserveAspectRatio="xMidYMid slice"/></svg>` : `<g transform="translate(570 208) scale(.34)">${totoro()}</g>`}
<text class="hand" x="664" y="${top && !on ? 136 : 156}" font-size="32" fill="${c.red}">${top && !on ? `Played<tspan x="664" dy="40">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Zzz...'}</text>
<text class="hand" x="494" y="288" font-size="${long ? 36 : 46}" fill="${c.ink}">${esc(fit(title, long ? 24 : 18))}</text><text x="494" y="332" font-size="29" fill="${c.red}">${esc(top ? fit(top.artist, 24) : 'He wakes when a song is on')}</text>${list ? `<text class="hand" x="494" y="398" font-size="27" fill="${c.green}">Before that</text>${list}` : ''}</g></svg>`;
}
