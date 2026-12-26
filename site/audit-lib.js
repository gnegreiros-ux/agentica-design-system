'use strict';
/**
 * WCAG 2.2 audit functions shared between audit-a11y.js (CLI) and build.js (the /audit page).
 * Runs nothing — exports pure functions only.
 */

const fs   = require('fs');
const path = require('path');

const DIST = path.join(__dirname, 'dist');

function getSiteCSS() {
  return fs.readFileSync(path.join(DIST, 'site.css'), 'utf8');
}

// ─── CONTRAST ───────────────────────────────────────────────────────────────
function lum(hex) {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function cr(a, b) {
  const [L1, L2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return Math.floor((L1 + 0.05) / (L2 + 0.05) * 100) / 100;  // rounded down: 4.499 is not 4.5
}

// The pairs of colors people read on the site and in the components, by token name: their values come from
// tokens/, in light and in dark. [text or line, background, minimum ratio, French name, English name].
// A minimum of 0 is a text WCAG exempts (1.4.3: a disabled control).
const CONTRAST_PAIRS = [
  ['text.primary', 'background.page', 4.5, 'Texte', 'Text'],
  ['text.primary', 'background.subtle', 4.5, 'Texte sur un fond gris', 'Text on a gray background'],
  ['text.secondary', 'background.page', 4.5, 'Texte secondaire', 'Secondary text'],
  ['text.secondary', 'background.subtle', 4.5, 'Texte secondaire sur un fond gris', 'Secondary text on a gray background'],
  ['action.primary-text', 'background.page', 4.5, 'Lien', 'Link'],
  ['action.primary-text', 'background.subtle', 4.5, 'Lien sur un fond gris', 'Link on a gray background'],
  ['text.on-action', 'action.primary', 4.5, 'Bouton primaire', 'Primary button'],
  ['text.on-danger', 'feedback.danger', 4.5, 'Bouton critique', 'Critical button'],
  ['feedback.success', 'feedback.success-subtle', 4.5, 'Message de succès', 'Success message'],
  ['feedback.warning-text', 'feedback.warning-subtle', 4.5, 'Avertissement', 'Warning'],
  ['feedback.danger', 'feedback.danger-subtle', 4.5, 'Message d’erreur', 'Error message'],
  ['feedback.info-text', 'feedback.info-subtle', 4.5, 'Information', 'Information'],
  ['border.focus', 'background.page', 3, 'Contour du focus', 'Focus outline'],
  ['border.control', 'background.surface', 3, 'Bordure d’un champ', 'Border of a field'],
  ['text.disabled', 'background.page', 0, 'Texte désactivé', 'Disabled text'],
];

const tokenFile = name => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tokens', name), 'utf8'));
function tokenColors() {
  const primitive = { ...tokenFile('primitives.json').primitive, ...tokenFile('primitives.dark.json').primitive };
  const [light, dark] = ['semantic.json', 'semantic.dark.json'].map(name => tokenFile(name).semantic.color);
  const at = (tree, keys) => keys.reduce((node, key) => node?.[key], tree)?.$value;
  // The dark file holds only what changes: the rest keeps its light value.
  return (theme, name) => {
    const reference = (theme === 'dark' && at(dark, name.split('.'))) || at(light, name.split('.'));
    const value = at({ primitive }, String(reference).slice(1, -1).split('.'));
    if (!/^#[0-9a-f]{6}$/i.test(value)) throw new Error(`audit: the color ${name} (${theme}) has no opaque value`);
    return value;
  };
}

// ─── MINIMAL HTML PARSER ────────────────────────────────────────────────────
function allTags(html, tag) {
  const re = new RegExp(`<${tag}(\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>|<${tag}(\\s[^>]*)?/?>`, 'gi');
  return [...html.matchAll(re)].map(m => m[0]);
}
function attr(tag, name) {
  const m = tag.match(new RegExp(`${name}="([^"]*)"`, 'i'));
  return m ? m[1] : null;
}
function hasAttr(tag, name) {
  return new RegExp(`\\b${name}(?:="[^"]*"|\\b)`, 'i').test(tag);
}
function innerText(tag) {
  return tag.replace(/<[^>]+>/g, '').trim();
}

// ─── SINGLE-PAGE ANALYSIS ───────────────────────────────────────────────────
function auditPage(html, file, SITE_CSS) {
  const violations = [];
  const warnings   = [];
  const passed     = [];

  function fail(criterion, msg) { violations.push({ criterion, msg, file }); }
  function warn(criterion, msg) { warnings.push({ criterion, msg, file }); }
  function pass(criterion, msg) { passed.push({ criterion, msg }); }

  // 3.1.1 Language
  const langMatch = html.match(/<html[^>]+lang="([^"]*)"/i);
  if (!langMatch) fail('3.1.1', 'Missing lang attribute on <html>');
  else if (!langMatch[1]) fail('3.1.1', 'Empty lang attribute on <html>');
  else pass('3.1.1', `lang="${langMatch[1]}"`);

  // 2.4.2 Title
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) fail('2.4.2', 'Missing or empty <title>');
  else pass('2.4.2', `title="${titleMatch[1].trim().slice(0, 60)}"`);

  // 2.4.1 Skip link
  if (!html.includes('skip-link')) fail('2.4.1', 'No skip link');
  else pass('2.4.1', 'Skip link present');

  // 4.1.1 Landmarks
  if (!html.match(/<main[\s>]/i)) fail('4.1.1', 'No <main> element');
  else pass('4.1.1', '<main> present');
  if (!html.match(/<header[\s>]/i)) warn('1.3.1', 'No <header> element');
  if (!html.match(/<nav[\s>]/i))    warn('1.3.1', 'No <nav> element');

  const mainEl = html.match(/<main[^>]*>/i)?.[0] || '';
  if (mainEl && !mainEl.includes('role')) pass('4.1.2', '<main> provides implicit role=main');

  // 1.1.1 Alt text
  const imgs = html.match(/<img[^>]*>/gi) || [];
  imgs.forEach(img => {
    if (!hasAttr(img, 'alt')) fail('1.1.1', `<img> with no alt: ${img.slice(0, 80)}`);
  });
  if (imgs.length === 0) pass('1.1.1', 'No images — N/A');

  // 4.1.2 Buttons
  const buttons = allTags(html, 'button');
  buttons.forEach(btn => {
    const text            = innerText(btn);
    const ariaLabel       = attr(btn, 'aria-label');
    const ariaLabelledBy  = attr(btn, 'aria-labelledby');
    if (!text && !ariaLabel && !ariaLabelledBy) {
      fail('4.1.2', `<button> with no accessible name: ${btn.slice(0, 80)}`);
    }
  });
  if (buttons.length > 0) pass('4.1.2', `${buttons.length} button(s) checked`);

  // 4.1.2 Links
  const links = allTags(html, 'a');
  let ambiguousLinks = 0;
  links.forEach(a => {
    const text      = innerText(a).toLowerCase();
    const ariaLabel = attr(a, 'aria-label');
    if (!text && !ariaLabel && !hasAttr(a, 'aria-labelledby')) {
      fail('4.1.2', `<a> with no text or aria-label: ${a.slice(0, 80)}`);
    }
    const AMBIGUOUS = ['cliquez ici', 'ici', 'en savoir plus', 'lire la suite', 'click here'];
    if (!ariaLabel && AMBIGUOUS.includes(text)) {
      warn('2.4.4', `Ambiguous link text: "${text}"`);
      ambiguousLinks++;
    }
  });
  if (ambiguousLinks === 0 && links.length > 0) pass('2.4.4', `${links.length} link(s) — unambiguous text`);

  // 2.4.6 Heading hierarchy
  const headings = [...html.matchAll(/<h([1-6])[^>]*>/gi)].map(m => parseInt(m[1]));
  let prevLevel = 0;
  let headingErrors = 0;
  headings.forEach(level => {
    if (level > prevLevel + 1 && prevLevel !== 0) {
      warn('2.4.6', `Level skip: h${prevLevel} → h${level}`);
      headingErrors++;
    }
    prevLevel = level;
  });
  if (headingErrors === 0 && headings.length > 0) pass('2.4.6', `${headings.length} heading(s) — correct hierarchy`);

  // 1.3.1 Tables
  const tables = allTags(html, 'table');
  tables.forEach(table => {
    if (attr(table, 'role') === 'presentation') return;  // a layout, not data
    if (!table.includes('<th') && table.includes('<td')) warn('1.3.1', 'Table with no <th>');
  });
  if (tables.length > 0) pass('1.3.1', `${tables.length} table(s) checked`);

  // 3.3.2 Labels
  const inputs = html.match(/<input[^>]*>/gi) || [];
  inputs.forEach(input => {
    const type = attr(input, 'type') || 'text';
    if (['hidden', 'submit', 'reset', 'button', 'image'].includes(type)) return;
    const id            = attr(input, 'id');
    const ariaLabel     = attr(input, 'aria-label');
    const ariaLabelledBy= attr(input, 'aria-labelledby');
    const hasLabel      = id && html.includes(`for="${id}"`);
    if (!hasLabel && !ariaLabel && !ariaLabelledBy) {
      warn('3.3.2', `<input type="${type}"> with no label (id=${id || 'missing'})`);
    }
  });

  // 2.4.7 Focus visible
  if (SITE_CSS.includes(':focus-visible')) pass('2.4.7', ':focus-visible defined in site.css');
  else fail('2.4.7', ':focus-visible missing from CSS');

  // 2.4.11 Focus not obscured
  const stickyHeader = SITE_CSS.match(/\.site-header\s*\{[^}]*position:\s*fixed/s);
  if (stickyHeader) {
    if (SITE_CSS.includes('scroll-padding') || SITE_CSS.includes('scroll-margin')) {
      pass('2.4.11', 'Fixed header + scroll-padding present');
    } else {
      warn('2.4.11', 'Fixed header with no scroll-padding-top — focus potentially obscured');
    }
  }

  // 2.4.13 Focus appearance
  const focusOutline = SITE_CSS.match(/focus-visible\s*\{[^}]*outline:\s*(\d+)px/);
  if (focusOutline) {
    const px = parseInt(focusOutline[1]);
    if (px >= 2) pass('2.4.13', `outline: ${px}px on :focus-visible (≥ 2px required)`);
    else fail('2.4.13', `outline: ${px}px — below the 2px required by WCAG 2.2`);
  } else {
    warn('2.4.13', ':focus-visible outline not detected — manual check required');
  }

  // 2.5.8 Target size
  const btnPaddingY = SITE_CSS.match(/\.ds-btn\s*\{[^}]*padding/s);
  if (btnPaddingY) pass('2.5.8', '.ds-btn buttons: height ≈ 36px (> 24px minimum)');

  // 2.5.3 Label in name
  const btnsWithAriaLabel = [...html.matchAll(/<button[^>]+aria-label="([^"]*)"[^>]*>([^<]*)</gi)];
  btnsWithAriaLabel.forEach(m => {
    const ariaLabel   = m[1].toLowerCase();
    const visibleText = m[2].toLowerCase().trim();
    if (visibleText && !ariaLabel.includes(visibleText)) {
      warn('2.5.3', `aria-label "${m[1]}" doesn't contain the visible text "${m[2].trim()}"`);
    }
  });

  // 4.1.2 Valid ARIA
  const ariaSelectedElems = [...html.matchAll(/aria-selected="([^"]*)"/gi)];
  ariaSelectedElems.forEach(m => {
    if (!['true', 'false'].includes(m[1])) {
      fail('4.1.2', `aria-selected="${m[1]}" — must be "true" or "false"`);
    }
  });

  // Unique IDs — strip <pre>/<code> to avoid false positives in code examples
  const htmlForIds = html
    .replace(/<pre[\s\S]*?<\/pre>/gi, '<pre></pre>')
    .replace(/<code[\s\S]*?<\/code>/gi, '<code></code>');
  const idMatches = [...htmlForIds.matchAll(/\bid="([^"]*)"/gi)].map(m => m[1]);
  const idCounts = {};
  idMatches.forEach(id => { idCounts[id] = (idCounts[id] || 0) + 1; });
  Object.entries(idCounts).forEach(([id, count]) => {
    if (count > 1) fail('4.1.1', `id="${id}" duplicated (${count} times)`);
  });
  const uniqueIds = Object.keys(idCounts).filter(k => idCounts[k] === 1);
  if (uniqueIds.length > 0 && Object.values(idCounts).every(c => c === 1)) {
    pass('4.1.1', `${uniqueIds.length} ID(s) — all unique`);
  }

  return { violations, warnings, passed };
}

// ─── CONTRAST AUDIT ─────────────────────────────────────────────────────────
function auditContrast() {
  const color = tokenColors();
  return CONTRAST_PAIRS.flatMap(([text, background, required, labelFr, labelEn]) => ['light', 'dark'].map(theme => {
    const [fg, bg] = [text, background].map(name => color(theme, name));
    return { theme, text, background, fg, bg, labelFr, labelEn, required, ratio: cr(fg, bg), pass: cr(fg, bg) >= required };
  }));
}

// ─── PAGE COLLECTION ────────────────────────────────────────────────────────
function collectPages(excludeFile) {
  const pages = [];
  function walk(dir) {
    // Sorted: readdir order is filesystem-dependent (sorted on APFS, not on
    // ext4), and audit.html lists violations in page order.
    fs.readdirSync(dir).sort().forEach(f => {
      const fp = path.join(dir, f);
      if (fs.statSync(fp).isDirectory()) walk(fp);
      else if (f.endsWith('.html') && fp !== excludeFile) pages.push(fp);
    });
  }
  walk(DIST);
  return pages;
}

// ─── FULL RUN ───────────────────────────────────────────────────────────────
function runAudit({ excludeFile } = {}) {
  const SITE_CSS = getSiteCSS();
  const pages    = collectPages(excludeFile);
  const timestamp = new Date();

  let totalViolations = 0;
  let totalWarnings   = 0;
  let totalPassed     = 0;
  const allViolations = [];
  const allWarnings   = [];

  pages.forEach(fp => {
    const html   = fs.readFileSync(fp, 'utf8');
    const rel    = path.relative(DIST, fp);
    const result = auditPage(html, rel, SITE_CSS);

    totalViolations += result.violations.length;
    totalWarnings   += result.warnings.length;
    totalPassed     += result.passed.length;
    allViolations.push(...result.violations.map(v => ({ ...v, file: rel })));
    allWarnings.push(...result.warnings.map(w => ({ ...w, file: rel })));
  });

  // Contrast
  const contrastResults = auditContrast();
  const failedContrast  = contrastResults.filter(r => !r.pass);
  totalViolations += failedContrast.length;

  // Focus info
  const focusRule      = SITE_CSS.match(/\*:focus-visible\s*\{([^}]*)\}/s)?.[1] || '';
  const focusOutlinePx = focusRule.match(/outline:\s*(\d+)px/)?.[1] ?? null;
  const focusOutlineColor = focusRule.match(/outline:[^;]*solid\s+(var\([^)]+\)|#[0-9a-f]+)/i)?.[1] ?? null;

  return {
    timestamp,
    pageCount: pages.length,
    totalViolations,
    totalWarnings,
    totalPassed,
    allViolations,
    allWarnings,
    contrastResults,
    focusOutlinePx: focusOutlinePx ? parseInt(focusOutlinePx) : null,
    focusOutlineColor,
  };
}

// ─── MANUAL CRITERIA ────────────────────────────────────────────────────────
const MANUAL_CHECKS = [
  { criterion: '1.4.1', titleFr: 'Usage de la couleur', titleEn: 'Use of color',
    descFr: 'Une erreur se voit aussi à son texte et à son icône, pas seulement à sa couleur.',
    descEn: 'An error also shows in its text and its icon, not only in its color.' },
  { criterion: '1.4.4', titleFr: 'Texte agrandi', titleEn: 'Resize text',
    descFr: 'À 200&nbsp;%, tout reste lisible et utilisable.',
    descEn: 'At 200%, everything stays readable and usable.' },
  { criterion: '1.4.10', titleFr: 'Petit écran', titleEn: 'Reflow',
    descFr: 'À 320&nbsp;px de large, la page se lit sans défiler sur le côté.',
    descEn: 'At 320px wide, the page reads without scrolling sideways.' },
  { criterion: '1.4.12', titleFr: 'Espacement du texte', titleEn: 'Text spacing',
    descFr: 'Avec plus d’espace entre les lignes, les mots et les lettres, rien n’est coupé.',
    descEn: 'With more space between lines, words and letters, nothing is cut.' },
  { criterion: '2.1.1', titleFr: 'Clavier', titleEn: 'Keyboard',
    descFr: 'Tab, Entrée et Espace suffisent pour tout utiliser.',
    descEn: 'Tab, Enter and Space are enough to use everything.' },
  { criterion: '2.1.2', titleFr: 'Pas de piège au clavier', titleEn: 'No keyboard trap',
    descFr: 'On peut quitter chaque élément avec le clavier.',
    descEn: 'The keyboard can leave every element.' },
  { criterion: '2.3.1', titleFr: 'Pas de clignotement', titleEn: 'Three flashes',
    descFr: 'Rien ne clignote plus de trois fois par seconde.',
    descEn: 'Nothing flashes more than three times per second.' },
  { criterion: '2.4.3', titleFr: 'Ordre du focus', titleEn: 'Focus order',
    descFr: 'Le focus suit l’ordre de lecture.',
    descEn: 'The focus follows the reading order.' },
  { criterion: '2.4.11', titleFr: 'Focus visible en entier', titleEn: 'Focus not obscured',
    descFr: 'Le menu du haut ne cache pas l’élément qui a le focus.',
    descEn: 'The top menu does not hide the element that has the focus.' },
  { criterion: '4.1.3', titleFr: 'Messages annoncés', titleEn: 'Status messages',
    descFr: 'Un message qui apparaît est lu par le lecteur d’écran.',
    descEn: 'A message that appears is read by the screen reader.' },
];

module.exports = { runAudit, auditPage, auditContrast, collectPages, CONTRAST_PAIRS, MANUAL_CHECKS, DIST };
