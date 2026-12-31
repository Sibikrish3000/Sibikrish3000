// Draws assets/orbit.svg from the last 365 days of contributions.
// Run: GITHUB_TOKEN=$(gh auth token) node scripts/orbit.mjs
import { writeFileSync } from 'node:fs';
import { color as c, esc, fontFace } from '../lib/svg.mjs';

const login = 'Sibikrish3000';
const projects = [
  ['dcd', 'dcd', 'Explains why a Docker layer missed the build cache'],
  ['PayShield', 'realtime-fraud-engine', 'Real-time fraud scoring'],
  ['gowinbridge', 'gowinbridge', 'Runs Windows binaries from WSL'],
  ['Epoch Zero', 'Project-Epoch-Zero', 'Satellite conjunctions with a physics-informed network'],
  ['LyricFlow', 'LyricFlow', 'Fetches, romanizes and embeds song lyrics'],
  ['Invoice RAG', 'rag-invoice-processor', 'Checks invoices against policy with an LLM'],
];

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'user-agent': 'profile-orbit' },
  body: JSON.stringify({
    query: 'query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}',
    variables: { login },
  }),
});
const body = await res.json();
const cal = body.data?.user?.contributionsCollection?.contributionCalendar;
// Fail loudly: the workflow then keeps yesterday's drawing.
if (!cal) throw new Error(`GitHub returned no calendar (${res.status}): ${JSON.stringify(body.errors ?? body.message)}`);

const days = cal.weeks.flatMap((w) => w.contributionDays).slice(-365);
const max = Math.max(1, ...days.map((d) => d.contributionCount));
const cx = 680, cy = 270, inner = 110, reach = 62;
const f = (n) => n.toFixed(1);
const pretty = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const rays = days.map(({ date, contributionCount: n }, i) => {
  // The gap at the top separates today from a year ago.
  const a = ((4 + (352 * i) / (days.length - 1)) * Math.PI) / 180;
  const share = Math.sqrt(n / max);
  const at = (r) => [f(cx + r * Math.sin(a)), f(cy - r * Math.cos(a))];
  const [x1, y1] = at(inner), [x2, y2] = at(inner + (n ? 7 + share * (reach - 7) : 2));
  const stroke = !n ? '#3b6b76' : share > 0.55 ? c.butter : share > 0.25 ? c.foam : c.sky;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}"><title>${n || 'No'} contribution${n === 1 ? '' : 's'} on ${pretty(date)}</title></line>`;
}).join('');

const sats = projects.map(([name, repo, what], i) => {
  const a = ((30 + (360 * i) / projects.length) * Math.PI) / 180, r = 213;
  return `<g transform="translate(${f(cx + r * Math.sin(a))} ${f(cy - r * Math.cos(a))})"><g class="level"><a href="https://github.com/${login}/${repo}" target="_blank"><title>${esc(what)}</title><rect x="-52" y="-16" width="104" height="52" fill="transparent"/><path d="M-19-5h11v10h-11zM8-5h11v10H8zM-8 0H8" fill="${c.sky}" stroke="${c.sky}" stroke-width="2"/><circle r="7" fill="${c.coral}"/><text y="28" text-anchor="middle" font-size="17" font-weight="600">${esc(name)}</text></a></g></g>`;
}).join('');

// Fixed pseudo-random scatter, so the sky does not change between runs.
const scatter = (n) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
const stars = Array.from({ length: 60 }, (_, i) => `<circle cx="${f(scatter(i + 1) * 940 + 10)}" cy="${f(scatter(i + 101) * 520 + 10)}" r="${i % 5 ? 0.9 : 1.7}"/>`).join('');

writeFileSync(new URL('../assets/orbit.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-labelledby="t d">
<title id="t">Sibi Krishnamoorthy, applied AI and backend engineer</title>
<desc id="d">A planet ringed by one ray per day for the past year, ${cal.totalContributions} contributions in total, with six projects in orbit: ${projects.map((p) => p[0]).join(', ')}.</desc>
<style>${fontFace}
text{fill:${c.foam}}
.spin,.level{animation:turn 240s linear infinite}
.spin{transform-origin:${cx}px ${cy}px}
.level{animation-direction:reverse}
.clouds{animation:drift 60s linear infinite}
.ring{transform-origin:${cx}px ${cy}px;animation:rise 1.4s cubic-bezier(.2,.8,.2,1)}
.ring line{stroke-width:1.5;stroke-linecap:round}
.ring line:hover{stroke:${c.coral};stroke-width:4}
svg:hover .spin,svg:hover .level{animation-play-state:paused}
a:hover text,a:focus text{fill:${c.butter};text-decoration:underline}
@keyframes turn{to{transform:rotate(360deg)}}
@keyframes drift{to{transform:translateX(-320px)}}
@keyframes rise{from{transform:scale(.6);opacity:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<clipPath id="p"><circle cx="${cx}" cy="${cy}" r="92"/></clipPath>
<rect width="960" height="540" rx="14" fill="${c.sea}"/>
<g fill="${c.sky}" opacity=".45">${stars}</g>
<circle cx="${cx}" cy="${cy}" r="213" fill="none" stroke="${c.sky}" stroke-opacity=".28" stroke-dasharray="2 7"/>
<g class="ring">${rays}</g>
<g clip-path="url(#p)"><rect x="580" y="170" width="200" height="200" fill="${c.coral}"/>
<g class="clouds" fill="none" stroke-linecap="round">${[0, 320].map((x) => `<g transform="translate(${x})"><path d="M600 212h90M740 226h110M620 262h150M820 268h60M590 304h70M700 318h130M640 342h60" stroke="#ffb3a7" stroke-width="13"/><path d="M640 236h60M790 246h70M690 288h110M610 326h40" stroke="#e8637a" stroke-width="9"/></g>`).join('')}</g>
<path d="M${cx + 50} 170a170 170 0 0 0 0 200h60V170z" fill="${c.deep}" opacity=".34"/></g>
<g class="spin">${sats}</g>
<text x="40" y="88" font-size="56" font-weight="700" letter-spacing="-1.5">Sibi</text>
<text x="40" y="142" font-size="56" font-weight="700" letter-spacing="-1.5">Krishnamoorthy</text>
<text x="40" y="184" font-size="22" style="fill:${c.sky}">Applied AI and backend engineer</text>
<text x="40" y="452" font-size="34" font-weight="700" style="fill:${c.butter}">${cal.totalContributions.toLocaleString('en-US')}</text>
<text x="40" y="480" font-size="18">contributions in the past year, public</text>
<text x="40" y="503" font-size="18">and private, one ray for each day</text>
</svg>
`);
console.log(`orbit.svg: ${days.length} days, ${cal.totalContributions} contributions`);
