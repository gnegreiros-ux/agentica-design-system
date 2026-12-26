// The decision pages come from parseMd() in site/build.js, a small Markdown reader with no
// dependency. It knew no numbered list ("1. … 2. …" ran together in one paragraph), closed
// a list item at the end of its first line (the wrapped text became a paragraph below the
// list) and dropped empty table cells, which moved the headers one column to the left.
// 106 of the 116 pages were affected. An active decision is never edited to suit the
// reader, so the reader has to follow the decisions.
//
// Reads the Markdown of every decision on its own, then looks for the same lists and tables
// in the built page. Run `node site/build.js` first (the PR gate does).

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
  for (const line of markdown.split('\n')) {
    if (line.startsWith('```')) fenced = !fenced;
    if (fenced || line.startsWith('```')) { item = table = null; continue; }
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

const decisions = readdirSync(join(ROOT, 'decisions')).filter(name => /^ADR-\d+.*\.md$/.test(name)).flatMap(file => {
  const slug = file.match(/^ADR-\d+/)[0].toLowerCase();
  const html = readFileSync(join(ROOT, 'site', 'dist', 'decisions', `${slug}.html`), 'utf8');
  const page = html.slice(html.indexOf('</dl>\n</div>'), html.indexOf('<div style="display:flex;justify-content:space-between'));
  const halves = readFileSync(join(ROOT, 'decisions', file), 'utf8').split(/\n<!--\s*FR\s*-->\n/);
  if (halves.length === 1) return [{ name: slug, html: page, ...readMarkdown(halves[0]) }];
  const french = page.indexOf('<div class="lang-fr">');
  return [
    { name: `${slug} (en)`, html: page.slice(0, french), ...readMarkdown(halves[0]) },
    { name: `${slug} (fr)`, html: page.slice(french), ...readMarkdown(halves[1]) },
  ];
});

test('every list item of a decision is one item on its page, with its wrapped lines', () => {
  const expected = decisions.flatMap(({ items }) => items);
  expect(expected.filter(({ ordered }) => ordered).length, 'no numbered list found in decisions/').toBeGreaterThan(0);

  const wrong = decisions.flatMap(({ name, html, items }) => {
    const shown = [...html.matchAll(/<li>([\s\S]*?)(?=<\/?(?:p|ul|ol|li|table|div|pre)\b)/g)].map(([, text]) => ends(text.replace(/<\/?(?:strong|code|a)\b[^>]*>/g, '')));
    if (shown.length !== items.length) return `${name}: ${items.length} items in the decision, ${shown.length} on the page`;
    return items.flatMap(({ text }, i) => shown[i] === ends(text) ? [] : `${name}: "${ends(text)}" is cut, the page says "${shown[i]}"`);
  });
  expect(wrong, 'fix parseList() in site/build.js, not the decision').toEqual([]);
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
  expect(wrong, 'fix parseList() in site/build.js, not the decision').toEqual([]);
});

test('every table row of a decision has one cell per column', () => {
  const wrong = decisions.flatMap(({ name, html, tables }) => {
    const shown = [...html.matchAll(/<table>([\s\S]*?)<\/table>/g)].map(([, table]) =>
      table.split('<tr>').slice(1).map(row => [...row.matchAll(/<t[hd]>([\s\S]*?)<\/t[hd]>/g)].map(([, cell]) => cell)));
    if (shown.length !== tables.length) return `${name}: ${tables.length} tables in the decision, ${shown.length} on the page`;
    return tables.flatMap(({ header, rows }, i) => {
      const [head, ...body] = shown[i];
      const columns = header.replaceAll('\\|', '').split('|').length - 2;
      const label = `${name}, table ${i + 1}`;
      if (body.length !== rows) return `${label}: ${rows} rows in the decision, ${body.length} on the page`;
      if (/^\s*\|\s*\|/.test(header) && head[0] !== '') return `${label}: the empty first header is missing`;
      return [head, ...body].flatMap((cells, row) =>
        cells.length === columns ? [] : `${label}, row ${row}: ${columns} columns, ${cells.length} cells`);
    });
  });
  expect(wrong, 'fix tableCells() in site/build.js, not the decision').toEqual([]);
});

// A * inside a code span (`shadow.*`) used to break the bold text around it.
test('no bold marker is left as text on a decision page', () => {
  const wrong = decisions.flatMap(({ name, html }) =>
    [...html.replace(/<!--[\s\S]*?-->|<(code|pre)\b[\s\S]*?<\/\1>/g, '').matchAll(/\*\*.{0,40}/g)].map(([text]) => `${name}: ${text}`));
  expect(wrong, 'fix inl() in site/build.js, not the decision').toEqual([]);
});
