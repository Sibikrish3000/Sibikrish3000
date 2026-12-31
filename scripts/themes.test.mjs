// node --test scripts/themes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import header from '../api/header.mjs';
import { pickTheme, themes } from '../themes/index.mjs';

const get = (url) => { let body; header({ url }, { setHeader() {}, end: (b) => { body = b; } }); return body; };

test('each theme draws its own header and music card', () => {
  const names = Object.keys(themes);
  assert.equal(new Set(names.map((n) => get(`/api/header?theme=${n}`))).size, names.length);
  for (const n of names) for (const svg of [get(`/api/header?theme=${n}`), themes[n].music([]), themes[n].music([{ title: 'x', artist: 'y', playing: true, at: null }])]) {
    assert.match(svg, /^<svg[\s\S]*<\/svg>$/);
    assert.doesNotMatch(svg.replace(/base64,[^)"]*/g, ''), /undefined|NaN/); // font data can spell NaN
  }
});

test('falls back to the orbit for missing, unknown and built-in names', () => {
  for (const q of ['', '?theme=', '?theme=nope', '?theme=constructor', '?theme=__proto__']) assert.equal(pickTheme('/api/header' + q), themes.orbit);
  assert.equal(pickTheme('/api/header?theme=KOLAM'), themes.kolam);
});
