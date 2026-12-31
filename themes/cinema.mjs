import { ago, counted, esc, f, face, fallback, fit, noise, paint, width } from '../lib/svg.mjs';

// A hand-painted Tamil film poster from the 80s. The hero is nobody in particular.
export const c = { night: '#2b0f45', plum: '#4b1a63', pink: '#e0246f', rose: '#f0457f', orange: '#ff7b24', gold: '#ffc93c', cream: '#fff3d1', teal: '#12a594' };
export const latin = `${face('Big', 'coiny')}${face('Body', 'baloo')}text{font-family:Body,BodyTa,${fallback};font-weight:600}.big{font-family:Big,BigTa,Body,${fallback};font-weight:700}`;
const fontFace = `${face('BigTa', 'coiny-tamil')}${face('BodyTa', 'baloo-tamil')}${latin}`;

export const rays = (cx, cy, r, count) => Array.from({ length: count }, (_, i) => {
  const a = (i / count) * Math.PI * 2, b = a + Math.PI / count;
  return `M${cx} ${cy}L${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)} ${f(cx + Math.cos(b) * r)} ${f(cy + Math.sin(b) * r)}z`;
}).join('');

// Poster lettering: a deep block shadow, a white edge, then the painted face.
export const lettering = (text, x, y, size, { fill = 'url(#sun)', block = c.night, edge = c.cream, depth = 9, anchor = 'start' } = {}) => {
  const t = (dx, dy, style) => `<text class="big" x="${x + dx}" y="${y + dy}" font-size="${size}" text-anchor="${anchor}" style="${style}">${text}</text>`;
  const line = `stroke-width:${f(size * 0.1)};stroke-linejoin:round`;
  return `<g aria-hidden="true">${Array.from({ length: depth }, (_, i) => t(depth - i, depth - i, `fill:${block};stroke:${block};${line}`)).join('')}${t(0, 0, `fill:${edge};stroke:${edge};${line}`)}${t(0, 0, `fill:${fill}`)}</g>`;
};

const both = (d) => `<path d="${d}"/><path transform="scale(-1 1)" d="${d}"/>`;
const jaw = 'M-82 112L-86 168-78 226-58 268-28 296 0 302 28 296 58 268 78 226 86 168 82 112C60 66-60 66-82 112z';
const mop = 'M-92 178C-126 150-134 96-108 58-92 22-46-6 4-6 56-10 104 18 118 62 132 104 120 150 94 178L84 128-84 128z';
const lens = 'M9 151C24 141 56 139 74 147 78 176 66 206 42 208 20 206 8 182 9 151z';
const skin = ['#6b1d50', '#84254f', '#9c2e49', '#b33b41', '#c64b39', '#d65b32', '#e26c30', '#ec7d32', '#f48e37', '#f99f40', '#fcb04d', '#fec05c', '#ffcf6e', '#ffdc83', '#ffe79c'];
const inks = ['#150a33', '#1f1150', '#2b1a72', '#3a35a0', '#3f6fd0'];
const code = [[14, 156, 26], [20, 164, 34], [20, 172, 20], [26, 180, 28], [20, 188, 16]].map(([x, y, w]) => `M${x} ${y}h${w}`).join('');

const hero = `<g transform="translate(748 34) scale(1.06)">
<g filter="url(#brush)">
<path d="M-196 380C-184 338-120 326-60 306H60C120 326 184 338 196 380z" fill="${c.teal}"/><path d="M60 306C120 326 184 338 196 380H70z" fill="#0a5f6e"/><path d="M-150 380L-120 330-104 326-128 380zM112 380L100 328 116 332 134 380z" fill="${c.gold}"/>
<g clip-path="url(#neck)"><rect x="-70" y="240" width="140" height="140" fill="#b5483a"/><g opacity=".4">${paint(skin, 9, 70, [-60, 250, 60, 380], () => 1.5, (x, y) => 0.62 - (x + 50) / 150 - (y < 306 ? 0.35 : 0), 60)}</g></g>
<path d="M-56 296L-104 336-52 378-4 358z" fill="${c.cream}"/><path d="M56 296L104 336 52 378 4 358z" fill="#e8b98a"/><path d="M-104 336L-52 378-46 370-92 334z" fill="#e8b98a"/>
<g clip-path="url(#mop)"><path d="${mop}" fill="#150a33"/>${paint(inks, 31, 170, [-132, -8, 132, 180], (x, y) => Math.atan2(y - 90, x) + Math.PI / 2, (x, y) => 0.62 - (x + 60) / 260 - y / 420, 62)}</g>
<g fill="#dd6a2c">${both('M80 160C96 146 106 158 102 178 98 200 90 212 78 212z')}</g><path d="M80 160C96 146 106 158 102 178 98 200 90 212 78 212z" fill="#7d1f52"/>
<g clip-path="url(#jaw)"><path d="${jaw}" fill="url(#tan)"/><g opacity=".42">${paint(skin, 51, 300, [-88, 70, 88, 304], (x, y) => 1.57 - x / 150 + (y > 230 ? -x / 110 : 0), (x, y) => 0.86 - (x + 60) / 165 - (y > 262 ? 0.16 : 0) + (y < 130 ? 0.08 : 0), 58)}</g>
<path d="M34 70L88 90V300H18L46 262 58 214 40 210 66 160z" fill="#4a174f" opacity=".42"/><path d="M-78 212L-52 220-34 262-50 268z" fill="#7d1f52" opacity=".45"/></g>
<path d="M-90 170C-104 108-78 66-34 74-6 80 14 52 46 58 84 66 104 104 90 170L80 132C72 108 52 96 28 104-4 116-38 98-58 110-74 118-82 138-90 170z" fill="#1f1150"/><path d="M-70 96C-52 78-26 88-4 84 16 78 30 64 50 70 28 74 18 92-6 98-30 102-50 92-70 96z" fill="#3f6fd0"/><path d="M-86 160L-80 208-68 200-72 152zM86 160L80 208 68 200 72 152z" fill="#150a33"/>
<path d="M-2 172L10 206 20 218 14 230-14 230-20 219-9 206z" fill="#b5383f"/><path d="M-6 170L-12 208-18 219-10 224-2 214 2 172z" fill="#ffe79c"/><path d="M-14 229Q-8 223-3 229 4 224 14 229L10 234H-10z" fill="#4a174f"/>
<path d="M0 236C-18 226-46 234-64 262-44 256-22 262 0 254 22 262 44 256 64 262 46 234 18 226 0 236z" fill="#150a33"/><path d="M-6 238C-22 232-40 240-52 252-36 246-20 246-6 242z" fill="#3a35a0"/>
<path d="M-24 266Q0 258 26 264 8 280-24 266z" fill="#8c1f45"/><path d="M-14 270Q4 274 18 268 4 278-14 270z" fill="#f79a3a"/><path d="M-12 288Q2 294 14 287" fill="none" stroke="#7d1f52" stroke-width="3"/>
<g fill="#150a33"><path d="M-74 139L-46 124-14 132-12 141-46 135z"/><path d="M74 135L46 120 14 131 12 140 46 132z"/></g>
</g>
<g fill="url(#glass)" stroke="${c.gold}" stroke-width="4.500">${both(lens)}</g><path d="M-10 152Q0 146 10 152M-11 163Q0 157 11 163M-74 150L-88 160M74 150L88 160" fill="none" stroke="${c.gold}" stroke-width="4" stroke-linecap="round"/>
<g clip-path="url(#lenses)"><path d="${code}" stroke="${c.cream}" stroke-width="3.500" stroke-linecap="round" opacity=".85"/><path transform="translate(-84 0)" d="${code}" stroke="${c.cream}" stroke-width="3.500" stroke-linecap="round" opacity=".85"/><path class="glint" d="M-130 210L-96 140H-78L-112 210z" fill="#fff" opacity=".75"/></g>
</g>`;

const bulbs = (() => {
  const at = [...Array.from({ length: 48 }, (_, i) => [10 + i * 20, 10]), ...Array.from({ length: 18 }, (_, i) => [950, 30 + i * 20])];
  const left = Array.from({ length: 18 }, (_, i) => [10, 30 + i * 20]);
  return [...left.reverse(), ...at].map(([x, y], i) => `<circle class="bulb b${i % 3}" cx="${x}" cy="${y}" r="4.200"/>`).join('');
})();

export function header(cal) {
  const { totalContributions: total, weeks } = cal;
  const top = 408, pitch = 928 / weeks.length, row = 23;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  // Rows are weekdays; a busy day's seat has someone in it.
  const seats = [0, 1, 2, 3, 4, 5, 6].map((day) => weeks.map((w, i) => w.contributionDays.filter((d) => d.weekday === day).map(({ date, contributionCount: n }) => {
    const share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1;
    return `<use href="#${level > 1 ? 'sat' : 'seat'}" x="${f(16 + i * pitch)}" y="${top + day * row}" fill="${['#54245f', '#a82a6c', c.orange, c.gold][level]}"><title>${counted(n, date)}</title></use>`;
  }).join('')).join('')).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 632" role="img" aria-labelledby="t d">
<title id="t">Sibi Krishnamoorthy, applied AI and backend engineer</title>
<desc id="d">A hand-painted Tamil film poster with the name in large Tamil letters and a hero in aviator sunglasses. Below it, a theatre: each column of seats is a week and each seat a day, ${total} contributions in the past year. Busy days have someone in the seat.</desc>
<style>${fontFace}
.sky{transform-origin:748px 200px;animation:turn 90s linear infinite}
@keyframes turn{to{transform:rotate(360deg)}}
.bulb{fill:${c.cream};animation:chase 1.5s steps(1) infinite}.b1{animation-delay:-.5s}.b2{animation-delay:-1s}
@keyframes chase{0%{fill:${c.cream}}34%{fill:${c.orange}}}
.glint{animation:sweep 6s ease-in-out infinite}
@keyframes sweep{0%,60%{transform:none}85%,100%{transform:translateX(230px)}}
#hall use:hover{fill:#fff}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<defs>
<linearGradient id="sun" x2="0" y2="1"><stop offset=".15" stop-color="#fff07a"/><stop offset=".55" stop-color="${c.gold}"/><stop offset=".9" stop-color="${c.orange}"/></linearGradient>
<linearGradient id="tan" x2="1" y2=".25"><stop stop-color="#ffd27a"/><stop offset=".45" stop-color="#f2913c"/><stop offset=".8" stop-color="#c24a35"/><stop offset="1" stop-color="#8c2a4c"/></linearGradient>
<linearGradient id="glass" x2=".4" y2="1"><stop stop-color="#1b0b3d"/><stop offset=".55" stop-color="#5b1f8a"/><stop offset="1" stop-color="${c.teal}"/></linearGradient>
<radialGradient id="beam" cx=".5" cy="0" r=".9"><stop stop-color="${c.rose}" stop-opacity=".55"/><stop offset="1" stop-color="${c.rose}" stop-opacity="0"/></radialGradient>
<filter id="brush" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>
<clipPath id="all"><rect width="960" height="632" rx="14"/></clipPath><clipPath id="bill"><rect width="960" height="384"/></clipPath>
<clipPath id="jaw"><path d="${jaw}"/></clipPath><clipPath id="mop"><path d="${mop}"/></clipPath><clipPath id="neck"><path d="M-50 256L-58 312 0 372 58 312 50 256z"/></clipPath><clipPath id="lenses">${both(lens)}</clipPath>
<path id="seat" d="M1.500 19V6Q1.500 2 5.500 2H11.500Q15.500 2 15.500 6V19z"/><g id="sat"><circle cx="8.500" cy="-1" r="4.600" fill="#1a0a2b"/><path d="M1.500 19V6Q1.500 2 5.500 2H11.500Q15.500 2 15.500 6V19z"/></g>
</defs>
<g clip-path="url(#all)">
<g clip-path="url(#bill)"><rect width="960" height="384" fill="${c.pink}"/><path class="sky" d="${rays(748, 200, 1000, 22)}" fill="${c.orange}"/>
<circle cx="748" cy="206" r="196" fill="${c.gold}"/><circle cx="748" cy="206" r="180" fill="#fff07a"/>
${hero}
<g transform="rotate(-5 300 200)">${lettering('சிபி', 38, 118, 100)}${lettering('கிருஷ்ணமூர்த்தி', 34, 218, 55)}</g>
<path d="M0 262L540 246 524 280 544 312 0 324z" fill="${c.night}"/><g transform="rotate(-1.700 40 300)"><text class="big" x="38" y="301" font-size="41" style="fill:${c.cream}">Sibi Krishnamoorthy</text></g>
<text x="38" y="360" font-size="28" style="fill:${c.cream};paint-order:stroke;stroke:${c.night};stroke-width:6;stroke-linejoin:round">Applied AI and backend engineer</text>
</g>
<rect y="384" width="960" height="248" fill="${c.night}"/><rect y="384" width="960" height="248" fill="url(#beam)"/><rect y="380" width="960" height="6" fill="${c.gold}"/>
${bulbs}
<g id="hall">${seats}</g>
<text x="24" y="606" font-size="21" style="fill:${c.cream}">${total.toLocaleString('en-US')} contributions in the past year. Each column of seats is a week, and busy days fill up.</text>
</g>
</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks;
  const status = !top ? 'Interval' : top.playing ? 'Playing now' : `Last played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing';
  const long = width(title) > 14;
  const list = rest.slice(0, 3).map((t, i) => `<g transform="translate(706 ${88 + i * 50})"><text font-size="19">${esc(fit(t.title, 24))}</text><text class="dim" y="19" font-size="15.500">${esc(fit(t.artist, 19))}${t.at ? `, ${ago(t.at, now)}` : ''}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 240" role="img" aria-labelledby="t">
<title id="t">${esc(top ? `${status}: ${top.title} by ${top.artist}` : 'Nothing playing')}</title>
<style>${fontFace}
text{fill:${c.night}}.dim{fill:#8a2f1c}
.disc{transform-origin:232px 120px;animation:spin 2.4s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.disc{animation:none}}
</style>
<clipPath id="card"><rect width="960" height="240" rx="14"/></clipPath>
<g clip-path="url(#card)"><rect width="960" height="240" fill="${c.gold}"/><path d="${rays(232, 120, 900, 20)}" fill="#ffb92e"/>
<g${top?.playing ? ' class="disc"' : ''}><circle cx="232" cy="120" r="94" fill="#1a0a2b"/><g fill="none" stroke="#4b3a66" stroke-width="1.500"><circle cx="232" cy="120" r="84"/><circle cx="232" cy="120" r="72"/><circle cx="232" cy="120" r="60"/><circle cx="232" cy="120" r="48"/></g><path d="M232 120L286 43A94 94 0 0 1 310 67zM232 120L178 197A94 94 0 0 1 154 173z" fill="#fff" opacity=".13"/><circle cx="232" cy="120" r="34" fill="${c.pink}"/><path d="M232 90a30 30 0 0 1 30 30h-12a18 18 0 0 0-18-18z" fill="${c.gold}"/><circle cx="232" cy="120" r="5" fill="${c.gold}"/></g>
<rect x="22" y="22" width="200" height="200" fill="${c.night}" opacity=".35"/><rect x="18" y="18" width="200" height="200" fill="${c.cream}"/>
${art ? `<svg x="25" y="25" width="186" height="186"><image href="${art}" width="186" height="186" preserveAspectRatio="xMidYMid slice"/></svg>` : `<rect x="25" y="25" width="186" height="186" fill="${c.pink}"/><path d="${rays(118, 118, 92, 14)}" fill="${c.orange}"/><path d="M98 150V84l46-10v64" fill="none" stroke="${c.cream}" stroke-width="9"/><circle cx="87" cy="151" r="13" fill="${c.cream}"/><circle cx="133" cy="139" r="13" fill="${c.cream}"/>`}
<text class="dim" x="346" y="74" font-size="20">${esc(status)}</text>
<text class="big" x="346" y="${long ? 116 : 120}" font-size="${long ? 27 : 38}">${esc(fit(title, long ? 20 : 14))}</text>
<text x="346" y="154" font-size="23">${esc(top ? fit(top.artist, 27) : 'Back after the break')}</text>
${list ? `<path d="M682 40V200" stroke="${c.orange}" stroke-width="4" stroke-dasharray=".1 11" stroke-linecap="round"/><text class="dim" x="706" y="54" font-size="18">Before that</text>${list}` : ''}</g>
</svg>`;
}
