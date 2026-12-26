// The Tokens page draws the links of every token: the primitives a semantic token refers to,
// in light and in dark, and the intention behind a component token. Its first version showed
// no reference at all for the 184 semantic tokens, and nobody saw it: it still read the key
// used before the DTCG format (ADR-052).
//
// Reads the built site: run `node site/build.js` first (the PR gate does).

import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

// Every token of a file: its name and the names it refers to. A shadow is an object with one
// reference per field (ADR-120).
function tokens(node, path = []) {
  if (node.$value !== undefined) {
    const references = [...JSON.stringify(node.$value).matchAll(/\{([\w.-]+)\}/g)].map(([, name]) => name);
    return [[path.join('.'), [...new Set(references)].sort()]];
  }
  return Object.entries(node)
    .filter(([key, child]) => !key.startsWith('$') && key !== '_readme' && typeof child === 'object')
    .flatMap(([key, child]) => tokens(child, [...path, key]));
}
const read = name => JSON.parse(readFileSync(join(ROOT, 'tokens', name), 'utf8'));

function shownOnThePage() {
  const window = {};
  new Function('window', readFileSync(join(ROOT, 'site', 'dist', 'token-data.js'), 'utf8'))(window);
  const list = window.AGTC_TOKENS.tokens;
  const name = ({ l, n }) => `${{ c: 'component', s: 'semantic', p: 'primitive' }[l]}.${n}`;
  const names = (links = []) => links.map(i => name(list[i])).sort();
  return new Map(list.map(token => [name(token), { light: names(token.r), dark: names(token.k ?? token.r) }]));
}

for (const [level, theme, expected] of [
  ['component', 'light', tokens({ component: read('component.json') })],
  ['semantic', 'light', tokens({ semantic: read('semantic.json').semantic })],
  ['semantic', 'dark', tokens({ semantic: read('semantic.dark.json').semantic })],
]) {
  test(`the Tokens page gives the references of every ${level} token, in ${theme}`, () => {
    const shown = shownOnThePage();
    expect(expected.filter(([, references]) => references.length).length, 'no reference found in tokens/').toBeGreaterThan(0);

    // A component token may name a component token of its own file without the first word.
    const known = name => (shown.has(name) ? name : `component.${name}`);
    const wrong = expected
      .map(([name, references]) => [name, references.map(known).sort().join(' + '), shown.get(name)?.[theme].join(' + ')])
      .filter(([, reference, found]) => reference !== found)
      .map(([name, reference, found]) => `${name}: expected ${reference || 'no reference'}, the page says ${found}`);
    expect(wrong, 'see tokenData() in site/docs/tokens-data.js').toEqual([]);
  });
}
