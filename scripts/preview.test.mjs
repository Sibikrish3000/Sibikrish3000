import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { themes } from '../themes/index.mjs';

const check = (page) => {
  const url = new URL(`../${page}`, import.meta.url), text = readFileSync(url, 'utf8');
  for (const [, src] of text.matchAll(/(?:src|srcset)="(\.[^"]+)"/g)) assert.ok(existsSync(new URL(src, url)), `${page}: ${src} is missing`);
  return new Set([...text.matchAll(/theme=(\w+)/g)].map((m) => m[1]));
};

test('every theme has a preview page that uses its own cards and existing pictures', () => {
  for (const name of Object.keys(themes)) assert.deepEqual([...check(`preview/${name}.md`)], [name]);
});

test('the profile uses one known theme and existing pictures', () => {
  const used = [...check('README.md')];
  assert.equal(used.length, 1);
  assert.ok(used[0] === 'random' || Object.hasOwn(themes, used[0]));
});
