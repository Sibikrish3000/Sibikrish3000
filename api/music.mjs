// GET /api/music     the turntable card
// GET /api/music?go  opens the current track in YouTube Music
// Reads public ListenBrainz data, so it needs no key.
import { color as c, esc, fit, fontFace, width } from '../lib/svg.mjs';

const api = 'https://api.listenbrainz.org/1/user/sibikrish';

// mbid_mapping is present only for songs ListenBrainz recognises; it has the cleaner title.
export function parse(json, playing = false) {
  return (json?.payload?.listens ?? []).map(({ listened_at, track_metadata: t }) => {
    const known = t.mbid_mapping ?? {};
    return {
      title: known.recording_name || t.track_name,
      artist: t.artist_name ?? '',
      art: known.caa_id && known.caa_release_mbid ? `https://coverartarchive.org/release/${known.caa_release_mbid}/${known.caa_id}-250.jpg` : '',
      link: known.url_rels?.find((l) => l.url?.startsWith('https://music.youtube.com/'))?.url,
      playing,
      at: listened_at ?? null,
    };
  });
}

// A song can be logged as a listen while it is still playing; show it once.
export function merge([now], listens) {
  if (!now) return listens.slice(0, 4);
  const repeat = listens[0]?.title === now.title && listens[0]?.artist === now.artist;
  return [now, ...listens.slice(repeat ? 1 : 0)].slice(0, 4);
}

export function ago(at, now = Date.now() / 1000) {
  const m = Math.max(0, Math.round((now - at) / 60));
  return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.floor(m / 60)} h ago` : `${Math.floor(m / 1440)} d ago`;
}

export const openUrl = (t) => !t ? 'https://music.youtube.com'
  : t.link ?? `https://music.youtube.com/search?q=${encodeURIComponent(`${t.title} ${t.artist}`)}`;

async function get(path) {
  const r = await fetch(`${api}/${path}`, { signal: AbortSignal.timeout(4000) });
  if (!r.ok) throw new Error(`ListenBrainz answered ${r.status}`);
  return r.json();
}

async function recent() {
  const [now, listens] = await Promise.allSettled([get('playing-now'), get('listens?count=5')]);
  for (const r of [now, listens]) if (r.reason) console.error('music card:', r.reason.message);
  return merge(parse(now.value, true), parse(listens.value));
}

// An SVG shown as an image cannot load the cover itself, so it is inlined.
// The Cover Art Archive takes seconds, so a warm server keeps the last cover.
let last = {};
async function cover(url) {
  if (!url) return '';
  if (last.url === url) return last.data;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(5000) });
    const type = r.headers.get('content-type') ?? '';
    if (!r.ok || !/^image\/(jpeg|png|webp|gif)$/.test(type)) return '';
    last = { url, data: `data:${type};base64,${Buffer.from(await r.arrayBuffer()).toString('base64')}` };
    return last.data;
  } catch { return ''; }
}

export function render(tracks, art = '', now) {
  const [top, ...rest] = tracks;
  const status = !top ? 'Turntable is resting' : top.playing ? 'Playing now' : `Last played ${top.at ? ago(top.at, now) : 'recently'}`;
  const title = top ? top.title : 'Nothing playing';
  const long = width(title) > 18;
  const grooves = [92, 84, 76, 68, 60].map((r) => `<circle r="${r}" fill="none" stroke="#2b5c68" stroke-width="1.5"/>`).join('');
  const list = rest.slice(0, 3).map((t, i) => `<g transform="translate(652 ${84 + i * 50})"><text font-size="18" font-weight="600">${esc(fit(t.title, 27))}</text><text y="20" font-size="15">${esc(fit(t.artist, 20))}${t.at ? `, ${ago(t.at, now)}` : ''}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 240" role="img" aria-labelledby="t">
<title id="t">${esc(top ? `${status}: ${top.title} by ${top.artist}` : status)}</title>
<style>${fontFace}
text{fill:${c.deep}}
.disc{animation:turn 6s linear infinite;animation-play-state:${top?.playing ? 'running' : 'paused'}}
@keyframes turn{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.disc{animation:none}}
</style>
<clipPath id="l"><circle r="46"/></clipPath>
<rect width="960" height="240" rx="14" fill="${c.coral}"/>
<g transform="translate(134 120)"><g class="disc"><circle r="100" fill="${c.deep}"/>${grooves}
<path d="M-70-62A94 94 0 0 1-40-85M70 62A94 94 0 0 1 40 85" fill="none" stroke="${c.sky}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
<circle r="46" fill="${c.butter}"/><path d="M-26-10H26M-18 12H18" stroke="${c.coral}" stroke-width="6" stroke-linecap="round"/>
${art ? `<image href="${art}" x="-46" y="-46" width="92" height="92" clip-path="url(#l)" preserveAspectRatio="xMidYMid slice"/>` : ''}<circle r="5" fill="${c.coral}"/></g></g>
<g transform="rotate(${top?.playing ? 24 : 0} 252 34)" stroke="${c.foam}" stroke-linecap="round" fill="none"><path d="M252 34v112l-12 24" stroke-width="6" stroke-linejoin="round"/><circle cx="252" cy="34" r="12" fill="${c.foam}" stroke="none"/></g>
<text x="296" y="78" font-size="17">${esc(status)}</text>
<text x="296" y="120" font-size="${long ? 24 : 34}" font-weight="700" letter-spacing="-.6">${esc(fit(title, long ? 26 : 18))}</text>
<text x="296" y="152" font-size="21">${esc(top ? fit(top.artist, 30) : 'Check back in a while')}</text>
${list ? `<path d="M626 48v144" stroke="${c.deep}" stroke-opacity=".3"/><text x="652" y="52" font-size="15">Before that</text>${list}` : ''}
</svg>`;
}

export default async function handler(req, res) {
  const tracks = await recent();
  // Short cache: GitHub's image proxy follows it, so the card stays close to live.
  // A visitor within 5 minutes of the last one gets that card at once while a new one is drawn.
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=300');
  if (new URL(req.url, 'http://x').searchParams.has('go')) {
    res.statusCode = 302;
    res.setHeader('Location', openUrl(tracks[0]));
    return res.end();
  }
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.end(render(tracks, tracks[0] ? await cover(tracks[0].art) : ''));
}
