// ADR-120 — every semantic token cites a primitive, and the spacing, radius and width
// primitives belong to closed scales.
//
//   1. scripts/audit-tokens.js check 7 rejects a raw value or a calculation in the semantic
//      layer, whatever the type of the token. Colors are covered by
//      tokens-radix-exact-values.spec.js.
//   2. scripts/audit-tokens.js check 8 rejects a primitive outside its scale.
//   3. The build writes a DTCG shadow object as a CSS box-shadow.
//
// Each audit test copies the real token files to a temp directory, applies one mutation, and
// runs the audit on it with --tokens-dir, scoped to an empty source directory.

import { test, expect } from '@playwright/test';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { runWithTruncationRetry } from './support/run-with-truncation-retry.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const AUDIT_SCRIPT = join(ROOT, 'scripts', 'audit-tokens.js');
const BUILD_SCRIPT = join(ROOT, 'style-dictionary', 'build.cjs');

function withTokensCopy(mutate, run) {
  const dir = mkdtempSync(join(tmpdir(), 'tokens-closed-scales-'));
  const file = name => join(dir, 'tokens', name);
  try {
    cpSync(join(ROOT, 'tokens'), join(dir, 'tokens'), { recursive: true });
    mkdirSync(join(dir, 'src'));
    mutate((name, edit) => {
      const tokens = JSON.parse(readFileSync(file(name), 'utf8'));
      edit(tokens);
      writeFileSync(file(name), JSON.stringify(tokens, null, 2));
    });
    return run(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const auditWith = mutate => withTokensCopy(mutate, dir => {
  function runOnce() {
    const args = [AUDIT_SCRIPT, '--tokens-dir', join(dir, 'tokens'), '--src-dir', join(dir, 'src'), '--ci'];
    try {
      return { threw: false, output: execFileSync('node', args, { encoding: 'utf8' }) };
    } catch (error) {
      return { threw: true, output: `${error.stdout ?? ''}${error.stderr ?? ''}` };
    }
  }
  // Bounded retry, workaround for issue 118 (see support/run-with-truncation-retry.mjs).
  return runWithTruncationRetry(runOnce, 'Closed scales');
});

const REJECTED_SEMANTIC_VALUES = [
  ['a raw radius', 'semantic.json', t => { t.semantic.radius.pill.$value = '9999px'; }, 'semantic.radius.pill'],
  ['a raw page width', 'semantic.json', t => { t.semantic.layout.container.intro.$value = '700px'; }, 'semantic.layout.container.intro'],
  ['a calculation', 'semantic.json', t => { t.semantic.space.compact.control.gap.$value = '{primitive.space.2} * 0.5'; }, 'semantic.space.compact.control.gap'],
  ['a shadow written as text', 'semantic.json', t => { t.semantic.shadow.card.$value = '0 2px 4px rgba(0,0,0,0.10)'; }, 'semantic.shadow.card'], // audit-ignore: test fixture
  ['a raw blur in a dark shadow', 'semantic.dark.json', t => { t.semantic.shadow.card.$value.blur = '3px'; }, 'semantic.shadow.card'],
];

for (const [what, file, edit, token] of REJECTED_SEMANTIC_VALUES) {
  test(`audit-tokens.js --ci fails on ${what} in the semantic layer`, () => {
    const { threw, output } = auditWith(change => change(file, edit));

    expect(threw, 'audit-tokens.js --ci must exit non-zero on a raw semantic value (ADR-120)').toBe(true);
    expect(output).toContain(`Raw value in ${file}: ${token}`);
  });
}

test('audit-tokens.js --ci fails when a shadow cites a primitive that does not exist', () => {
  const { threw, output } = auditWith(change => change('semantic.json', t => {
    t.semantic.shadow.card.$value.blur = '{primitive.space.9}';
  }));

  expect(threw).toBe(true);
  expect(output).toContain('Unresolved reference in semantic: {primitive.space.9}');
});

const OUTSIDE_SCALES = [
  ['space', '14px'],
  ['space', '36px'], // a multiple of 4, but not a step of the scale
  ['radius', '6px'],
  ['width', '700px'],
];

for (const [scale, value] of OUTSIDE_SCALES) {
  test(`audit-tokens.js --ci fails on a ${scale} primitive of ${value}`, () => {
    const { threw, output } = auditWith(change => change('primitives.json', t => {
      t.primitive[scale].test = { $value: value, $type: 'dimension' };
    }));

    expect(threw, 'audit-tokens.js --ci must exit non-zero on a primitive outside its scale (ADR-120)').toBe(true);
    expect(output).toContain(`Outside its scale (ADR-120): primitive.${scale}.test = ${value}`);
  });
}

test('the repository tokens pass both checks', () => {
  const { output } = auditWith(() => {});

  expect(output).toContain('Every semantic token cites a primitive');
  expect(output).toContain('Every spacing, radius and width primitive belongs to its scale');
});

const build = dir => execFileSync('node', [BUILD_SCRIPT], { cwd: dir, encoding: 'utf8', stdio: 'pipe' });

test('a shadow object is published as a CSS box-shadow, in light and dark', () => {
  withTokensCopy(() => {}, dir => {
    build(dir);
    const css = name => readFileSync(join(dir, 'dist', 'tokens', 'css', name), 'utf8');

    expect(css('all.css')).toContain('--agtc-semantic-shadow-card: 0 2px 4px rgba(0,0,0,0.10);'); // audit-ignore: expected output
    expect(css('dark.css')).toContain('--agtc-semantic-shadow-card: 0 2px 4px rgba(0,0,0,0.50);'); // audit-ignore: expected output
  });
});

test('a shadow that cites a missing primitive stops the build', () => {
  const edit = change => change('semantic.json', t => { t.semantic.shadow.card.$value.blur = '{primitive.space.9}'; });
  withTokensCopy(edit, dir => {
    expect(() => build(dir)).toThrow(/Cannot resolve "\{primitive\.space\.9\}" in a shadow/);
  });
});

test('the site and the package give the shadows the same values', () => {
  const read = path => readFileSync(join(ROOT, path), 'utf8');
  const shadows = css => css.match(/--agtc-semantic-shadow-[\w-]+:[^;]+/g)?.map(line => line.replace(/:\s+/, ':')).sort();

  const light = shadows(read('dist/tokens/css/all.css'));
  const dark = shadows(read('dist/tokens/css/dark.css'));
  expect(shadows(read('site/dist/tokens.css'))).toEqual([...light, ...dark].sort());
});
