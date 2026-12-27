// The data of the Tokens and Color pages: the three levels, their real links, the light and dark values.
// Read from tokens/*.json at every build. A new semantic token needs its text in token-texts.json.
const fs = require('fs');
const path = require('path');
const { keepTogether } = require('../shared/helpers.js');

// Families, in the order of the page: [names of the token, French, English].
const SEMANTIC = [
  [['color.action'], 'Action', 'Action'], [['color.text'], 'Texte', 'Text'], [['color.background'], 'Fonds', 'Backgrounds'],
  [['color.border'], 'Bordures', 'Borders'], [['color.feedback'], 'Messages', 'Feedback'], [['color.brand'], 'Marque', 'Brand'],
  [['color.icon'], 'Couleur des icônes', 'Icon color'], [['color.illustration'], 'Illustrations', 'Illustrations'], [['color'], 'Couleurs d’appoint', 'Supporting colors'],
  [['space'], 'Espacement', 'Spacing'], [['typography.letter-spacing'], 'Espace entre les lettres', 'Letter spacing'], [['typography', 'fontWeight'], 'Typographie', 'Typography'],
  [['size', 'layout'], 'Largeurs', 'Widths'], [['radius'], 'Arrondis', 'Radii'], [['shadow'], 'Ombres', 'Shadows'],
  [['icon'], 'Taille des icônes', 'Icon size'], [['marketing'], 'Pages marketing', 'Marketing pages'],
];
const PRIMITIVE = {
  space: ['Espacement', 'Spacing'], fontSize: ['Taille du texte', 'Font size'], fontWeight: ['Graisse', 'Font weight'], lineHeight: ['Interligne', 'Line height'],
  letterSpacing: ['Espace entre les lettres', 'Letter spacing'], radius: ['Arrondi', 'Radius'], width: ['Largeur', 'Width'], fontFamily: ['Police', 'Typeface'],
  iconSize: ['Taille d’icône', 'Icon size'], strokeWidth: ['Épaisseur de trait', 'Stroke width'], density: ['Densité', 'Density'],
};
const HUE = { neutral: ['Blanc pur', 'Pure white'], white: ['Blanc transparent', 'Transparent white'], black: ['Noir transparent', 'Transparent black'], brand: ['Logo', 'Logo'] };
const capital = text => text[0].toUpperCase() + text.slice(1);

// Every token of a file, by its full name.
function walk(node, name = [], out = {}) {
  if ('$value' in node) out[name.join('.')] = node;
  else for (const [key, child] of Object.entries(node)) if (!key.startsWith('$') && key !== '_readme' && child && typeof child === 'object') walk(child, [...name, key], out);
  return out;
}

function tokenData({ primitives, semantic, dark, component, componentNames }) {
  const texts = JSON.parse(keepTogether(fs.readFileSync(path.join(__dirname, 'token-texts.json'), 'utf8')));
  const levels = { c: walk({ component }), s: walk(semantic), p: walk(primitives) };
  const darkTokens = walk(dark);
  const all = { ...levels.p, ...levels.s, ...levels.c };
  const full = ref => ref in all ? ref : `component.${ref}`;
  const refs = token => [...new Set([...JSON.stringify(token.$value).matchAll(/\{([\w.-]+)\}/g)].map(([, ref]) => full(ref)))];

  const shorten = length => /^0(px)?$/.test(length) ? '0' : length;
  function value(name, isDark) {
    const v = ((isDark && darkTokens[name]) || all[name]).$value;
    const read = part => String(part).replace(/\{([\w.-]+)\}/g, (_, ref) => value(full(ref), isDark));
    if (typeof v === 'object') {
      const [x, y, blur, spread] = [v.offsetX, v.offsetY, v.blur, v.spread].map(part => shorten(read(part)));
      return [x, y, blur, ...(spread === '0' ? [] : [spread]), read(v.color)].join(' ');
    }
    return read(v);
  }

  const families = new Map();
  const family = (level, name) => {
    const [, ...parts] = name.split('.'), rest = parts.join('.');
    if (level === 'c') return componentNames[parts[0]] || [capital(parts[0]), capital(parts[0])];
    if (level === 's') return SEMANTIC.find(([starts]) => starts.some(start => rest.startsWith(`${start}.`))).slice(1);
    if (parts[0] === 'color-dark') return [`${capital(parts[1])}, thème sombre`, `${capital(parts[1])}, dark theme`];
    return parts[0] === 'color' ? HUE[parts[1]] || [capital(parts[1]), capital(parts[1])] : PRIMITIVE[parts[0]];
  };
  const missing = Object.keys(levels.s).map(name => name.slice(9)).filter(name => texts[name]?.length !== 2);
  if (missing.length) throw new Error(`site/docs/token-texts.json: say what these tokens are for, in French and in English: ${missing.join(', ')}`);

  // Sorted by family, then in the order of the file.
  const order = Object.entries(levels).flatMap(([level, tokens]) => {
    const names = Object.keys(tokens);
    const rank = level === 's' ? SEMANTIC.map(([, fr]) => fr) : [...new Set(names.map(name => family(level, name)[0]))];
    return names.map(name => ({ level, name, family: family(level, name) })).sort((a, b) => rank.indexOf(a.family[0]) - rank.indexOf(b.family[0]));
  });
  const index = new Map(order.map(({ name }, i) => [name, i]));
  const tokens = order.map(({ level, name, family: [fr, en] }) => {
    const key = `${level}|${fr}|${en}`, token = all[name];
    if (!families.has(key)) families.set(key, families.size);
    const light = value(name), night = value(name, true);
    const from = refs(token).map(ref => index.get(ref));
    const reason = JSON.stringify(token.$extensions || '').match(/ADR-(\d{3})/);
    return {
      l: level, n: name.slice(name.indexOf('.') + 1), f: families.get(key), v: light,
      ...(level !== 'p' && night !== light && { d: night }),
      ...(from.length && { r: from }),
      ...(level === 's' && darkTokens[name] && { k: refs(darkTokens[name]).map(ref => index.get(ref)) }),
      ...(level === 's' && { t: texts[name.slice(9)] }),
      ...(reason && { q: reason[1] }),
    };
  });
  return { families: [...families.keys()].map(key => key.split('|')), tokens };
}

module.exports = { tokenData };
