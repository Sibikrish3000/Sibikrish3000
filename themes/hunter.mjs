import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// A dungeon hunter in black and electric blue: glowing gates, system windows and a shadow army. The hunter and every
// shadow are original. scripts/pictures/hunter.mjs draws the cover, a gate for each project and the rune cards; here are
// the two parts that change: header() is the past year as shards of mana, and music() is the hunter listening.
export const c = { void: '#05060d', deep: '#0c1230', blue: '#2f8cff', ice: '#aee6ff', violet: '#7b4dff', white: '#f2f8ff' };

export const open = (h, title, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Body', 'b612')}${face('Big', 'dela')}text{font-family:Body,${fallback};font-weight:700}.big{font-family:Big,Body,${fallback};font-weight:400}
.eye{animation:eye 2.800s ease-in-out infinite}
@keyframes eye{0%,100%{opacity:1}50%{opacity:.75}}
.rise{animation:rise 3.200s ease-in infinite}
@keyframes rise{from{transform:translateY(0);opacity:0}20%{opacity:.9}to{transform:translateY(-150px);opacity:0}}
.flame{animation:flame 1.700s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes flame{from{transform:scaleY(.9) skewX(-3deg)}to{transform:scaleY(1.08) skewX(3deg)}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><radialGradient id="glow"><stop offset="0" stop-color="${c.blue}" stop-opacity=".9"/><stop offset=".55" stop-color="${c.violet}" stop-opacity=".35"/><stop offset="1" stop-color="${c.violet}" stop-opacity="0"/></radialGradient></defs><rect width="${w}" height="${h}" fill="${c.void}"/>`;
export const frame = (w, h) => `<path d="M0 3H${w}M0 ${h - 3}H${w}" stroke="${c.blue}" stroke-width="2" opacity=".55"/>`;
// Motes of mana drifting up from x..x+w.
export const motes = (x, y, w, n, seed) => Array.from({ length: n }, (_, i) => `<circle class="rise" style="animation-delay:-${f(noise(seed + i) * 3.2)}s" cx="${f(x + noise(seed + i + 50) * w)}" cy="${f(y - noise(seed + i + 90) * 80)}" r="${f(1.5 + noise(seed + i + 130) * 2.5)}" fill="${c.ice}"/>`).join('');
// The blue window the system speaks through.
export const panel = (x, y, w, h) => `<path d="M${x + 18} ${y}H${x + w}V${y + h - 18}L${x + w - 18} ${y + h}H${x}V${y + 18}z" fill="${c.deep}" fill-opacity=".9" stroke="${c.blue}" stroke-width="2.500"/><path d="M${x + 22} ${y - 6}H${x + w * 0.4}M${x + w * 0.6} ${y + h + 6}H${x + w - 22}" stroke="${c.ice}" stroke-width="3"/>`;
export const glare = (x, y, r = 10) => `<g class="eye"><circle cx="${x}" cy="${y}" r="${f(r * 2.4)}" fill="url(#glow)"/><path d="M${x - r * 1.5} ${y - r * 0.5}Q${x} ${y - r * 0.4} ${x + r * 1.3} ${y + r * 0.2}Q${x} ${y + r * 0.9} ${x - r * 1.5} ${y - r * 0.5}z" fill="${c.white}"/></g>`;

// The hunter, seen from the front: 0,0 is between the feet, about 310 tall. Spiked hair, a high collar, a coat
// caught by the wind and a glowing dagger in each hand.
export function hunter(headphones = false) {
  const rim = `fill="${c.void}" stroke="${c.blue}" stroke-width="3" stroke-linejoin="round"`;
  const dagger = (s) => `<g transform="scale(${s} 1)"><circle cx="-110" cy="-68" r="46" fill="url(#glow)"/><path d="M-78-112Q-116-70-168-34Q-124-96-88-122z" fill="${c.ice}" stroke="${c.white}" stroke-width="2"/><path d="M-94-122L-66-100" stroke="${c.blue}" stroke-width="7" stroke-linecap="round"/></g>`;
  return `<path class="flame" d="M-116 0Q-146-110-92-196Q-108-156-72-176Q-96-262-34-296Q-44-262-14-278Q2-320-4-344Q58-296 46-252Q92-286 84-220Q140-150 116 0z" fill="url(#glow)"/>
<g ${rim}><path d="M-34-206C-58-150-62-78-132-14Q-98-30-88-42L-90-2Q-56-34-48-66L-40-10Q-22-60-24-118zM34-206C60-150 80-70 158-40Q120-40 106-50L122-8Q76-30 60-62L52-6Q26-60 24-118z"/>
<path d="M-32-122L-46-10-62 0H-22L-18-12-4-92 0-108 4-92 18-12 22 0H62L46-10 32-122z"/><path d="M-50-210Q0-236 50-210L30-148 36-114H-36L-30-148z"/>
<path d="M-46-212Q-76-204-80-166L-90-116Q-82-94-68-100L-60-122-56-164-36-190zM46-212Q76-204 80-166L90-116Q82-94 68-100L60-122 56-164 36-190z"/></g>
<path d="M-36-140H36M0-206V-124M-46-212L0-178 46-212" fill="none" stroke="${c.blue}" stroke-width="2.500"/><rect x="-9" y="-146" width="18" height="13" fill="${c.ice}"/>${dagger(1)}${dagger(-1)}
<path d="M-22-262Q0-280 22-262L19-238Q0-214-19-238z" fill="#000" stroke="${c.blue}" stroke-width="2"/>
<path d="M-27-238L-40-270-26-270-36-298-12-284-6-312 8-288 30-306 26-280 46-280 30-262 34-238 20-260 12-250 4-268-6-250-14-264z" ${rim}/>
<path d="M-26-226L-44-254-10-232 0-222 10-232 44-254 26-226Q0-202-26-226z" ${rim}/>${glare(-9, -245, 4.5)}<g transform="scale(-1 1)">${glare(-9, -245, 4.5)}</g>
${headphones ? `<path d="M-34-246C-42-330 42-330 34-246" fill="none" stroke="${c.ice}" stroke-width="9" stroke-linecap="round"/><g fill="${c.blue}" stroke="${c.ice}" stroke-width="3"><rect x="-46" y="-260" width="18" height="34" rx="8"/><rect x="28" y="-260" width="18" height="34" rx="8"/></g>` : ''}`;
}

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], shards = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 160 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1, mx = x + step / 2, my = y + row / 2;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${c.deep}"><title>${counted(n, date)}</title></rect>`);
      const s = [0, 7, 10, 14][level];
      shards.push(level ? `${level === 3 ? `<circle cx="${f(mx)}" cy="${my}" r="22" fill="url(#glow)"/>` : ''}<path d="M${f(mx)} ${my - s}L${f(mx + s * 0.5)} ${my}L${f(mx)} ${my + s}L${f(mx - s * 0.5)} ${my}z" fill="${[0, '#2563c9', c.blue, c.white][level]}"/>` : `<circle cx="${f(mx)}" cy="${my}" r="1.500" fill="#33406e"/>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="434" font-size="20" fill="${c.ice}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as shards of mana`, `.board rect:hover{fill:#24408a}.shards{pointer-events:none}`)}
${panel(28, 30, 904, 424)}<text class="big" x="56" y="98" font-size="46" fill="${c.white}">${total.toLocaleString('en-US')} contributions</text><text x="58" y="136" font-size="23" fill="${c.ice}">A shard of mana for every active day. White ones burned brightest.</text>
<g class="board">${cells.join('')}</g><g class="shards">${shards.join('')}</g>${labels.join('')}${frame(960, H)}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'No signal' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="474" y="${458 + i * 38}" font-size="22" fill="${c.white}">${esc(fit(t.title, 16))}<tspan fill="${c.ice}" opacity=".75"> ${esc(fit(t.artist, 12))}</tspan></text>`).join('');
  const bars = Array.from({ length: 21 }, (_, i) => `<rect class="${on ? 'bar' : ''}" style="animation-delay:-${f(noise(i + 4) * 1.4)}s;transform-origin:0 606px" x="${42 + i * 18}" y="${on ? f(606 - 40 - noise(i) * 110) : 594}" width="10" height="${on ? f(40 + noise(i) * 110) : 12}" fill="${i % 3 ? c.blue : c.violet}"/>`).join('');
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.bar{animation:bar .7s ease-in-out infinite alternate}
@keyframes bar{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
.nod{animation:nod .6s ease-in-out infinite alternate}
@keyframes nod{from{transform:translateY(0)}to{transform:translateY(7px)}}`)}
<clipPath id="side"><rect x="456" width="450" height="640"/></clipPath><circle cx="222" cy="300" r="${on ? 270 : 190}" fill="url(#glow)" opacity="${on ? 0.8 : 0.4}"/>${bars}<g class="${on ? 'nod' : ''}"><g transform="translate(222 560) scale(1.4)">${hunter(true)}</g></g>${motes(40, 600, 380, on ? 26 : 8, 5)}
${panel(448, 44, 480, 552)}<g clip-path="url(#side)"><rect x="474" y="76" width="152" height="152" fill="${c.void}" stroke="${c.blue}" stroke-width="2"/>${art ? `<svg x="480" y="82" width="140" height="140"><image href="${art}" width="140" height="140" preserveAspectRatio="xMidYMid slice"/></svg>` : `<circle cx="550" cy="152" r="62" fill="url(#glow)"/>`}
<text class="big" x="646" y="${top && !on ? 138 : 162}" font-size="24" fill="${c.ice}">${top && !on ? `Played<tspan x="646" dy="36">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'No signal'}</text>
<text class="big" x="474" y="296" font-size="${long ? 26 : 34}" fill="${c.white}">${esc(fit(title, long ? 22 : 17))}</text><text x="474" y="338" font-size="25" fill="${c.blue}">${esc(top ? fit(top.artist, 24) : 'The hunter waits for a song')}</text>${list ? `<text class="big" x="474" y="416" font-size="21" fill="${c.ice}">Before that</text>${list}` : ''}</g>${frame(960, H)}</svg>`;
}
