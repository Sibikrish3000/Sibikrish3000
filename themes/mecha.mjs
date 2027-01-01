import { ago, counted, esc, f, face, fallback, fit, noise, pretty, width } from '../lib/svg.mjs';

// Giant machines wading through a night storm to meet sea beasts. Every machine and beast is original.
// scripts/pictures/mecha.mjs draws the cover, a bay for each project and the hatches; here are the two parts that
// change: header() is the past year as reactor cells, and music() is the flagship with its speakers open.
export const c = { hull: '#0b2226', steel: '#143a40', plate: '#86b5b2', white: '#eef2f7', orange: '#ff7a1a', cyan: '#3ee6d2', red: '#e5383b' };

export const open = (h, title, extra = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Body', 'b612')}${face('Big', 'michroma')}text{font-family:Body,${fallback};font-weight:700}.big{font-family:Big,Body,${fallback};font-weight:400}
.visor{animation:visor 2.600s ease-in-out infinite}
@keyframes visor{0%,100%{opacity:1}50%{opacity:.7}}
.beacon{animation:beacon 1.400s steps(2,jump-none) infinite}
@keyframes beacon{from{opacity:1}to{opacity:.25}}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs><pattern id="hazard" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="28" height="28" fill="${c.hull}"/><rect width="14" height="28" fill="${c.orange}"/></pattern></defs><rect width="${w}" height="${h}" fill="${c.hull}"/>`;
// Hazard tape top and bottom.
export const frame = (w, h) => `<rect width="${w}" height="10" fill="url(#hazard)"/><rect y="${h - 10}" width="${w}" height="10" fill="url(#hazard)"/>`;
export const plate = (x, y, w, h) => `<path d="M${x + 16} ${y}H${x + w - 16}L${x + w} ${y + 16}V${y + h - 16}L${x + w - 16} ${y + h}H${x + 16}L${x} ${y + h - 16}V${y + 16}z" fill="${c.steel}" stroke="${c.plate}" stroke-width="2.500"/>${[[x + 16, y + 16], [x + w - 16, y + 16], [x + 16, y + h - 16], [x + w - 16, y + h - 16]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.500" fill="${c.plate}"/>`).join('')}`;

// A standing giant: 0,0 between its feet, about 370 tall. Huge shoulders, a sunken head and a reactor in its chest.
// `paint` colours the armour, `crest` is its head fin. One half is drawn and mirrored, then shaded on the right.
export function mech(paint, { crest = 'v', visor = c.cyan, speakers = false } = {}) {
  const a = `fill="${paint}" stroke="${c.hull}" stroke-width="4" stroke-linejoin="round"`, j = `fill="${c.steel}" stroke="${c.hull}" stroke-width="4" stroke-linejoin="round"`;
  const dark = (d) => `<path d="${d}" fill="#000" opacity=".24"/>`, shine = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.500" opacity=".45" stroke-linecap="round"/>`;
  const half = `<path d="M12-158L56-162 62-108 22-100z" ${j}/><path d="M18-108L68-116 80-86 66-74 24-78z" ${a}/><path d="M22-80L70-82 92-26 30-20z" ${a}/><path d="M26-22H92L112 0H18z" ${a}/><path d="M40-92L58-96 64-82 46-76z" ${j}/>
${shine('M30-74L38-30M64-108L70-90')}<path d="M36-56H70M40-44H74" stroke="${c.hull}" stroke-width="3.500"/>
<path d="M92-238L122-240 134-172 104-166z" ${j}/><path d="M100-178L150-186 172-96 160-70 112-68 104-96z" ${a}/><path d="M114-70H162L166-40 152-26H122L112-42z" ${j}/><path d="M126-48V-28M140-48V-28M153-48V-30" stroke="${c.hull}" stroke-width="3.500"/>${shine('M112-172L122-92')}
<path d="M62-282L120-308 166-272 164-226 128-212 80-232z" ${a}/><path d="M92-292L122-330 132-296z" ${j}/>${shine('M72-278L120-300 156-272')}<path d="M104-262L150-250M108-246L148-234" stroke="${c.hull}" stroke-width="3.500"/>`;
  const crests = { v: 'M0-330L-52-378-18-322zM0-330L52-378 18-322z', horn: 'M-9-330L0-398 9-330z', ears: 'M-28-318L-44-382-10-338zM28-318L44-382 10-338z', dish: 'M-46-346Q0-392 46-346Q0-328-46-346zM-5-346V-326H5V-346z' };
  return `<g>${half}<g transform="scale(-1 1)">${half}</g><path d="M-36-176H36L46-144 18-112H-18L-46-144z" ${a}/><path d="M-40-194H40L34-174H-34zM-44-208H44L40-192H-40z" ${j}/>
<path d="M-98-284L-44-304H44L98-284 66-214 40-198H-40L-66-214z" ${a}/>${shine('M-92-280L-46-298H40M-62-216L-42-204')}
<circle cx="0" cy="-248" r="38" fill="${c.hull}" stroke="${c.plate}" stroke-width="4"/><circle class="visor" cx="0" cy="-248" r="27" fill="${visor}"/><circle cx="0" cy="-248" r="11" fill="#fff"/><path d="M0-282V-214M-34-248H34M-24-272L24-224M24-272L-24-224" stroke="${c.hull}" stroke-width="5"/><circle cx="0" cy="-248" r="16" fill="none" stroke="${c.hull}" stroke-width="4"/>
<path d="M-84-262L-52-270-48-246-70-236zM84-262L52-270 48-246 70-236z" fill="${c.hull}"/><path d="M-76-256H-56M-72-248H-56M76-256H56M72-248H56" stroke="${c.orange}" stroke-width="3"/>
<path d="${crests[crest]}" fill="${paint}" stroke="${c.hull}" stroke-width="4" stroke-linejoin="round"/><path d="M-22-344H22L32-322 24-302H-24L-32-322z" ${a}/><path class="visor" d="M-26-325H26L20-315H-20z" fill="${visor}"/><path d="M-9-310V-304M0-310V-304M9-310V-304" stroke="${c.hull}" stroke-width="3"/>
${dark('M0-304H44L98-284 66-214 40-198H0zM0-176H36L46-144 18-112H0zM134-308L166-272 164-226 128-212zM150-186L172-96 160-70 142-69zM70-82L92-26 66-23z')}
${speakers ? [-122, 122].map((x) => `<g class="boom" style="transform-origin:${x}px -266px"><circle cx="${x}" cy="-266" r="33" fill="${c.hull}" stroke="${c.orange}" stroke-width="5"/><circle cx="${x}" cy="-266" r="13" fill="${c.plate}"/></g>`).join('') : ''}</g>`;
}

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 480;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 34;
  let last = -9;
  const cells = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 160 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1;
      cells.push(`<rect x="${f(x + 1.5)}" y="${y + 3}" width="${f(step - 3)}" height="${row - 6}" rx="3" fill="${[c.hull, '#1c6f6a', c.cyan, c.orange][level]}"><title>${counted(n, date)}</title></rect>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="434" font-size="20" fill="${c.plate}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as reactor cells`, '.board rect:hover{stroke:#eef2f7;stroke-width:2}')}
${plate(28, 30, 904, 424)}<text class="big" x="56" y="96" font-size="36" fill="${c.white}">${total.toLocaleString('en-US')} contributions</text><text x="58" y="136" font-size="23" fill="${c.orange}">A charged cell for every active day. Orange ones ran hottest.</text>
<g class="board">${cells.join('')}</g>${labels.join('')}${frame(960, H)}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 640, on = Boolean(top?.playing);
  const status = !top ? 'Standing by' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 18;
  const list = rest.slice(0, 3).map((t, i) => `<text x="480" y="${458 + i * 38}" font-size="22" fill="${c.white}">${esc(fit(t.title, 16))}<tspan fill="${c.plate}"> ${esc(fit(t.artist, 12))}</tspan></text>`).join('');
  const bars = Array.from({ length: 17 }, (_, i) => `<rect class="${on ? 'bar' : ''}" style="animation-delay:-${f(noise(i + 4) * 1.4)}s;transform-origin:0 610px" x="${44 + i * 23}" y="${on ? f(570 - noise(i) * 90) : 598}" width="15" height="${on ? f(40 + noise(i) * 90) : 12}" fill="${i % 4 ? c.cyan : c.orange}"/>`).join('');
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.bar{animation:bar .6s ease-in-out infinite alternate}
@keyframes bar{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
.boom{animation:boom .45s ease-in infinite alternate}
@keyframes boom{from{transform:scale(1)}to{transform:scale(1.12)}}`)}
<clipPath id="side"><rect x="462" width="444" height="640"/></clipPath><path d="M40 40V600M400 40V600M40 90H400M40 300H400" stroke="${c.steel}" stroke-width="10"/><g transform="translate(222 562) scale(1.14)">${mech(c.white, { visor: on ? c.orange : c.cyan, speakers: true })}</g>${bars}
<circle class="${on ? 'beacon' : ''}" cx="70" cy="58" r="14" fill="${on ? c.red : c.plate}"/>
${plate(454, 44, 478, 552)}<g clip-path="url(#side)"><rect x="480" y="76" width="152" height="152" fill="${c.hull}"/>${art ? `<svg x="486" y="82" width="140" height="140"><image href="${art}" width="140" height="140" preserveAspectRatio="xMidYMid slice"/></svg>` : `<circle cx="556" cy="152" r="46" fill="none" stroke="${c.orange}" stroke-width="12"/>`}
<text class="big" x="650" y="${top && !on ? 138 : 162}" font-size="17" fill="${c.orange}">${top && !on ? `Played<tspan x="650" dy="34">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Standing by'}</text>
<text class="big" x="480" y="296" font-size="${long ? 20 : 26}" fill="${c.white}">${esc(fit(title, long ? 22 : 17))}</text><text x="480" y="338" font-size="25" fill="${c.cyan}">${esc(top ? fit(top.artist, 24) : 'The flagship waits for a song')}</text>${list ? `<text class="big" x="480" y="416" font-size="16" fill="${c.orange}">Before that</text>${list}` : ''}</g>${frame(960, H)}</svg>`;
}
