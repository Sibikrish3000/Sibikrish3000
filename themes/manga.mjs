import { ago, counted, esc, face, fallback, fit, pretty, width } from '../lib/svg.mjs';

export const c = { ink: '#000000', paper: '#ffffff', spot: '#ff6a1f' };
export const fontFace = `${face('Body', 'zen-maru')}${face('Big', 'dela')}${face('Sfx', 'dela-sfx')}text{font-family:Body,${fallback};font-weight:700}.big{font-family:Big,Body,${fallback};font-weight:400}.sfx{font-family:Sfx,sans-serif;font-weight:400}`; // dela-sfx holds only カタジャーンシ;

const f = (n) => +n.toFixed(1);
const noise = (n) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1; // fixed scatter, same every run

const fx = 440, fy = 175;
const speed = (set) => Array.from({ length: 84 }, (_, i) => {
  const a = ((i + noise(i + set * 200) * 0.8) / 84) * Math.PI * 2, w = 0.004 + noise(i + 50 + set * 200) * 0.018, r = 128 + noise(i + 99 + set * 200) * 85;
  const at = (ang, d) => `${f(fx + Math.cos(ang) * d)} ${f(fy + Math.sin(ang) * d)}`;
  return `M${at(a, r)}L${at(a - w, 720)}L${at(a + w, 720)}z`;
}).join('');

// Messy hair seen from behind: long tufts on top, short ones at the nape.
const hair = Array.from({ length: 38 }, (_, i) => {
  const a = (i / 38) * Math.PI * 2 - Math.PI / 2, low = Math.sin(a) > 0.35;
  const side = low ? 0 : Math.max(0, -Math.sin(a));
  const r = i % 2 ? 62 + side * 26 : 74 + side * 32 + noise(i + 7) * 12, lean = i % 2 ? 0 : 0.09;
  return `${f(fx + Math.cos(a + lean) * r)} ${f(163 + Math.sin(a + lean) * r * 1.06)}`;
}).join('L');

export function header(cal) {
  const { totalContributions: total, weeks, latest } = cal;
  const ground = 778, pitch = 916 / weeks.length;
  const dayMax = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const sums = weeks.map((w) => w.contributionDays.reduce((n, d) => n + d.contributionCount, 0));
  const weekMax = Math.max(1, ...sums);
  const city = weeks.map((w, i) => {
    const x = 22 + i * pitch, top = ground - 142 - 100 * Math.sqrt(sums[i] / weekMax);
    const roof = i % 5 === 2 ? `<path d="M${f(x + 7)} ${f(top)}v-14" stroke="${c.ink}" stroke-width="2"/>` : '';
    return `${roof}<rect x="${f(x)}" y="${f(top)}" width="${f(pitch + 0.4)}" height="${f(ground - top)}" fill="${c.ink}"/>` + w.contributionDays.map(({ date, weekday, contributionCount: n }) =>
      `<rect class="${!n ? 'off' : Math.sqrt(n / dayMax) > 0.5 ? 'hot' : 'on'}" x="${f(x + 3.6)}" y="${f(top + 9 + weekday * 17)}" width="9.4" height="10"><title>${counted(n, date)}</title></rect>`).join('');
  }).join('');

  const keys = [...'PUSH'].map((k, i) => `<g transform="translate(${656 + i * 68} ${304 + i * 3})"><rect y="14" width="60" height="56" rx="8" fill="${c.ink}"/><g class="key" style="animation-delay:${i * 0.22}s"><rect width="60" height="56" rx="8" fill="${c.paper}" stroke="${c.ink}" stroke-width="4"/><text x="30" y="39" text-anchor="middle" font-size="28" class="big">${k}</text></g></g>`).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 800" role="img" aria-labelledby="t d">
<title id="t">Sibi Krishnamoorthy, applied AI and backend engineer</title>
<desc id="d">A manga page in three panels. A figure in headphones amid speed lines. Hands-on keys spelling push, with the latest project, ${esc(latest?.name ?? 'none')}. A night city where each building is a week and each lit window a day, ${total} contributions in the past year.</desc>
<style>${fontFace}
text{fill:${c.ink}}
.frame{fill:none;stroke:${c.ink};stroke-width:5}
.off{fill:#3c3c3c}.on{fill:${c.paper}}.hot{fill:${c.spot}}
rect[class]:hover{stroke:${c.spot};stroke-width:4}
.a{animation:swap 1.6s steps(1) infinite}.b{animation:swap 1.6s steps(1) -.8s infinite}
@keyframes swap{0%{opacity:1}50%{opacity:0}}
.key{animation:press 2.6s ease-out infinite}
@keyframes press{0%,14%,100%{transform:none}6%{transform:translateY(11px)}}
.sfx{fill:${c.spot};stroke:${c.ink};stroke-width:9;paint-order:stroke;stroke-linejoin:round}
.name{fill:${c.ink};stroke:${c.paper};stroke-width:12;paint-order:stroke;stroke-linejoin:round}
a:hover .repo{fill:${c.spot}}
@media(prefers-reduced-motion:reduce){.a,.b,.key{animation:none}.b{opacity:0}}
</style>
<defs>
<pattern id="tone" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4" cy="4" r="2.5" fill="${c.ink}"/></pattern>
<linearGradient id="fade" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".85" stop-color="#000"/></linearGradient>
<mask id="sky"><rect x="20" y="420" width="920" height="360" fill="url(#fade)"/></mask>
<clipPath id="p1"><path d="M22 22H652L610 402H22z"/></clipPath>
<clipPath id="p2"><path d="M672 22H938V402H630z"/></clipPath>
<clipPath id="p3"><path d="M22 422H938V778H22z"/></clipPath>
</defs>
<rect width="960" height="800" fill="${c.paper}"/>
<g clip-path="url(#p1)">
<path class="a" d="${speed(1)}"/><path class="b" d="${speed(2)}"/>
<path d="M276 410c6-88 58-122 124-134l4-34h72l4 34c66 12 118 46 124 134z" fill="${c.ink}"/>
<path d="M404 200h72v84h-72z" fill="${c.ink}"/><path d="M${hair}z" fill="${c.ink}"/>
<path d="M370 178a70 84 0 0 1 140 0" fill="none" stroke="${c.paper}" stroke-width="18"/><path d="M370 178a70 84 0 0 1 140 0" fill="none" stroke="${c.ink}" stroke-width="9"/>
<g fill="${c.spot}" stroke="${c.ink}" stroke-width="5"><rect x="352" y="152" width="30" height="62" rx="12"/><rect x="498" y="152" width="30" height="62" rx="12"/></g>
<path d="M330 330c18-20 44-30 70-34M550 330c-18-20-44-30-70-34M416 292c14 10 34 10 48 0" fill="none" stroke="${c.paper}" stroke-width="3" stroke-linecap="round"/>
</g>
<path d="M36 36h304v44H36z" fill="${c.paper}" stroke="${c.ink}" stroke-width="3"/><text x="50" y="65" font-size="19">Applied AI and backend engineer</text>
<g clip-path="url(#p1)"><text class="name big" x="40" y="318" font-size="52">Sibi</text><text class="name big" x="40" y="380" font-size="52">Krishnamoorthy</text></g>
<g clip-path="url(#p2)"><rect x="620" y="250" width="330" height="160" fill="url(#tone)" opacity=".55"/>${keys}</g>
${latest ? `<a href="${esc(latest.url)}" target="_blank"><path d="M768 40c62 0 92 30 92 72s-34 72-92 72c-10 0-20-1-29-3l-37 30 9-42c-22-12-33-32-33-57 0-42 28-72 90-72z" fill="${c.paper}" stroke="${c.ink}" stroke-width="4"/><g text-anchor="middle"><text x="768" y="92" font-size="17">Latest push</text><text x="768" y="122" class="repo" font-size="22">${esc(fit(latest.name, 13))}</text><text x="768" y="148" font-size="16">${pretty(latest.pushedAt, { day: 'numeric', month: 'long' })}</text></g></a>` : ''}
<g class="sfx" font-size="52" text-anchor="middle">${[...'カタカタ'].map((k, i) => `<text class="sfx" x="${896 + (i % 2 ? 4 : -4)}" y="${82 + i * 56}" transform="rotate(${i % 2 ? 9 : -9} 896 ${64 + i * 56})">${k}</text>`).join('')}</g>
<g clip-path="url(#p3)">
<rect x="20" y="420" width="920" height="360" fill="url(#tone)" mask="url(#sky)"/>
<circle cx="800" cy="494" r="46" fill="${c.paper}" stroke="${c.ink}" stroke-width="3"/>
<path d="M20 520Q300 580 610 508T950 540M20 536Q300 598 610 520T950 556" fill="none" stroke="${c.ink}" stroke-width="2"/>
${city}</g>
<path d="M36 436h432v72H36z" fill="${c.paper}" stroke="${c.ink}" stroke-width="3"/>
<text x="50" y="466" font-size="20">${total.toLocaleString('en-US')} contributions in the past year.</text><text x="50" y="494" font-size="18">Each building is a week, each lit window a day.</text>
<path class="frame" d="M22 22H652L610 402H22zM672 22H938V402H630zM22 422H938V778H22z"/>
</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks;
  const status = !top ? 'Silence' : top.playing ? 'Playing now' : `Last played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing';
  const long = width(title) > 15;
  // Manga writes a struck chord as ジャーン and silence itself as シーン.
  const sfx = [...(top?.playing ? 'ジャーン' : 'シーン')].map((k, i) => {
    // The long mark stands upright in vertical text.
    const y = 76 + i * (top?.playing ? 44 : 60);
    return `<text class="sfx" x="262" y="${y}" text-anchor="middle" transform="rotate(${k === 'ー' ? 90 : i % 2 ? 7 : -7} 262 ${y - 17})">${k}</text>`;
  }).join('');
  const list = rest.slice(0, 3).map((t, i) => `<g transform="translate(710 ${88 + i * 48})"><text font-size="17">${esc(fit(t.title, 22))}</text><text y="19" font-size="14">${esc(fit(t.artist, 16))}${t.at ? `, ${ago(t.at, now)}` : ''}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 240" role="img" aria-labelledby="t">
<title id="t">${esc(top ? `${status}: ${top.title} by ${top.artist}` : 'Nothing playing')}</title>
<style>${fontFace}
text{fill:${c.ink}}
.sfx{font-size:44px;fill:${top?.playing ? c.spot : c.paper};stroke:${c.ink};stroke-width:9;paint-order:stroke;stroke-linejoin:round}
.hit{transform-origin:262px 120px;animation:hit 1.8s steps(1) infinite}
@keyframes hit{0%{transform:none}50%{transform:rotate(-2.5deg) scale(1.03)}}
@media(prefers-reduced-motion:reduce){.hit{animation:none}}
</style>
<defs><pattern id="tone" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4" cy="4" r="2.4" fill="${c.ink}"/></pattern>
<clipPath id="a"><path d="M20 20H312L280 220H20z"/></clipPath></defs>
<rect width="960" height="240" fill="${c.paper}"/>
<g clip-path="url(#a)"><rect x="20" y="20" width="300" height="200" fill="url(#tone)"/>
${art ? `<svg x="20" y="20" width="200" height="200"><image href="${art}" width="200" height="200" preserveAspectRatio="xMidYMid slice"/></svg>` : `<rect x="20" y="20" width="200" height="200" fill="${c.ink}"/><circle cx="120" cy="120" r="62" fill="none" stroke="${c.paper}" stroke-width="4"/><circle cx="120" cy="120" r="12" fill="${c.paper}"/>`}
<path d="M220 20v200" stroke="${c.ink}" stroke-width="4"/></g>
<g${top?.playing ? ' class="hit"' : ''}>${sfx}</g>
<path d="M332 20H680V220H300z" fill="none" stroke="${c.ink}" stroke-width="4"/>
<path d="M356 40H640a22 22 0 0 1 22 22V168a22 22 0 0 1-22 22H392l-46 18 14-30a22 22 0 0 1-22-22L340 62a22 22 0 0 1 16-22z" fill="${c.paper}" stroke="${c.ink}" stroke-width="3"/>
<text x="362" y="78" font-size="17">${esc(status)}</text>
<text class="big" x="362" y="${long ? 114 : 118}" font-size="${long ? 20 : 29}">${esc(fit(title, long ? 21 : 15))}</text>
<text x="362" y="150" font-size="20">${esc(top ? fit(top.artist, 25) : 'Check back in a while')}</text>
<path class="p" d="M20 20H312L280 220H20zM694 20H940V220H694z" fill="none" stroke="${c.ink}" stroke-width="4"/>
${list ? `<text x="710" y="54" font-size="16">Before that</text>${list}` : ''}
</svg>`;
}
