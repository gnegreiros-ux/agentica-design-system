// governance/rules/foundation.md must define exactly four rules, numbered
// 1 to 4, in that order, with stable titles. ADRs and other rules refer to
// "Rule 3", "Rule 4", etc. — if the numbering or a title ever shifts, those
// references silently point at the wrong rule. Each rule must also keep its
// Statement / Why / Verification triplet: a rule without a stated
// verification is a rule nobody can check.
//
// Agentica's own copy of the foundation (ADR-109). It replaces nothing yet:
// governance-rule-structure.spec.js keeps covering the builder's
// GOVERNANCE.md until the builder leaves this repository.
//
// The expected titles are hardcoded on purpose: a title rename is exactly
// the drift this test exists to catch.

import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const FOUNDATION_PATH = join(ROOT, 'governance', 'rules', 'foundation.md');

const EXPECTED_RULES = [
  { number: 1, title: 'WCAG 2.2 AA compliance, minimum' },
  { number: 2, title: 'The final word always belongs to a human' },
  { number: 3, title: 'Never hard-coded style' },
  { number: 4, title: 'Never consume a primitive token directly' },
];

const content = readFileSync(FOUNDATION_PATH, 'utf8');

test('foundation.md defines exactly 4 rules, numbered 1-4 in order, with stable titles', () => {
  const found = [...content.matchAll(/^## Rule (\d+) — (.+)$/gm)].map((match) => ({
    number: Number(match[1]),
    title: match[2].trim(),
  }));

  expect(found, `Expected exactly 4 rule headings, found ${found.length}`).toHaveLength(4);
  expect(found).toEqual(EXPECTED_RULES);
});

test('every foundation rule states its Statement, Why and Verification', () => {
  const sections = content.split(/^## /m).filter((section) => /^Rule \d+ — /.test(section));
  expect(sections).toHaveLength(4);
  for (const section of sections) {
    const heading = section.split('\n')[0];
    for (const label of ['**Statement**:', '**Why**:', '**Verification**:']) {
      expect(section.includes(label), `"${heading}" is missing ${label}`).toBe(true);
    }
  }
});
