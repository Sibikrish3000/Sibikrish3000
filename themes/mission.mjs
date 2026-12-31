import { ago, counted, esc, f, face, fallback, fit, pretty, width } from '../lib/svg.mjs';

// A 1960s mission control room: painted metal, a radar scope and one big wall screen.
export const c = { sage: '#93a994', moss: '#5d7566', pine: '#33493f', ink: '#16231f', glass: '#07231f', mint: '#7df0b4', cream: '#f3e9cf', orange: '#ee5f2c', mustard: '#efb63e' };
export const fontFace = `${face('Wide', 'michroma')}${face('Dial', 'b612')}text{font-family:Dial,${fallback};font-weight:700}.wide{font-family:Wide,Dial,${fallback};font-weight:400}`;

const SPIN = 14; // seconds for one sweep of the radar
const X = 722, Y = 250;
const polar = (r, a) => [f(Math.sin(a) * r), f(-Math.cos(a) * r)];
const screw = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#c3d0bf"/><path d="M${x - 3} ${y - 2}l6 4" stroke="${c.pine}" stroke-width="1.800"/>`;
const panel = (x, y, w, h, fill = c.sage) => `<rect x="${x}" y="${y + 4}" width="${w}" height="${h}" rx="10" fill="${c.ink}" opacity=".45"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}"/><path d="M${x + 10} ${y + 1.5}H${x + w - 10}" stroke="#fff" stroke-width="2" opacity=".35"/>`;

function radar(weeks, max) {
  const turn = (Math.PI * 2) / weeks.length;
  const blips = weeks.map((w, i) => {
    const a = i * turn;
    const days = w.contributionDays.map(({ date, weekday, contributionCount: n }) => {
      const r = 50 + weekday * 21.5, [x, y] = polar(r, a), share = Math.sqrt(n / max);
      const size = n ? (2.4 + share * 5.4) * (0.55 + 0.45 * r / 179) : 1.1;
      return `<circle cx="${x}" cy="${y}" r="${f(size)}"${n ? ` fill="${share > 0.5 ? c.orange : share > 0.25 ? c.mustard : c.mint}"` : ' opacity=".45"'}><title>${counted(n, date)}</title></circle>`;
    }).join('');
    return `<g class="ping" style="animation-delay:-${f(SPIN - (i / weeks.length) * SPIN)}s">${days}</g>`;
  }).join('');
  let last = -9;
  const months = weeks.map((w, i) => {
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (!before || before.slice(0, 7) === day.slice(0, 7) || i - last < 3 || i > weeks.length - 2) return '';
    last = i;
    const a = i * turn, low = Math.cos(a) < -0.1, [x, y] = polar(low ? 211 : 201, a);
    return `<text x="${x}" y="${y}" transform="rotate(${f(a * 180 / Math.PI + (low ? 180 : 0))} ${x} ${y})" text-anchor="middle" font-size="15" fill="${c.cream}">${pretty(day, { month: 'short' })}</text>`;
  }).join('');
  // The glow behind the sweep: thin wedges that fade out.
  const tail = Array.from({ length: 24 }, (_, i) => {
    const [x0, y0] = polar(192, -i * 0.045), [x1, y1] = polar(192, -(i + 1.02) * 0.045);
    return `<path d="M0 0L${x0} ${y0}A192 192 0 0 0 ${x1} ${y1}z" opacity="${((1 - i / 24) ** 2 * 0.45).toFixed(3)}"/>`;
  }).join('');
  return `<g transform="translate(${X} ${Y})"><circle cy="6" r="222" fill="${c.ink}" opacity=".5"/><circle r="222" fill="${c.sage}"/><circle r="217" fill="${c.pine}"/><circle r="196" fill="${c.ink}"/><circle r="192" fill="url(#scope)"/>
<g fill="none" stroke="${c.mint}" opacity=".2">${[50, 93, 136, 179].map((r) => `<circle r="${r}"/>`).join('')}<path d="M0-192V192M-192 0H192M-136-136L136 136M136-136L-136 136"/></g>
<g class="sweep off" fill="${c.mint}">${tail}<path d="M0 0V-192" stroke="${c.mint}" stroke-width="2.500"/></g>
<g fill="${c.mint}">${blips}</g><circle r="5" fill="${c.cream}"/>
<path class="off" d="M-150-92A176 176 0 0 1-40-171C-86-150-122-124-150-92z" fill="#fff" opacity=".1"/>${months}</g>`;
}

// Two satellites on mirrored tracks. They reach the crossing half a second apart.
const track = ['M28 330C130 222 300 196 484 232', 'M484 330C382 222 212 196 28 232'];
const craft = (fill) => `<path d="M-19-5h12v10h-12zM7-5h12v10H7z" fill="#5fb0c9"/><path d="M-15-5v10M-11-5v10M11-5v10M15-5v10" stroke="${c.ink}"/><rect x="-7" y="-7" width="14" height="14" rx="2" fill="${fill}"/>`;
const wall = `${panel(18, 18, 476, 340)}<rect x="28" y="28" width="456" height="320" rx="16" fill="${c.ink}"/><g clip-path="url(#screen)"><rect x="28" y="28" width="456" height="320" fill="url(#space)"/>
${Array.from({ length: 60 }, (_, i) => [28 + (i * 97) % 456, 32 + (i * 61) % 250]).filter(([x, y]) => y > 178 || (y < 88 && x > 160)).map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${[0.8, 1.2, 1.7][i % 3]}" fill="${c.cream}" opacity=".55"/>`).join('')}
<circle cx="256" cy="520" r="262" fill="#54c9b0" opacity=".16"/><circle cx="256" cy="520" r="250" fill="url(#earth)"/>
<g fill="none" stroke="#a9f3dc" stroke-width="1.500" opacity=".4"><circle cx="256" cy="520" r="250"/>${[60, 128, 190].map((r) => `<ellipse cx="256" cy="520" rx="${r}" ry="250"/>`).join('')}<path d="M256 270V348M66 357Q256 300 446 357M116 312Q256 276 396 312"/></g>
<path d="M150 300q22-16 46-12t30 14q-12 8-16 22t-30 18q-8-16-24-20t-6-22zM290 286q28-6 52 6t44 10q6 14-10 22t-14 24h-40q-4-18-18-26t-14-36z" fill="#8ad9a0" opacity=".75"/>
<g fill="none" stroke-width="2" stroke-dasharray="7 6"><path d="${track[0]}" stroke="${c.mustard}"/><path d="${track[1]}" stroke="${c.orange}"/></g>
<g class="near"><circle cx="256" cy="229" r="16" fill="none" stroke="${c.cream}" stroke-width="2.500"/><text x="256" y="266" text-anchor="middle" font-size="16" fill="${c.cream}">Close approach</text></g>
<g class="craft" style="offset-path:path('${track[0]}')">${craft(c.mustard)}</g><g class="craft" style="offset-path:path('${track[1]}');animation-delay:.5s">${craft(c.orange)}</g>
<rect x="28" y="28" width="456" height="320" fill="url(#lines)"/><path d="M28 28H250L130 348H28z" fill="#fff" opacity=".04"/></g>
<g class="wide" fill="${c.cream}"><text class="wide" x="50" y="82" font-size="40">Sibi</text><text class="wide" x="50" y="130" font-size="40" textLength="408" lengthAdjust="spacingAndGlyphs">Krishnamoorthy</text></g><text x="51" y="164" font-size="21" fill="${c.mint}">Applied AI and backend engineer</text>`;

function desk(weeks, total) {
  const sums = new Map();
  for (const { date, contributionCount: n } of weeks.flatMap((w) => w.contributionDays)) sums.set(date.slice(0, 7), (sums.get(date.slice(0, 7)) ?? 0) + n);
  const months = [...sums].slice(-12), top = Math.max(1, ...months.map(([, n]) => n));
  const keys = months.map(([month, n], i) => {
    const x = 30 + i * 53, lit = Math.sqrt(n / top);
    return `<g><title>${n} contributions in ${pretty(month + '-01', { month: 'long', year: 'numeric' })}</title><rect x="${x}" y="511" width="46" height="42" rx="5" fill="${c.ink}"/><rect x="${x + 3}" y="512" width="40" height="36" rx="4" fill="#6b5a3a"/><rect x="${x + 3}" y="512" width="40" height="36" rx="4" fill="${lit > 0.7 ? c.orange : c.mustard}" opacity="${f(0.15 + lit * 0.85)}"/><path d="M${x + 7} 515.500h32" stroke="#fff" stroke-width="2" opacity=".45"/><text x="${x + 23}" y="536" text-anchor="middle" font-size="15" fill="${lit > 0.35 ? c.ink : c.cream}">${pretty(month + '-01', { month: 'short' })}</text></g>`;
  }).join('');
  const digits = [...String(total).padStart(5, '0')].map((d, i) => `<rect x="${44 + i * 42}" y="395" width="38" height="56" rx="4" fill="url(#drum)"/><path d="M${44 + i * 42} 423h38" stroke="#000" opacity=".5"/><text x="${63 + i * 42}" y="437" text-anchor="middle" font-size="38" fill="${c.cream}">${d}</text>`).join('');
  const toggle = (x, up) => `<circle cx="${x}" cy="533" r="15" fill="${c.pine}"/><circle cx="${x}" cy="533" r="9" fill="${c.ink}"/><path d="M${x} 533V${up ? 512 : 554}" stroke="#dfe6db" stroke-width="8" stroke-linecap="round"/><circle cx="${x}" cy="${up ? 511 : 555}" r="6" fill="#fff"/>`;
  return `${panel(18, 374, 476, 98)}<rect x="36" y="389" width="222" height="68" rx="7" fill="${c.ink}"/>${digits}<text x="276" y="418" font-size="21" fill="${c.ink}">contributions</text><text x="276" y="444" font-size="21" fill="${c.ink}">in the past year</text>${screw(478, 390)}${screw(478, 456)}
<path d="M0 490H960V620H0z" fill="${c.sage}"/><path d="M0 490H960V497H0z" fill="#c9d6c6"/><path d="M0 497H960V502H0z" fill="${c.pine}" opacity=".35"/>${keys}
${toggle(702, true)}${toggle(746, false)}${toggle(790, true)}<rect x="828" y="508" width="108" height="50" rx="8" fill="${c.ink}"/><rect class="lamp" x="834" y="512" width="96" height="40" rx="6" fill="${c.orange}"/><text x="882" y="539" text-anchor="middle" font-size="20" fill="${c.cream}">Launch</text>
<text x="30" y="593" font-size="20" fill="${c.ink}">Every blip on the radar is a day. Each spoke is a week, and each ring a weekday.</text>`;
}

export function header(cal) {
  const { totalContributions: total, weeks } = cal;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 620" role="img" aria-labelledby="t d">
<title id="t">Sibi Krishnamoorthy, applied AI and backend engineer</title>
<desc id="d">A 1960s mission control room. On the wall screen two satellites pass close to each other above the Earth. Beside it a radar sweeps the past year: every blip is a day, ${total} contributions in all, with each spoke a week and each ring a weekday. Twelve keys on the desk light up by month.</desc>
<style>${fontFace}
.sweep{animation:sweep ${SPIN}s linear infinite}
@keyframes sweep{to{transform:rotate(360deg)}}
.ping{animation:ping ${SPIN}s linear infinite}
@keyframes ping{0%{opacity:1}55%,99%{opacity:.62}100%{opacity:1}}
.craft{offset-rotate:0deg;offset-distance:30%;animation:fly 12s linear infinite both}
@keyframes fly{from{offset-distance:0%}to{offset-distance:100%}}
.near{animation:near 12s linear infinite}
@keyframes near{0%,40%{opacity:0}46%,58%{opacity:1}66%,100%{opacity:0}}
.lamp{animation:lamp 3s ease-in-out infinite}
@keyframes lamp{50%{opacity:.7}}
.off{pointer-events:none}
.ping circle:hover{fill:#fff;opacity:1}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<defs><radialGradient id="scope"><stop stop-color="#12493d"/><stop offset=".7" stop-color="#0b3029"/><stop offset="1" stop-color="${c.glass}"/></radialGradient>
<linearGradient id="space" x2="0" y2="1"><stop stop-color="#0c2836"/><stop offset="1" stop-color="#17515a"/></linearGradient><linearGradient id="earth" x2="0" y2="1"><stop stop-color="#2f93a0"/><stop offset=".4" stop-color="#1b5f74"/></linearGradient>
<linearGradient id="room" x2="0" y2="1"><stop stop-color="#4c6457"/><stop offset="1" stop-color="${c.moss}"/></linearGradient><linearGradient id="drum" x2="0" y2="1"><stop stop-color="#050807"/><stop offset=".5" stop-color="#3a4642"/><stop offset="1" stop-color="#050807"/></linearGradient>
<pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 .5H4" stroke="#000" opacity=".13"/></pattern>
<clipPath id="screen"><rect x="28" y="28" width="456" height="320" rx="16"/></clipPath><clipPath id="all"><rect width="960" height="620" rx="14"/></clipPath></defs>
<g clip-path="url(#all)"><rect width="960" height="620" fill="url(#room)"/><path d="M506 0V490" stroke="${c.pine}" opacity=".5" stroke-width="2"/>${[[524, 22], [938, 22], [524, 474], [938, 474]].map((p) => screw(...p)).join('')}
${wall}
${radar(weeks, max)}
${desk(weeks, total)}</g>
</svg>`;
}

// One repeat is 240 units wide, so sliding it by 240 loops cleanly.
const wave = Array.from({ length: 241 }, (_, i) => {
  const a = (i * 3 / 240) * Math.PI * 2;
  return `${i * 3} ${f(Math.sin(a * 5) * 21 * (0.55 + 0.45 * Math.sin(a)) + Math.sin(a * 13) * 10 * (0.5 + 0.5 * Math.cos(a * 2)))}`;
}).join(' ');

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks;
  const on = Boolean(top?.playing), status = !top ? 'No signal' : on ? 'Receiving now' : `Last signal ${top.at ? ago(top.at, now) : 'recently'}`;
  const said = !top ? 'Nothing playing' : `${on ? 'Playing now' : `Last played ${top.at ? ago(top.at, now) : 'recently'}`}: ${top.title} by ${top.artist}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 19;
  const list = rest.slice(0, 3).map((t, i) => `<g transform="translate(698 ${88 + i * 46})"><text font-size="17" fill="${c.ink}">${esc(fit(t.title, 21))}</text><text y="19" font-size="14" fill="#8a4a24">${esc(fit(t.artist, 17))}${t.at ? `, ${ago(t.at, now)}` : ''}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 240" role="img" aria-labelledby="t">
<title id="t">${esc(said)}</title>
<style>${fontFace}
.wave{animation:wave 2.400s linear infinite}
@keyframes wave{to{transform:translateX(-240px)}}
.swell{transform-origin:0 172px;animation:swell 1.700s ease-in-out infinite alternate}
@keyframes swell{from{transform:scaleY(.6)}to{transform:scaleY(1.200)}}
.live{animation:live 1.500s ease-in-out infinite}
@keyframes live{50%{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<defs><clipPath id="card"><rect width="960" height="240" rx="14"/></clipPath><clipPath id="tube"><rect x="238" y="26" width="404" height="188" rx="14"/></clipPath><radialGradient id="scope" cx=".5" cy=".6" r=".8"><stop stop-color="#12493d"/><stop offset="1" stop-color="${c.glass}"/></radialGradient><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${c.mint}" opacity=".12"/></pattern></defs>
<g clip-path="url(#card)"><rect width="960" height="240" fill="${c.sage}"/><path d="M0 0H960V5H0z" fill="#c9d6c6"/><path d="M0 234H960V240H0z" fill="${c.moss}"/>
<rect x="22" y="22" width="196" height="196" rx="14" fill="${c.ink}"/>${art ? `<svg x="31" y="31" width="178" height="178"><image href="${art}" width="178" height="178" preserveAspectRatio="xMidYMid slice"/></svg>` : `<rect x="31" y="31" width="178" height="178" rx="6" fill="#17515a"/><path d="M76 96A52 52 0 0 0 148 168z" fill="${c.cream}"/><path d="M112 132L140 104M84 200L108 160 136 200z" fill="${c.orange}" stroke="${c.orange}" stroke-width="6" stroke-linejoin="round"/><circle cx="142" cy="102" r="7" fill="${c.mustard}"/><path d="M152 78A34 34 0 0 1 166 92M158 58A54 54 0 0 1 186 86" fill="none" stroke="${c.mint}" stroke-width="6" stroke-linecap="round"/>`}
<rect x="230" y="18" width="420" height="204" rx="20" fill="${c.ink}"/><g clip-path="url(#tube)"><rect x="238" y="26" width="404" height="188" fill="url(#scope)"/><rect x="238" y="26" width="404" height="188" fill="url(#grid)"/>
${on ? `<g class="swell"><g transform="translate(238 172)"><polyline class="wave" points="${wave}" fill="none" stroke="${c.mint}" stroke-width="8" opacity=".2"/><polyline class="wave" points="${wave}" fill="none" stroke="${c.mint}" stroke-width="2.600" stroke-linejoin="round"/></g></g>` : `<path d="M238 172H642" stroke="${c.mint}" stroke-width="2.600" opacity="${top ? 0.75 : 0.4}"/>`}
<path d="M238 26H420L330 214H238z" fill="#fff" opacity=".035"/></g>
<circle${on ? ' class="live"' : ''} cx="264" cy="52" r="7" fill="${on ? c.orange : '#4d6a5f'}"/><text x="280" y="58" font-size="17" fill="${on ? c.mustard : c.mint}">${esc(status)}</text>
<text x="256" y="98" font-size="${long ? 22 : 30}" fill="${c.cream}">${esc(fit(title, long ? 28 : 19))}</text><text x="256" y="126" font-size="18" fill="${c.mint}">${esc(top ? fit(top.artist, 34) : 'Listening for the next song')}</text>
${list ? `<rect x="668" y="20" width="274" height="204" fill="${c.ink}" opacity=".35"/><rect x="664" y="14" width="274" height="204" fill="${c.cream}"/><path d="M688 68H914M688 114H914M688 160H914" stroke="#d2c39d"/>${Array.from({ length: 11 }, (_, i) => `<circle cx="675" cy="${26 + i * 18}" r="3.200" fill="${c.moss}"/><circle cx="927" cy="${26 + i * 18}" r="3.200" fill="${c.moss}"/>`).join('')}<text x="698" y="50" font-size="18" fill="${c.orange}" style="fill:#b8401a">Earlier signals</text>${list}` : `<g transform="translate(796 118)"><circle r="72" fill="${c.ink}"/><circle r="64" fill="${c.cream}"/>${Array.from({ length: 11 }, (_, i) => `<path d="M0-56V-46" stroke="${c.ink}" stroke-width="3" transform="rotate(${-75 + i * 15})"/>`).join('')}<path d="M0 10L-36-30" stroke="${c.orange}" stroke-width="4" stroke-linecap="round"/><circle cy="10" r="8" fill="${c.ink}"/></g>`}</g>
</svg>`;
}
