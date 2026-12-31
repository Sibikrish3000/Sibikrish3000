import { ago, counted, esc, face, fallback, fit, width } from '../lib/svg.mjs';

// Inspired by Attack on Titan. Every shape here is original; no artwork from the series is used.
export const c = { ink: '#1f1512', stone: '#8d7a63', cream: '#fbeccb', gold: '#ffc94d', ember: '#e8622a', flesh: '#8a2c1c', cloak: '#234a37', flare: '#5fd068' };
const fontFace = `${face('Big', 'grenze-gotisch')}${face('Body', 'grenze')}text{font-family:Body,${fallback}}.big{font-family:Big,Body,${fallback}}`;

const f = (n) => +n.toFixed(1);
const noise = (n) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1; // fixed scatter, same every run

// One lock of hair: a curve from root to tip that tapers to a point.
const lock = ([x, y], [ax, ay], [bx, by], [tx, ty], w) => {
  const len = Math.hypot(ax - x, ay - y) || 1, nx = (-(ay - y) / len) * w, ny = ((ax - x) / len) * w;
  return `M${f(x + nx)} ${f(y + ny)}C${f(ax + nx)} ${f(ay + ny)} ${f(bx + nx * 0.6)} ${f(by + ny * 0.6)} ${f(tx)} ${f(ty)}C${f(bx - nx * 0.6)} ${f(by - ny * 0.6)} ${f(ax - nx)} ${f(ay - ny)} ${f(x - nx)} ${f(y - ny)}z`;
};
// Long locks streaming back from the scalp, lower ones hanging heavier, tips curling up.
const mane = (from, count, reach) => Array.from({ length: count }, (_, i) => {
  const s = i + from, t = (i + noise(s) * 0.7) / count;
  const x = 690 + Math.sin(t * 2.1) * 118, y = 62 + t * 190;
  const long = reach * (0.7 + noise(s + 20) * 0.6), fall = 18 + t * 46 + noise(s + 60) * 26, curl = noise(s + 90) * 40 - 8;
  return lock([x, y], [x + long * 0.35, y - 16 + t * 14], [x + long * 0.8, y + fall + 10], [x + long, y + fall - curl], 5 + noise(s + 40) * 6);
}).join('');
const fringe = [[604, 128, 634, 40], [622, 112, 640, 52], [612, 156, 626, 66], [636, 138, 648, 70], [650, 122, 660, 74], [664, 146, 676, 84], [588, 92, 622, 34]]
  .map(([tx, ty, ax, ay], i) => lock([686 + i * 2, 66 + i], [ax + 18, ay], [ax - 14, ay + 22], [tx, ty], 5.5)).join('');
const cowlick = [[752, 14, 700, 18], [798, 26, 730, 14], [724, 10, 690, 26]].map(([tx, ty, ax, ay]) => lock([694, 62], [ax - 8, ay + 14], [ax + 18, ay - 8], [tx, ty], 5)).join('');

const fangs = (x0, x1, y0, y1, count, h) => Array.from({ length: count }, (_, i) => {
  const t = i / count, w = (x1 - x0) / count, x = x0 + t * (x1 - x0), y = y0 + t * (y1 - y0), tall = h * (1.15 - t * 0.35) * (0.85 + noise(i + h + 30) * 0.3);
  return `M${f(x)} ${f(y)}L${f(x + w * 0.35)} ${f(y + tall)}L${f(x + w * 0.65)} ${f(y + tall)}L${f(x + w)} ${f(y + (y1 - y0) / count)}z`;
}).join('');

const titan = `<g>
<path d="M548 366C588 318 650 326 694 292L836 262C856 312 926 316 972 344V372H548z" fill="#a52a18"/>
<path d="M600 344C640 326 676 326 704 300M700 372L716 296M744 372L748 290M792 372L780 284M842 372L812 276M900 352C870 330 846 316 836 290" fill="none" stroke="#6e160d" stroke-width="7" stroke-linecap="round"/>
<path d="M622 350C660 334 690 330 712 310M730 366L734 300M822 340L804 290" fill="none" stroke="#dc5a35" stroke-width="4" stroke-linecap="round"/>
<path d="M664 60L640 104 630 126 616 140 624 154 592 186 597 196 614 199 604 209 646 214 690 212 702 236 688 258 644 264 607 259 598 288 612 307 652 309 702 296 720 330H834L842 180 800 70z" fill="#b8321d"/>
<path d="M642 213L692 209 706 236 690 262 640 265 662 240z" fill="#3a0b08"/>
<path d="M700 246C676 226 646 228 618 242 640 254 672 262 696 258z" fill="#7d1a18"/>
<path d="M616 140L650 134 690 142 676 150 650 172 632 166 624 154z" fill="#3a0b08"/>
<path d="M592 186L624 154 634 168 622 188 614 199 597 196z" fill="#d9502c"/><path d="M604 190l14-4-4 11z" fill="#3a0b08"/>
<path d="M650 174L696 158 712 196 692 208 640 206z" fill="#cf4526"/><path d="M598 288L610 266 650 272 690 268 652 294 616 300z" fill="#d04626"/>
<path d="M696 158L742 140 760 230 722 296 702 296 716 238z" fill="#8c2012"/>
<path d="M704 168L722 228M716 162L736 224M694 272L724 246M690 284L722 268M640 104L672 116M634 118L664 126" fill="none" stroke="#6e160d" stroke-width="3" stroke-linecap="round"/>
<g fill="${c.cream}"><path d="${fangs(605, 690, 207, 212, 10, 15)}"/><path d="${fangs(608, 684, 261, 262, 9, -14)}"/></g>
<circle cx="648" cy="154" r="30" fill="url(#soft)" class="eye"/><ellipse cx="648" cy="154" rx="9" ry="6.5" fill="#fff"/>
<g fill="#54281a"><path class="wind" d="${mane(100, 26, 200)}"/></g>
<path d="M668 78C676 40 770 26 816 84 852 134 850 212 838 278L812 262 794 288 776 236 764 252 750 186 738 200 722 138 708 146 696 104z" fill="${c.ink}"/>
<path d="M738 186L806 168 758 214z" fill="#b8321d"/><path d="M748 190L786 178 758 204z" fill="#6e160d"/>
<g fill="${c.ink}"><path class="wind late" d="${mane(0, 34, 160)}"/><path class="wind" d="${fringe}${cowlick}"/></g>
</g>`;

// Flat, faceless and leaping to the right. The origin is the hip.
const limb = (d, w, color) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const steel = '#e4e2dc', tan = '#a8713f', strap = '#5a3a22', skin = '#ffe3bd', box = '#8f9d94', boot = '#3b2519', cloth = '#ece8df';
const soldier = `<g>
<path d="M-26-114L-120-140-124-131-28-104z" fill="${steel}"/>${limb('M26-60L4-88-18-106', 14, tan)}<circle cx="-22" cy="-108" r="7.5" fill="${skin}"/>${limb('M-28-110L-14-105', 6, '#6d746f')}
<path d="M-22-102C-60-60-150-70-146-20-142 14-84 8-52 14" fill="none" stroke="#3d423e" stroke-width="2"/>
<path d="M-74-4L-6-20 2 2-66 20z" fill="#74827a"/>
${limb('M-12 14L-52 40-78 48', 21, cloth)}${limb('M-70 46L-108 60', 17, boot)}<path d="M-102 50L-128 48-134 58-104 70z" fill="${boot}"/>${limb('M-42 24L-34 42M-54 31L-47 48', 4, strap)}
${limb('M4 14L50 32', 25, cloth)}${limb('M50 32L42 58', 21, cloth)}${limb('M43 58L34 86', 17, boot)}<path d="M26 82L42 80 62 92 60 99 26 98z" fill="${boot}"/>${limb('M18 6L10 30M32 11L24 36M38 40L58 48', 4, strap)}
<path d="M-18-12L20 0 22 14 8 28-32 16z" fill="#33191a"/>
<path d="M-16-14L20 0 54-50 28-70z" fill="#efe9c9"/><path d="M-16-14L4-7 34-66 26-72z" fill="${tan}"/><path d="M20 0L12-3 46-54 56-50z" fill="${tan}"/>${limb('M-16-13L20 0', 6, strap)}${limb('M10-6L38-54', 3.5, strap)}
<path d="M-70 12L2-6 10 16-60 38z" fill="${box}"/><path d="M-64 23L6 5" stroke="#66736b" stroke-width="2.5"/><circle cx="6" cy="2" r="8" fill="#5b6660"/>
<g class="cape"><path d="M62-62C50-86 26-88 6-78-26-104-68-112-116-92-100-86-94-76-104-60-124-54-146-44-164-20-126-30-104-20-84-4-58-24-30-20-8-30 20-30 48-38 62-62z" fill="#2f5a41"/><path d="M22-78C-14-70-62-78-104-60-68-62-34-52-8-30 6-44 14-60 22-78zM40-46C10-44-40-44-84-4-58-24-30-20-8-30 14-30 30-36 40-46z" fill="#234634"/></g>
<path d="M36-78L56-66 50-58 34-66z" fill="${skin}"/><path d="M34-72L44-60 62-62 58-52 40-52 30-66z" fill="#234634"/>
<path d="M36-104C40-84 50-72 60-72 72-74 78-92 74-108z" fill="${skin}"/>
<path d="M30-86C22-108 30-134 56-136 60-142 66-142 70-140 66-138 66-136 68-134 82-130 88-114 82-94L78-104 74-92 68-108 62-92 54-110 48-94 44-104 42-84 36-92 38-78z" fill="${c.ink}"/><path d="M30-104L18-100 28-112 18-114 32-122 26-130 42-130z" fill="${c.ink}"/>
<path d="M126-86L212-138 220-130 132-76z" fill="${steel}"/>${limb('M52-54L88-50 112-68', 14, tan)}<circle cx="118" cy="-74" r="8" fill="${skin}"/>${limb('M110-70L128-82', 6.5, '#6d746f')}
<path d="M112-66C140-20 70 34 8 8" fill="none" stroke="#3d423e" stroke-width="2"/>
</g>`;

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
.swing{transform-origin:640px 334px;animation:swing 4.6s ease-in-out infinite alternate}
@keyframes swing{from{transform:rotate(.6deg)}to{transform:rotate(-1.8deg)}}
.wind{transform-origin:730px 120px;animation:wind 3.4s ease-in-out infinite alternate}.late{animation-delay:-1.3s}
@keyframes wind{from{transform:rotate(-1.6deg)}to{transform:rotate(2.4deg) skewY(1.5deg)}}
.cape{transform-origin:50px -66px;animation:flap 1.9s ease-in-out infinite alternate}
@keyframes flap{from{transform:rotate(-3deg)}to{transform:rotate(5deg) scaleX(.96)}}
.eye{animation:glow 5s ease-in-out infinite}
@keyframes glow{50%{opacity:.55}}
#wall rect:hover{fill:${c.cream};stroke:${c.cream};stroke-width:3}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.puff{opacity:.25}}
</style>
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#fdf4df"/><stop offset=".38" stop-color="#fbe2ae"/><stop offset=".62" stop-color="#f0a53f"/></linearGradient>
<radialGradient id="soft"><stop stop-color="#fff6dd"/><stop offset=".45" stop-color="#fff6dd" stop-opacity=".55"/><stop offset="1" stop-color="#fff6dd" stop-opacity="0"/></radialGradient>
<clipPath id="all"><rect width="960" height="590" rx="14"/></clipPath>
</defs>
<g clip-path="url(#all)">
<rect width="960" height="590" fill="url(#sky)"/>
<path d="M-40 330L330-20H420L70 330zM300 340L640-20H670L360 340zM620 340L960 20V110L720 340z" fill="#f3b45c" opacity=".28"/>
<g>${steam(0, 17)}</g>
${titan}
<g opacity=".3">${steam(17, 22)}</g><g>${embers}</g>
<g class="swing"><path d="M352 234Q480 300 700 314M346 240Q470 318 690 330" fill="none" stroke="${c.ink}" stroke-width="1.6"/><g transform="translate(345 232) scale(.84)">${soldier}</g></g>
<g id="wall"><rect y="${top - 8}" width="960" height="${7 * row + 12}" fill="#43372c"/><path d="${parapet}M0 ${top - 9}H960v9H0z" fill="${c.stone}"/>${stones}</g>
<g fill="#a52a18" stroke="#3a0b08" stroke-width="3">${hand(500)}${hand(852)}</g>
<text class="big" x="36" y="74" font-size="62" font-weight="700">Sibi Krishnamoorthy</text>
<text x="39" y="106" font-size="25">Applied AI and backend engineer</text>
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
