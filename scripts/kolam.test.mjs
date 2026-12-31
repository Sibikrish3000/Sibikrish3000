// node --test scripts/kolam.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { fromName, loops } from '../lib/kolam.mjs';

test('open grids close in gcd(cols, rows) loops and cover every stroke', () => {
  for (const [w, h, n] of [[26, 7, 1], [4, 6, 2], [5, 5, 5], [3, 2, 1]]) {
    const found = loops(w, h);
    assert.equal(found.length, n, `${w}x${h}`);
    assert.equal(found.flat().length, 4 * w * h);
  }
});

test('project kolams are stable and differ from each other', () => {
  const a = JSON.stringify(fromName('dcd'));
  assert.equal(a, JSON.stringify(fromName('dcd')));
  assert.notEqual(a, JSON.stringify(fromName('LyricFlow')));
});
