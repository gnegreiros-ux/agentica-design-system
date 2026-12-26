// ADR-120 — the compact and comfortable spacings each cite a step of the spacing scale.
// They used to be floor()/ceil() formulas (ADR-025). CSS has neither function: until tokens
// 1.2.0 a browser dropped the declaration and the spacing was 0.
//
// The build runs in a temporary directory: style-dictionary/build.cjs reads tokens/ and
// writes dist/ relative to the working directory. This keeps the file independent from
// packages-published-build-determinism.spec.js, which rebuilds the real dist/tokens/.

import { test, expect } from '@playwright/test';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const BUILD_SCRIPT = join(ROOT, 'style-dictionary', 'build.cjs');
const FORMULA = /\b(?:floor|ceil)\(/;

// "Resolved values by mode" in guidelines/foundations/spacing.md.
const EXPECTED = {
  'compact-control-padding-x': '12px',
  'compact-control-padding-y': '4px',
  'compact-control-gap': '4px',
  'compact-layout-section': '24px',
  'compact-layout-component': '12px',
  'comfortable-control-padding-x': '20px',
  'comfortable-control-padding-y': '12px',
  'comfortable-control-gap': '12px',
  'comfortable-layout-section': '40px',
  'comfortable-layout-component': '28px',
};

function withTokensCopy(run) {
  const dir = mkdtempSync(join(tmpdir(), 'tokens-density-'));
  try {
    cpSync(join(ROOT, 'tokens'), join(dir, 'tokens'), { recursive: true });
    return run(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const build = dir => execFileSync('node', [BUILD_SCRIPT], { cwd: dir, encoding: 'utf8', stdio: 'pipe' });

const { primitive: primitives } = JSON.parse(readFileSync(join(ROOT, 'tokens', 'primitives.json'), 'utf8'));

const cssValue = (css, name) =>
  css.match(new RegExp(`--agtc-semantic-space-${name}:\\s*([^;]+);`))?.[1].trim();

const jsName = name =>
  `SemanticSpace${name.split('-').map(part => part[0].toUpperCase() + part.slice(1)).join('')}`;

test('density spacings are published with their documented value in every output', () => {
  withTokensCopy(dir => {
    build(dir);
    const dist = join(dir, 'dist', 'tokens');

    const withFormula = readdirSync(dist, { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile())
      .map(entry => join(entry.parentPath, entry.name))
      .filter(file => FORMULA.test(readFileSync(file, 'utf8')));
    expect(withFormula, 'no generated file may contain a floor() or ceil() formula').toEqual([]);

    const js = readFileSync(join(dist, 'js', 'tokens.js'), 'utf8');
    for (const [name, value] of Object.entries(EXPECTED)) {
      for (const file of ['all.css', 'semantic.css']) {
        const css = readFileSync(join(dist, 'css', file), 'utf8');
        const step = cssValue(css, name)?.match(/^var\(--agtc-primitive-space-(\d+)\)$/)?.[1];
        expect(primitives.space[step]?.$value, `${name} in ${file}`).toBe(value);
      }
      expect(js, `${name} in tokens.js`).toContain(`export const ${jsName(name)} = "${value}";`);
    }
  });
});

test('the site and the package give density spacings the same values', () => {
  const siteCss = readFileSync(join(ROOT, 'site', 'dist', 'tokens.css'), 'utf8');
  for (const [name, value] of Object.entries(EXPECTED)) {
    expect(cssValue(siteCss, name), `${name} in site/dist/tokens.css`).toBe(value);
  }
});
