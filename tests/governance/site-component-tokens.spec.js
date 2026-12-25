// The site is the first consumer of the web components, but it does not load
// @agentica-ds/tokens: site/build.js writes its own site/dist/tokens.css. Its component
// tokens used to be a hand-written copy of tokens/component.json. 26 of the 189 were
// missing and 6 differed, so an unchecked agtc-checkbox had no border and no background
// on its own page. A missing custom property raises no error in the browser.
//
// tokens-audit-component-undefined-var.spec.js covers the other side: the components
// against the published token package. validateCssVars() in site/build.js reads the
// site's CSS and HTML, never the component source files.
//
// The token tables of the component pages were hand-written copies too: 9 rows named
// another reference than the contract, 22 a token that does not exist.
//
// Reads the built site: run `node site/build.js` first (the PR gate does).

import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const COMPONENTS_DIR = join(ROOT, 'components');

function siteTokens() {
  const css = readFileSync(join(ROOT, 'site', 'dist', 'tokens.css'), 'utf8');
  return new Map([...css.matchAll(/(--agtc-[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
}

// Tokens only: a component may also set private variables on itself (--agtc-icon-size).
function tokensReadByComponents() {
  const readers = new Map();
  for (const file of readdirSync(COMPONENTS_DIR).filter(name => /^agtc-[\w-]+\.js$/.test(name))) {
    const source = readFileSync(join(COMPONENTS_DIR, file), 'utf8');
    for (const [, name] of source.matchAll(/var\(\s*(--agtc-(?:component|semantic)-[\w-]+)/g)) {
      readers.set(name, (readers.get(name) ?? new Set()).add(file));
    }
  }
  return readers;
}

function componentTokens(node, path = []) {
  if (node.$value !== undefined) return [[`--agtc-component-${path.join('-')}`, String(node.$value)]];
  return Object.entries(node)
    .filter(([key, child]) => !key.startsWith('$') && typeof child === 'object')
    .flatMap(([key, child]) => componentTokens(child, [...path, key]));
}

test('every token read by a web component is defined in site/dist/tokens.css', () => {
  const defined = siteTokens();
  const readers = tokensReadByComponents();
  expect(readers.size, 'no token found in components/agtc-*.js — has the folder moved?').toBeGreaterThan(0);

  const missing = [...readers]
    .filter(([name]) => !defined.has(name))
    .map(([name, files]) => `${name} (${[...files].join(', ')})`);
  expect(missing, 'the site renders these components without these styles').toEqual([]);
});

// A resolved value would look right in light mode and stay light in dark mode, which only
// redefines the semantic tokens.
test('site/dist/tokens.css keeps the references of tokens/component.json', () => {
  const defined = siteTokens();
  const contract = componentTokens(JSON.parse(readFileSync(join(ROOT, 'tokens', 'component.json'), 'utf8')));
  expect(contract.length, 'no token found in tokens/component.json').toBeGreaterThan(0);

  const different = contract
    .map(([name, value]) => [name, value.replace(/^\{(.+)\}$/, (_, ref) => `var(--agtc-${ref.replaceAll('.', '-')})`)])
    .filter(([name, expected]) => defined.get(name) !== expected)
    .map(([name, expected]) => `${name}: expected ${expected}, found ${defined.get(name)}`);
  expect(different, 'the site must take its component tokens from tokens/component.json').toEqual([]);
});

test('the token tables of the component pages match tokens/component.json', () => {
  const contract = new Map(componentTokens(JSON.parse(readFileSync(join(ROOT, 'tokens', 'component.json'), 'utf8'))));
  const defined = siteTokens();
  const pages = join(ROOT, 'site', 'dist', 'components');

  const rows = readdirSync(pages).filter(name => name.endsWith('.html')).flatMap(page =>
    [...readFileSync(join(pages, page), 'utf8')
      .matchAll(/<tr class="token-row"><td><code>(--agtc-[\w-]+)<\/code><\/td><td><code>([^<]+)<\/code>/g)]
      .map(([, name, reference]) => ({ page, name, reference })));
  expect(rows.length, 'no token row found in site/dist/components — has the markup changed?').toBeGreaterThan(0);

  const wrong = rows.flatMap(({ page, name, reference }) => {
    if (!defined.has(name)) return `${page}: ${name} does not exist`;
    if (!contract.has(name)) return []; // semantic token, listed as itself (icon, feature-card)
    const expected = contract.get(name).match(/^\{(.+)\}$/)?.[1] ?? '—';
    return reference === expected ? [] : `${page}: ${name} refers to ${expected}, the page says ${reference}`;
  });
  expect(wrong, 'build these rows with componentTokenRows() in site/build.js').toEqual([]);
});

// Components never use a primitive (governance/rules/foundation.md), so their documentation
// must not name one. Covers the tables that are not built with componentTokenRows(): the
// padding table of the card page and guide named primitive.space.3 and primitive.space.6.
test('the component pages and guides name no primitive token', () => {
  const files = [['site', 'dist', 'components'], ['guidelines', 'components']].flatMap(path =>
    readdirSync(join(ROOT, ...path)).filter(name => /\.(html|md)$/.test(name)).map(name => join(...path, name)));
  expect(files.length, 'no component page or guide found — has a folder moved?').toBeGreaterThan(0);

  const named = files.flatMap(file =>
    [...readFileSync(join(ROOT, file), 'utf8').matchAll(/(?:\bprimitive\.|--agtc-primitive-)[\w.-]+/g)]
      .map(([name]) => `${file}: ${name}`));
  expect(named, 'name the semantic token the component refers to in tokens/component.json').toEqual([]);
});
