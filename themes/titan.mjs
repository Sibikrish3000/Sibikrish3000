import { ago, counted, esc, face, fallback, fit, width } from '../lib/svg.mjs';

// Inspired by Attack on Titan. Every shape here is original; no artwork from the series is used.
export const c = { ink: '#1f1512', stone: '#8d7a63', cream: '#fbeccb', gold: '#ffc94d', ember: '#e8622a', flesh: '#8a2c1c', cloak: '#234a37', flare: '#5fd068' };
const fontFace = `${face('Big', 'grenze-gotisch')}${face('Body', 'grenze')}text{font-family:Body,${fallback}}.big{font-family:Big,Body,${fallback}}`;

const f = (n) => +n.toFixed(1);
const noise = (n) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1; // fixed scatter, same every run

// One brush stroke: a sliver pointed at both ends.
const sliver = (x, y, angle, long, w) => {
  const dx = Math.cos(angle) * long / 2, dy = Math.sin(angle) * long / 2, nx = -Math.sin(angle) * w, ny = Math.cos(angle) * w;
  return `M${f(x - dx)} ${f(y - dy)}L${f(x - dx * 0.2 + nx)} ${f(y - dy * 0.2 + ny)} ${f(x + dx)} ${f(y + dy)} ${f(x + dx * 0.3 - nx * 0.7)} ${f(y + dy * 0.3 - ny * 0.7)}z`;
};
const reds = ['#4a0a0d', '#76100f', '#a01917', '#c2241c', '#d93527', '#ea5640', '#ffb98a'];
// Muscle painted in slivers. Light falls on the face from the left and glows up from below.
const muscle = (seed, count, [x0, y0, x1, y1], angle, light, size) => Array.from({ length: count }, (_, i) => {
  const s = seed + i * 1.7, x = x0 + noise(s) * (x1 - x0), y = y0 + noise(s + 0.31) * (y1 - y0);
  const shade = Math.max(0, Math.min(6, Math.floor(light(x, y) * 7 + (noise(s + 0.57) - 0.5) * 3.4)));
  return `<path fill="${reds[shade]}" d="${sliver(x, y, angle(x, y) + (noise(s + 0.83) - 0.5) * 0.5, size * (0.5 + noise(s + 0.91)), 1.6 + noise(s + 0.13) * size * 0.09)}"/>`;
}).join('');

// The giant faces us, centred on x = 0: pale skin with muscle showing through the gaps.
const both = (d) => `<path d="${d}"/><path transform="scale(-1 1)" d="${d}"/>`;
const skull = 'M0 22C50 22 80 48 86 88L84 128 92 152 87 178 75 216 76 258 68 282 40 322 22 334H-22L-40 322-68 282-76 258-75 216-87 178-92 152-84 128-86 88C-80 48-50 22 0 22z';
const trunk = 'M-70 250C-74 306-108 322-162 332-220 342-262 352-290 400H290C262 352 220 342 162 332 108 322 74 306 70 250z';
// Openings in the skin on one side; the other side mirrors them.
const gaps = {
  temple: 'M65 52L76 68 82 92 80 117 69 107 62 80z',
  eye: 'M11 160L28 148 54 133 79 128 77 150 70 178 52 204 32 209 17 196 12 176z',
  cheek: 'M84 172L74 214 75 254 62 274 51 259 54 236 67 208z',
};
const chin = 'M-34 285L-14 289H14L34 285 41 298 27 322 14 331H-14L-27 322-41 298z';
// Cracks in the skin, fanning up from the brow.
const cracks = (seed, count, w, long) => Array.from({ length: count }, (_, i) => {
  const s = seed + i * 2.1, x = (noise(s) * 2 - 1) * 64, y = 48 + noise(s + 0.3) * 80 - Math.abs(x) * 0.12;
  return sliver(x, y, Math.atan2(y - 196, x * 0.8), long * (0.5 + noise(s + 0.5)), w * (0.5 + noise(s + 0.7)));
}).join('');
const flesh = (seed, count, box, angle, size) => muscle(seed, count, box, angle, (x, y) => 0.66 - (x + 90) / 420 - Math.abs((y - (box[1] + box[3]) / 2) / (box[3] - box[1])) * 0.34, size);
// Small teeth, seen through the cheek and between the lips.
const teeth = (from, to, w, h, y, fill) => Array.from({ length: Math.round((to - from) / w) }, (_, i) => {
  const x = from + i * w, r = w * 0.44, mid = x + w / 2;
  return [-1, 1].map((d) => `<path fill="${fill}" d="M${f(mid - r)} ${f(y + d * 0.7)}H${f(mid + r)}Q${f(mid + r)} ${f(y + d * h * 0.7)} ${f(mid)} ${f(y + d * h)}Q${f(mid - r)} ${f(y + d * h * 0.7)} ${f(mid - r)} ${f(y + d * 0.7)}z"/>`).join('');
}).join('');

const titan = `<g transform="translate(752 -4) scale(1.12 1.03)" stroke-linejoin="round" stroke-linecap="round">
<g clip-path="url(#trunk)"><path d="${trunk}" fill="#76100f"/>${muscle(3, 190, [-290, 252, 290, 400], (x, y) => (Math.abs(x) < 80 ? Math.PI / 2 + x / 190 : x < 0 ? -0.5 : 0.5), (x, y) => 0.66 - Math.abs(x + 60) / 460 - (Math.abs(x) < 72 ? 0.3 : 0), 80)}
<g fill="#e6cfb2" stroke="#5b1a14" stroke-width="1.6">${both('M74 250C72 300 52 326 28 400H46C64 344 86 322 84 262z')}${both('M96 300C130 330 180 334 236 362L228 368C176 344 126 342 92 316z')}</g></g>
<g stroke="#4a1a14" stroke-width="2.4"><g fill="#dcc3a6">${both('M86 140C94 124 106 130 105 150 104 170 98 190 84 196z')}</g><g fill="none" stroke-width="1.8">${both('M91 150C97 140 101 148 99 160 97 172 93 180 90 184')}</g>
<path d="${skull}" fill="url(#hide)"/></g>
<g clip-path="url(#skull)">
<path d="M34 0L62 44 58 112 94 150V340H16L42 288 46 240 60 200 78 160 40 128z" fill="#7a4a38" opacity=".42"/><path d="M-60 0L-70 50-62 110-94 140V60z" fill="#7a4a38" opacity=".25"/>
<path d="${cracks(5, 26, 4.5, 60)}" fill="#c9a684" opacity=".55"/><path d="${cracks(90, 34, 1.1, 34)}" fill="#4a2318"/>
<g fill="#8f5f49" opacity=".6">${both('M76 258L60 286 42 296 30 330 44 322 70 284zM23 204L46 228 50 246 42 238 22 214z')}</g>
${Object.entries(gaps).map(([k], i) => {
    const box = { temple: [58, 34, 84, 118], eye: [10, 150, 80, 210], cheek: [50, 172, 86, 276] }[k];
    const angle = k === 'temple' ? 1.2 : Math.PI / 2 + (k === 'cheek' ? 0.2 : 0);
    return [1, -1].map((side) => `<g clip-path="url(#${k}${side})"><rect x="-100" width="200" height="340" fill="#76100f"/>${flesh(20 + i * 9 + side, 70, side > 0 ? box : [-box[2], box[1], -box[0], box[3]], () => side > 0 ? angle : Math.PI - angle, 34)}</g>`).join('');
  }).join('')}
<g clip-path="url(#chin)"><path d="${chin}" fill="#76100f"/>${flesh(61, 76, [-42, 282, 42, 332], (x) => Math.PI / 2 - x / 90, 30)}</g>
${teeth(52, 77, 5, 8, 248, '#d8c4a0')}<g transform="scale(-1 1)">${teeth(52, 77, 5, 8, 248, '#efe0c0')}</g>
<g fill="none" stroke="#2a0f0b" stroke-width="2.6">${Object.values(gaps).map(both).join('')}<path d="${chin}"/></g>
<g fill="#1a0706">${both('M10 160L28 147 54 132 80 126 78 146 64 158 72 166 54 166 40 171 22 170 13 178z')}</g>
<path d="M-56 156L-47 151-33 159-41 163-51 162zM56 156L47 151 33 159 41 163 51 162z" fill="#f7e3b4"/><circle cx="-46" cy="156.500" r="3.700" fill="#3a0d08"/><circle cx="42" cy="157.500" r="3.700" fill="#3a0d08"/>
<g fill="none" stroke="#c2241c" stroke-width="1.6">${both('M30 164L41 167 56 163')}</g>
<path d="M-82 114L-56 116-26 132-9 150-5 136 0 142 5 136 9 150 26 132 56 116 82 114 80 128 54 135 28 149 11 163H-11L-28 149-54 135-80 128z" fill="#efdac0"/><path d="M5 136L9 150 26 132 56 116 82 114 80 128 54 135 28 149 11 163H3z" fill="#c39c7e"/>
<g fill="#2a0f0b"><path d="M-3 158L-6 132-12 112-9 134-7 160zM3 158L6 130 14 108 10 134 8 160zM-12 146L-22 126-34 114-24 132-13 152zM12 146L22 126 36 112 25 132 13 152z"/></g>
<path d="M-6 150L6 150 8 178 13 196 21 205 13 214 0 219-13 214-21 205-13 196-8 178z" fill="#fff4e2" stroke="#2a0f0b" stroke-width="2"/><path d="M2 151L6 150 8 178 13 196 21 205 13 214 0 219 5 200z" fill="#b98a6c"/>
<path d="M-19 207L-9 206-3 214-13 213zM19 207L9 206 3 214 13 213z" fill="#1a0706"/>
<path d="M-50 251L-34 232-14 224 0 229 14 224 34 232 50 251 40 268 20 280H-20L-40 268z" fill="#efdac0"/><path d="M14 224L34 232 50 251 40 268 20 280H4V270L30 262 38 250 12 236z" fill="#c39c7e"/>
<path d="M-47 261L-34 241-13 234 0 238 13 234 34 241 47 261 34 265 18 267H-18L-34 265z" fill="#1a0706"/>${teeth(-34, 34, 6.8, 10.5, 251, 'url(#enamel)')}
<g fill="none" stroke="#2a0f0b"><g stroke-width="2">${both('M18 211L38 226 51 250 46 266')}<path d="M-34 276L-14 282H14L34 276"/></g><g stroke-width="1.3"><path d="M-22 268L-23 275M-10 270L-10 277M4 270L5 278M17 268L19 274M-24 234L-28 227M-12 231L-13 223M11 231L13 223M25 234L30 227"/>${both('M80 158L72 172M76 166L66 184M71 196L62 206M58 222L52 232M72 262L64 272M60 290L52 298')}</g></g>
</g>
</g>`;

// Billowing steam in three shades, darkest at the back so the pale face stands out.
const clouds = [['a', 60, 0, 58, 0], ['b', 46, -9, 44, 40], ['c', 40, -16, 34, 80]].map(([fill, count, lift, size, seed], k) =>
  `<g class="drift" style="animation-delay:-${k * 3}s" fill="url(#steam-${fill})"><g filter="url(#ragged)">${Array.from({ length: count }, (_, i) => {
    const u = noise(seed + i * 1.9 + 1), x = 556 + u * 420, low = 330 - Math.sin(Math.min(1, (x - 540) / 120) * Math.PI / 2) * 290;
    return `<circle cx="${f(x + lift)}" cy="${f(low + noise(seed + i * 1.9 + 2) * (344 - low) + lift)}" r="${f(size * (0.55 + noise(seed + i * 1.9 + 3) * 0.8))}"/>`;
  }).join('')}</g></g>`).join('');

// The soldier, lit from below. The origin is the hip.
const limb = (d, w, color) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const soldier = `<g>
<path d="M-6 4C-90 50-150-10-210-40S-330-20-300 40M-4 0C-70 10-120-70-190-96S-300-110-330-80" fill="none" stroke="#2a1a14" stroke-width="1.8" stroke-linecap="round"/>
<path d="M-18-98L-112-150-116-143-22-92z" fill="#b9b4ae"/><path d="M-18-98L-112-150-114-147-20-95z" fill="#f4f1ea"/>
${limb('M22-58L0-82-16-94', 10, '#3b2015')}
<path d="M-70-10L-4-22 4-6-62 12z" fill="#2b2522"/><path d="M-68-8L-6-19-4-15-66-3z" fill="#6f6862"/>
<path d="M-14-8L12 6C-6 26-34 34-58 34L-62 22C-44 18-26 8-14-8z" fill="#8c6a4c"/><path d="M-54 20L-104 30-122 24-126 32-106 46-54 38z" fill="#2c160e"/><path d="M-60 34L-106 44-120 34-106 46-54 38z" fill="#c4702c"/>
<path d="M-8-6L18-8C34 0 50 10 58 22L50 36C32 32 10 22-6 12z" fill="#b08a62"/><path d="M46 20L62 24C62 44 54 62 44 78L52 86 34 86C32 62 38 40 46 20z" fill="#2c160e"/><path d="M58 30C56 50 50 64 42 80L52 86 34 86 40 70z" fill="#c4702c"/>
<path d="M-18-12L18-2 20 10-14 12z" fill="#241110"/>
<path d="M-14-14L18-2 52-52 26-68z" fill="#4a2817"/><path d="M4-8L18-2 52-52 42-58z" fill="#8a4d26"/>
<path d="M-70 8L-2-10 6 8-60 28z" fill="#38312d"/><path d="M-66 18L2 0 6 8-60 28z" fill="#a5774a"/>
<g class="cape"><path d="M58-62C46-84 22-86 4-76-24-100-66-112-120-98-100-88-92-78-102-64-124-56-150-48-176-28-134-32-108-22-86-6-60-26-32-24-10-32 18-32 46-40 58-62z" fill="#1f4231"/><path d="M4-76C-24-100-66-112-120-98-84-98-52-88-30-70-60-74-86-70-102-64-70-68-40-62-14-46-60-54-120-46-176-28-120-42-70-40-34-30-10-34 0-52 4-76z" fill="#33644a"/><path d="M40-46C8-42-44-42-86-6-60-26-32-24-10-32 14-32 30-36 40-46z" fill="#12291e"/></g>
<path d="M42-76L56-68 52-58 38-64z" fill="#b9794a"/><path d="M50-92C52-78 60-68 67-68 75-70 79-82 77-94z" fill="#f0bd8a"/><path d="M50-92C52-78 60-68 67-68L64-92z" fill="#b9794a"/>
<path d="M44-78C36-92 42-114 60-116 62-122 68-122 71-119 68-118 68-116 70-115 82-112 86-98 80-84L77-94 74-84 70-98 65-86 60-98 55-84 52-94 50-80zM46-96L30-94 44-104 32-110 48-110z" fill="#170b07"/>
<path d="M104-74L196-122 202-117 108-67z" fill="#b9b4ae"/><path d="M104-74L196-122 199-120 106-71z" fill="#f4f1ea"/>
${limb('M48-54L78-50 100-68', 10, '#5a3019')}${limb('M50-51L78-47 98-64', 3, '#c4702c')}<circle cx="102" cy="-70" r="5.5" fill="#e0a878"/>
</g>`;

// Broad diagonal washes of light, and splinters of debris.
const washes = Array.from({ length: 26 }, (_, i) => {
  const x = noise(i + 0.2) * 1000 - 20, y = 70 + noise(i + 0.5) * 300;
  return `<path fill="${['#f2b45f', '#f7cf94', '#eda06a', '#fff'][i % 4]}" opacity="${f(0.12 + (y / 370) * 0.3)}" d="${sliver(x, y, -0.72 + noise(i + 0.8) * 0.12, 180 + noise(i + 0.9) * 340, 7 + noise(i + 0.4) * 17)}"/>`;
}).join('');
const debris = Array.from({ length: 64 }, (_, i) => {
  const x = noise(i * 1.3 + 4) * 960, y = 120 + Math.sqrt(noise(i * 1.3 + 5)) * 226;
  return `<path${i % 3 ? '' : ` class="spark" style="animation-delay:-${f(noise(i + 65) * 7)}s"`} fill="${['#e2791c', '#d9481c', '#f3b32c', '#2a1410'][i % 4]}" d="${sliver(x, y, noise(i + 9) * 3.1, 5 + noise(i + 19) * 11, 1 + noise(i + 29) * 2)}"/>`;
}).join('');

const steam = (from, to) => Array.from({ length: 22 }, (_, i) => `<circle class="puff" cx="${f(560 + noise(i + 11) * 300)}" cy="${f(300 + noise(i + 31) * 40)}" r="${f(34 + noise(i + 51) * 40)}" style="animation-delay:-${f(noise(i + 71) * 9)}s"/>`).slice(from, to).join('');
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
<desc id="d">A giant rises behind a great wall at dusk while a cloaked scout leaps toward it, blades drawn. Each column of stones in the wall is a week and each stone a day, ${total} contributions in the past year. Busier days glow.</desc>
<style>${fontFace}
text{fill:${c.ink}}
.puff{fill:url(#soft);opacity:0;animation:rise 9s linear infinite}
@keyframes rise{0%{opacity:0;transform:none}25%{opacity:.85}100%{opacity:0;transform:translate(46px,-250px)}}
.spark{animation:drift 7s linear infinite}
@keyframes drift{0%{opacity:0;transform:translate(-30px,30px)}40%{opacity:1}100%{opacity:0;transform:translate(50px,-60px)}}
.swing{transform-origin:372px 20px;animation:swing 4.6s ease-in-out infinite alternate}
@keyframes swing{from{transform:rotate(3deg)}to{transform:rotate(-1deg)}}
.cape{transform-origin:50px -66px;animation:flap 1.9s ease-in-out infinite alternate}
@keyframes flap{from{transform:rotate(-3deg)}to{transform:rotate(5deg) scaleX(.96)}}
.drift{animation:billow 9s ease-in-out infinite alternate}
@keyframes billow{from{transform:translate(0,5px)}to{transform:translate(12px,-7px)}}
.eye{animation:glow 5s ease-in-out infinite}
@keyframes glow{50%{opacity:.55}}
#wall rect:hover{fill:${c.cream};stroke:${c.cream};stroke-width:3}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.puff{opacity:.25}}
</style>
<defs>
<radialGradient id="sky" cx=".42" cy=".12" r=".95"><stop stop-color="#fffefb"/><stop offset=".45" stop-color="#fef6e8"/><stop offset=".8" stop-color="#f9d9a6"/><stop offset="1" stop-color="#efab58"/></radialGradient>
<linearGradient id="fire" x2="0" y2="1"><stop stop-color="#f3a01e" stop-opacity="0"/><stop offset=".6" stop-color="#f3a01e" stop-opacity=".45"/><stop offset="1" stop-color="#fbc32f" stop-opacity=".9"/></linearGradient>
${[['a', '#4a332c'], ['b', '#8f786b'], ['c', '#eadfd4']].map(([k, tone]) => `<radialGradient id="steam-${k}"><stop stop-color="${tone}"/><stop offset=".72" stop-color="${tone}" stop-opacity=".9"/><stop offset="1" stop-color="${tone}" stop-opacity="0"/></radialGradient>`).join('')}
<filter id="ragged" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".016 .022" numOctaves="4" seed="8"/><feDisplacementMap in="SourceGraphic" scale="105" xChannelSelector="R" yChannelSelector="G"/></filter>
<linearGradient id="enamel" gradientUnits="userSpaceOnUse" x1="-36" x2="36"><stop stop-color="#a88b68"/><stop offset=".35" stop-color="#f0dfbd"/><stop offset=".6" stop-color="#d9c29a"/><stop offset="1" stop-color="#7d614a"/></linearGradient>
<linearGradient id="hide"><stop stop-color="#fdf3e2"/><stop offset=".5" stop-color="#f3e0c8"/><stop offset="1" stop-color="#c6a184"/></linearGradient>
${Object.entries(gaps).map(([k, d]) => `<clipPath id="${k}1"><path d="${d}"/></clipPath><clipPath id="${k}-1"><path transform="scale(-1 1)" d="${d}"/></clipPath>`).join('')}<clipPath id="chin"><path d="${chin}"/></clipPath>
<clipPath id="skull"><path d="${skull}"/></clipPath><clipPath id="trunk"><path d="${trunk}"/></clipPath>
<radialGradient id="soft"><stop stop-color="#fff6dd"/><stop offset=".45" stop-color="#fff6dd" stop-opacity=".55"/><stop offset="1" stop-color="#fff6dd" stop-opacity="0"/></radialGradient>
<clipPath id="all"><rect width="960" height="590" rx="14"/></clipPath>
</defs>
<g clip-path="url(#all)">
<rect width="960" height="590" fill="url(#sky)"/>
<g>${washes}</g>
<circle cx="752" cy="150" r="270" fill="url(#soft)"/>
<g>${clouds}</g>
${titan}
<rect y="282" width="960" height="70" fill="url(#fire)"/>
<g opacity=".55">${steam(8, 22)}</g>
<g>${debris}</g>
<g class="swing"><g transform="translate(372 238) rotate(-20) scale(.8)">${soldier}</g></g>
<g id="wall"><rect y="${top - 8}" width="960" height="${7 * row + 12}" fill="#43372c"/><path d="${parapet}M0 ${top - 9}H960v9H0z" fill="${c.stone}"/>${stones}</g>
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
