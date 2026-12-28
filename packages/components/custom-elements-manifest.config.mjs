// Configuration of @custom-elements-manifest/analyzer for this package (picked up from the
// working directory by `cem analyze`; see build-metadata.mjs).

// 1. A `@type {...}` in the JSDoc of a `static properties` entry replaces the type inferred
//    from Lit's `type: Array` (which the analyzer reports as the bare word "array").
function jsdocTypePlugin() {
  const overrides = new Map(); // "ClassName.property" -> type text
  return {
    name: 'agtc-jsdoc-property-types',
    analyzePhase({ ts, node }) {
      if (!ts.isClassDeclaration(node) || !node.name) return;
      for (const member of node.members) {
        if (!ts.isPropertyDeclaration(member) || member.name?.getText() !== 'properties') continue;
        if (!member.initializer || !ts.isObjectLiteralExpression(member.initializer)) continue;
        for (const prop of member.initializer.properties) {
          const tag = ts.getJSDocTags(prop).find((t) => t.tagName.text === 'type');
          const text = tag?.typeExpression?.type?.getText();
          if (text) overrides.set(`${node.name.text}.${prop.name.getText()}`, text.replace(/\s+/g, ' '));
        }
      }
    },
    packageLinkPhase({ customElementsManifest }) {
      for (const mod of customElementsManifest.modules ?? []) {
        for (const decl of mod.declarations ?? []) {
          for (const list of [decl.members, decl.attributes]) {
            for (const item of list ?? []) {
              const text = overrides.get(`${decl.name}.${item.fieldName ?? item.name}`);
              if (text) item.type = { text };
            }
          }
        }
      }
    },
  };
}

// 2. Internal state (`_foo` fields and methods) is not part of the public API: keep it out of
//    the manifest so generated wrappers, types and agent tooling never see it.
function dropInternalsPlugin() {
  return {
    name: 'agtc-drop-internals',
    packageLinkPhase({ customElementsManifest }) {
      for (const mod of customElementsManifest.modules ?? []) {
        for (const decl of mod.declarations ?? []) {
          if (decl.members) decl.members = decl.members.filter((m) => !m.name.startsWith('_'));
          // The analyzer also lists them as attributes, so they leak from there too.
          if (decl.attributes) decl.attributes = decl.attributes.filter((a) => !a.name.startsWith('_'));
        }
      }
    },
  };
}

export default {
  globs: ['agtc-*.js'],
  litelement: true,
  outdir: '.',
  plugins: [jsdocTypePlugin(), dropInternalsPlugin()],
};
