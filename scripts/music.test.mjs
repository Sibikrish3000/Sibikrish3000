// node --test scripts/music.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { merge, openUrl, parse, pick } from '../api/music.mjs';
import { ago } from '../lib/svg.mjs';
import { themes } from '../themes/index.mjs';

const listen = (track_name, meta = {}) => ({ listened_at: 1000, track_metadata: { track_name, artist_name: 'A & B', ...meta } });
const reply = (...listens) => ({ payload: { listens } });
const known = {
  recording_name: 'Clean', caa_id: 7, caa_release_mbid: 'abc',
  url_rels: [{ url: 'https://open.spotify.com/x' }, { url: 'https://music.youtube.com/watch?v=1' }],
};
const call = async (url) => {
  const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(b) { this.body = b; } };
  await handler({ url }, res);
  return res;
};

test('uses the matched title, cover and link when a song is recognised', () => {
  const [t] = parse(reply(listen('Clean - Romanized', { mbid_mapping: known })));
  assert.equal(t.title, 'Clean');
  assert.equal(t.art, 'https://coverartarchive.org/release/abc/7-250.jpg');
  assert.equal(openUrl(t), 'https://music.youtube.com/watch?v=1');
});

// Shape copied from a real playing-now reply: no mbid_mapping, no listened_at.
test('takes the cover and link from the YouTube address of a playing song', () => {
  const from = (origin_url) => parse(reply({ playing_now: true, track_metadata: { track_name: 'High and Dry', artist_name: 'Radiohead', additional_info: { origin_url } } }), true)[0];
  const t = from('https://music.youtube.com/watch?v=7fv84nPfTH0');
  assert.equal(t.art, 'https://i.ytimg.com/vi/7fv84nPfTH0/mqdefault.jpg');
  assert.equal(openUrl(t), 'https://music.youtube.com/watch?v=7fv84nPfTH0');
  assert.equal(from('https://example.com/watch?v=7fv84nPfTH0').art, '');
});

test('accepts a searched cover only from the same artist', () => {
  const song = { title: 'Vaseegara', artist: 'Harris Jayaraj' };
  const hit = (trackName, artistName, n) => ({ trackName, artistName, artworkUrl100: `https://x/${n}/100x100bb.jpg` });
  assert.equal(pick([hit('Vaseegara', 'MIDORI ORGEL', 1)], song), '');
  assert.equal(pick([hit('Vaseegara (Unplugged)', 'Harris Jayaraj', 1), hit('Vaseegara', 'HARRIS JAYARAJ & Thamarai', 2)], song), 'https://x/2/200x200bb.jpg');
  const jp = { title: '美しき残酷な世界', artist: 'Yoko Hikasa' };
  assert.equal(pick([hit('美しき残酷な世界', '日笠陽子', 3)], jp), 'https://x/3/200x200bb.jpg');
  assert.equal(pick([hit('別の曲', '日笠陽子', 3)], jp), '');
});

test('falls back to submitted names and a search', () => {
  const [t] = parse(reply(listen('<script>"')));
  assert.equal(t.art, '');
  for (const theme of Object.values(themes)) assert.ok(!theme.music([t]).includes('<script>'));
  assert.equal(openUrl(t), 'https://music.youtube.com/search?q=%3Cscript%3E%22%20A%20%26%20B');
  assert.deepEqual(parse({}), []);
});

test('shows a playing song once', () => {
  const now = parse(reply(listen('x')), true);
  assert.deepEqual(merge(now, parse(reply(listen('x'), listen('y')))).map((t) => [t.title, t.playing]), [['x', true], ['y', false]]);
  assert.equal(merge([], parse(reply(listen('x')))).length, 1);
});

test('formats elapsed time', () => {
  assert.deepEqual([0, 300, 7200, 200000].map((s) => ago(0, s)), ['just now', '5 min ago', '2 h ago', '2 d ago']);
});

test('serves a card with its cover, and redirects on ?go', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (url.includes('coverartarchive')) return new Response('img', { headers: { 'content-type': 'image/jpeg' } });
    return Response.json(url.endsWith('playing-now') ? reply() : reply(listen('Song', { mbid_mapping: known })));
  });
  const card = await call('/api/music');
  assert.match(card.headers['Content-Type'], /^image\/svg\+xml/);
  assert.match(card.body, /data:image\/jpeg;base64,aW1n[\s\S]*Clean/);
  const go = await call('/api/music?go');
  assert.equal(go.statusCode, 302);
  assert.equal(go.headers.Location, 'https://music.youtube.com/watch?v=1');
});

test('asks again when ListenBrainz answers with a web page', async (t) => {
  let asked = 0;
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (url.endsWith('playing-now')) return Response.json(reply());
    return ++asked === 1 ? new Response('<!DOCTYPE html>') : Response.json(reply(listen('Second try')));
  });
  assert.match((await call('/api/music')).body, /Second try/);
});

test('still draws a card when ListenBrainz is down', async (t) => {
  t.mock.method(console, 'error', () => {});
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('offline'); });
  const { default: fresh } = await import('../api/music.mjs?fresh'); // remembers no songs yet
  let body;
  await fresh({ url: '/api/music' }, { setHeader() {}, end(b) { body = b; } });
  assert.match(body, /Nothing playing/);
});
