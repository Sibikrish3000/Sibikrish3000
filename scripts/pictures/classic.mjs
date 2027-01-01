// Makes full pages of the seven themes that started as a header and a music card: a card for each project and four link
// tiles, in assets/<theme>/. Their header and music card are not touched. Run after changing a project: node scripts/pictures/classic.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { f, face, fallback, noise } from '../../lib/svg.mjs';

const root = new URL('../../', import.meta.url);
const projects = [
  ['dcd', 'dcd', 'Go, BuildKit', ['Tells you why a Docker', 'layer missed the build', 'cache, down to the file', 'that changed.']],
  ['gowinbridge', 'gowinbridge', 'Go', ['Runs Windows binaries', 'from WSL, with path', 'translation and', 'interactive terminals.']],
  ['realtime-fraud-engine', 'PayShield', 'FastAPI, Redis, XGBoost', ['Scores transactions for', 'fraud in about 30 ms', 'at p95.']],
  ['Project-Epoch-Zero', 'Epoch Zero', 'PyTorch, SGP4, Three.js', ['Predicts satellite', 'conjunctions with a', 'physics-informed', 'neural network.']],
  ['LyricFlow', 'LyricFlow', 'Python, FastAPI, Textual', ['Fetches, romanizes and', 'embeds lyrics, and', 'transcribes them with', 'Whisper.']],
  ['rag-invoice-processor', 'Invoice RAG', 'FastAPI, vector search', ['Checks invoices against', 'reimbursement policy', 'and answers questions', 'about them.']],
];
const links = ['Website', 'LinkedIn', 'Instagram', 'Coffee'];

// The project art each theme already has, carried inside the card.
const art = (folder, x, w = 360, h = 350) => (repo) => `<image x="${x - w / 2}" y="${220 - h / 2}" width="${w}" height="${h}" href="data:image/svg+xml;base64,${readFileSync(new URL(`assets/${folder}/${repo}.svg`, root)).toString('base64')}"/>`;
const dots = (n, w, h, fill, seed, r = 2, o = 0.6) => `<g fill="${fill}" opacity="${o}">${Array.from({ length: n }, (_, i) => `<circle cx="${f(noise(seed + i) * w)}" cy="${f(noise(seed + i + 90) * h)}" r="${i % 5 ? r : r * 2}"/>`).join('')}</g>`;
const bricks = (w, h) => Array.from({ length: Math.ceil(h / 44) }, (_, y) => `<path d="M0 ${y * 44}H${w}${Array.from({ length: 9 }, (_, x) => `M${x * 120 + (y % 2) * 60} ${y * 44}v44`).join('')}" stroke="#6f5f4c" stroke-width="4" fill="none"/>`).join('');
const rays = (x, y, fill) => `<path d="${Array.from({ length: 18 }, (_, i) => { const p = (a) => `${f(x + Math.cos(a) * 1100)} ${f(y + Math.sin(a) * 1100)}`, a = (i / 18) * Math.PI * 2; return `M${x} ${y}L${p(a)}L${p(a + Math.PI / 18)}z`; }).join('')}" fill="${fill}"/>`;

// A planet for each project, for the orbit.
const planet = (x) => (repo, i) => {
  const [body, band] = [['#ff8292', '#ffd98a'], ['#77c9d4', '#e8f4ef'], ['#ffd98a', '#ff8292'], ['#5aa9b8', '#ffd98a'], ['#ff9fae', '#e8f4ef'], ['#e8c06a', '#77c9d4']][i];
  return `<clipPath id="p"><circle cx="${x}" cy="220" r="104"/></clipPath><circle cx="${x}" cy="220" r="164" fill="none" stroke="#77c9d4" stroke-opacity=".4" stroke-dasharray="2 8"/><circle cx="${x}" cy="220" r="104" fill="${body}"/><g clip-path="url(#p)"><path d="M${x - 120} ${180 + i * 6}q60 22 120 0t120 0M${x - 120} ${232 - i * 4}q60 -20 120 0t120 0M${x - 120} ${282 - i * 3}q60 18 120 0t120 0" fill="none" stroke="${band}" stroke-width="${14 + i * 2}"/><circle cx="${x + 62}" cy="220" r="104" fill="#0a2e38" opacity=".3"/></g>${i % 2 ? `<ellipse cx="${x}" cy="220" rx="158" ry="34" fill="none" stroke="${band}" stroke-width="8" transform="rotate(-18 ${x} 220)"/>` : ''}<g class="go"><circle cx="${x + 164}" cy="220" r="${12 + (i % 3) * 3}" fill="${band}"/></g>`;
};

// bg draws the background of a w by h picture; panel holds the words on a card; tile is a link's button.
const themes = {
  orbit: { fonts: [['F', 'familjen']], head: 'F', body: 'F', rx: 0, ink: '#e8f4ef', title: '#ffd98a', accent: '#77c9d4',
    bg: (w, h, s) => `<rect width="${w}" height="${h}" fill="#0d3b47"/>${dots(34, w, h, '#77c9d4', s, 1.2)}`,
    panel: () => '', art: planet, tile: (fill) => `<circle cx="120" cy="120" r="88" fill="${fill}"/><circle cx="120" cy="120" r="108" fill="none" stroke="#77c9d4" stroke-dasharray="2 8"/>`, tiles: ['#ff8292', '#77c9d4', '#ffd98a', '#e8f4ef'], label: '#0a2e38' },
  kolam: { fonts: [['F', 'arima']], head: 'F', body: 'F', rx: 0, ink: '#fff6ea', title: '#f4b731', accent: '#f4b731',
    bg: (w, h) => `<rect width="${w}" height="${h}" fill="#8f2a1c"/><path d="${Array.from({ length: Math.floor(w / 30) }, (_, i) => `M${i * 30 + 15} 16h.1M${i * 30 + 15} ${h - 16}h.1`).join('')}" stroke="#fff6ea" stroke-width="7" stroke-linecap="round"/>`,
    panel: () => '', art: (x) => art('projects', x, 320, 320), tile: (fill) => `<path d="M120 22L218 120 120 218 22 120z" fill="${fill}" stroke="#fff6ea" stroke-width="5" stroke-linejoin="round"/>`, tiles: ['#1d5a41', '#43130b', '#1d5a41', '#43130b'], label: '#fff6ea' },
  manga: { fonts: [['Big', 'dela'], ['Body', 'zen-maru']], head: 'Big', body: 'Body', rx: 0, ink: '#000', title: '#000', accent: '#d9540f',
    bg: (w, h) => `<pattern id="h" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.800"/></pattern><rect width="${w}" height="${h}" fill="#fff"/><rect x="8" y="8" width="${w - 16}" height="${h - 16}" fill="url(#h)" fill-opacity=".28" stroke="#000" stroke-width="7"/>`,
    panel: (x) => `<rect x="${x}" y="40" width="460" height="360" fill="#fff" stroke="#000" stroke-width="6"/><path d="M${x} 400h460v12H${x + 12}z"/>`, art: (x) => art('books', x, 160, 390), tile: (fill) => `<rect x="24" y="66" width="192" height="108" fill="${fill}" stroke="#000" stroke-width="7"/>`, tiles: ['#ff6a1f', '#fff', '#ff6a1f', '#fff'], label: '#000' },
  titan: { fonts: [['Big', 'grenze-gotisch'], ['Body', 'grenze']], head: 'Big', body: 'Body', rx: 0, ink: '#1f1512', title: '#234a37', accent: '#8a2c1c',
    bg: (w, h) => `<rect width="${w}" height="${h}" fill="#8d7a63"/>${bricks(w, h)}`,
    panel: (x) => `<rect x="${x}" y="40" width="460" height="360" rx="8" fill="#fbeccb" stroke="#1f1512" stroke-width="6"/>`, art: (x) => art('crests', x, 300, 300), tile: (fill) => `<path d="M48 44h144v96q-8 50-72 76-64-26-72-76z" fill="${fill}" stroke="#fbeccb" stroke-width="6" stroke-linejoin="round"/>`, tiles: ['#234a37', '#8a2c1c', '#1f1512', '#234a37'], label: '#fbeccb' },
  cinema: { fonts: [['Big', 'coiny'], ['Body', 'baloo']], head: 'Big', body: 'Body', rx: 0, ink: '#2b0f45', title: '#e0246f', accent: '#b84a06',
    bg: (w, h, s) => `<rect width="${w}" height="${h}" fill="#4b1a63"/>${rays(s % 2 ? w : 0, h, '#2b0f45')}`,
    panel: (x) => `<rect x="${x}" y="40" width="460" height="360" rx="20" fill="#fff3d1" stroke="#ffc93c" stroke-width="9"/>`, art: (x) => art('posters', x, 260, 390), tile: (fill) => `<path d="M26 70h188v34a16 16 0 0 0 0 32v34H26v-34a16 16 0 0 0 0-32z" fill="${fill}" stroke="#fff3d1" stroke-width="6"/>`, tiles: ['#e0246f', '#12a594', '#ff7b24', '#ffc93c'], label: '#2b0f45' },
  train: { fonts: [['Hand', 'kalam']], head: 'Hand', body: 'Hand', rx: 0, ink: '#17120f', title: '#4a2718', accent: '#a34a5c',
    bg: (w, h, s) => `<rect width="${w}" height="${h}" fill="#12302f"/><path d="${Array.from({ length: 13 }, (_, i) => `M${i * 80 + 40} 0V${h}`).join('')}" stroke="#0a1f1e" stroke-width="4"/><path d="M0 12H${w}M0 ${h - 12}H${w}" stroke="#c4924a" stroke-width="5"/>${dots(8, w, h, '#ffb13b', s, 3, 0.35)}`,
    panel: (x) => `<rect x="${x}" y="40" width="460" height="360" rx="6" fill="#ffeccb" stroke="#c4924a" stroke-width="7"/><path d="M${x + 16} 326h428" stroke="#c4924a" stroke-width="3" stroke-dasharray="9 7"/>`, art: (x) => art('stations', x, 400, 230), tile: (fill) => `<rect x="20" y="72" width="200" height="96" rx="10" fill="${fill}" stroke="#17120f" stroke-width="7"/><path d="M52 168v56M188 168v56" stroke="#9aa6ad" stroke-width="8"/>`, tiles: ['#ffcc1a', '#ffcc1a', '#ffcc1a', '#ffcc1a'], label: '#17120f' },
  mission: { fonts: [['Wide', 'michroma'], ['Dial', 'b612']], head: 'Wide', body: 'Dial', rx: 0, ink: '#f3e9cf', title: '#7df0b4', accent: '#efb63e',
    bg: (w, h) => `<rect width="${w}" height="${h}" fill="#93a994"/><g fill="#5d7566">${[[20, 20], [w - 20, 20], [20, h - 20], [w - 20, h - 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>`,
    panel: (x) => `<rect x="${x}" y="40" width="460" height="360" rx="16" fill="#07231f" stroke="#33493f" stroke-width="9"/>`, art: (x) => art('patches', x, 340, 340), tile: (fill) => `<circle cx="120" cy="120" r="96" fill="#33493f"/><circle class="go2" cx="120" cy="120" r="82" fill="${fill}" stroke="#f3e9cf" stroke-width="4"/>`, tiles: ['#ee5f2c', '#7df0b4', '#efb63e', '#f3e9cf'], label: '#16231f' },
};

const svg = (t, w, h, seed, title, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-labelledby="t"><title id="t">${title}</title>
<style>${t.fonts.map(([n, file]) => face(n, file)).join('')}text{font-family:${t.body},${fallback};font-weight:700}.head{font-family:${t.head},${t.body},${fallback}}
.go{animation:go 9s linear infinite;transform-box:view-box}
@keyframes go{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style><clipPath id="card"><rect width="${w}" height="${h}" rx="${t.rx}"/></clipPath><g clip-path="url(#card)">${t.bg(w, h, seed)}${body}</g></svg>`;

for (const [name, t] of Object.entries(themes)) {
  const dir = new URL(`assets/${name}/`, root);
  mkdirSync(dir, { recursive: true });
  const save = (file, out) => writeFileSync(new URL(`${file}.svg`, dir), out + '\n');
  projects.forEach(([repo, title, tools, words], i) => {
    const right = i % 2 === 0, mid = right ? 220 : 740, x = right ? 462 : 38;
    // The wide titles of mission control need a smaller size.
    const size = name === 'mission' || name === 'manga' ? 36 : 48;
    const picture = t.art(mid)(repo, i).replace('class="go"', `class="go" style="transform-origin:${mid}px 220px"`);
    save(repo, svg(t, 960, 440, i * 50, `${title}: ${words.join(' ')}`, `${picture}${t.panel(x)}<g transform="translate(${x + 30} 0)" fill="${t.ink}"><text class="head" y="112" font-size="${size}" fill="${t.title}">${title}</text>${words.map((line, n) => `<text y="${170 + n * 38}" font-size="29">${line}</text>`).join('')}<text y="372" font-size="${name === 'mission' ? 22 : 25}" fill="${t.accent}">${tools}</text></g>`));
  });
  links.forEach((label, i) => save(label.toLowerCase(), svg(t, 240, 240, 400 + i * 9, label, `${t.tile(t.tiles[i])}<text class="head" x="120" y="130" text-anchor="middle" font-size="${name === 'mission' || name === 'manga' ? 21 : 32}" fill="${t.label}">${label}</text>`)));

  // The preview page: header, cards, links and music card with no gaps between them.
  const api = 'https://sibikrish3000.vercel.app/api', repoUrl = 'https://github.com/Sibikrish3000/';
  const urls = ['https://sibikrish.me', 'https://linkedin.com/in/sibikrish3000', 'https://instagram.com/wasperversa_302', 'https://www.buymeacoffee.com/sibikrish'];
  const img = (href, src, alt, width = '100%') => `<a href="${href}"><img src="${src}" width="${width}" align="top" alt="${alt}"></a>`;
  const page = [
    img(`${api}/header?theme=${name}`, `${api}/header?theme=${name}`, 'Sibi Krishnamoorthy, applied AI and backend engineer, with a year of GitHub contributions.'),
    ...projects.map(([repo, title, , words]) => img(repoUrl + repo, `../assets/${name}/${repo}.svg`, `${title}: ${words.join(' ')}`)),
    ...links.map((label, i) => img(urls[i], `../assets/${name}/${label.toLowerCase()}.svg`, label, '25%')),
    img(`${api}/music?go`, `${api}/music?theme=${name}`, 'The track I am listening to now, or played last. Opens it in YouTube Music.'),
  ].join('');
  const old = readFileSync(new URL('preview/market.md', root), 'utf8');
  const rest = old.slice(old.indexOf('### Closing time'))
    .replace('### Closing time', '### About me')
    .replace(/Everything above is a link:[^\n]*/, 'Everything above is a link. Open the top picture on its own and hover it to see each day.');
  writeFileSync(new URL(`preview/${name}.md`, root), `<p>${page}</p>\n\n${rest}`);
}
