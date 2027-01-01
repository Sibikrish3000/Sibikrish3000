import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// Japanese woodblock prints: a great wave, a snow-capped peak, red seals and falling blossom.
// scripts/pictures/ukiyo.mjs draws the cover, a print for each project and the seals; here are the two parts that
// change: header() is the past year as blossom on a branch, and music() is a pond where the koi swim while a song plays.
export const c = { paper: '#efe3c6', ink: '#17273f', deep: '#1d4a72', blue: '#3f7ea6', pale: '#b9d3d3', red: '#c5412c', pink: '#e98b94', cream: '#fbf6e8' };

export const open = (h, title, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Body', 'zen-maru')}${face('Big', 'rakkas')}text{font-family:Body,${fallback};font-weight:700}.big{font-family:Big,Body,${fallback};font-weight:400}
.fall{animation:fall 7s linear infinite}
@keyframes fall{from{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:1}to{transform:translate(-90px,260px) rotate(300deg);opacity:0}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><pattern id="grain" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".8" fill="#8a7447" opacity=".22"/><circle cx="5.500" cy="6" r=".5" fill="#8a7447" opacity=".18"/></pattern></defs><rect width="${w}" height="${h}" fill="${c.paper}"/><rect width="${w}" height="${h}" fill="url(#grain)"/>`;
export const frame = (w, h) => `<rect x="10" y="10" width="${w - 20}" height="${h - 20}" fill="none" stroke="${c.ink}" stroke-width="5"/><rect x="19" y="19" width="${w - 38}" height="${h - 38}" fill="none" stroke="${c.ink}" stroke-width="1.500"/>`;
export const blossom = (x, y, r, turn = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(turn)})">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M0 0C${f(-r * 0.75)} ${f(-r * 0.35)} ${f(-r * 0.62)} ${f(-r * 1.15)} ${f(-r * 0.16)} ${f(-r)}L0 ${f(-r * 0.82)} ${f(r * 0.16)} ${f(-r)}C${f(r * 0.62)} ${f(-r * 1.15)} ${f(r * 0.75)} ${f(-r * 0.35)} 0 0z" fill="${c.pink}"/>`).join('')}<circle r="${f(r * 0.22)}" fill="${c.red}"/></g>`;
export const petals = (x, y, w, n, seed) => Array.from({ length: n }, (_, i) => `<g transform="translate(${f(x + noise(seed + i) * w)} ${f(y + noise(seed + i + 60) * 90)})"><path class="fall" style="animation-delay:-${f(noise(seed + i + 90) * 7)}s" d="M0 0c-9-3-9-14 0-16l3 4 3-4c9 2 6 13-6 16z" fill="${c.pink}"/></g>`).join('');
// A red name seal.
export const seal = (x, y, s, text) => `<g transform="translate(${x} ${y})"><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${f(s * 0.14)}" fill="${c.red}"/><rect x="${-s / 2 + 5}" y="${-s / 2 + 5}" width="${s - 10}" height="${s - 10}" fill="none" stroke="${c.cream}" stroke-width="2"/><text class="big" y="${f(s * 0.17)}" text-anchor="middle" font-size="${f(s * 0.46)}" fill="${c.cream}">${text}</text></g>`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], flowers = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 160 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = x + step / 2, my = y + row / 2;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${c.cream}"><title>${counted(n, date)}</title></rect>`);
      flowers.push(!level ? `<circle cx="${f(mx)}" cy="${my}" r="1.800" fill="#c9b98f"/>` : level === 1 ? `<circle cx="${f(mx)}" cy="${my}" r="5" fill="${c.pink}"/><circle cx="${f(mx)}" cy="${my}" r="1.800" fill="${c.red}"/>` : blossom(mx, my, level === 2 ? 9.5 : 15, noise(i * 7 + weekday) * 72));
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="434" font-size="20" fill="${c.ink}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as blossom`, `.board rect:hover{fill:${c.pale}}.bloom{pointer-events:none}`)}
<text class="big" x="56" y="94" font-size="50" fill="${c.ink}">${total.toLocaleString('en-US')} contributions</text><text x="58" y="134" font-size="23" fill="${c.red}">A blossom for every active day. The biggest opened on the busiest.</text>
<g class="board">${cells.join('')}</g><g class="bloom">${flowers.join('')}</g>${labels.join('')}${seal(884, 92, 76, '年')}${frame(960, H)}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'The pond is still' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="486" y="${456 + i * 38}" font-size="23" fill="${c.ink}">${esc(fit(t.title, 16))}<tspan fill="${c.red}"> ${esc(fit(t.artist, 11))}</tspan></text>`).join('');
  const koi = (turn, colour, r) => `<g transform="rotate(${turn})"><g transform="translate(${r} 0)"><g class="${on ? 'tail' : ''}" style="transform-origin:0 20px"><path d="M0 34C-8 52-26 60-24 82C-10 70-4 68 0 70C4 68 10 70 24 82C26 60 8 52 0 34z" fill="${colour}" opacity=".9"/></g><path d="M0-52C24-46 24 6 0 40C-24 6-24-46 0-52z" fill="${colour}"/><path d="M-6-30C14-24 12 0-2 4C-14-6-16-20-6-30z" fill="${c.cream}"/><path d="M-20-16C-40-8-40 8-34 16C-30 4-22 0-14 0zM20-16C40-8 40 8 34 16C30 4 22 0 14 0z" fill="${colour}" opacity=".8"/><circle cx="-8" cy="-38" r="3.500" fill="${c.ink}"/><circle cx="8" cy="-38" r="3.500" fill="${c.ink}"/></g></g>`;
  const ripples = [0, 1, 2].map((i) => `<circle class="${on ? 'ripple' : ''}" style="animation-delay:-${i}s;transform-origin:232px 320px" cx="232" cy="320" r="${90 + (on ? 0 : i * 36)}" fill="none" stroke="${c.pale}" stroke-width="3" opacity="${on ? 1 : 0.5}"/>`).join('');
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.swim{animation:swim 9s linear infinite}
@keyframes swim{to{transform:rotate(360deg)}}
.tail{animation:tail .5s ease-in-out infinite alternate}
@keyframes tail{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}
.ripple{animation:ripple 3s ease-out infinite}
@keyframes ripple{from{transform:scale(.4);opacity:1}to{transform:scale(2.1);opacity:0}}`)}
<clipPath id="pond"><circle cx="232" cy="320" r="206"/></clipPath><clipPath id="moon"><circle cx="232" cy="320" r="70"/></clipPath><clipPath id="side"><rect x="474" width="450" height="640"/></clipPath>
<circle cx="232" cy="320" r="206" fill="${c.deep}"/><g clip-path="url(#pond)"><circle cx="232" cy="320" r="150" fill="${c.blue}" opacity=".45"/>${ripples}</g><circle cx="232" cy="320" r="206" fill="none" stroke="${c.ink}" stroke-width="9"/>
<circle cx="232" cy="320" r="76" fill="${c.cream}"/>${art ? `<g clip-path="url(#moon)"><image href="${art}" x="162" y="250" width="140" height="140" preserveAspectRatio="xMidYMid slice"/></g>` : `<circle cx="232" cy="320" r="46" fill="${c.red}"/>`}
<g transform="translate(232 320)"><g class="${on ? 'swim' : ''}">${koi(20, c.red, 138)}${koi(200, '#e8a13a', 138)}</g></g>${petals(40, 40, 400, on ? 14 : 5, 3)}
<text class="big" x="232" y="588" text-anchor="middle" font-size="30" fill="${c.ink}">${on ? 'The koi are swimming' : 'The pond is still'}</text><g clip-path="url(#side)">
<text x="486" y="130" font-size="25" fill="${c.red}">${top && !on ? `Played ${esc(top.at ? ago(top.at, now) : 'recently')}` : on ? 'Playing now' : 'Silent'}</text>
<text class="big" x="486" y="208" font-size="${long ? 34 : 46}" fill="${c.ink}">${esc(fit(title, long ? 22 : 17))}</text><text x="486" y="254" font-size="27" fill="${c.deep}">${esc(top ? fit(top.artist, 24) : 'Waiting for a song')}</text>
<path d="M486 296q30-18 60 0t60 0 60 0 60 0 60 0 60 0 48 0" fill="none" stroke="${c.blue}" stroke-width="3"/>${list ? `<text class="big" x="486" y="400" font-size="32" fill="${c.red}">Before that</text>${list}` : ''}</g>${seal(884, 576, 64, '音')}${frame(960, H)}</svg>`;
}
