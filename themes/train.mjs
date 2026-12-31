import { ago, counted, esc, f, face, fallback, fit, noise, sliver, width } from '../lib/svg.mjs';

// A window seat on a night train, in the rain.
export const c = { night: '#0a0f2b', dusk: '#3a2459', glow: '#a34a5c', coach: '#12302f', trim: '#c4924a', wood: '#4a2718', cream: '#ffeccb', amber: '#ffb13b', board: '#ffcc1a', ink: '#17120f' };
const fontFace = `${face('Led', 'doto')}${face('Hand', 'kalam')}text{font-family:Hand,${fallback};font-weight:700}.led{font-family:Led,Hand,${fallback}}`;

const PITCH = 36; // one building, one week
// Table top: boards with long straight grain.
const plank = (seed, y0, y1, count, board = 44) => {
  const tones = ['#5a3220', '#512c1b', '#603722', '#4b2818'];
  let out = '';
  for (let y = y0, k = 0; y < y1; y += board, k++) out += `<rect y="${y}" width="960" height="${board}" fill="${tones[k % 4]}"/><rect y="${y}" width="960" height="2" fill="#2b140c"/>`;
  for (let k = 0; k < count; k++) {
    const n = seed + k * 1.3, y = y0 + 4 + noise(n) * (y1 - y0 - 6);
    out += `<path d="${sliver(noise(n + 0.4) * 960, y, (noise(n + 0.7) - 0.5) * 0.02, 160 + noise(n + 0.2) * 420, 0.7 + noise(n + 0.9) * 1.5)}" fill="${noise(n + 0.6) > 0.45 ? '#3a1e12' : '#7d4a2e'}" opacity=".55"/>`;
  }
  return out;
};

// Far hills and towers, drawn to repeat every 960 units.
const skyline = (seed, base, tall, step) => {
  let d = `M0 500V${base}`;
  for (let x = 0; x < 960; x += step) d += `V${f(base - noise(seed + x) * tall)}H${x + step}`;
  return d + 'V500z';
};

const roofs = [
  (x, y) => `M${x + 14} ${y}v-20h2v20z`,
  (x, y) => `M${x + 5} ${y}v-8h12v8zM${x + 20} ${y}v-13h2v13z`,
  (x, y) => `M${x} ${y}l15-12 15 12z`,
  (x, y) => `M${x + 6} ${y}v-5h18v5z`,
  () => '',
];

function city(weeks, max) {
  const busiest = Math.max(1, ...weeks.map((w) => w.contributionDays.reduce((n, d) => n + d.contributionCount, 0)));
  return weeks.map((w, i) => {
    const sum = w.contributionDays.reduce((n, d) => n + d.contributionCount, 0), x = i * PITCH + 2, wide = 30;
    const top = Math.round(300 - Math.sqrt(sum / busiest) * 82 - noise(i + 3) * 22);
    const floors = w.contributionDays.map(({ date, weekday, contributionCount: n }) => {
      const share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, y = top + 8 + weekday * 15;
      return `${level === 3 ? `<circle cx="${x + 15}" cy="${y + 5}" r="24" fill="url(#halo)"/>` : ''}<path d="M${x + 4} ${y}h6v9h-6zM${x + 12} ${y}h6v9h-6zM${x + 20} ${y}h6v9h-6z" fill="${['#2b3159', '#c07a48', '#ffb347', '#fff0b8'][level]}"><title>${counted(n, date)}</title></path>`;
    }).join('');
    const light = Math.min(0.75, Math.sqrt(sum / busiest) * 0.85);
    return `<path d="M${x} 412V${top}h${wide}V412z${roofs[Math.floor(noise(i + 9) * roofs.length)](x, top)}" fill="${['#141a3f', '#181d47', '#10163a'][i % 3]}"/>${floors}${sum ? `<rect x="${x + 6}" y="414" width="18" height="${f(26 + light * 70)}" fill="url(#wet)" opacity="${f(light)}"/>` : ''}`;
  }).join('');
}

const drops = Array.from({ length: 120 }, (_, i) => {
  const r = 1.2 + noise(i + 0.7) ** 3 * 5.5, x = 60 + noise(i + 0.1) * 840, y = 160 + noise(i + 0.4) * 330;
  return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r)}" ry="${f(r * 1.16)}" fill="url(#drop)"/>`;
}).join('');
const runners = Array.from({ length: 16 }, (_, i) => {
  const x = 120 + noise(i + 5.3) * 820, long = 26 + noise(i + 8.1) * 50;
  return `<g class="run" style="animation-duration:${f(3.5 + noise(i + 2.2) * 5)}s;animation-delay:-${f(noise(i + 6.4) * 8)}s"><path d="M${f(x + long * 0.42)} ${f(150 - long)}L${f(x)} 150" stroke="url(#trail)" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="${f(x)}" cy="150" rx="3.2" ry="4.2" fill="url(#drop)"/></g>`;
}).join('');
const rain = Array.from({ length: 60 }, (_, i) => `M${f(noise(i + 0.3) * 1300 - 40)} ${f(noise(i + 0.9) * 400 + 120)}l-9 26`).join('');

const curtain = (x, flip) => `<g transform="translate(${x} 0)${flip ? ' scale(-1 1)' : ''}"><path d="M0 140H74C66 230 78 300 58 372 48 400 50 440 62 506H0z" fill="#7a2636"/><path d="M12 140C10 260 16 330 10 506H22C26 340 22 250 26 140zM40 140C38 250 42 320 32 380 30 420 34 460 38 506H48C40 450 40 410 44 380 56 310 50 240 54 140z" fill="#a13a45"/><path d="M28 140C26 250 30 330 24 506H31C34 340 32 250 36 140zM62 140C60 240 66 300 52 368 62 300 72 230 74 140z" fill="#4d1526"/><path d="M0 366Q30 380 60 362L57 382Q30 396 0 384z" fill="${c.trim}"/></g>`;

const code = [[0, 40, '#ff7f6e'], [48, 62, '#8fd8ff'], [0, 26, '#c4a5ff'], [34, 80, c.cream], [16, 54, '#8fe0a0'], [78, 48, c.amber], [16, 92, c.cream], [32, 44, '#8fd8ff'], [84, 36, '#ff7f6e'], [16, 30, '#c4a5ff'], [0, 18, c.cream]];
const lines = [0, 2, 4, 6, 7, 9, 10].map((from, row, all) => code.slice(from, all[row + 1]).map(([x, w, fill]) => `<rect class="type" style="animation-delay:${f(row * 0.7)}s" x="${x}" y="${row * 13}" width="${w}" height="5.500" rx="2.700" fill="${fill}"/>`).join('')).join('');
const laptop = `<g transform="translate(626 372)"><ellipse cx="112" cy="146" rx="170" ry="16" fill="#1a0b07" opacity=".55"/><path d="M8 0H216Q224 0 224 8V136H0V8Q0 0 8 0z" fill="#23262e"/><rect x="8" y="8" width="208" height="120" rx="3" fill="#0e1424"/><rect x="8" y="8" width="208" height="120" rx="3" fill="url(#screen)"/><g transform="translate(24 24)">${lines}</g><path d="M-22 136H246L254 146Q254 152 246 152H-22Q-30 152-30 146z" fill="#8d929b"/><path d="M-22 136H246L250 141H-26z" fill="#c9ccd2"/><path d="M86 136h52l-4 5H90z" fill="#5d626b"/></g>`;

// One side of the headphones; the other is its mirror image.
const cup = '<path d="M-52 60L-50 78" stroke="#c9ccd2" stroke-width="6" stroke-linecap="round"/><rect x="-46" y="66" width="20" height="54" rx="10" fill="#15161c"/><path d="M-42 74V112" stroke="#3b3d49" stroke-width="3" stroke-linecap="round"/><rect x="-68" y="68" width="27" height="50" rx="12" fill="#e0502e"/><path d="M-61 78V104" stroke="#ff9a72" stroke-width="4" stroke-linecap="round"/><path d="M-41 80V106" stroke="#9c2f17" stroke-width="3"/>';
const headphones = `<g transform="translate(196 372)"><ellipse cx="4" cy="152" rx="118" ry="12" fill="#1a0b07" opacity=".55"/>
<rect x="-92" y="134" width="184" height="20" rx="3" fill="#1f5a63"/><path d="M-78 138H92V150H-78z" fill="#f3e4c4"/><path d="M-78 142H92M-78 146H92" stroke="#c9b48c" stroke-width="1"/><rect x="-92" y="134" width="16" height="20" rx="3" fill="#2f7f86"/>
<rect x="-80" y="118" width="164" height="16" rx="3" fill="#8f2f45"/><path d="M-80 121H70V131H-80z" fill="#fbf0d6"/><path d="M-80 125H70M-80 128H70" stroke="#d3bf98" stroke-width="1"/><rect x="68" y="118" width="16" height="16" rx="3" fill="#b5485c"/><path d="M-50 118h12v24l-6-6-6 6z" fill="${c.amber}"/>
<path d="M-52 66C-58-20 58-20 52 66" fill="none" stroke="#23262e" stroke-width="13" stroke-linecap="round"/><path d="M-36 20C-20-2 20-2 36 20" fill="none" stroke="#4a4e5c" stroke-width="7" stroke-linecap="round"/><path d="M-50 40C-44-4-14-6 4-6" fill="none" stroke="#8d93a5" stroke-width="2.500" stroke-linecap="round"/>
${cup}<g transform="scale(-1 1)">${cup}</g></g>`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  // Open on the latest weeks; the rest of the year follows.
  const strip = weeks.length * PITCH, from = Math.max(0, weeks.length - 26) * PITCH, houses = city(weeks, max);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 640" role="img" aria-labelledby="t d">
<title id="t">Sibi Krishnamoorthy, applied AI and backend engineer</title>
<desc id="d">A window seat on a night train in the rain. The name glows on an LED board above the window. Outside, a city slides past over a river: each building is a week and each floor a day, ${total} contributions in the past year. Busy days are brightly lit. A laptop and a pair of headphones on two books sit on the table.</desc>
<style>${fontFace}
.city{transform:translateX(-${from}px);animation:pass ${f(strip / 24)}s -${f(from / 24)}s linear infinite}
@keyframes pass{from{transform:none}to{transform:translateX(-${strip}px)}}
.window:hover .city{animation-play-state:paused}
.far{animation:far 120s linear infinite}.mid{animation:far 70s linear infinite}
@keyframes far{to{transform:translateX(-960px)}}
.rain{animation:rain .55s linear infinite}
@keyframes rain{from{transform:translate(70px,-200px)}to{transform:none}}
.run{animation:run 6s cubic-bezier(.5,.1,.7,1) infinite}
@keyframes run{0%{transform:translate(0,-20px)}30%{transform:translate(-24px,60px)}45%{transform:translate(-30px,78px)}100%{transform:translate(-160px,420px)}}
.pole{animation:pole 9s linear infinite}
@keyframes pole{0%,88%{transform:none}100%{transform:translateX(-1300px)}}
.type{animation:type 9s steps(1) infinite both}
@keyframes type{0%{opacity:0}4%,100%{opacity:1}}
.coach{animation:sway 3.2s ease-in-out infinite alternate}
@keyframes sway{from{transform:translateY(-1px)}to{transform:translateY(1.5px)}}
.city path:hover{fill:#fff}
.glass{pointer-events:none}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="${c.night}"/><stop offset=".45" stop-color="${c.dusk}"/><stop offset=".74" stop-color="${c.glow}"/><stop offset=".75" stop-color="#1c1836"/><stop offset="1" stop-color="#0b0e26"/></linearGradient>
<linearGradient id="wet" x2="0" y2="1"><stop stop-color="#ffc46b"/><stop offset="1" stop-color="#ff8f4a" stop-opacity="0"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#ffd98a" stop-opacity=".6"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="moon"><stop stop-color="#fff6dc"/><stop offset=".22" stop-color="#ffeec4" stop-opacity=".9"/><stop offset=".3" stop-color="#f5d9b8" stop-opacity=".28"/><stop offset="1" stop-color="#d79ab0" stop-opacity="0"/></radialGradient>
<radialGradient id="drop" cx=".5" cy=".75" r=".75"><stop stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="#cfe0ff" stop-opacity=".25"/><stop offset="1" stop-color="#0a0f2b" stop-opacity=".45"/></radialGradient>
<linearGradient id="trail" gradientUnits="userSpaceOnUse" x1="0" y1="80" x2="0" y2="150"><stop stop-color="#dfe9ff" stop-opacity="0"/><stop offset="1" stop-color="#dfe9ff" stop-opacity=".55"/></linearGradient>
<radialGradient id="mist" cx=".5" cy=".45" r=".72"><stop offset=".62" stop-color="#cdd9f2" stop-opacity="0"/><stop offset="1" stop-color="#cdd9f2" stop-opacity=".34"/></radialGradient>
<linearGradient id="screen" x2="1" y2="1"><stop stop-color="#5a83c9" stop-opacity=".35"/><stop offset=".6" stop-color="#5a83c9" stop-opacity="0"/></linearGradient>
<linearGradient id="wall" x2="0" y2="1"><stop stop-color="#0c2423"/><stop offset="1" stop-color="#1b4543"/></linearGradient>
<radialGradient id="lamp" cx=".5" cy="0" r="1"><stop stop-color="#ffcf87" stop-opacity=".4"/><stop offset="1" stop-color="#ffcf87" stop-opacity="0"/></radialGradient>
<pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.500" cy="2.500" r="1.100" fill="#3b2410"/></pattern>
<filter id="bloom" x="-5%" y="-40%" width="110%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
<clipPath id="all"><rect width="960" height="640" rx="14"/></clipPath><clipPath id="pane"><rect x="44" y="152" width="872" height="346" rx="30"/></clipPath>
<g id="towers"><path d="${skyline(2, 392, 120, 32)}"/></g><g id="hills"><path d="${skyline(40, 404, 74, 20)}"/></g>
</defs>
<g clip-path="url(#all)"><rect width="960" height="640" fill="url(#wall)"/>
<g class="coach">
<g class="window" clip-path="url(#pane)"><rect x="40" y="150" width="880" height="350" fill="url(#sky)"/><circle cx="742" cy="214" r="112" fill="url(#moon)"/>
<g class="far" fill="#5b3560"><use href="#towers"/><use href="#towers" x="960"/></g><g class="mid" fill="#35254f"><use href="#hills"/><use href="#hills" x="960"/></g>
<rect x="40" y="410" width="880" height="90" fill="#0f1230"/>
<g class="city"><g>${houses}</g><g transform="translate(${strip} 0)">${houses}</g></g>
<path d="M40 412H920M60 424h120M240 430h90M420 422h150M650 432h110M800 424h90M90 446h160M330 450h120M540 444h90M700 452h170M50 470h120M260 474h180M520 468h140M760 476h120" stroke="#0a0f2b" stroke-width="2.500" opacity=".55"/>
<g class="glass"><path class="rain" d="${rain}" stroke="#cfdcff" stroke-width="1.200" opacity=".3"/>
<g class="pole"><rect x="1010" y="140" width="26" height="370" fill="#060818"/><rect x="1036" y="140" width="60" height="370" fill="#060818" opacity=".35"/></g>
<g>${drops}</g><g>${runners}</g>
<rect x="40" y="150" width="880" height="350" fill="url(#mist)"/><path d="M250 150H370L190 500H70zM410 150H440L260 500H230z" fill="#fff" opacity=".045"/></g></g>
<rect x="44" y="152" width="872" height="346" rx="30" fill="none" stroke="#071615" stroke-width="16"/><rect x="36" y="144" width="888" height="362" rx="36" fill="none" stroke="${c.trim}" stroke-width="5"/>
${curtain(28)}${curtain(932, true)}
<rect x="20" y="136" width="920" height="9" rx="4.500" fill="${c.trim}"/><rect x="20" y="136" width="920" height="3" rx="1.500" fill="#f0cd8a"/>
<rect x="28" y="16" width="904" height="108" rx="12" fill="#060505" stroke="#2c5553" stroke-width="5"/><rect x="38" y="25" width="884" height="90" fill="url(#dots)"/>
<g class="led" aria-hidden="true"><g filter="url(#bloom)" opacity=".7"><text class="led" x="50" y="76" font-size="70" fill="#ff8a1f">Sibi Krishnamoorthy</text></g><text class="led" x="50" y="76" font-size="70" fill="${c.amber}">Sibi Krishnamoorthy</text><text class="led" x="51" y="107" font-size="28" fill="#8ff0c0">Applied AI and backend engineer</text></g>
</g>
<rect y="508" width="960" height="132" fill="${c.wood}"/>${plank(12, 512, 640, 90)}<rect y="506" width="960" height="7" fill="#9a6a44"/><rect y="506" width="960" height="134" fill="url(#lamp)"/>
${laptop}${headphones}
<text x="36" y="608" font-size="22" style="fill:${c.cream};paint-order:stroke;stroke:#241009;stroke-width:5;stroke-linejoin:round">${total.toLocaleString('en-US')} contributions in the past year. Each building is a week, and each lit floor is a day.</text>
</g>
</svg>`;
}

const reel = (x, tape, spin) => `<circle cx="${x}" cy="146" r="${tape}" fill="#3a211a"/><g${spin ? ` class="reel" style="transform-origin:${x}px 146px"` : ''}><circle cx="${x}" cy="146" r="13" fill="${c.cream}"/>${[0, 60, 120].map((a) => `<rect x="${x - 2}" y="133" width="4" height="26" fill="#3a211a" transform="rotate(${a} ${x} 146)"/>`).join('')}<circle cx="${x}" cy="146" r="6" fill="#3a211a"/></g>`;

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks;
  const status = !top ? 'No tape' : top.playing ? 'Playing now' : `Last played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', on = Boolean(top?.playing);
  const long = width(title) > 20;
  const keys = [0, 1, 2, 3, 4].map((i) => { const down = on && i === 1; return `<rect x="${262 + i * 61}" y="${down ? 192 : 187}" width="55" height="${down ? 20 : 25}" rx="3" fill="${down ? '#e0502e' : '#e9dcc2'}"/><path transform="translate(${283 + i * 61} ${down ? 196 : 193})" d="${['M12 0V12L3 6zM2 0h2v12H2z', 'M2 0L13 6 2 12z', 'M1 0v12l6-6zM7 0v12l6-6z', 'M2 1h10v10H2z', 'M3 0h3v12H3zM9 0h3v12H9z'][i]}" fill="${down ? c.cream : '#4b3a30'}"/>`; }).join('');
  const list = rest.slice(0, 3).map((t, i) => `<g transform="translate(674 ${94 + i * 46})"><text class="ink" font-size="20">${esc(fit(t.title, 22))}</text><text class="soft" y="18" font-size="15">${esc(fit(t.artist, 21))}${t.at ? `, ${ago(t.at, now)}` : ''}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 240" role="img" aria-labelledby="t">
<title id="t">${esc(top ? `${status}: ${top.title} by ${top.artist}` : 'Nothing playing')}</title>
<style>${fontFace}
.ink{fill:#2a1a3a}.soft{fill:#8a4a3a}
.reel{animation:reel 2.6s linear infinite}
@keyframes reel{to{transform:rotate(-360deg)}}
.live{animation:live 1.6s ease-in-out infinite}
@keyframes live{50%{opacity:.35}}
@media(prefers-reduced-motion:reduce){.reel,.live{animation:none}}
</style>
<defs><clipPath id="card"><rect width="960" height="240" rx="14"/></clipPath><radialGradient id="pool" cx=".42" cy=".3" r=".7"><stop stop-color="#ffcf87" stop-opacity=".34"/><stop offset="1" stop-color="#1a0b07" stop-opacity=".45"/></radialGradient><linearGradient id="body" x2="0" y2="1"><stop stop-color="#3f7f86"/><stop offset="1" stop-color="#23525c"/></linearGradient></defs>
<g clip-path="url(#card)"><rect width="960" height="240" fill="${c.wood}"/>${plank(31, 0, 240, 120)}<rect width="960" height="240" fill="url(#pool)"/>
<g transform="rotate(-3 124 122)"><rect x="32" y="30" width="190" height="190" rx="5" fill="#120805" opacity=".5"/><rect x="24" y="22" width="190" height="190" rx="5" fill="#f6ead2"/>${art ? `<svg x="31" y="29" width="176" height="176"><image href="${art}" width="176" height="176" preserveAspectRatio="xMidYMid slice"/></svg>` : `<rect x="31" y="29" width="176" height="176" fill="#1d1c4d"/><circle cx="152" cy="80" r="24" fill="#ffeec4"/><path d="M31 160h22v-34h20v50h16v-70h24v58h18v-30h22v46h16v-62h20v48h18v39H31z" fill="#0a0f2b"/><path d="M60 136h6v7h-6zM96 116h6v7h-6zM96 134h6v7h-6zM140 146h6v7h-6zM176 130h6v7h-6z" fill="${c.amber}"/>`}</g>
<rect x="240" y="20" width="368" height="208" rx="16" fill="#120805" opacity=".5"/><rect x="234" y="12" width="368" height="208" rx="16" fill="url(#body)"/><rect x="234" y="12" width="368" height="208" rx="16" fill="none" stroke="#7fb8b8" stroke-width="2" opacity=".6"/>
<rect x="250" y="22" width="336" height="28" rx="4" fill="#0b0705"/><text class="led" x="260" y="43" font-size="20" fill="${c.amber}">${esc(status)}</text>${on ? '<circle class="live" cx="571" cy="36" r="5" fill="#ff4b2e"/>' : ''}
<rect x="250" y="58" width="336" height="122" rx="8" fill="#0b0705"/><rect x="260" y="64" width="316" height="110" rx="7" fill="#e0502e"/><rect x="270" y="70" width="296" height="54" rx="3" fill="${c.cream}"/><path d="M276 95H560M276 118H560" stroke="#d6a98a" stroke-width="1"/>
<text class="ink" x="279" y="92" font-size="${long ? 19 : 24}">${esc(fit(title, long ? 28 : 20))}</text><text class="soft" x="279" y="115" font-size="17">${esc(top ? fit(top.artist, 34) : 'Put a tape in')}</text>
<rect x="334" y="129" width="168" height="34" rx="17" fill="#140a08"/><svg x="334" y="129" width="168" height="34" viewBox="334 129 168 34">${reel(364, 27, on)}${reel(472, 19, on)}</svg><circle cx="270" cy="166" r="3" fill="#7d2613"/><circle cx="566" cy="166" r="3" fill="#7d2613"/>
<path d="M234 58h6M602 58h-6" stroke="#0b0705"/>${keys}
${list ? `<g transform="rotate(1.500 790 120)"><rect x="652" y="26" width="290" height="196" fill="#120805" opacity=".45"/><rect x="646" y="18" width="290" height="196" fill="#fbf0d6"/><path d="M646 76H936M646 122H936M646 168H936" stroke="#a9c3d6" stroke-width="1.200"/><path d="M664 18V214" stroke="#e58f86" stroke-width="1.500"/><text class="soft" x="674" y="60" font-size="21">Before that</text>${list}</g>` : ''}</g>
</svg>`;
}
