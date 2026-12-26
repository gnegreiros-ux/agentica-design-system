// The token explorer lists every semantic token with the primitive it refers to. The column
// showed "—" for all 184: getSemanticAlias() in site/build.js read `value`, the key used
// before the DTCG format (ADR-052), and cut the name at each hyphen, so it would not have
// found success-solid or letter-spacing either.
//
// Reads the built site: run `node site/build.js` first (the PR gate does).

import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

// A shadow is an object: the page gives the reference of each field, in CSS order (ADR-120).
const reference = value => (value.offsetX
  ? [value.offsetX, value.offsetY, value.blur, value.spread, value.color].join(' ')
  : String(value));

function tokens(node, path = []) {
  if (node.$value !== undefined) return [[`--agtc-semantic-${path.join('-')}`, reference(node.$value)]];
  return Object.entries(node)
    .filter(([key, child]) => !key.startsWith('$') && key !== '_readme' && typeof child === 'object')
    .flatMap(([key, child]) => tokens(child, [...path, key]));
}

test('the token explorer gives the reference of every semantic token that has one', () => {
  const { semantic } = JSON.parse(readFileSync(join(ROOT, 'tokens', 'semantic.json'), 'utf8'));
  const html = readFileSync(join(ROOT, 'site', 'dist', 'tokens', 'index.html'), 'utf8');
  const shown = new Map([...html.matchAll(/<code>(--agtc-semantic-[\w-]+)<\/code><\/div><\/td><td[^>]*>([^<]*)<\/td>/g)]
    .map(([, name, alias]) => [name, alias]));

  const expected = tokens(semantic).map(([name, value]) => [name, value.includes('{') ? value : '—']);
  expect(expected.filter(([, alias]) => alias !== '—').length, 'no reference found in tokens/semantic.json').toBeGreaterThan(0);

  const wrong = expected
    .filter(([name, alias]) => shown.get(name) !== alias)
    .map(([name, alias]) => `${name}: expected ${alias}, the page says ${shown.get(name)}`);
  expect(wrong, 'see getSemanticAlias() in site/build.js').toEqual([]);
});
