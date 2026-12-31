import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// The whole page is one dive. scripts/pictures/dive.mjs draws the fixed slices from the surface down;
// here are the two that change: header() is the shoal in the midnight zone, music() the jukebox on the sea floor.
export const c = { cream: '#fff1d6', coral: '#ff6f52', sun: '#ffd25e', aqua: '#7fe9f2', ink: '#0a1730', sand: '#a9825c', sandDark: '#7d5b45' };
// Water colour where one slice meets the next, so the joins do not show.
export const water = { rag: '#071530', shoal: '#050c1e' };
export const fontFace = `${face('Fat', 'bagel')}${face('Body', 'baloo')}text{font-family:Body,${fallback};font-weight:600}.fat{font-family:Fat,Body,${fallback};font-weight:400}`;

export const open = (w, h, top, bottom, title, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${fontFace}
.bob{animation:bob 6s ease-in-out infinite alternate}
@keyframes bob{from{transform:translateY(-7px)}to{transform:translateY(7px)}}
.rise{animation:rise 9s linear infinite}
@keyframes rise{0%{opacity:0;transform:translateY(0)}15%,75%{opacity:.8}100%{opacity:0;transform:translateY(-190px)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#sea)"/>`;

// Drifting specks. They stay clear of the edges, where the next slice begins.
export const specks = (seed, count, h, fill = c.cream) => Array.from({ length: count }, (_, i) => `<circle cx="${f(noise(seed + i) * 960)}" cy="${f(12 + noise(seed + i + 0.5) * (h - 24))}" r="${f(0.8 + noise(seed + i + 0.8) * 1.6)}" fill="${fill}" opacity="${f(0.15 + noise(seed + i + 0.3) * 0.3)}"/>`).join('');
export const bubbles = (seed, x, y, count) => Array.from({ length: count }, (_, i) => `<circle class="rise" style="animation-delay:-${f(noise(seed + i) * 9)}s" cx="${f(x + (noise(seed + i + 0.2) - 0.5) * 50)}" cy="${y}" r="${f(3 + noise(seed + i + 0.6) * 6)}" fill="#fff" fill-opacity=".12" stroke="#d9fbff" stroke-width="1.500"/>`).join('');
// The dive line down the right side, with the depth on it.
export const line = (h, depth, y = h / 2) => `<path d="M926 0V${h}" stroke="${c.cream}" stroke-width="2.500" opacity=".5"/>${Array.from({ length: Math.floor(h / 40) }, (_, i) => `<path d="M918 ${20 + i * 40}h16" stroke="${c.cream}" stroke-width="2" opacity=".5"/>`).join('')}${depth ? `<rect x="${848 - depth.length * 2}" y="${y - 19}" width="${92 + depth.length * 2}" height="38" rx="19" fill="${c.sun}"/><text x="${894 - depth.length}" y="${y + 9}" text-anchor="middle" font-size="25" fill="${c.ink}">${depth}</text>` : ''}`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 590;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  let last = -9;
  const shoal = weeks.map((w, i) => {
    const x = 40 + i * 15.6, mid = 326 + Math.sin(i * 0.2) * 44, spread = 30 - Math.cos(i * 0.4) * 3;
    const fish = w.contributionDays.map(({ date, weekday, contributionCount: n }) => {
      const px = f(x + noise(i * 7 + weekday) * 5), py = f(mid + (weekday - 3) * spread + (noise(i * 7 + weekday + 0.4) - 0.5) * 8), title = `<title>${counted(n, date)}</title>`;
      if (!n) return `<circle cx="${px}" cy="${py}" r="1.700" fill="#3d5a8c">${title}</circle>`;
      const share = Math.sqrt(n / max), s = f(0.62 + share * 0.72), color = share > 0.5 ? '#fff3b8' : share > 0.25 ? c.sun : c.aqua;
      return `<g transform="translate(${px} ${py}) scale(${s})"><circle r="${share > 0.5 ? 25 : 15}" fill="url(#${share > 0.25 ? 'warm' : 'cool'})"/><path d="M-9 0C-5-6 4-6 8-1L13-5V5L8 1C4 6-5 6-9 0z" fill="${color}"/><circle cx="-4" cy="-1" r="1.200" fill="${c.ink}"/>${title}</g>`;
    }).join('');
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    let label = '';
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; label = `<text x="${f(x)}" y="${f(mid + 126)}" font-size="20" fill="#9db8e0">${pretty(day, { month: 'short' })}</text>`; }
    return `<g class="swim" style="animation-delay:-${f(i * 0.16)}s">${fish}${label}</g>`;
  }).join('');
  return `${open(960, H, water.rag, water.shoal, `Sibi Krishnamoorthy's past year: a glowing shoal of ${total} contributions, one fish for every day`, `.swim{animation:swim 4.200s ease-in-out infinite alternate}
@keyframes swim{from{transform:translateY(-8px)}to{transform:translateY(8px)}}
.swim g:hover path{fill:#fff}`)}
<defs><radialGradient id="cool"><stop stop-color="${c.aqua}" stop-opacity=".5"/><stop offset="1" stop-color="${c.aqua}" stop-opacity="0"/></radialGradient><radialGradient id="warm"><stop stop-color="${c.sun}" stop-opacity=".55"/><stop offset="1" stop-color="${c.sun}" stop-opacity="0"/></radialGradient></defs>
${specks(900, 60, H)}${line(H, '2,500 m', 60)}
<text class="fat" x="40" y="82" font-size="50" fill="${c.cream}">${total.toLocaleString('en-US')} contributions</text><text x="40" y="124" font-size="29" fill="#b9d2f5">Down here the light comes from my past year.</text>
${shoal}
<text x="40" y="554" font-size="27" fill="#b9d2f5">Each fish is a day. The busier the day, the brighter it glows.</text>
</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 500, on = Boolean(top?.playing);
  const status = !top ? 'The jukebox is quiet' : on ? 'Playing now' : `Last played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 17;
  const said = top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing';
  const tube = (d, color, i) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="13" stroke-linecap="round" opacity="${on ? 1 : 0.4}"/><path${on ? ` class="neon" style="animation-delay:-${i * 0.4}s"` : ''} d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="${on ? 0.8 : 0.15}"/>`;
  const box = `<g transform="translate(222 66)"><ellipse cy="372" rx="190" ry="20" fill="#3a2620" opacity=".55"/>
${on ? `<circle cy="150" r="205" fill="url(#glow)"/>` : ''}
<path d="M-142 370V120C-142-50 142-50 142 120V370z" fill="#5b2233"/><path d="M-132 366V120C-132-37 132-37 132 120V366z" fill="#a8383f"/>
${tube('M-116 340V122C-116-18 116-18 116 122V340', c.sun, 0)}${tube('M-97 216V124C-97 6 97 6 97 124V216', c.coral, 1)}
<path d="M-82 214V126C-82 24 82 24 82 126V214z" fill="${c.ink}"/><svg x="-66" y="74" width="132" height="132">${art ? `<image href="${art}" width="132" height="132" preserveAspectRatio="xMidYMid slice"/>` : `<rect width="132" height="132" fill="#12305c"/><circle cx="66" cy="66" r="50" fill="${c.ink}"/><circle cx="66" cy="66" r="37" fill="none" stroke="#2a4a7d" stroke-width="3"/><circle cx="66" cy="66" r="18" fill="${c.coral}"/><circle cx="66" cy="66" r="4" fill="${c.cream}"/>`}</svg>
<rect x="-92" y="226" width="184" height="22" rx="4" fill="${c.cream}"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${-86 + i * 22}" y="231" width="18" height="12" rx="2" fill="${[c.coral, '#2a8f9c', c.sun][i % 3]}"/>`).join('')}
<rect x="-92" y="258" width="184" height="92" rx="12" fill="${c.ink}"/>${[-60, -36, -12, 12, 36, 60].map((x) => `<path d="M${x} 268V340" stroke="${c.sun}" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle cy="304" r="24" fill="${c.coral}" stroke="${c.sun}" stroke-width="6"/>
<path d="M-142 300q-26 10-20 40t24 32h14V300zM142 326q22 8 18 28t-20 20h-12z" fill="#2f7f74"/><circle cx="-146" cy="334" r="7" fill="#54b39b"/><circle cx="-136" cy="354" r="5" fill="#54b39b"/></g>`;
  const crab = `<g transform="translate(560 432)"><g${on ? ' class="dance"' : ''}><path d="M-34 8l-20 14M-28 16l-14 18M34 8l20 14M28 16l14 18" stroke="#c94a35" stroke-width="7" stroke-linecap="round"/><path d="M-36-6Q-60-16-56-36M36-6Q60-16 56-36" fill="none" stroke="#c94a35" stroke-width="8" stroke-linecap="round"/><path d="M-70-36a16 16 0 1 0 26-10l-8 12zM70-36a16 16 0 1 1-26-10l8 12z" fill="${c.coral}"/><ellipse rx="44" ry="27" fill="${c.coral}"/><path d="M-13-22V-38M13-22V-38" stroke="#c94a35" stroke-width="5"/><circle cx="-13" cy="-42" r="9" fill="${c.cream}"/><circle cx="13" cy="-42" r="9" fill="${c.cream}"/><circle cx="-14" cy="-42" r="4" fill="${c.ink}"/><circle cx="12" cy="-42" r="4" fill="${c.ink}"/><path d="M-10 6Q0 15 10 6" fill="none" stroke="${c.ink}" stroke-width="4" stroke-linecap="round"/></g></g>`;
  const list = rest.slice(0, 3).map((t, i) => `<text x="424" y="${284 + i * 32}" font-size="25" fill="#c3d7f2">${esc(fit(t.title, 17))}<tspan fill="#86a3cf"> ${esc(fit(t.artist, 12))}${t.at ? `, ${ago(t.at, now)}` : ''}</tspan></text>`).join('');
  return `${open(960, H, water.shoal, '#0d2242', said, `.neon{animation:neon 1.600s ease-in-out infinite}
@keyframes neon{50%{opacity:.3}}
.dance{animation:dance .7s ease-in-out infinite alternate}
@keyframes dance{from{transform:translateX(-9px) rotate(-6deg)}to{transform:translateX(9px) rotate(6deg)}}`)}
<defs><radialGradient id="glow"><stop stop-color="#ff9a5c" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a5c" stop-opacity="0"/></radialGradient></defs>
${specks(1200, 40, 400)}${line(H, '4,000 m', 60)}
<path d="M0 408C150 372 260 420 420 402S720 372 960 414V500H0z" fill="${c.sandDark}"/><path transform="translate(400 246) scale(.4)" d="M700 408c-18-60 6-90-6-130M716 408c10-50 34-60 30-112M734 410c0-30 24-44 26-70" fill="none" stroke="#b8485a" stroke-width="13" stroke-linecap="round"/><path transform="translate(414 207) scale(.5)" d="M828 414c-26-10-34-44-14-58 8-22 50-22 58 2 24 14 12 50-12 56z" fill="#2f7f74"/>
<path d="M0 440C190 408 330 452 520 434S800 416 960 444V500H0z" fill="${c.sand}"/>
${box}${on ? bubbles(40, 388, 330, 7) : ''}
<circle${on ? ' class="neon"' : ''} cx="434" cy="92" r="9" fill="${on ? c.coral : '#4a648f'}"/><text x="454" y="101" font-size="27" fill="${on ? c.sun : '#b9d2f5'}">${esc(status)}</text>
<text class="fat" x="424" y="${long ? 154 : 160}" font-size="${long ? 34 : 48}" fill="${c.cream}">${esc(fit(title, long ? 25 : 17))}</text><text x="424" y="200" font-size="31" fill="${c.aqua}">${esc(top ? fit(top.artist, 28) : 'Drop a coin and come back later')}</text>
${list ? `<text x="424" y="248" font-size="25" fill="${c.sun}">Before that</text>${list}` : ''}
${crab}<g fill="${c.sandDark}" opacity=".55">${Array.from({ length: 40 }, (_, i) => `<ellipse cx="${f(noise(i + 3) * 960)}" cy="${f(462 + noise(i + 7.7) * 32)}" rx="${f(2 + noise(i + 1.1) * 5)}" ry="2"/>`).join('')}</g>
</svg>`;
}
