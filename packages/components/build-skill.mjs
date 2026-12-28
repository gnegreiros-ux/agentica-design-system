// Generates the agent skill shipped in the package, from the Custom Elements Manifest:
//   SKILL.md              hand-written guidance (skill-src/SKILL.md) plus a generated catalogue
//   references/<tag>.md   one reference per element: attributes, events, slots and CSS parts
//
// Only the editorial text lives in skill-src/. Everything that describes a component's API is
// read from custom-elements.json, so it cannot diverge from the code (EXEC-020). Building fails
// if an element of the manifest has no category in skill-src/categories.json.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = __dirname;
const SRC = path.join(__dirname, 'skill-src');

const cell = (text) =>
  String(text ?? '')
    .replace(/\s*\n\s*/g, ' ')
    .replace(/\|/g, '\\|')
    .trim();
const firstSentence = (text) => {
  const t = cell(text);
  const m = t.match(/^.*?[.!?](?=\s|$)/);
  return m ? m[0] : t;
};
const code = (text) => (text ? `\`${cell(text)}\`` : '');

function elementsOf(manifest) {
  const list = [];
  for (const mod of manifest.modules) {
    const decl = (mod.declarations || []).find((d) => d.kind === 'class' && d.tagName);
    if (decl) list.push(decl);
  }
  return list.sort((a, b) => a.tagName.localeCompare(b.tagName));
}

function table(headers, rows) {
  return [
    `| ${headers.join(' | ')} |`,
    `|${headers.map(() => '---').join('|')}|`,
    ...rows.map((r) => `| ${r.join(' | ')} |`),
  ].join('\n');
}

function referenceFor(decl) {
  const out = [`# ${decl.tagName}`, '', cell(decl.description || decl.summary), ''];
  out.push(`Import: \`import '@agentica-ds/components/${decl.tagName}';\``, '');

  const attributes = decl.attributes || [];
  if (attributes.length) {
    out.push('## Attributes', '');
    out.push(
      table(
        ['Attribute', 'Property', 'Type', 'Default', 'Description'],
        attributes.map((a) => [
          code(a.name),
          code(a.fieldName && a.fieldName !== a.name ? a.fieldName : ''),
          code(a.type?.text),
          code(a.default),
          cell(a.description),
        ]),
      ),
      '',
    );
  }

  const events = decl.events || [];
  if (events.length) {
    out.push('## Events', '');
    out.push(
      table(
        ['Event', 'Type', 'Description'],
        events.map((e) => [code(e.name), code(e.type?.text), cell(e.description)]),
      ),
      '',
    );
  }

  const slots = decl.slots || [];
  if (slots.length) {
    out.push('## Slots', '');
    out.push(
      table(
        ['Slot', 'Description'],
        slots.map((s) => [s.name ? code(s.name) : '(default)', cell(s.description)]),
      ),
      '',
    );
  }

  const parts = decl.cssParts || [];
  if (parts.length) {
    out.push('## CSS parts', '');
    out.push(table(['Part', 'Description'], parts.map((p) => [code(p.name), cell(p.description)])), '');
  }

  return out.join('\n');
}

export function buildSkill() {
  const manifest = JSON.parse(fs.readFileSync(path.join(OUT, 'custom-elements.json'), 'utf8'));
  const elements = elementsOf(manifest);
  const byTag = new Map(elements.map((d) => [d.tagName, d]));
  const categories = JSON.parse(fs.readFileSync(path.join(SRC, 'categories.json'), 'utf8'));

  const categorised = new Set(Object.values(categories).flat());
  const missing = elements.map((d) => d.tagName).filter((t) => !categorised.has(t));
  if (missing.length) {
    throw new Error(`skill-src/categories.json has no category for: ${missing.join(', ')}`);
  }
  const unknown = [...categorised].filter((t) => !byTag.has(t));
  if (unknown.length) {
    throw new Error(`skill-src/categories.json lists elements missing from the manifest: ${unknown.join(', ')}`);
  }

  const refDir = path.join(OUT, 'references');
  fs.rmSync(refDir, { recursive: true, force: true });
  fs.mkdirSync(refDir);
  for (const decl of elements) {
    fs.writeFileSync(path.join(refDir, `${decl.tagName}.md`), referenceFor(decl));
  }

  const catalogue = Object.entries(categories)
    .map(([name, tags]) => {
      const rows = tags.map((t) => {
        const d = byTag.get(t);
        return `- \`${t}\`: ${firstSentence(d.description)} ([reference](references/${t}.md))`;
      });
      return [`### ${name}`, '', ...rows].join('\n');
    })
    .join('\n\n');

  const referenceList = elements.map((d) => `- [${d.tagName}](references/${d.tagName}.md)`).join('\n');

  const template = fs.readFileSync(path.join(SRC, 'SKILL.md'), 'utf8');
  fs.writeFileSync(
    path.join(OUT, 'SKILL.md'),
    template.replace('{{CATALOGUE}}', catalogue).replace('{{REFERENCES}}', referenceList),
  );
  return elements.length;
}
