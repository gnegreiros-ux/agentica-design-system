// Generates, next to the copied component files, what tooling needs to understand them:
//   custom-elements.json  the Custom Elements Manifest (analyzer output, schema 2.1)
//   agtc-*.d.ts, index.d.ts  TypeScript declarations derived from that manifest
//
// The manifest is derived from the component source and its JSDoc (@summary, @slot, @fires,
// @csspart and a JSDoc comment on each `static properties` entry), so it is generated at
// publish time and never committed. It is the one manifest of the repository (EXEC-019):
// Storybook can load it through `setCustomElementsManifest` instead of analysing the
// components a second time.
//
// The declarations come from the manifest rather than from `tsc` over the JavaScript, because
// the components declare their API in `static properties`, which `tsc` does not read.

import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..', '..');
const OUT = __dirname;
const CEM_BIN = path.join(ROOT, 'node_modules', '@custom-elements-manifest', 'analyzer', 'cem.js');

export function buildMetadata() {
  // Run from the package directory so manifest paths are package-relative ("agtc-badge.js").
  // The analyzer also tries to write `customElements` into package.json; that field is
  // maintained by hand (and read-only here), so its harmless warning is silenced.
  execFileSync(
    process.execPath,
    [CEM_BIN, 'analyze', '--globs', 'agtc-*.js', '--litelement', '--outdir', '.'],
    { cwd: OUT, stdio: 'pipe' },
  );

  const manifest = JSON.parse(fs.readFileSync(path.join(OUT, 'custom-elements.json'), 'utf8'));
  const tags = [];

  for (const mod of manifest.modules) {
    const decl = (mod.declarations || []).find((d) => d.kind === 'class' && d.tagName);
    if (!decl) continue;
    const base = path.basename(mod.path, '.js');
    fs.writeFileSync(path.join(OUT, `${base}.d.ts`), declarationFor(decl));
    tags.push(base);
  }

  tags.sort();
  fs.writeFileSync(
    path.join(OUT, 'index.d.ts'),
    `// Barrel: importing the package registers every agtc-* element (side effects only).\n${tags.map((t) => `import './${t}.js';`).join('\n')}\n`,
  );
  return tags.length;
}

function declarationFor(decl) {
  const events = (decl.events || []).filter((e) => e.type?.text);
  const lines = [];
  lines.push(`import { LitElement } from 'lit';`, '');

  if (events.length) {
    lines.push(`export interface ${decl.name}EventMap {`);
    for (const e of events) lines.push(`  '${e.name}': ${e.type.text};`);
    lines.push('}', '');
  }

  // The component classes are not exported by the JavaScript modules (importing a file only
  // registers its element), so the declarations must not export them either: they are
  // reached through `HTMLElementTagNameMap`, `querySelector<'agtc-input'>()` and friends.
  const doc = decl.description || decl.summary;
  if (doc) lines.push(jsdoc(doc, ''));
  lines.push(`declare class ${decl.name} extends LitElement {`);

  const fields = (decl.members || []).filter((m) => m.kind === 'field' && m.privacy !== 'private' && m.privacy !== 'protected' && !m.name.startsWith('_') && !m.static);
  for (const f of fields) {
    const type = f.type?.text || 'unknown';
    const optional = f.default === undefined && !/undefined/.test(type);
    if (f.description) lines.push(jsdoc(f.description, '  '));
    lines.push(`  ${f.name}${optional ? '?' : ''}: ${type};`);
  }

  if (events.length) {
    const map = `${decl.name}EventMap`;
    for (const [add, opts] of [['addEventListener', 'boolean | AddEventListenerOptions'], ['removeEventListener', 'boolean | EventListenerOptions']]) {
      lines.push(
        `  ${add}<K extends keyof ${map}>(type: K, listener: (this: ${decl.name}, ev: ${map}[K]) => unknown, options?: ${opts}): void;`,
        `  ${add}(type: string, listener: EventListenerOrEventListenerObject, options?: ${opts}): void;`,
      );
    }
  }
  lines.push('}', '');

  lines.push(`declare global {`, `  interface HTMLElementTagNameMap {`, `    '${decl.tagName}': ${decl.name};`, `  }`, `}`, '', 'export {};', '');
  return lines.join('\n');
}

function jsdoc(text, indent) {
  const body = text.split('\n').map((l) => `${indent} * ${l}`.trimEnd());
  return [`${indent}/**`, ...body, `${indent} */`].join('\n');
}
