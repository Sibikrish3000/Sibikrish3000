import { ago, counted, esc, f, face, fallback, fit, pretty, width } from '../lib/svg.mjs';

// The whole page is one chess match. scripts/pictures/gambit.mjs draws the Sovereign, the six machines and the
// banners; here are the two parts that change: header() is the board of the past year, and music() is the Oracle's organ.
export const c = { ink: '#10231f', green: '#1d4038', moss: '#3d6a5d', mist: '#8fb0a2', bone: '#f1e7cf', shade: '#d3c4a0', red: '#d9402b', wine: '#7c1f1b', brass: '#dda53c' };

export const open = (h, title, extra = '', defs = '', w = 960) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${face('Show', 'rakkas')}${face('Body', 'alegreya-sans')}text{font-family:Body,${fallback};font-weight:800}.show{font-family:Show,Body,${fallback};font-weight:400}
${extra}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><defs>${defs}</defs>`;

// A small pawn standing on 0,0.
export const pawn = (s, fill) => `<path transform="scale(${s})" d="M-7 0V-3Q-3-6-2.500-13H-5V-15.500H-3A5 5 0 1 1 3-15.500H5V-13H2.500Q3-6 7-3V0z" fill="${fill}"/>`;

export function header(cal) {
  const { totalContributions: total, weeks } = cal, H = 440;
  const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
  const step = 848 / weeks.length, row = 32;
  let last = -9;
  const cells = [], pieces = [], labels = [];
  weeks.forEach((w, i) => {
    const x = 56 + i * step;
    for (const { date, weekday, contributionCount: n } of w.contributionDays) {
      const y = 132 + weekday * row, share = Math.sqrt(n / max), level = !n ? 0 : share > 0.5 ? 3 : share > 0.25 ? 2 : 1;
      cells.push(`<rect x="${f(x)}" y="${y}" width="${f(step + 0.2)}" height="${row}" fill="${(i + weekday) % 2 ? '#e2d5b4' : '#c9b98f'}"><title>${counted(n, date)}</title></rect>`);
      if (level) pieces.push(`<g transform="translate(${f(x + step / 2)} ${y + row - 3})">${pawn([0, 0.85, 1.1, 1.38][level], [0, c.moss, c.ink, c.red][level])}</g>`);
    }
    const day = w.contributionDays[0].date, before = weeks[i - 1]?.contributionDays[0].date;
    if (before && before.slice(0, 7) !== day.slice(0, 7) && i - last > 2 && i < weeks.length - 1) { last = i; labels.push(`<text x="${f(x)}" y="392" font-size="22" fill="${c.bone}">${pretty(day, { month: 'short' })}</text>`); }
  });
  return `${open(H, `Sibi Krishnamoorthy's past year: ${total} contributions as pawns on a long chessboard`, '.board rect:hover{fill:#fff}.men{pointer-events:none}')}
<rect width="960" height="${H}" fill="${c.bone}"/><text class="show" x="42" y="62" font-size="58" fill="${c.ink}">${total.toLocaleString('en-US')} contributions</text><text x="44" y="98" font-size="28" fill="#a52a1b">My past year, with a pawn on every day I made a move</text>
<rect x="36" y="114" width="888" height="296" rx="6" fill="${c.ink}"/><rect x="46" y="124" width="868" height="240" fill="none" stroke="${c.brass}" stroke-width="3"/><g class="board">${cells.join('')}</g><g class="men">${pieces.join('')}</g>${labels.join('')}</svg>`;
}

export function music(tracks, art = '', now) {
  const [top, ...rest] = tracks, H = 540, on = Boolean(top?.playing);
  const status = !top ? 'The organ is resting' : on ? 'Playing now' : `Played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing', long = width(title) > 19;
  const pipes = [210, 262, 306, 340, 356, 340, 306, 262, 210].map((h, i) => { const x = 48 + i * 46; return `<g${on ? ` class="pipe" style="transform-origin:0 440px;animation-delay:-${f(i * 0.37)}s"` : ''}><rect x="${x}" y="${440 - h}" width="38" height="${h}" fill="${c.brass}"/><rect x="${x + 5}" y="${440 - h}" width="7" height="${h}" fill="#f6d68b"/><rect x="${x + 29}" y="${440 - h}" width="9" height="${h}" fill="#a87322"/><ellipse cx="${x + 19}" cy="${440 - h}" rx="19" ry="6" fill="#4d1512"/><path d="M${x + 8} 384Q${x + 19} 352 ${x + 30} 384z" fill="#4d1512"/></g>`; }).join('');
  const wing = `<path d="M8-128C60-206 168-214 176-150 180-104 120-82 92-78 142-66 138-8 96-2 58 2 22-40 8-76z" fill="${c.bone}"/><path d="M14-122C62-182 142-190 158-152M14-110C70-150 120-140 150-124M14-84C60-70 92-46 104-14" fill="none" stroke="${c.shade}" stroke-width="5"/><circle cx="112" cy="-144" r="17" fill="${c.red}"/><circle cx="112" cy="-144" r="7" fill="${c.ink}"/><circle cx="84" cy="-34" r="10" fill="${c.moss}"/>`;
  const oracle = `<g transform="translate(251 494)"><g class="${on ? 'wing' : ''}">${wing}</g><g transform="scale(-1 1)"><g class="${on ? 'wing' : ''}">${wing}</g></g><path d="M-36 10C-30-50-28-96-14-128H14C28-96 30-50 36 10z" fill="${c.ink}"/><path d="M0-120V6" stroke="${c.moss}" stroke-width="3"/><path d="M-22-140Q0-118 22-140L16-122Q0-110-16-122z" fill="${c.mist}"/><ellipse cy="-158" rx="24" ry="27" fill="${c.ink}"/><path d="M-9-182C-18-214-40-222-54-216M9-182C18-214 40-222 54-216" fill="none" stroke="${c.ink}" stroke-width="6" stroke-linecap="round"/><g class="${on ? 'beat' : ''}" style="transform-origin:18px -112px"><path d="M16-112L58-142 82-190" fill="none" stroke="${c.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M80-186L112-236" stroke="${c.bone}" stroke-width="5" stroke-linecap="round"/></g><path d="M-16-112L-60-134-76-176" fill="none" stroke="${c.ink}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const list = rest.slice(0, 3).map((t, i) => `<text x="506" y="${404 + i * 36}" font-size="26" fill="${c.bone}">${esc(fit(t.title, 18))}<tspan fill="#f0b9a0"> ${esc(fit(t.artist, 13))}</tspan></text>`).join('');
  return `${open(H, top ? `${status}: ${esc(top.title)} by ${esc(top.artist)}` : 'Nothing playing', `.pipe{animation:pipe 1.600s ease-in-out infinite alternate}
@keyframes pipe{from{transform:scaleY(.9)}to{transform:scaleY(1.05)}}
.wing{animation:wing 2.400s ease-in-out infinite alternate}
@keyframes wing{from{transform:none}to{transform:scaleX(.86)}}
.beat{animation:beat .8s ease-in-out infinite alternate}
@keyframes beat{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}`, '<clipPath id="side"><rect x="496" y="0" width="430" height="540"/></clipPath>')}
<rect width="960" height="${H}" fill="${c.wine}"/><path d="M0 0H960V20H0z" fill="${c.brass}"/><path d="M0 20H960V26H0z" fill="#4d1512"/><path d="M30 440V210Q251-30 472 210V440z" fill="#5e1714"/>${pipes}<rect x="26" y="436" width="450" height="58" fill="${c.ink}"/><path d="M40 450H462" stroke="${c.bone}" stroke-width="12" stroke-dasharray="15 3"/><rect y="494" width="960" height="46" fill="#4d1512"/><path d="M0 496H960" stroke="${c.brass}" stroke-width="4"/>${oracle}
<g clip-path="url(#side)"><rect x="506" y="58" width="152" height="152" fill="${c.brass}"/>${art ? `<svg x="513" y="65" width="138" height="138"><image href="${art}" width="138" height="138" preserveAspectRatio="xMidYMid slice"/></svg>` : `<rect x="513" y="65" width="138" height="138" fill="${c.ink}"/><g transform="translate(582 190)">${pawn(5, c.bone)}</g>`}
<text x="680" y="${top && !on ? 122 : 144}" font-size="30" fill="${c.brass}">${top && !on ? `Played<tspan x="680" dy="36">${esc(top.at ? ago(top.at, now) : 'recently')}</tspan>` : on ? 'Playing now' : 'Resting'}</text>
<text class="show" x="506" y="272" font-size="${long ? 37 : 50}" fill="${c.bone}">${esc(fit(title, long ? 26 : 19))}</text><text x="506" y="312" font-size="30" fill="#f0b9a0">${esc(top ? fit(top.artist, 28) : 'The Oracle will be back soon')}</text>${list ? `<text x="506" y="366" font-size="26" fill="${c.brass}">Before that</text>${list}` : ''}</g></svg>`;
}
