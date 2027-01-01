import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// A naturalist's field notebook of invented creatures. scripts/pictures/critters.mjs draws the cover, a page for each
// project and the specimen tags; here are the two parts that change: header() is the past year as a seed tray, and
// music() is Drummet, who drums while a song plays.
export const c = { ink: '#2f3a33', paper: '#f4efdc', line: '#c9d6c3', red: '#b4492f', teal: '#2f8f83', moss: '#7c9a4a', plum: '#7b4b86', sun: '#e9a93a', sky: '#a9cfd6', tape: '#e8d79a' };

export const open = (h, title, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Show', 'grandstander')}${face('Body', 'outfit')}text{font-family:Body,${fallback};font-weight:700}.show{font-family:Show,Body,${fallback};font-weight:800}
.breathe{animation:breathe 2.600s ease-in-out infinite alternate}
@keyframes breathe{from{transform:scale(1,1)}to{transform:scale(1.025,.965)}}
.blink{animation:blink 5s infinite}
@keyframes blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><rect width="${w}" height="${h}" fill="${c.paper}"/><path d="${Array.from({ length: h / 40 }, (_, i) => `M0 ${i * 40 + 20}H${w}`).join('')}" stroke="${c.line}" stroke-width="2"/>`;
export const tape = (x, y, turn) => `<rect x="${x - 50}" y="${y - 16}" width="100" height="32" fill="${c.tape}" opacity=".85" transform="rotate(${turn} ${x} ${y})"/>`;
export const note = (x, y, w, h) => `<rect x="${x + 5}" y="${y + 7}" width="${w}" height="${h}" fill="#000" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fffdf4" stroke="${c.ink}" stroke-width="3"/>${tape(x + 40, y + 4, -24)}${tape(x + w - 40, y + 4, 22)}`;
export const eye = (x, y, r) => `<g class="blink" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${c.ink}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${f(r * 0.5)}" fill="${c.ink}"/><circle cx="${f(x - r * 0.2)}" cy="${f(y - r * 0.2)}" r="${f(r * 0.17)}" fill="#fff"/></g>`;
export const edge = `stroke="${c.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;

// Drummet stands on 0,0: a plum, drum-bellied creature with three crest leaves and two mallet arms.
export function drummet(playing, asleep) {
  const arm = (s) => `<g class="${playing ? 'beat' : ''}" style="animation-delay:${s < 0 ? 0 : -0.25}s;transform-origin:${s * 96}px -120px"><path d="M${s * 96} -120Q${s * 160} -130 ${s * 150} -76" fill="none" stroke="${c.ink}" stroke-width="22" stroke-linecap="round"/><path d="M${s * 96} -120Q${s * 160} -130 ${s * 150} -76" fill="none" stroke="${c.plum}" stroke-width="13" stroke-linecap="round"/><circle cx="${s * 148}" cy="-70" r="19" fill="${c.sun}" ${edge}/></g>`;
  return `<path d="M0-214Q-14-268-62-268Q-52-224 0-214Q-6-280 12-296Q44-262 0-214Q14-262 66-258Q52-216 0-214z" fill="${c.moss}" ${edge}/><path d="M-108-30C-132-150-76-218 0-218S132-150 108-30Q60 4 0 2Q-60 4-108-30z" fill="${c.plum}" ${edge}/>
<ellipse cy="-68" rx="72" ry="52" fill="#fffdf4" ${edge}/><ellipse cy="-68" rx="46" ry="32" fill="none" stroke="${c.red}" stroke-width="5" stroke-dasharray="10 9"/>
${asleep ? `<path d="M-56-160q18 14 36 0M20-160q18 14 36 0" fill="none" ${edge}/>` : `${eye(-38, -162, 22)}${eye(38, -162, 22)}`}<path d="M-18-132Q0-${playing ? 106 : 122} 18-132" fill="none" ${edge}/><g fill="${c.sun}" ${edge}><ellipse cx="-48" cy="2" rx="30" ry="15"/><ellipse cx="48" cy="2" rx="30" ry="15"/></g>${arm(-1)}${arm(1)}`;
}

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], plants = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 150 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = f(x + step / 2), my = y + row / 2;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="#6b4f3a"><title>${counted(n, date)}</title></rect>`);
      const leaf = (s) => `<path d="M${mx} ${my + 9}q0-${6 * s} ${-9 * s}-${8 * s}q0 ${8 * s} ${9 * s} ${8 * s}q0-${8 * s} ${9 * s}-${10 * s}q0 ${10 * s}-${9 * s} ${10 * s}" fill="#b8e06a"/>`;
      plants.push(level === 3 ? `${leaf(1)}<circle cx="${mx}" cy="${my - 7}" r="7" fill="#ff8fb1"/><circle cx="${mx}" cy="${my - 7}" r="2.500" fill="#ffe27a"/>` : level ? leaf(level === 2 ? 1 : 0.65) : `<circle cx="${mx}" cy="${my}" r="1.800" fill="#a58c74"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="418" font-size="23" fill="${c.ink}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as plants in a seed tray`, '.board rect:hover{fill:#a07c5e}.plants{pointer-events:none}')}${note(28, 22, 904, 424)}
<text class="show" x="58" y="94" font-size="50" fill="${c.teal}">${total.toLocaleString('en-US')} contributions</text><text x="60" y="128" font-size="26" fill="${c.red}">A sprout for every active day. My busiest ones flowered.</text>
<g class="board">${cells.join('')}</g><g class="plants">${plants.join('')}</g>${labels.join('')}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'Drummet is asleep' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="494" y="${440 + i * 38}" font-size="25" fill="${c.ink}">${esc(fit(t.title, 17))}<tspan fill="${c.red}"> ${esc(fit(t.artist, 11))}</tspan></text>`).join('');
  const quaver = (x, y, i) => `<path class="rise" style="animation-delay:-${i * 0.7}s" d="M${x} ${y}h8v38a12 12 0 1 1-8-11zm8 0q24 6 20 30-6-16-20-16z" fill="${i % 2 ? c.teal : c.sun}" stroke="${c.ink}" stroke-width="3"/>`;
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.beat{animation:beat .5s ease-in-out infinite alternate}
@keyframes beat{from{transform:rotate(-8deg)}to{transform:rotate(14deg)}}
.rise{animation:rise 2.800s linear infinite}
@keyframes rise{from{transform:translateY(40px);opacity:0}30%{opacity:1}to{transform:translateY(-80px);opacity:0}}`)}
<clipPath id="side"><rect x="484" width="428" height="640"/></clipPath><path d="M0 552Q240 516 480 552T960 544V640H0z" fill="${c.moss}"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${f(noise(i) * 940 + 10)}" cy="${f(566 + noise(i + 30) * 66)}" r="4" fill="${i % 2 ? '#fffdf4' : c.sun}"/>`).join('')}
<ellipse cx="236" cy="552" rx="160" ry="18" fill="#000" opacity=".2"/><g transform="translate(236 538)"><g class="breathe">${drummet(on, !on)}</g></g>${on ? [[46, 220], [390, 190], [110, 120], [330, 110]].map(([x, y], i) => quaver(x, y, i)).join('') : ''}
${note(462, 44, 466, 512)}<g clip-path="url(#side)"><rect x="494" y="76" width="152" height="152" fill="${c.sky}" stroke="${c.ink}" stroke-width="3"/>${art ? `<svg x="502" y="84" width="136" height="136"><image href="${art}" width="136" height="136" preserveAspectRatio="xMidYMid slice"/></svg>` : `<g transform="translate(570 214) scale(.4)">${drummet(false, false)}</g>`}
<text class="show" x="664" y="${top && !on ? 138 : 160}" font-size="28" fill="${c.red}">${top && !on ? `Played<tspan x="664" dy="38">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Zzz...'}</text>
<text class="show" x="494" y="292" font-size="${long ? 32 : 40}" fill="${c.teal}">${esc(fit(title, long ? 23 : 17))}</text><text x="494" y="336" font-size="29" fill="${c.red}">${esc(top ? fit(top.artist, 24) : 'Wakes when a song is on')}</text>${list ? `<text class="show" x="494" y="398" font-size="24" fill="${c.plum}">Before that</text>${list}` : ''}</g></svg>`;
}
