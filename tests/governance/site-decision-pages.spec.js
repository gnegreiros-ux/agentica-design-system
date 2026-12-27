// The decision pages come from site/docs/markdown.js, a small Markdown reader with no
// dependency. The first one knew no numbered list ("1. … 2. …" ran together in one
// paragraph), closed a list item at the end of its first line (the wrapped text became a
// paragraph below the list) and dropped empty table cells, which moved the headers one
// column to the left. 106 of the 116 pages were affected. An active decision is never edited
// to suit the reader, so the reader has to follow the decisions.
//
// Reads the Markdown of every decision on its own, then looks for the same lists and tables
// in the built page. The page puts the sections in one common order, so the order of the
// decision is not checked. Run `node site/build.js` first (the PR gate does).

import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const ITEM = /^\s*(?:[-*]|\d+\.) +(.*)$/;

// First and last letters of an item: enough to see it cut, whatever its inline markup.
const ends = text => {
  const letters = text.replace(/<!--[\s\S]*?-->|&\w+;/g, '').replace(/\]\([^)]+\)/g, ']').replace(/[^\p{L}\p{N}]/gu, '');
  return `${letters.slice(0, 12)}…${letters.slice(-12)}`;
};

function readMarkdown(markdown) {
  const items = [];
  const tables = [];
  let item = null;
  let table = null;
  let fenced = false;
  for (const line of markdown.replace(/<!--[\s\S]*?-->/g, '').split('\n')) {
    if (/^\s*```/.test(line)) fenced = !fenced;
    if (fenced || /^\s*```/.test(line)) { item = table = null; continue; }
    if (/^\s*\|/.test(line)) {
      if (!table) tables.push(table = { header: line, rows: 0 });
      else table.rows++;
      item = null;
      continue;
    }
    table = null;
    const start = line.match(ITEM);
    if (start) items.push(item = { ordered: /^\s*\d/.test(line), text: start[1] });
    else if (item && /^\s+\S/.test(line)) item.text += ` ${line.trim()}`;
    else item = null; // a blank line ends the first paragraph of the item
  }
  // The line under the header (|---|---|) is not a row.
  return { items, tables: tables.map(({ header, rows }) => ({ header, rows: rows - 1 })) };
}

// The text of a page in one language: each section holds one block per language.
function prose(html, language) {
  return html.split('<div class="prose ').slice(1)
    .map(block => block.slice(0, block.indexOf('</section>') >>> 0))
    .filter(block => !language || block.startsWith(`lang-${language}"`)).join('');
}

const decisions = readdirSync(join(ROOT, 'decisions')).filter(name => /^ADR-\d+.*\.md$/.test(name)).flatMap(file => {
  const slug = file.match(/^ADR-\d+/)[0].toLowerCase();
  const html = readFileSync(join(ROOT, 'site', 'dist', 'decisions', `${slug}.html`), 'utf8');
  const [english, french] = readFileSync(join(ROOT, 'decisions', file), 'utf8').split(/\n<!--\s*FR\s*-->\n/);
  if (!french) return [{ name: slug, html: prose(html), ...readMarkdown(english) }];
  return [
    { name: `${slug} (en)`, html: prose(html, 'en'), ...readMarkdown(english) },
    { name: `${slug} (fr)`, html: prose(html, 'fr'), ...readMarkdown(french) },
  ];
});

// What one list has and the other has not, a repeated entry counting each time.
function missing(from, inside) {
  const left = [...inside];
  return from.filter(entry => { const at = left.indexOf(entry); if (at >= 0) left.splice(at, 1); return at < 0; });
}

test('every list item of a decision is one item on its page, with its wrapped lines', () => {
  const expected = decisions.flatMap(({ items }) => items);
  expect(expected.filter(({ ordered }) => ordered).length, 'no numbered list found in decisions/').toBeGreaterThan(0);

  const wrong = decisions.flatMap(({ name, html, items }) => {
    const shown = [...html.matchAll(/<li>([\s\S]*?)(?=<\/?(?:p|ul|ol|li|table|div|pre)\b)/g)].map(([, text]) => ends(text.replace(/<[^>]+>/g, '')));
    const written = items.map(({ text }) => ends(text));
    return [
      ...missing(written, shown).map(text => `${name}: "${text}" is cut or missing on the page`),
      ...missing(shown, written).map(text => `${name}: the page says "${text}", the decision does not`),
    ];
  });
  expect(wrong, 'fix list() in site/docs/markdown.js, not the decision').toEqual([]);
});

test('the numbered lists of a decision are numbered lists on its page', () => {
  const wrong = decisions.flatMap(({ name, html, items }) => {
    const parents = [];
    let ordered = 0;
    for (const [tag] of html.matchAll(/<\/?(?:ol|ul)\b|<li>/g)) {
      if (tag === '<li>') ordered += parents.at(-1) === '<ol' ? 1 : 0;
      else if (tag.startsWith('</')) parents.pop();
      else parents.push(tag);
    }
    const expected = items.filter(item => item.ordered).length;
    return ordered === expected ? [] : `${name}: ${expected} numbered items in the decision, ${ordered} on the page`;
  });
  expect(wrong, 'fix list() in site/docs/markdown.js, not the decision').toEqual([]);
});

test('every table of a decision is on its page, with one cell per column', () => {
  const size = (columns, rows, first) => `${columns} columns, ${rows} rows, first header "${first}"`;
  const wrong = decisions.flatMap(({ name, html, tables }) => {
    const shown = [...html.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/g)].map(([, table]) =>
      table.split('<tr>').slice(1).map(row => [...row.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g)].map(([, cell]) => cell.replace(/<[^>]+>/g, ''))));
    const written = tables.map(({ header, rows }) => {
      const names = header.replaceAll('\\|', '').split('|').slice(1, -1);
      return size(names.length, rows, ends(names[0]));
    });
    const built = shown.map(([head, ...body]) => size(head.length, body.length, ends(head[0])));
    return [
      ...missing(written, built).map(table => `${name}: a table is missing or cut (${table})`),
      ...missing(built, written).map(table => `${name}: the page has a table that the decision has not (${table})`),
      ...shown.flatMap(([head, ...body], i) => body.flatMap((row, j) =>
        row.length === head.length ? [] : `${name}, table ${i + 1}, row ${j + 1}: ${head.length} columns, ${row.length} cells`)),
    ];
  });
  expect(wrong, 'fix table() in site/docs/markdown.js, not the decision').toEqual([]);
});

// A * inside a code span (`shadow.*`) used to break the bold text around it.
test('no bold marker is left as text on a decision page', () => {
  const wrong = decisions.flatMap(({ name, html }) =>
    [...html.replace(/<!--[\s\S]*?-->|<(code|pre)\b[\s\S]*?<\/\1>/g, '').matchAll(/\*\*.{0,40}/g)].map(([text]) => `${name}: ${text}`));
  expect(wrong, 'fix inline() in site/docs/markdown.js, not the decision').toEqual([]);
});
