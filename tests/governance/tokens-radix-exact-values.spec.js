// ADR-114 — every color of Agentica comes from Radix Colors, unmodified. Hand-made
// scales and "close to Radix" values had accumulated in the primitives (84 steps off by
// a few units, three house scales) and in dark mode (literal values nobody could trace).
//
// Two guards:
//   1. each color primitive equals its step in the @radix-ui/colors package;
//   2. scripts/audit-tokens.js check 7 rejects a literal color in the semantic layer.

import { test, expect } from '@playwright/test';
import * as radix from '@radix-ui/colors';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { runWithTruncationRetry } from './support/run-with-truncation-retry.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const AUDIT_SCRIPT_PATH = join(ROOT, 'scripts', 'audit-tokens.js');

// The only colors Agentica owns. Adding one here is a design decision, not a fix.
const NOT_RADIX = {
  'neutral.0': 'pure white — Radix Colors has no white step',
  'brand.black': 'logo color',
  'brand.gray': 'logo color',
};

const readTokens = name => JSON.parse(readFileSync(join(ROOT, 'tokens', name), 'utf8'));

// The package writes rgba(0, 0, 0, 0.05), the tokens rgba(0,0,0,0.05): same color.
const normalize = value => value.toLowerCase().replace(/\s+/g, '').replace(/(\.\d*?)0+\)$/, '$1)');

function radixStep(family, step, theme) {
  if (family === 'white') return radix.whiteA[`whiteA${step}`];
  if (family === 'black') return radix.blackA[`blackA${step}`];
  return radix[theme === 'dark' ? `${family}Dark` : family]?.[`${family}${step}`];
}

function differences(scales, theme) {
  const found = [];
  for (const [family, steps] of Object.entries(scales)) {
    for (const [step, token] of Object.entries(steps)) {
      const name = `${family}.${step}`;
      if (family.startsWith('_') || step.startsWith('$') || step.startsWith('_')) continue;
      if (theme === 'light' && NOT_RADIX[name]) continue;
      const expected = radixStep(family, step, theme);
      if (!expected) found.push(`${name} = ${token.$value} is not a Radix step`);
      else if (normalize(token.$value) !== normalize(expected)) {
        found.push(`${name} = ${token.$value}, Radix says ${expected}`);
      }
    }
  }
  return found;
}

function runAuditWith(mutate) {
  const tmpDir = mkdtempSync(join(tmpdir(), 'tokens-audit-color-literal-'));
  try {
    const tokensDir = join(tmpDir, 'tokens');
    const srcDir = join(tmpDir, 'src');
    cpSync(join(ROOT, 'tokens'), tokensDir, { recursive: true });
    mkdirSync(srcDir);
    const read = name => JSON.parse(readFileSync(join(tokensDir, name), 'utf8'));
    const write = (name, data) => writeFileSync(join(tokensDir, name), JSON.stringify(data, null, 2));
    mutate({ read, write });

    function runOnce() {
      let threw = false;
      let output = '';
      try {
        output = execFileSync('node', [AUDIT_SCRIPT_PATH, '--tokens-dir', tokensDir, '--src-dir', srcDir, '--ci'], { encoding: 'utf8' });
      } catch (error) {
        threw = true;
        output = `${error.stdout ?? ''}${error.stderr ?? ''}`;
      }
      return { threw, output };
    }
    // Bounded retry, workaround for #118 (see support/run-with-truncation-retry.mjs). // audit-ignore: issue number, not a color
    return runWithTruncationRetry(runOnce, 'Literal colors in the semantic layer');
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

test('every light color primitive is an exact Radix value', () => {
  expect(differences(readTokens('primitives.json').primitive.color, 'light')).toEqual([]);
});

test('every dark color primitive is an exact Radix value', () => {
  expect(differences(readTokens('primitives.dark.json').primitive['color-dark'], 'dark')).toEqual([]);
});

test('the comparison reports a changed step and an unknown scale', () => {
  const scales = readTokens('primitives.json').primitive.color;
  scales.teal['9'].$value = 'teal-ish';
  scales.house = { 1: { $value: 'anything' } };

  expect(differences(scales, 'light')).toEqual([
    `teal.9 = teal-ish, Radix says ${radix.teal.teal9}`,
    'house.1 = anything is not a Radix step',
  ]);
});

for (const [file, theme] of [['semantic.json', 'light'], ['semantic.dark.json', 'dark']]) {
  test(`audit-tokens.js --ci fails on a literal color in the ${theme} semantic layer`, () => {
    const { threw, output } = runAuditWith(({ read, write }) => {
      const tokens = read(file);
      tokens.semantic.color.text.primary.$value = 'rgb(1, 2, 3)'; // audit-ignore: test fixture
      write(file, tokens);
    });

    expect(threw, 'audit-tokens.js --ci must exit non-zero on a literal semantic color (ADR-114)').toBe(true);
    expect(output).toContain(`Literal color in ${file}: semantic.color.text.primary`);
  });
}

test('audit-tokens.js --ci fails when a dark color cites a step that does not exist', () => {
  const { threw, output } = runAuditWith(({ read, write }) => {
    const dark = read('semantic.dark.json');
    dark.semantic.color.text.primary.$value = '{primitive.color-dark.slate.13}';
    write('semantic.dark.json', dark);
  });

  expect(threw).toBe(true);
  expect(output).toContain('Unresolved reference in semantic: {primitive.color-dark.slate.13}');
});
