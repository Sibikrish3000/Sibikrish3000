import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// The whole page is one apartment block at night, cut open. scripts/pictures/block.mjs draws the roof, the rooms
// and the mailboxes; here are the two parts that change: header() is the lobby, whose window looks at the building
// across the street, and music() is the band in the basement.
export const c = { ink: '#221a33', night: '#141131', cream: '#fdeccb', gold: '#ffc857', neon: '#ff5d8f', brick: '#a8503d', mortar: '#7f3a33', slab: '#54455f', soil: '#33242c', teal: '#3aa6a0', coral: '#f0654a' };
export const fontFace = `${face('Sign', 'bungee')}${face('Body', 'signika')}text{font-family:Body,${fallback};font-weight:700}.sign{font-family:Sign,Body,${fallback};font-weight:400}`;

// The sky beside the building, from the roof (0) to the street (1).
const sky = [[0x2a, 0x21, 0x57], [0x74, 0x43, 0x78]];
export const dusk = (t) => `rgb(${sky[0].map((v, i) => Math.round(v + (sky[1][i] - v) * t)).join(' ')})`;

// Slice heights are multiples of 20, so the brick courses line up from one slice to the next.
export const open = (w, h, title, extra = '', defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${fontFace}
.flick{animation:flick 7s steps(1) infinite}
@keyframes flick{0%,90%,94%,98%{opacity:1}92%,96%{opacity:.35}}
.tail{animation:tail 3s ease-in-out infinite alternate}
@keyframes tail{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}
.blink{animation:blink 5s infinite}
@keyframes blink{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><pattern id="brick" width="28" height="20" patternUnits="userSpaceOnUse"><rect width="28" height="20" fill="${c.mortar}"/><path d="M0 1H26V9H0zM0 11H12V19H0zM14 11H28V19H14z" fill="${c.brick}"/></pattern>${defs}</defs>`;

// The cut walls on both sides and the night outside them.
export const shell = (h, from, to, floor) => `<linearGradient id="air" x2="0" y2="1"><stop stop-color="${dusk(from)}"/><stop offset="1" stop-color="${dusk(to)}"/></linearGradient><rect width="960" height="${h}" fill="url(#air)"/><rect x="56" width="28" height="${h}" fill="url(#brick)"/><rect x="876" width="28" height="${h}" fill="url(#brick)"/><path d="M57 0V${h}M903 0V${h}" stroke="#d9826a" stroke-width="2" opacity=".6"/>
${floor ? `<rect x="800" width="76" height="${h}" fill="#1b1530"/><rect x="800" width="10" height="${h}" fill="${c.slab}"/><path d="M836 0V${h}M850 0V${h}" stroke="#6d5f80" stroke-width="3"/><rect x="816" y="${h / 2 - 34}" width="54" height="54" rx="8" fill="${c.gold}"/><text class="sign" x="843" y="${h / 2 + 7}" text-anchor="middle" font-size="37" fill="${c.ink}">${floor}</text>` : ''}`;
export const slab = (y, h = 20) => `<rect x="56" y="${y}" width="848" height="${h}" fill="${c.slab}"/><path d="M56 ${y + 1.5}H904" stroke="#8d7b98" stroke-width="3"/>`;

// The same black cat turns up on every floor. It sits on 0,0.
export const cat = (x, y, s = 1, body = c.ink) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="tail" style="transform-origin:16px -4px"><path d="M14-5C42 0 48-22 37-36" fill="none" stroke="${body}" stroke-width="8" stroke-linecap="round"/></g><path d="M-21 0C-28-24-17-36-13-43L-18-68-5-58H7L19-68 15-43C22-35 27-20 21 0z" fill="${body}"/><g class="blink" style="transform-origin:0 -47px" fill="${c.gold}"><ellipse cx="-6" cy="-47" rx="3.800" ry="4.800"/><ellipse cx="8" cy="-47" rx="3.800" ry="4.800"/></g><path d="M-6-46v3M8-46v3" stroke="${c.ink}" stroke-width="2"/></g>`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 520;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 648 / weeks.length;
  let last = -9;
  const windows = weeks.map((w, i) => {
    const x = f(118 + i * step);
    const panes = w.contributionDays.map(({ date, weekday, contributionCount: n }) => {
      const share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, y = 170 + weekday * 28;
      return `${level === 3 ? `<rect class="off" x="${x - 7}" y="${y - 7}" width="22.500" height="34" rx="9" fill="url(#lit)"/>` : ''}<rect x="${x}" y="${y}" width="8.500" height="19" fill="${['#2a2350', '#b0703f', '#ffb648', '#fff0b3'][level]}"><title>${counted(n, date)}</title></rect>`;
    }).join('');
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    let label = '';
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; label = `<text x="${x}" y="386" font-size="18" fill="${c.cream}">${pretty(day, { month: 'short' })}</text>`; }
    return panes + label;
  }).join('');
  return `${open(960, H, `Sibi Krishnamoorthy's past year: ${total} contributions as lit windows in the building across the street`, `.car{animation:car 11s linear infinite}
@keyframes car{0%{transform:translateX(-160px)}60%,100%{transform:translateX(860px)}}
.off{pointer-events:none}
.view rect:hover{fill:#fff}`, `<radialGradient id="lit"><stop stop-color="#ffd773" stop-opacity=".75"/><stop offset="1" stop-color="#ffb648" stop-opacity="0"/></radialGradient><clipPath id="glass"><rect x="104" y="124" width="676" height="318"/></clipPath>`)}
${shell(H, 6 / 7, 1, 'G')}<rect x="84" width="716" height="${H}" fill="#2f6f73"/><path d="M84 0H800V14H84z" fill="#000" opacity=".16"/>
<text x="108" y="58" font-size="46" fill="${c.cream}">${total.toLocaleString('en-US')} contributions</text><text x="108" y="98" font-size="28" fill="${c.gold}">My past year, in the windows across the street</text>
<rect x="94" y="114" width="696" height="338" rx="6" fill="#173f44"/><g clip-path="url(#glass)"><rect x="104" y="124" width="676" height="318" fill="#38295f"/><circle cx="730" cy="140" r="24" fill="${c.cream}" opacity=".8"/>
<path d="M104 154H124V146H200V154H560V138H612V154H780V394H104z" fill="#191338"/><path d="M104 154H780" stroke="#3b2f63" stroke-width="4"/><g class="view">${windows}</g>
<rect x="104" y="394" width="676" height="50" fill="#403352"/><path d="M104 397H780" stroke="#7d6b8d" stroke-width="5"/><path d="M104 426H780" stroke="${c.cream}" stroke-width="3" stroke-dasharray="26 20" opacity=".5"/>
<g class="car off"><path d="M0 424Q0 410 16 408L30 396H74L92 409Q108 410 108 424z" fill="${c.coral}"/><path d="M36 400H50V409H27zM55 400H71L81 409H55z" fill="#bfe6ea"/><circle cx="25" cy="425" r="9" fill="${c.ink}"/><circle cx="84" cy="425" r="9" fill="${c.ink}"/><path d="M107 415L178 408V430L107 421z" fill="${c.gold}" opacity=".3"/></g>
<path class="off" d="M200 124H320L170 442H104V326zM370 124H400L250 442H220z" fill="#fff" opacity=".05"/></g>
${cat(716, 456, 0.95, '#0b0820')}<path d="M94 452H790V462H94z" fill="#e2b77e"/><path d="M84 484H800V500H84z" fill="#1f5054"/>${slab(500)}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 520, on = Boolean(top?.playing);
  const status = !top ? 'The band is on a break' : on ? 'Playing now' : `Last played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 19;
  const cone = (x, y, r, i) => `<circle cx="${x}" cy="${y}" r="${r + 6}" fill="#4b3d63"/><g${on ? ` class="thump" style="transform-origin:${x}px ${y}px;animation-delay:-${i * 0.12}s"` : ''}><circle cx="${x}" cy="${y}" r="${r}" fill="#15102a"/><circle cx="${x}" cy="${y}" r="${f(r * 0.42)}" fill="${c.coral}"/></g>`;
  const bulbs = Array.from({ length: 14 }, (_, i) => { const x = 110 + i * 57, t = ((x - 84) % 396) / 396, y = 30 + t * (1 - t) * 120; return `<circle cx="${x}" cy="${f(y + 8)}" r="17" fill="${c.gold}" opacity="${on ? 0.2 : 0.08}"/><circle${on ? ` class="bulb" style="animation-delay:-${f(i * 0.37)}s"` : ''} cx="${x}" cy="${f(y + 8)}" r="7" fill="${on ? [c.gold, c.neon, '#7fe0d4'][i % 3] : '#a58a5a'}"/>`; }).join('');
  const kit = `<g transform="translate(330 0)"><path d="M-84 400L-70 300M84 402L70 296" stroke="#9a8cab" stroke-width="5"/><ellipse cx="-72" cy="298" rx="40" ry="7" fill="${c.gold}" transform="rotate(-9 -72 298)"/><ellipse cx="72" cy="294" rx="40" ry="7" fill="${c.gold}" transform="rotate(9 72 294)"/>
${cat(0, 326, 1.35, '#0d0919')}<g${on ? ' class="hit"' : ''} style="transform-origin:-22px 290px"><path d="M-22 290L-58 312" stroke="${c.cream}" stroke-width="6" stroke-linecap="round"/></g><g${on ? ' class="hit two"' : ''} style="transform-origin:22px 290px"><path d="M22 290L58 312" stroke="${c.cream}" stroke-width="6" stroke-linecap="round"/></g>
<rect x="-70" y="318" width="54" height="34" rx="6" fill="${c.teal}"/><rect x="16" y="318" width="54" height="34" rx="6" fill="${c.teal}"/><path d="M-72 319H-14M14 319H72" stroke="${c.cream}" stroke-width="6" stroke-linecap="round"/><circle cy="378" r="54" fill="${c.teal}"/><g${on ? ' class="thump" style="transform-origin:0 378px"' : ''}><circle cy="378" r="44" fill="${c.cream}"/><circle cy="378" r="13" fill="${c.neon}"/></g><path d="M-42 416l-16 18M42 416l16 18" stroke="#9a8cab" stroke-width="6" stroke-linecap="round"/></g>`;
  const list = rest.slice(0, 3).map((t, i) => `<text x="22" y="${74 + i * 34}" font-size="23" fill="${c.ink}">${esc(fit(t.title, 16))}<tspan fill="#8a4a55"> ${esc(fit(t.artist, 12))}</tspan></text>`).join('');
  return `${open(960, H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.thump{animation:thump .5s ease-out infinite}
@keyframes thump{0%{transform:scale(1.09)}60%,100%{transform:none}}
.bulb{animation:bulb 2.200s ease-in-out infinite}
@keyframes bulb{50%{opacity:.45}}
.hit{animation:hit .5s ease-in-out infinite alternate}.two{animation-delay:-.25s}
@keyframes hit{from{transform:rotate(-16deg)}to{transform:rotate(7deg)}}`, '<clipPath id="wall"><rect x="440" y="120" width="430" height="110"/></clipPath><clipPath id="note"><rect width="390" height="162"/></clipPath>')}
<rect width="960" height="${H}" fill="${c.soil}"/><g fill="#4b3740">${Array.from({ length: 46 }, (_, i) => { const low = i > 25, x = low ? noise(i) * 960 : (i % 2 ? 912 : 6) + noise(i) * 40, y = low ? 474 + noise(i + 0.5) * 34 : 14 + noise(i + 0.5) * 440; return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(3 + noise(i + 0.2) * 7)}" ry="${f(2 + noise(i + 0.8) * 4)}"/>`; }).join('')}</g>
<rect x="56" width="848" height="460" fill="url(#brick)"/><rect x="84" width="792" height="440" fill="#3f3259"/><rect x="84" width="792" height="440" fill="url(#brick)" opacity=".13"/><path d="M84 0H876V12H84z" fill="#000" opacity=".25"/>
<path d="M84 424H876V440H84z" fill="#2b2140"/>${slab(440)}<ellipse cx="260" cy="430" rx="164" ry="10" fill="${c.neon}" opacity=".5"/>
<path d="M84 30${[0, 1].map((i) => `Q${282 + i * 396} 90 ${480 + i * 396} 30`).join('')}" fill="none" stroke="#1b1530" stroke-width="3"/>${bulbs}
<g transform="rotate(-3 178 156)"><rect x="104" y="84" width="150" height="150" fill="${c.cream}"/>${art ? `<svg x="112" y="92" width="134" height="134"><image href="${art}" width="134" height="134" preserveAspectRatio="xMidYMid slice"/></svg>` : `<rect x="112" y="92" width="134" height="134" fill="${c.neon}"/><path d="M190 106L150 166H176L164 212 210 148H182z" fill="${c.gold}"/>`}<path d="M160 76h38v14h-38z" fill="${c.gold}" opacity=".85"/></g>
<rect x="100" y="256" width="116" height="174" rx="8" fill="#241b3b"/><rect x="100" y="256" width="116" height="174" rx="8" fill="none" stroke="#6d5a8a" stroke-width="3"/>${cone(158, 296, 20, 0)}${cone(158, 372, 38, 1)}
${kit}
<circle${on ? ' class="bulb"' : ''} cx="467" cy="113" r="9" fill="${on ? c.neon : '#7d6b99'}"/><text x="486" y="122" font-size="27" fill="${on ? c.gold : '#d5c6e6'}">${esc(status)}</text><g clip-path="url(#wall)"><text x="456" y="${long ? 166 : 172}" font-size="${long ? 32 : 44}" fill="${c.cream}">${esc(fit(title, long ? 26 : 19))}</text><text x="456" y="208" font-size="29" fill="#8fe3d8">${esc(top ? fit(top.artist, 28) : 'Back after a slice of pizza')}</text></g>
${list ? `<g transform="translate(456 240) rotate(1)"><rect x="5" y="6" width="400" height="162" fill="#000" opacity=".3"/><rect width="400" height="162" fill="${c.cream}"/><path d="M170-8h60v18h-60z" fill="${c.gold}" opacity=".85"/><text x="22" y="38" font-size="25" fill="#b8324f">Before that</text><g clip-path="url(#note)">${list}</g></g>` : ''}
</svg>`;
}
