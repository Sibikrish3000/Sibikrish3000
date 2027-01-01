// GET /api/music?theme=orbit|kolam|manga|titan|cinema|train|mission|dive|block|gambit|marble|silk|tall|lantern|skypost|voyage|blocks|spider|spirits|critters|graveyard|market|ronin|hunter|mecha|arcana|ukiyo|dunes|random   the music card
// GET /api/music?go                         opens the current track in YouTube Music
// Reads public ListenBrainz data, so it needs no key.
import { isRandom, pickTheme, secondsLeft } from '../themes/index.mjs';

const api = 'https://api.listenbrainz.org/1/user/sibikrish';

// mbid_mapping is present only for finished listens that ListenBrainz recognises, never for
// the song playing now. Some apps send the YouTube address, which gives a link and a cover.
export function parse(json, playing = false) {
  return (json?.payload?.listens ?? []).map(({ listened_at, track_metadata: t }) => {
    const known = t.mbid_mapping ?? {};
    const video = t.additional_info?.origin_url?.match(/^https:\/\/(?:music|www)\.youtube\.com\/watch\?(?:.*&)?v=([\w-]{11})(?:&|$)/)?.[1];
    return {
      title: known.recording_name || t.track_name,
      artist: t.artist_name ?? '',
      art: video ? `https://i.ytimg.com/vi/${video}/mqdefault.jpg`
        : known.caa_id && known.caa_release_mbid ? `https://coverartarchive.org/release/${known.caa_release_mbid}/${known.caa_id}-250.jpg` : '',
      link: video ? `https://music.youtube.com/watch?v=${video}` : known.url_rels?.find((l) => l.url?.startsWith('https://music.youtube.com/'))?.url,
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

export const openUrl = (t) => !t ? 'https://music.youtube.com'
  : t.link ?? `https://music.youtube.com/search?q=${encodeURIComponent(`${t.title} ${t.artist}`)}`;

// ListenBrainz sometimes answers with a web page for a while, so keep asking until the time limit.
// A real refusal, such as 429, is not asked again.
async function get(path, signal = AbortSignal.timeout(4000)) {
  for (;;) {
    const r = await fetch(`${api}/${path}`, { signal });
    if (!r.ok) throw new Error(`ListenBrainz answered ${r.status}`);
    try { return await r.json(); } catch (e) {
      if (signal.aborted) throw e;
      await new Promise((done) => setTimeout(done, 400));
    }
  }
}

let remembered = []; // kept while the server stays warm, for when ListenBrainz is down
async function recent() {
  const [now, listens] = await Promise.allSettled([get('playing-now'), get('listens?count=5')]);
  for (const r of [now, listens]) if (r.reason) console.error('music card:', r.reason.message);
  if (now.reason && listens.reason) return remembered.map((t) => ({ ...t, playing: false }));
  return remembered = merge(parse(now.value, true), parse(listens.value));
}

// For songs that arrive with no cover. Karaoke and tribute versions rank high, so the artist must match.
// The Japanese store writes artists in Japanese; those cannot be compared, so the exact title must match.
export function pick(results, { title, artist }) {
  const exact = (r) => r.trackName?.toLowerCase() === title.toLowerCase();
  const same = (results ?? []).filter((r) => r.artistName?.toLowerCase().includes(artist.toLowerCase())
    || (exact(r) && /[\u3040-\u30ff\u4e00-\u9fff]/.test(r.artistName)));
  const hit = same.find(exact) ?? same[0];
  return hit?.artworkUrl100?.replace('100x100', '200x200') ?? '';
}

async function findArt(t) {
  if (!t.artist) return '';
  const title = t.title.split(/ - |\(/)[0].trim() || t.title;
  const found = await Promise.all(['IN', 'JP'].map(async (country) => {
    const q = new URLSearchParams({ term: `${title} ${t.artist}`, entity: 'song', limit: '10', country });
    try {
      const r = await fetch(`https://itunes.apple.com/search?${q}`, { signal: AbortSignal.timeout(2500) });
      return r.ok ? pick((await r.json()).results, { title, artist: t.artist }) : '';
    } catch { return ''; }
  }));
  return found.find(Boolean) ?? '';
}

// An SVG shown as an image cannot load the cover itself, so it is inlined.
// Finding one can take seconds, so a warm server keeps the last cover.
let last = {};
async function cover(t) {
  if (!t) return '';
  const key = `${t.title}\n${t.artist}\n${t.art}`;
  if (last.key === key) return last.data;
  const url = t.art || await findArt(t);
  if (!url) return '';
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(5000) });
    const type = r.headers.get('content-type') ?? '';
    if (!r.ok || !/^image\/(jpeg|png|webp|gif)$/.test(type)) return '';
    last = { key, data: `data:${type};base64,${Buffer.from(await r.arrayBuffer()).toString('base64')}` };
    return last.data;
  } catch { return ''; }
}

export default async function handler(req, res) {
  const tracks = await recent();
  const random = isRandom(req.url);
  // Short cache: GitHub's image proxy follows it, so the card stays close to live.
  // A visitor within 5 minutes of the last one gets that card at once while a new one is drawn.
  res.setHeader('Cache-Control', random ? `public, max-age=0, s-maxage=${Math.min(tracks.length ? 30 : 5, secondsLeft())}` : tracks.length ? 'public, max-age=0, s-maxage=30, stale-while-revalidate=300' : 'public, max-age=0, s-maxage=5');
  if (new URL(req.url, 'http://x').searchParams.has('go')) {
    res.statusCode = 302;
    res.setHeader('Location', openUrl(tracks[0]));
    return res.end();
  }
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.end(pickTheme(req.url).music(tracks, await cover(tracks[0])));
}
