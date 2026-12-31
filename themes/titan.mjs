import { ago, counted, esc, face, fallback, fit, width } from '../lib/svg.mjs';

// Inspired by Attack on Titan. Every shape here is original; no artwork from the series is used.
export const c = { ink: '#1f1512', stone: '#8d7a63', cream: '#fbeccb', gold: '#ffc94d', ember: '#e8622a', flesh: '#8a2c1c', cloak: '#234a37', flare: '#5fd068' };
const fontFace = `${face('Big', 'grenze-gotisch')}${face('Body', 'grenze')}text{font-family:Body,${fallback}}.big{font-family:Big,Body,${fallback}}`;

const f = (n) => +n.toFixed(1);
const noise = (n) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1; // fixed scatter, same every run

// Hair blown to the right: long tapering locks from the crown.
const locks = Array.from({ length: 26 }, (_, i) => {
  const t = i / 25, x = -84 + t * 168, y = 58 - Math.sin(t * Math.PI) * 72;
  const long = 70 + noise(i + 3) * 70, drop = -34 + t * 90 + noise(i + 40) * 26;
  return `M${f(x - 13)} ${f(y + 12)}Q${f(x + 8)} ${f(y - 34)} ${f(x + long)} ${f(y + drop)}Q${f(x + long * 0.45)} ${f(y + drop * 0.3 + 8)} ${f(x + 15)} ${f(y + 22)}z`;
}).join('');

const teeth = Array.from({ length: 10 }, (_, i) => {
  const x = -45 + i * 9, bend = ((i - 4.5) / 4.5) ** 2 * 7;
  return `<rect x="${x}" y="${f(177 - bend)}" width="8" height="15" rx="2.5"/><rect x="${x + 0.5}" y="${f(195 - bend)}" width="7.5" height="13" rx="2.5"/>`;
}).join('');

// Exposed muscle: strands running from cheekbone to jaw.
const strands = [-1, 1].map((s) => Array.from({ length: 7 }, (_, i) => `M${s * (84 - i * 5)} ${112 + i * 5}Q${s * (76 - i * 3)} ${160 + i * 4} ${s * (54 - i * 3)} ${222 + i * 3}`).join('')).join('');

const hand = (x) => [0, 1, 2, 3].map((i) => `<path d="M${x + i * 25} 366v-${[34, 44, 42, 32][i]}a11 11 0 0 1 22 0v${[34, 44, 42, 32][i]}a11 9 0 0 1-22 0z"/>`).join('');

const steam = (from, to) => Array.from({ length: 22 }, (_, i) => `<circle class="puff" cx="${f(560 + noise(i + 11) * 300)}" cy="${f(300 + noise(i + 31) * 40)}" r="${f(34 + noise(i + 51) * 40)}" style="animation-delay:-${f(noise(i + 71) * 9)}s"/>`).slice(from, to).join('');
const embers = Array.from({ length: 34 }, (_, i) => `<circle class="spark" cx="${f(noise(i + 5) * 960)}" cy="${f(60 + noise(i + 25) * 270)}" r="${f(1 + noise(i + 45) * 2.2)}" style="animation-delay:-${f(noise(i + 65) * 7)}s"/>`).join('');

export function header(cal) {
  const { totalContributions: total, weeks } = cal;
  const top = 352, pitch = 960 / weeks.length, row = 24;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const stones = weeks.map((w, i) => w.contributionDays.map(({ date, weekday, contributionCount: n }) => {
    const share = Math.sqrt(n / max);
    const fill = !n ? ['#6f5f4d', '#766552', '#695947'][Math.floor(noise(i * 7 + weekday) * 3)] : share > 0.5 ? c.gold : share > 0.25 ? '#e9a24a' : '#b98a55';
    return `<rect x="${f(i * pitch + 0.8)}" y="${top + weekday * row + 0.8}" width="${f(pitch - 1.6)}" height="${row - 1.6}" rx="1.5" fill="${fill}"><title>${counted(n, date)}</title></rect>`;
  }).join('')).join('');
  const parapet = Array.from({ length: 24 }, (_, i) => `M${i * 40 + 4} ${top - 8}v-11h26v11z`).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 590" role="img" aria-labelledby="t d">
<title id="t">Sibi Krishnamoorthy, applied AI and backend engineer</title>
<desc id="d">A giant rises behind a great wall at dusk while a cloaked scout swings toward it on cables. Each column of stones in the wall is a week and each stone a day, ${total} contributions in the past year. Busier days glow.</desc>
<style>${fontFace}
text{fill:${c.ink}}
.puff{fill:url(#soft);opacity:0;animation:rise 9s linear infinite}
@keyframes rise{0%{opacity:0;transform:none}25%{opacity:.85}100%{opacity:0;transform:translate(46px,-250px)}}
.spark{fill:${c.cream};animation:drift 7s linear infinite}
@keyframes drift{0%{opacity:0;transform:translate(-30px,30px)}40%{opacity:1}100%{opacity:0;transform:translate(50px,-60px)}}
.swing{transform-origin:628px 150px;animation:swing 4.6s ease-in-out infinite alternate}
@keyframes swing{from{transform:rotate(4deg)}to{transform:rotate(-6deg)}}
.eye{animation:glow 5s ease-in-out infinite}
@keyframes glow{50%{opacity:.55}}
#wall rect:hover{fill:${c.cream};stroke:${c.cream};stroke-width:3}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.puff{opacity:.25}}
</style>
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#f7dc9b"/><stop offset=".55" stop-color="#f0a044"/><stop offset="1" stop-color="#cf4a1f"/></linearGradient>
<radialGradient id="soft"><stop stop-color="#fff6dd"/><stop offset=".45" stop-color="#fff6dd" stop-opacity=".55"/><stop offset="1" stop-color="#fff6dd" stop-opacity="0"/></radialGradient>
<clipPath id="all"><rect width="960" height="590" rx="14"/></clipPath>
<clipPath id="skin"><path d="M-88 62C-92 8-52-20 0-20S92 8 88 62C94 120 84 168 66 214L58 300H-58L-66 214C-84 168-94 120-88 62z"/></clipPath>
</defs>
<g clip-path="url(#all)">
<rect width="960" height="590" fill="url(#sky)"/>
<circle cx="700" cy="170" r="168" fill="#fff3cf" opacity=".55"/>
<path d="M0 306l60-34 50 20 70-44 64 40 58-22 80 38 60-20 90 34H960v60H0z" fill="#b2441f" opacity=".45"/>
<g>${steam(0, 17)}</g>
<g transform="translate(700 86)">
<path d="M-250 300C-220 236-120 226-64 206H64c56 20 156 30 186 94z" fill="${c.flesh}"/>
<path d="M-200 262C-150 240-104 236-70 226M200 262C150 240 104 236 70 226M-150 284C-110 262-80 256-56 252M150 284C110 262 80 256 56 252" fill="none" stroke="#c4553a" stroke-width="4" stroke-linecap="round"/>
<g clip-path="url(#skin)"><rect x="-110" y="-30" width="220" height="340" fill="${c.flesh}"/>
<path d="${strands}" fill="none" stroke="#c4553a" stroke-width="3" stroke-linecap="round"/>
<path d="M22-30H110V310H40C64 220 52 120 22-30z" fill="${c.ink}" opacity=".32"/></g>
<path d="M-70 92L-18 108-22 130Q-52 136-66 116zM70 92L18 108 22 130Q52 136 66 116z" fill="${c.ink}"/>
<g class="eye" fill="${c.gold}"><circle cx="-41" cy="117" r="7"/><circle cx="41" cy="117" r="7"/></g>
<path d="M-9 128L-13 156H13L9 128" fill="${c.ink}" opacity=".7"/>
<path d="M-60 166Q0 184 60 166L52 206Q0 226-52 206z" fill="${c.ink}"/><g fill="${c.cream}">${teeth}</g>
<path d="${locks}M-90 74C-96 0-50-30 0-30S96 0 90 74L66 50 48 84 26 44 4 80-18 42-42 86-62 48z" fill="${c.ink}"/>
</g>
<g opacity=".6">${steam(17, 22)}</g><g>${embers}</g>
<g fill="none" stroke="${c.ink}" stroke-width="2.4" stroke-linecap="round"><path d="M470 176q8-9 14 0q6-9 14 0M520 214q6-7 11 0q5-7 11 0M438 226q5-6 9 0q4-6 9 0"/></g>
<g id="wall"><rect y="${top - 8}" width="960" height="${7 * row + 12}" fill="#43372c"/><path d="${parapet}M0 ${top - 9}H960v9H0z" fill="${c.stone}"/>${stones}</g>
<g fill="${c.flesh}" stroke="${c.ink}" stroke-width="3">${hand(478)}${hand(826)}</g>
<g class="swing"><path d="M628 150L372 240M628 172L376 246" stroke="${c.ink}" stroke-width="1.6"/>
<g transform="translate(360 242) rotate(-22) scale(1.35)">
<path d="M6-10C-18-20-44-12-66 6-52 4-50 8-58 20-40 12-34 16-38 28-20 16-4 14 8 12z" fill="${c.cloak}" stroke="${c.ink}" stroke-width="2" stroke-linejoin="round"/>
<path d="M4-8C14-12 22-6 20 4L6 14-8 22-24 36-30 32-16 14-4 4zM2 10L8 30-2 46-8 43-2 29-8 14z" fill="${c.ink}"/>
<circle cx="22" cy="-12" r="8.5" fill="${c.ink}"/><path d="M14-16l-7-3 6-1-4-6 8 3 2-5 5 4 5-2 1 6 4 3-7 0z" fill="${c.ink}"/>
<path d="M18 0L38 8M14 6L30 18" stroke="${c.ink}" stroke-width="4.5" stroke-linecap="round"/><path d="M36 8L70-14M29 17L66 12" stroke="${c.cream}" stroke-width="2.6" stroke-linecap="round"/><path d="M36 8L70-14M29 17L66 12" stroke="${c.ink}" stroke-width=".7"/>
</g></g>
<text class="big" x="38" y="78" font-size="68" font-weight="700">Sibi</text>
<text class="big" x="38" y="138" font-size="68" font-weight="700">Krishnamoorthy</text>
<text x="40" y="174" font-size="25">Applied AI and backend engineer</text>
<rect y="${top + 7 * row + 3}" width="960" height="80" fill="${c.ink}"/>
<text x="40" y="564" font-size="23" style="fill:${c.cream}">${total.toLocaleString('en-US')} contributions in the past year. Each column of stone is a week, and busy days glow.</text>
</g>
</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks;
  const status = !top ? 'No signal' : top.playing ? 'Playing now' : `Last played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing';
  const long = width(title) > 19;
  const trail = 'M626 226C612 196 640 176 624 146S636 100 622 72 632 44 628 34';
  const list = rest.slice(0, 3).map((t, i) => `<g transform="translate(676 ${90 + i * 49})"><text font-size="20">${esc(fit(t.title, 27))}</text><text class="dim" y="19" font-size="16">${esc(fit(t.artist, 21))}${t.at ? `, ${ago(t.at, now)}` : ''}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 240" role="img" aria-labelledby="t">
<title id="t">${esc(top ? `${status}: ${top.title} by ${top.artist}` : 'Nothing playing')}</title>
<style>${fontFace}
text{fill:${c.cream}}.dim{fill:#b9cdb8}
.smoke{fill:none;stroke-linecap:round}
.up{animation:up 5s linear infinite}
@keyframes up{to{stroke-dashoffset:-104}}
.head{animation:burn 1.7s ease-in-out infinite}
@keyframes burn{50%{opacity:.6}}
@media(prefers-reduced-motion:reduce){.up,.head{animation:none}}
</style>
<rect width="960" height="240" rx="14" fill="${c.cloak}"/>
<rect x="20" y="20" width="200" height="200" fill="${c.ink}"/>
${art ? `<svg x="26" y="26" width="188" height="188"><image href="${art}" width="188" height="188" preserveAspectRatio="xMidYMid slice"/></svg>` : `<path d="M70 164V84h100v80M70 104h100M70 124h100M70 144h100M95 84v20M145 84v20M120 104v20M95 124v20M145 124v20M120 144v20" fill="none" stroke="${c.stone}" stroke-width="4"/>`}
<text class="dim" x="250" y="76" font-size="20">${esc(status)}</text>
<text class="big" x="250" y="${long ? 118 : 122}" font-size="${long ? 32 : 44}" font-weight="600">${esc(fit(title, long ? 25 : 19))}</text>
<text x="250" y="156" font-size="24">${esc(top ? fit(top.artist, 34) : 'Check back in a while')}</text>
${top?.playing
    ? `<g stroke="${c.flare}"><path class="smoke" d="${trail}" stroke-width="22" opacity=".28"/><path class="smoke up" d="${trail}" stroke-width="13" stroke-dasharray="30 22" opacity=".6"/><path class="smoke" d="${trail}" stroke-width="4"/></g><circle class="head" cx="628" cy="32" r="13" fill="${c.flare}"/><circle cx="628" cy="32" r="6" fill="${c.cream}"/>`
    : `<path class="smoke" d="${trail}" stroke="#7f9483" stroke-width="14" opacity=".25"/>`}
${list ? `<text class="dim" x="676" y="54" font-size="18">Before that</text>${list}` : ''}
</svg>`;
}
