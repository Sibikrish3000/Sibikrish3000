// node --test scripts/rotation.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import header from '../api/header.mjs';
import slice from '../api/slice.mjs';
import { heroes, pools, secondsLeft, slot, themeName, themes } from '../themes/index.mjs';

const get = (url) => { const res = { statusCode: 200, setHeader() {}, end(b) { res.body = String(b); } }; slice({ url }, res); return res; };

test('one slot gives every request the same theme, and the next slot moves on', () => {
  for (const mode of ['dark', 'light']) {
    const url = `/api/header?theme=random&mode=${mode}`;
    assert.equal(themeName(url, 0), themeName(url, slot - 1));
    assert.notEqual(themeName(url, 0), themeName(url, slot));
    assert.deepEqual(pools[mode].map((_, i) => themeName(url, i * slot)), pools[mode]);
  }
  assert.equal(secondsLeft(slot - 500), 1);
});

test('every picture exists for every theme in the rotation', () => {
  for (const theme of Object.keys(heroes)) {
    assert.ok(Object.hasOwn(themes, theme));
    for (const name of ['hero', 'dcd', 'gowinbridge', 'realtime-fraud-engine', 'Project-Epoch-Zero', 'LyricFlow', 'rag-invoice-processor', 'website', 'linkedin', 'instagram', 'coffee'])
      for (const mode of ['dark', 'light']) assert.match(get(`/api/slice?name=${name}&theme=${theme}&mode=${mode}`).body, /^<svg/);
    assert.ok(themes[theme]);
  }
});

test('a header is never shown twice in the rotation', () => {
  const now = Date.now;
  try {
    for (const mode of ['dark', 'light']) pools[mode].forEach((theme, i) => {
      Date.now = () => i * slot;
      const q = `?theme=random&mode=${mode}`;
      let body; header({ url: '/api/header' + q }, { setHeader() {}, end: (b) => { body = b; } });
      assert.equal(body.includes('height="1"') && body.length < 200, heroes[theme] === null, theme);
      if (heroes[theme] === null) assert.notEqual(get(`/api/slice${q}&name=hero`).body, body);
    });
  } finally { Date.now = now; }
});

test('refuses names that are not pictures', () => {
  for (const q of ['', '?name=../fonts/mukta', '?name=nope']) assert.equal(get('/api/slice' + q).statusCode, 404);
});
