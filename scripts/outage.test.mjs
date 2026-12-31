import assert from 'node:assert/strict';
import test from 'node:test';

const draw = async (handler) => {
  const head = {};
  let body;
  await handler({ url: '/api/music' }, { setHeader: (k, v) => { head[k] = v; }, end: (b) => { body = b; } });
  return { title: body.match(/<title id="t">([^<]*)/)[1], cache: head['Cache-Control'] };
};

test('rides out ListenBrainz web pages, then falls back to the last known songs', async (t) => {
  const { default: warm } = await import('../api/music.mjs?warm');
  const { default: cold } = await import('../api/music.mjs?cold');
  const song = { track_metadata: { track_name: 'Creep', artist_name: 'Radiohead' } };
  let pages = 4;
  t.mock.method(console, 'error', () => {});
  const net = t.mock.method(globalThis, 'fetch', async (url) => {
    if (!String(url).includes('listenbrainz')) return new Response('', { status: 404 });
    if (pages-- > 0) return new Response('<!DOCTYPE html>');
    return Response.json({ payload: { listens: String(url).includes('playing-now') ? [song] : [] } });
  });
  assert.match((await draw(warm)).title, /^Playing now: Creep by Radiohead/);

  net.mock.mockImplementation(async () => new Response('', { status: 503 }));
  assert.match((await draw(warm)).title, /^Last played recently: Creep by Radiohead/);
  assert.match((await draw(cold)).cache, /s-maxage=5$/);
});
