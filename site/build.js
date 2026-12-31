#!/usr/bin/env node
'use strict';

// ─── SETUP ─────────────────────────────────────────────────────────────────
const fs   = require('fs');
const path = require('path');

const ROOT       = path.join(__dirname, '..');
const DIST       = path.join(__dirname, 'dist');
const TOKENS_DIR = path.join(ROOT, 'tokens');
const DEC_DIR    = path.join(ROOT, 'decisions');

const { execSync, execFileSync } = require('child_process');
const crypto = require('crypto');
const { runAudit, MANUAL_CHECKS } = require('./audit-lib');
const { createHelpers, keepTogetherInPage, SOURCES: SHARED_SOURCES } = require('./shared/helpers.js');
const { buildMarketing, PAGES: MARKETING_PAGES, SOURCES: MARKETING_SOURCES } = require('./marketing/pages.js');
const { buildDocs, docsSources } = require('./docs/pages.js');

const ensureDir = (d) => { if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true }); };

// ─── WEB COMPONENTS ─────────────────────────────────────────────────────────
// Bundles each Lit Web Component with its dependencies (esbuild, IIFE).
// The site loads the bundles via <script defer> — no bundler on the site side.
function bundleComponents() {
  // site/node_modules (CI: npm ci in site/) takes priority over root node_modules (dev: transitive via Storybook)
  const esbuildBin = fs.existsSync(path.join(__dirname, 'node_modules', '.bin', 'esbuild'))
    ? path.join(__dirname, 'node_modules', '.bin', 'esbuild')
    : path.join(ROOT, 'node_modules', '.bin', 'esbuild');
  const entry = path.join(ROOT, 'components', 'index.js');
  const out   = path.join(DIST, 'components', 'agtc.js');
  ensureDir(path.dirname(out));
  if (fs.existsSync(entry)) {
    // NODE_PATH: tells esbuild where to look for lit/lucide — site/node_modules first (CI), root/node_modules as fallback (dev)
    const nodePath = [
      path.join(__dirname, 'node_modules'),
      path.join(ROOT, 'node_modules'),
    ].filter(p => fs.existsSync(p)).join(path.delimiter);
    execSync(`"${esbuildBin}" "${entry}" --bundle --format=iife --outfile="${out}" --minify`, {
      cwd: ROOT,
      env: { ...process.env, NODE_PATH: nodePath },
    });
    console.log('  bundled: site/dist/components/agtc.js');
  }
}
// Canonical URL for an .html file in site/dist/, derived from its own path —
// no per-call-site parameter needed. 'index.html' at any depth maps to its
// directory (trailing slash); the dist root's index.html maps to SITE_URL itself.
function canonicalUrlFor(fp) {
  const rel = path.relative(DIST, fp).split(path.sep).join('/');
  if (rel === 'index.html') return SITE_URL;
  if (rel.endsWith('/index.html')) return `${SITE_URL}/${rel.slice(0, -'index.html'.length)}`;
  return `${SITE_URL}/${rel}`;
}
// dateModified is stamped after all pages are written (stampDateModified): the
// content hash behind sitemap lastmod must not depend on the date it decides.
const DATE_MODIFIED_PLACEHOLDER = '"dateModified":"__DATE_MODIFIED__"';
const pendingDatePages = new Set();
const pagesWritten = new Set();
const stampDate = (html, date) => html.split(DATE_MODIFIED_PLACEHOLDER).join(`"dateModified":"${date}"`);
const write = (fp, c) => {
  ensureDir(path.dirname(fp));
  if (fp.endsWith('.html')) { pagesWritten.add(fp); c = keepTogetherInPage(c); }
  if (fp.endsWith('.html') && c.includes('__CANONICAL_URL__')) {
    c = markMenu(c.split('__CANONICAL_URL__').join(canonicalUrlFor(fp)), path.relative(DIST, fp).split(path.sep).join('/'));
  }
  if (fp.endsWith('.html') && c.includes(DATE_MODIFIED_PLACEHOLDER)) pendingDatePages.add(fp);
  fs.writeFileSync(fp, c, 'utf8');
};
const read  = (fp) => { try { return fs.readFileSync(fp, 'utf8'); } catch { return ''; } };
const readJson = (fp) => { try { return JSON.parse(fs.readFileSync(fp, 'utf8')); } catch { return {}; } };

// ─── TEXT ──────────────────────────────────────────────────────────────────
function esc(t) {
  return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
// Plain-text contexts (<title>, og:title, twitter:title) cannot render code spans:
// drop only the backticks and keep their content verbatim (it may hold * _ < >).
function stripCodeSpans(t) {
  return String(t).replace(/`([^`]+)`/g, '$1');
}

// ─── LUCIDE ICONS ─────────────────────────────────────────────────────────
const lucideIcons = require('lucide');
function icon(name, size = 24, color = 'currentColor', strokeWidth = 1.5) {
  const key = name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  const data = lucideIcons[key];
  if (!data) throw new Error(`Icon "${name}" is not in Lucide`);
  const children = data.map(([tag, attrs]) => {
    const a = Object.entries(attrs || {}).map(([k, v]) => `${k}="${v}"`).join(' ');
    return `<${tag} ${a}/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${children}</svg>`;
}

// ─── TOKEN DATA ────────────────────────────────────────────────────────────
const primitives       = readJson(path.join(TOKENS_DIR, 'primitives.json'));
// Radix dark scales: merged in so that {primitive.color-dark.*} references resolve (ADR-114).
primitives.primitive['color-dark'] = readJson(path.join(TOKENS_DIR, 'primitives.dark.json')).primitive['color-dark'];
const semanticData     = readJson(path.join(TOKENS_DIR, 'semantic.json'));
const semanticDarkData = readJson(path.join(TOKENS_DIR, 'semantic.dark.json'));
const componentData    = readJson(path.join(TOKENS_DIR, 'component.json'));

function extractColorScales(prim) {
  const scales = {};
  const colors = prim?.primitive?.color || {};
  for (const [name, steps] of Object.entries(colors)) {
    if (name === '_readme') continue;
    scales[name] = {};
    for (const [step, data] of Object.entries(steps)) {
      if (step === '_readme') continue;
      if (data?.$value) scales[name][step] = { value: data.$value, desc: data.$description || '' };
    }
  }
  return scales;
}

const COLOR_SCALES = extractColorScales(primitives);

// Resolves a {primitive.X.Y} reference against the primitives tree
function resolveRef(ref, data) {
  return ref.split('.').reduce((node, key) => node?.[key], data);
}

// Writes a DTCG shadow object as a CSS box-shadow, like style-dictionary/build.cjs (ADR-120).
const isShadow = val => typeof val === 'object' && val !== null && 'offsetX' in val;
function shadowToCss({ color, offsetX, offsetY, blur, spread }, data) {
  const lengths = [offsetX, offsetY, blur, spread].map(v => resolveValue(v, data)).map(l => (l === '0px' ? '0' : l));
  if (lengths[3] === '0') lengths.pop();
  return [...lengths, resolveValue(color, data)].join(' ');
}

function resolveValue(val, data) {
  if (isShadow(val)) return shadowToCss(val, data);
  if (typeof val !== 'string') return String(val);
  const m = val.match(/^\{(.+)\}$/);
  if (!m) return val;
  const node = resolveRef(m[1], data);
  return node?.['$value'] ?? (typeof node === 'string' ? node : val);
}

// Flattens nested tokens into 'category-subcategory-name' CSS keys; `toValue` converts
// each raw $value into what the CSS declaration holds.
function flattenTokens(obj, toValue, prefix = '') {
  const result = {};
  for (const [key, node] of Object.entries(obj)) {
    if (key.startsWith('$') || key === '_readme') continue;
    const k = prefix ? `${prefix}-${key}` : key;
    if (node && typeof node === 'object' && ('$value' in node || 'value' in node)) {
      result[k] = toValue(node.$value ?? node.value);
    } else if (node && typeof node === 'object') {
      Object.assign(result, flattenTokens(node, toValue, k));
    }
  }
  return result;
}

// SEM is now resolved dynamically from semantic.json + primitives.json
const toResolvedValue = val => resolveValue(val, primitives);
const SEM = flattenTokens(semanticData.semantic, toResolvedValue);
// SEM_DARK: semantic.dark.json (deltas vs. light) cites the Radix dark scales by name
// (ADR-114); flattenTokens resolves them the same way.
const SEM_DARK = flattenTokens(semanticDarkData.semantic, toResolvedValue);

// COMP is generated from component.json, never copied by hand: a token missing here leaves
// the published component without that style on the site, with no error. References stay
// references — {semantic.color.border.control} → var(--agtc-semantic-color-border-control) —
// because dark mode only redefines the semantic tokens.
const toCssReference = val => String(val).replace(/\{([^}]+)\}/g, (_, ref) => `var(--agtc-${ref.split('.').join('-')})`);
const COMP = flattenTokens(componentData, toCssReference);

// Rows of the token tables on the component pages. The page only lists the names: reference
// and value come from component.json, so a table cannot drift from the contract. A literal
// (transparent) has no reference and shows "—". Throws rather than show an empty cell.
const COMP_SOURCE = flattenTokens(componentData, String);
function componentToken(name) {
  const source = COMP_SOURCE[name];
  const ref = source?.match(/^\{semantic\.(.+)\}$/)?.[1];
  const value = ref ? SEM[ref.replaceAll('.', '-')] : source;
  if (!value || value.startsWith('{')) throw new Error(`Token table: no value for "${name}" in tokens/component.json`);
  return { reference: ref ? `semantic.${ref}` : '—', value };
}
function componentTokenRows(names) {
  return names.map(name => {
    const { reference, value } = componentToken(name);
    return `<tr class="token-row"><td><code>--agtc-component-${name}</code></td><td><code>${reference}</code></td><td class="mono-sm">${value}</td></tr>`;
  }).join('');
}

// What the marketing pages say about the tokens is counted here, never typed.
function marketingTokens() {
  const names = data => Object.keys(flattenTokens(data, String)).length;
  const slate = scale => Object.fromEntries(Object.entries(scale.slate).filter(([step]) => /^\d+$/.test(step)).map(([step, token]) => [step, token.$value]));
  return {
    light: SEM,
    dark: { ...SEM, ...SEM_DARK },
    gray: { light: slate(primitives.primitive.color), dark: slate(primitives.primitive['color-dark']) },
    count: { primitive: names(primitives.primitive), semantic: names(semanticData.semantic), component: names(componentData), dark: names(semanticDarkData.semantic) },
    readers: token => Object.keys(COMP_SOURCE).filter(name => COMP_SOURCE[name] === `{${token}}`),
    manualChecks: MANUAL_CHECKS.length,
  };
}

// The checks a change goes through: their pages, their names in the documentation and in the sitemap.
const PIPELINES = require('./docs/pipelines-data.js');

// ─── CSS ───────────────────────────────────────────────────────────────────
function tokensCSS() {
  const lines = [':root {', '  /* ── Primitive colors — Radix UI ── */'];
  for (const [scale, steps] of Object.entries(COLOR_SCALES))
    for (const [step, { value }] of Object.entries(steps))
      lines.push(`  --agtc-primitive-color-${scale}-${step}: ${value};`);
  // Primitive spacing — referenced by some component tokens (badge, card)
  lines.push('\n  /* ── Primitive spacing — 4px grid ── */');
  for (const [step, tok] of Object.entries(primitives.primitive?.space || {}))
    lines.push(`  --agtc-primitive-space-${step}: ${tok.$value};`);
  lines.push('\n  /* ── Semantic tokens — UX intentions ── */');
  for (const [k, v] of Object.entries(SEM)) lines.push(`  --agtc-semantic-${k}: ${v};`);
  lines.push('\n  /* ── Component tokens — UI contracts ── */');
  for (const [k, v] of Object.entries(COMP)) lines.push(`  --agtc-component-${k}: ${v};`);
  lines.push('}');

  // Short names used by the site, then the dark theme
  lines.push(`
/* ── Short names used by the site ── */
:root {
  --agtc-space-1:4px;  --agtc-space-2:8px;  --agtc-space-3:12px; --agtc-space-4:16px;
  --agtc-space-5:24px; --agtc-space-6:32px; --agtc-space-7:48px; --agtc-space-8:64px;
  --agtc-space-9:96px;
  --agtc-header-height:64px;
  /* Dimensions of the site itself */
  --agtc-site-sidebar-width:200px;
  --agtc-font-size-body:1rem;
  --agtc-surface-overlay:rgba(0,0,0,.40);
  /* Letter spacing (ADR-068) */
  --agtc-tracking-tighter:var(--agtc-semantic-typography-letter-spacing-tighter);
  --agtc-tracking-heading:var(--agtc-semantic-typography-letter-spacing-heading);
  --agtc-tracking-wider:var(--agtc-semantic-typography-letter-spacing-wide);
  color-scheme:light;
}
/* ── Dark mode — semantic overrides only (generated from tokens/semantic.dark.json, ADR-085) ── */
:root[data-theme="dark"] {
${Object.entries(SEM_DARK).map(([k, v]) => `  --agtc-semantic-${k}:${v};`).join('\n')}
  color-scheme:dark;
}`);

  return lines.join('\n');
}

function siteCSS() { return `
/* Agentica — site.css: what every page shares. Each voice sets its own type in
   docs.css (documentation) or marketing.css (marketing pages). */
:root{--agtc-font-mono:var(--agtc-semantic-typography-mono-family)}

*,*::before,*::after{box-sizing:border-box}
/* The editorial card sets its padding on itself: the page must not remove it. */
:where(:not(agtc-feature-card)){margin:0;padding:0}
body{
  font-family:var(--agtc-semantic-typography-fontFamily);
  background:var(--agtc-semantic-color-background-page);
  color:var(--agtc-semantic-color-text-primary);
  font-size:var(--agtc-semantic-typography-body-size);
  font-weight:var(--agtc-semantic-typography-body-weight);
  line-height:var(--agtc-semantic-typography-body-line-height);
}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
*:focus-visible{outline:2px solid var(--agtc-semantic-color-border-focus);outline-offset:2px}

/* Links take their look from the tokens of agtc-link (ADR-043). */
a{color:var(--agtc-component-link-default-text)}
a:hover{color:var(--agtc-component-link-default-text-hover);text-decoration-thickness:2px}

/* ── CODE ────────────────────────────────────────────────── */
code{overflow-wrap:anywhere;font-family:var(--agtc-font-mono);font-size:.85em;background:var(--agtc-semantic-color-background-subtle);padding:var(--agtc-semantic-space-component-padding-2xs) 5px;border-radius:var(--agtc-semantic-radius-control);color:var(--agtc-semantic-color-text-primary)}
pre.code-block{background:var(--agtc-component-code-block-default-background);border-radius:var(--agtc-component-code-block-default-radius);padding:var(--agtc-component-code-block-default-padding-y) var(--agtc-component-code-block-default-padding-x);overflow-x:auto;margin:var(--agtc-semantic-space-layout-component) 0;position:relative}
pre.code-block code{background:none;color:var(--agtc-component-code-block-default-text);font-family:var(--agtc-semantic-typography-mono-family);font-size:var(--agtc-component-code-block-default-font-size);padding:0;border-radius:0}
pre.code-block .code-lang{position:absolute;top:12px;left:18px;color:var(--agtc-component-code-block-default-meta-text);font-size:var(--agtc-semantic-typography-detail-size);text-transform:uppercase;letter-spacing:var(--agtc-tracking-wider);font-weight:var(--agtc-semantic-typography-label-weight);font-family:var(--agtc-semantic-typography-mono-family)}
pre.code-block.has-lang{padding-top:38px}
.code-copy{position:absolute;top:10px;right:10px;display:inline-flex;align-items:center;gap:var(--agtc-semantic-space-component-padding-xs);background:var(--agtc-component-code-block-default-copy-background);color:var(--agtc-component-code-block-default-copy-text);border:none;border-radius:var(--agtc-semantic-radius-control);padding:var(--agtc-space-1) 10px;font-size:var(--agtc-semantic-typography-detail-size);font-family:inherit;cursor:pointer;min-height:24px}
@media(hover:hover){.code-copy:hover{background:var(--agtc-component-code-block-default-copy-background-hover)}}
.code-copy:focus-visible{outline:2px solid var(--agtc-component-code-block-default-border-focus);outline-offset:2px}

/* A wide table scrolls on its own: the page never does. */
.table-wrap{overflow-x:auto;outline-offset:2px}.table-wrap:focus-visible{outline:2px solid var(--agtc-semantic-color-border-focus)}

/* ── agtc-table, as a class: the light DOM half of the component (ADR-040) ── */
.agtc-table{
  width:100%;border-collapse:collapse;
  font-size:var(--agtc-component-table-default-font-size);
  color:var(--agtc-component-table-default-cell-text);
}
.agtc-table caption{
  text-align:start;color:var(--agtc-component-table-default-caption-text);
  padding:var(--agtc-component-table-padding-y-compact) var(--agtc-component-table-padding-x);
}
.agtc-table caption.visually-hidden{
  position:absolute;width:1px;height:1px;padding:0;margin:-1px;
  overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;
}
.agtc-table th{
  text-align:start;font-weight:var(--agtc-semantic-typography-label-weight);
  color:var(--agtc-component-table-default-header-text);
  background:var(--agtc-component-table-default-header-background);white-space:nowrap;
}
.agtc-table th,.agtc-table td{
  padding:var(--agtc-component-table-padding-y-compact) var(--agtc-component-table-padding-x);
  border-bottom:1px solid var(--agtc-component-table-default-border);vertical-align:top;
}
.agtc-table th.num,.agtc-table td.num{text-align:end}
.agtc-table tbody tr:last-child td{border-bottom:none}
.agtc-table tbody tr:hover{background:var(--agtc-component-table-default-row-hover)}
.agtc-table.striped tbody tr:nth-child(even){background:var(--agtc-component-table-default-stripe)}
.agtc-table.striped tbody tr:nth-child(even):hover{background:var(--agtc-component-table-default-row-hover)}

/* ── LINKS THAT LOOK LIKE A BUTTON ───────────────────────── */
.cta-btn{
  display:inline-flex;align-items:center;gap:var(--agtc-semantic-space-control-gap,8px);min-height:44px;
  padding:var(--agtc-component-button-primary-padding-y,11px) var(--agtc-component-button-primary-padding-x,24px);
  border:1.5px solid transparent;
  border-radius:var(--agtc-component-button-primary-radius,var(--agtc-semantic-radius-control,8px));
  font-size:var(--agtc-font-size-body,1rem);font-weight:var(--agtc-semantic-fontWeight-bold,700);
  line-height:1.3;text-decoration:none;
  transition:transform .12s ease,border-color .14s ease,background .14s ease,color .14s ease;
}
.cta-btn:hover,.cta-btn:focus-visible{outline:none}
.cta-btn:active{transform:translateY(1px)}
.cta-btn:focus-visible{outline:2px solid var(--agtc-semantic-color-border-focus);outline-offset:2px}
.cta-btn-primary{
  color:var(--agtc-component-button-primary-text);
  border-color:var(--agtc-component-button-primary-background);
  background:var(--agtc-component-button-primary-background);
}
.cta-btn-primary:hover,.cta-btn-primary:focus-visible{
  color:var(--agtc-component-button-primary-text);
  border-color:var(--agtc-component-button-primary-background-hover);
  background:var(--agtc-component-button-primary-background-hover);
}

/* ── CONSENT BAR (site/analytics/README.md) ──────────────────────────────────────────────────
   --consent-bar-height is set by site.js while the bar is open: the page gets that
   much room at the bottom, and focused elements scroll clear of it (WCAG 2.4.11). */
html{scroll-padding-bottom:var(--consent-bar-height,0px)}
body{padding-bottom:var(--consent-bar-height,0px)}
.consent-bar{
  position:fixed;inset:auto 0 0;z-index:150;
  display:flex;flex-wrap:wrap;align-items:center;justify-content:center;
  gap:var(--agtc-semantic-space-component-padding-sm) var(--agtc-semantic-space-component-padding-xl);
  padding:var(--agtc-semantic-space-component-padding-sm) var(--agtc-semantic-space-component-padding-lg);
  background:var(--agtc-semantic-color-background-surface);
  border-top:1px solid var(--agtc-semantic-color-border-default);
  color:var(--agtc-semantic-color-text-primary);
  font-size:var(--agtc-semantic-typography-label-size);
}
.consent-bar p{margin:0;max-width:75ch;line-height:var(--agtc-semantic-typography-label-line-height)}
.consent-bar a{color:var(--agtc-semantic-color-action-primary-text);text-decoration:underline}
.consent-actions{display:flex;flex-wrap:wrap;gap:var(--agtc-semantic-space-control-gap)}
[data-consent-control]{margin-bottom:var(--agtc-semantic-space-layout-component)}
@media print{.consent-bar{display:none}}

/* 0s, not a very short time: every property of every element would then be in transition, and Safari and Firefox read
   the value from before. The side list did not take the focus, the contrast check kept the other theme. */
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{scroll-behavior:auto!important;animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:0s!important;transition-delay:0s!important}
}
`; }

function siteJS() { return `
// VoiceOver on Safari cuts a text at each <wbr> or element. role="text" keeps it whole; it is a
// WebKit role, not a valid ARIA one, so it is added in Safari only and never written in the pages.
window.agtcWhole = element => {
  if (navigator.vendor.startsWith('Apple')) element.setAttribute('role', 'text');
  return element;
};
document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-whole]').forEach(window.agtcWhole));

document.addEventListener('DOMContentLoaded', () => {

  const root = document.documentElement;

  // Drawings and demos that read colors or words listen to this.
  const displayChanged = () => document.dispatchEvent(new Event('displaychange'));

  // ── What just changed, said once ─────────────────────────
  // VoiceOver reads the state of a button when it reaches it, and says nothing when the state changes.
  // Every page has this region from the start; its text goes away, or it would be one more stop in the header.
  const said = document.getElementById('site-status');
  let saidTimer;
  const say = window.agtcSay = ([fr, en]) => {
    clearTimeout(saidTimer);
    said.textContent = root.lang === 'fr' ? fr : en;
    saidTimer = setTimeout(() => { said.textContent = ''; }, 3000);
  };

  // ── Theme ────────────────────────────────────────────────
  // Set in <head> before the first paint; this only changes it (ADR-119).
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const setTheme = theme => {
    root.dataset.theme = theme;
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    displayChanged();
  };
  setTheme(root.dataset.theme);
  themeToggle.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    localStorage.setItem('agtc-theme', root.dataset.theme);
    say(root.dataset.theme === 'dark' ? ['Thème sombre activé', 'Dark theme on'] : ['Thème clair activé', 'Light theme on']);
    window.agtcTrack?.('theme_change');
  });
  // Without a choice, the page keeps following the device.
  window.matchMedia('(prefers-color-scheme:dark)').addEventListener('change', e => {
    if (!localStorage.getItem('agtc-theme')) setTheme(e.matches ? 'dark' : 'light');
  });

  // ── Language toggle ─────────────────────────────────────
  // A component writes its texts in its shadow DOM, where the French and English spans of the page cannot go.
  // An element that needs a translated attribute holds both: data-label-fr and data-label-en for label, and so on.
  const LIVE_TEXTS = {
    label: 'label', helper: 'helper-text', error: 'error-message', placeholder: 'placeholder', value: 'value', confirm: 'confirm-label',
    heading: 'heading', severity: 'severity-label', tab: 'new-tab-label', alt: 'alt', nav: 'nav-label',
  };
  function syncLiveLabels(lang) {
    for (const [key, attribute] of Object.entries(LIVE_TEXTS)) {
      document.querySelectorAll('[data-' + key + '-fr]').forEach(el => el.setAttribute(attribute, el.getAttribute('data-' + key + '-' + lang)));
    }
  }
  // One button, written in the language it leads to. Its name is a full sentence: VoiceOver reads the new name
  // right after the change, and "Français" alone sounded like the language the page had just taken.
  const langButton = document.querySelector('.lang-switch button');
  const titles = { en: document.title, fr: document.querySelector('meta[name="agentica:title-fr"]')?.content };
  const showLang = lang => {
    root.lang = root.dataset.lang = lang;
    document.title = titles[lang] || titles.en;
    langButton.lang = langButton.dataset.lang = lang === 'fr' ? 'en' : 'fr';
    langButton.textContent = lang === 'fr' ? 'English' : 'Français';
    langButton.setAttribute('aria-label', lang === 'fr' ? 'Read in English' : 'Lire en français');
    syncLiveLabels(lang);
    displayChanged();
  };
  showLang(root.dataset.lang);
  langButton.addEventListener('click', () => {
    showLang(langButton.dataset.lang);
    say(['La page est maintenant en français', 'The page is now in English']);
    sessionStorage.setItem('agtc-lang', root.lang);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', root.lang);
    history.replaceState({}, '', url.toString());
    window.agtcTrack?.('language_change');
  });

  // ── A choice between a few values ────────────────────────
  // data-options holds [value, label] or [value, French, English]. The choice shows the elements that go with it.
  document.querySelectorAll('[data-choice]').forEach(control => {
    const options = JSON.parse(control.dataset.options);
    const label = () => { control.options = options.map(([value, fr, en = fr]) => ({ value, label: root.lang === 'fr' ? fr : en })); };
    label();
    document.addEventListener('displaychange', label);
    control.addEventListener('change', event => {
      document.querySelectorAll('[data-for="' + control.dataset.choice + '"]').forEach(element => { element.hidden = element.dataset.when !== event.detail.value; });
    });
  });

  // ── The options of a select, in both languages ───────────
  // data-options holds [value, French, English, disabled]; English and disabled are optional.
  document.querySelectorAll('agtc-select[data-options]').forEach(control => {
    const options = JSON.parse(control.dataset.options);
    const label = () => { control.options = options.map(([value, fr, en = fr, disabled = false]) => ({ value, label: root.lang === 'fr' ? fr : en, disabled })); };
    label();
    document.addEventListener('displaychange', label);
  });

  // ── Sidebar drawer (mobile) ──────────────────────────────
  const sidebarToggle = document.querySelector('.sidebar-toggle');
  const sidebar = document.getElementById('site-sidebar');
  const sidebarOverlay = document.querySelector('.sidebar-overlay');
  if (sidebarToggle && sidebar) {
    sidebarToggle.removeAttribute('hidden');
    const openDrawer = () => {
      sidebar.classList.add('open');
      sidebarOverlay && sidebarOverlay.classList.add('active');
      sidebarToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      // The panel comes before its button in the page: without this, the next Tab goes behind it.
      (sidebar.querySelector('[aria-current]') || sidebar.querySelector('a')).focus();
    };
    const closeDrawer = () => {
      sidebar.classList.remove('open');
      sidebarOverlay && sidebarOverlay.classList.remove('active');
      sidebarToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.contains('open') ? closeDrawer() : openDrawer();
    });
    sidebarOverlay && sidebarOverlay.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) { closeDrawer(); sidebarToggle.focus(); }
    });
    sidebar.addEventListener('focusout', e => {
      if (e.relatedTarget && !sidebar.contains(e.relatedTarget)) closeDrawer();
    });
    sidebar.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeDrawer);
    });
  }

  // ── Code blocks: language label + accessible copy button (ADR-041) ──────────
  document.querySelectorAll('pre.code-block').forEach(pre => {
    const code = pre.querySelector('code');

    // Language label from the lang-xxx class (CD5)
    const langClass = [...(code?.classList || [])].find(c => c.startsWith('lang-'));
    const lang = langClass ? langClass.slice(5) : '';
    if (lang) {
      const tag = document.createElement('span');
      tag.className = 'code-lang';
      tag.setAttribute('aria-hidden', 'true');
      tag.textContent = lang;
      pre.classList.add('has-lang');
      pre.appendChild(tag);
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy';
    const label = () => {
      btn.textContent = root.lang === 'en' ? 'Copy' : 'Copier';
      btn.setAttribute('aria-label', (root.lang === 'en' ? 'Copy code' : 'Copier le code') + (lang ? ' (' + lang + ')' : ''));
    };
    label();
    document.addEventListener('displaychange', label);
    pre.appendChild(btn);
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText((code?.textContent || '').replace(/^\\n+|\\n+$/g, '')); }
      catch { return; }
      // Own event name for the install command: GA4 marks key events by name.
      window.agtcTrack?.((code?.textContent || '').includes('npm install @agentica-ds') ? 'install_copy' : 'code_copy', { code_language: lang || 'none' });
      btn.textContent = root.lang === 'en' ? 'Copied!' : 'Copié !';
      say(['Copié !', 'Copied!']);
      setTimeout(label, 1600);
    });
  });

  // ── Back to top ──────────────────────────────────────────
  const backToTop = document.querySelector('[data-back-to-top]');
  if (backToTop) {
    const setBackToTopState = () => {
      const visible = window.scrollY > window.innerHeight;
      backToTop.classList.toggle('is-visible', visible);
    };
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', setBackToTopState, { passive: true });
    setBackToTopState();
  }

  // ── Menu on a small screen ────────────────────────────────────────────────
  // Full page below the header: what it covers is inert, so the focus stays in sight.
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mainNav = document.querySelector('[data-main-nav]');
  const setMenu = open => {
    menuToggle.setAttribute('aria-expanded', String(open));
    mainNav.classList.toggle('is-open', open);
    for (let el = document.querySelector('.site-header').nextElementSibling; el; el = el.nextElementSibling) el.inert = open;
  };
  menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true') return;
    setMenu(false);
    menuToggle.focus();
  });
  window.matchMedia('(min-width:1024px)').addEventListener('change', () => setMenu(false));

});
`; }

// ─── AUDIENCE MEASUREMENT (site/analytics/README.md) ───────────────────────
// Google Tag Manager, opt-in: no request reaches Google Tag Manager or Analytics,
// and no event is kept, before the visitor accepts. The container's content (GA4 tag,
// variables, triggers) is versioned in site/analytics/. Public ID, not a secret.
const GTM_ID        = 'GTM-T2RJBQQ8';
const GA4_ID        = 'G-0XMYHLFKJL';
// Local builds, CI and previews are never measured.
const MEASURED_HOST = 'agentica.design';

function measurementJS() { return `
// ── Audience measurement, opt-in ────────────────────────────────────────────
(() => {
  const KEY = 'agtc-consent-analytics'; // 'granted' | 'denied' | absent = not asked yet
  const RESOURCES = ${JSON.stringify([
    ['storybook', STORYBOOK_URL.replace(/\/$/, '')],
    ['github',    'https://github.com/gnegreiros-ux'],
    ['figma',     'https://www.figma.com/community/'],
    ['context_md', `${SITE_URL}/context.md`],
    ['linkedin',  'https://www.linkedin.com/in/gnegreiros'],
    ['contact',   'mailto:'],
  ])};
  const root = document.documentElement;
  const onMeasuredHost = window.location.hostname === '${MEASURED_HOST}';
  let loaded = false;
  let bar = null;
  let barSize = null;

  function gtag() { window.dataLayer.push(arguments); }

  const stored = () => localStorage.getItem(KEY);
  // Global Privacy Control is an answer already: don't ask, don't measure.
  const choice = () => stored() || (navigator.globalPrivacyControl ? 'denied' : null);

  // Canonical URL: '/' and '/index.html' count as one page, and the query string is
  // dropped (?lang= is not a page) except utm_*, which GA4 reads for campaigns.
  function page() {
    const url = new URL(document.querySelector('link[rel="canonical"]')?.href || window.location.origin + window.location.pathname);
    const section = url.pathname.split('/').filter(Boolean)[0] || 'home';
    new URLSearchParams(window.location.search).forEach((value, key) => {
      if (key.startsWith('utm_')) url.searchParams.set(key, value);
    });
    // The previous page of this site gets the same treatment; other sites only send their origin.
    const { referrer } = document;
    const previous = referrer.startsWith(window.location.origin + '/') ? referrer.split('?')[0] : referrer;
    return { url: url.href, previous, section: section.replace('.html', '') };
  }
  const display = () => ({ user_properties: { site_language: root.dataset.lang, site_theme: root.dataset.theme } });

  function load() {
    if (loaded || !onMeasuredHost) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    // Only audience measurement was accepted: advertising stays denied.
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    });
    const { url, previous, section } = page();
    window.dataLayer.push({ page_section: section });
    // Before 'js': Google's tag sends the page view as soon as it starts, with the raw URLs
    // if these are not set yet, and ignores the settings of the GTM tag that loads it.
    gtag('set', { page_location: url, page_referrer: previous, ...display() });
    gtag('js', new Date());
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
    document.head.append(script);
  }

  window.agtcTrack = (event, params = {}) => {
    if (!loaded) return;
    // The data layer merges objects: clear the previous event's parameters first.
    window.dataLayer.push({ event_params: null });
    gtag('set', display());
    window.dataLayer.push({ event, event_params: params });
  };

  function forgetCookies() {
    document.cookie.split('; ').map(c => c.split('=')[0]).filter(name => name.startsWith('_ga')).forEach(name => {
      ['', '; domain=' + window.location.hostname, '; domain=.' + window.location.hostname].forEach(domain => {
        document.cookie = name + '=; Max-Age=0; path=/' + domain;
      });
    });
  }

  function choose(value) {
    localStorage.setItem(KEY, value);
    closeBar();
    showStatus();
    if (value === 'granted') { load(); return; }
    // A loaded container cannot be unloaded: stop it, then start over without it.
    // Google's own off switch goes first: denying consent alone still sends a last signal.
    if (loaded) {
      window['ga-disable-${GA4_ID}'] = true;
      gtag('consent', 'update', { analytics_storage: 'denied' });
    }
    forgetCookies();
    if (loaded) window.location.reload();
  }

  // ── Consent bar ──
  // Non-modal, early in the DOM so keyboard users meet it right after the skip link.
  // Same variant for both answers: neither one is pushed.
  function openBar() {
    bar = document.createElement('section');
    bar.className = 'consent-bar';
    bar.setAttribute('aria-labelledby', 'consent-bar-title');
    bar.innerHTML = '<p><strong id="consent-bar-title"><span class="lang-fr">Mesure d’audience</span><span class="lang-en">Audience measurement</span></strong> '
      + '<span class="lang-fr">Acceptez-vous les témoins de Google Analytics ?</span>'
      + '<span class="lang-en">Do you accept Google Analytics cookies?</span> '
      + '<a href="/privacy.html"><span class="lang-fr">Confidentialité</span><span class="lang-en">Privacy</span></a></p>'
      + '<div class="consent-actions">'
      + '<agtc-button variant="secondary" data-consent="denied"><span class="lang-fr">Refuser</span><span class="lang-en">Decline</span></agtc-button>'
      + '<agtc-button variant="secondary" data-consent="granted"><span class="lang-fr">Accepter</span><span class="lang-en">Accept</span></agtc-button>'
      + '</div>';
    document.querySelector('.skip-link').after(bar);
    // Its real height keeps the end of the page and the focused element clear of it.
    barSize = new ResizeObserver(() => root.style.setProperty('--consent-bar-height', bar.offsetHeight + 'px'));
    barSize.observe(bar);
  }
  function closeBar() {
    if (!bar) return;
    barSize.disconnect();
    bar.remove();
    bar = null;
    root.style.removeProperty('--consent-bar-height');
  }

  // ── Choice on privacy.html ──
  function showStatus() {
    document.querySelectorAll('[data-consent-status]').forEach(el => { el.hidden = el.dataset.consentStatus !== (choice() || 'none'); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', e => {
      const button = e.target.closest('agtc-button[data-consent]');
      if (button) choose(button.dataset.consent);
    });

    // composedPath(): links rendered inside a component's shadow DOM count too.
    const onLink = e => {
      if (e.type === 'auxclick' && e.button !== 1) return;
      const path = e.composedPath();
      const link = path.find(node => node.tagName === 'A' && node.href);
      const resource = link && RESOURCES.find(([, prefix]) => link.href.startsWith(prefix));
      if (!resource) return;
      const zone = path.find(node => node.matches?.('.site-header, .site-footer'));
      window.agtcTrack('resource_open', {
        resource: resource[0],
        link_location: !zone ? 'content' : zone.matches('.site-header') ? 'header' : 'footer',
      });
    };
    document.addEventListener('click', onLink);
    document.addEventListener('auxclick', onLink);

    document.querySelectorAll('[data-consent-control]').forEach(el => { el.hidden = false; });
    showStatus();

    if (choice() === 'granted') load();
    else {
      forgetCookies();
      if (!choice() && onMeasuredHost) openBar();
    }
  });
})();
`; }

// ─── PUBLIC ADDRESSES ──────────────────────────────────────────────────────
// Storybook published by Chromatic (main branch, always the latest baseline).
// appId = 6a1c1e665ec5fe8fc0540983; stable permalink verified (HTTP 200).
// Published with the site by deploy-site.yml (ADR-104) — no longer hosted by Chromatic.
const STORYBOOK_URL = 'https://agentica.design/storybook/';
const SITE_URL      = 'https://agentica.design';
const FIGMA_COMMUNITY_URL = 'https://www.figma.com/community/file/1679894876003692613/agentica-agentic-design-system';
const FIGMA_LUCIDE_COMMUNITY_URL = 'https://www.figma.com/community/file/1679898717194296424/agentica-lucide-icons';

// ─── FRAME: header, menu, side list, footer ────────────────────────────────
// One block for everything layout() writes around a page. The header takes its look from
// the tokens of agtc-top-nav; the links stay in the page, so they work without script (ADR-087).

// Navigation never shows a visited state (ADR-047). Safari ignores var() inside :visited,
// so the resolved value comes first (ADR-092). :where() keeps :hover stronger.
const unvisited = (selectors, token) => [['', SEM], [':where([data-theme="dark"]) ', { ...SEM, ...SEM_DARK }]]
  .map(([scope, values]) => `${selectors.map(s => `${scope}${s}:visited`).join(',')}{color:${values[token]};color:var(--agtc-semantic-${token})}`)
  .join('\n');

function frameCSS() { return `
/* ── FRAME ───────────────────────────────────────────────── */
:root{
  /* Side margins of every page: 20 to 64px, then the content stops at 1280px. */
  --site-gutter:max(clamp(var(--agtc-semantic-space-layout-component),4vw,var(--agtc-space-8)),calc((100% - var(--agtc-semantic-layout-container-wide))/2));
}
/* On an iPhone held sideways, Safari would enlarge some texts and not others. */
html{scroll-behavior:smooth;scroll-padding-top:var(--agtc-space-5);-webkit-text-size-adjust:100%;text-size-adjust:100%}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{overflow-x:clip;overflow-wrap:break-word}
body[data-context="marketing"]{font-family:var(--agtc-semantic-marketing-typography-family)}
html[data-lang="fr"] .lang-en,html[data-lang="en"] .lang-fr{display:none}
.skip-link{
  position:absolute;top:var(--agtc-space-2);left:var(--agtc-space-2);z-index:1000;
  padding:var(--agtc-semantic-space-control-padding-y) var(--agtc-semantic-space-control-padding-x);
  border-radius:var(--agtc-semantic-radius-control);
  background:var(--agtc-semantic-color-action-primary);color:var(--agtc-semantic-color-text-on-action);
  font-size:var(--agtc-semantic-typography-label-size);font-weight:var(--agtc-semantic-typography-label-weight);text-decoration:none;
}
.skip-link:not(:focus){transform:translateY(-200%)}
main:focus{outline:none}

/* Header */
.site-header{
  position:relative;z-index:100;
  display:flex;align-items:stretch;
  height:var(--agtc-header-height);padding-inline:var(--site-gutter);
  background:var(--agtc-semantic-color-background-page);
  border-bottom:1px solid var(--agtc-semantic-color-border-default);
}
.brand{display:flex;align-items:center;margin-inline-end:auto;color:var(--agtc-semantic-color-text-primary)}
.brand img{display:block;width:auto;height:var(--agtc-space-6)}
:root[data-theme="dark"] :is(.logo-light,.theme-toggle .icon-moon),
:root:not([data-theme="dark"]) :is(.logo-dark,.theme-toggle .icon-sun){display:none}

.site-nav{display:flex;align-items:stretch}
.site-nav a,.lang-switch button,.theme-toggle,.menu-btn{
  display:flex;align-items:center;justify-content:center;
  padding:0 var(--agtc-component-top-nav-tab-padding-x);
  border:0;border-block:var(--agtc-component-top-nav-tab-indicator-width) solid transparent;
  background:none;color:var(--agtc-component-top-nav-tab-color);
  font-family:inherit;line-height:inherit;font-size:var(--agtc-component-top-nav-tab-font-size);font-weight:var(--agtc-component-top-nav-tab-font-weight);
  text-decoration:none;white-space:nowrap;cursor:pointer;
}
${unvisited(['.site-nav a'], 'color-text-secondary')}
/* Hover backgrounds are for a mouse: on a touch screen they would stay after the tap. */
@media(hover:hover){
  :is(.site-nav a,.lang-switch button,.theme-toggle,.menu-btn):hover{
    background:var(--agtc-component-top-nav-tab-background-hover);color:var(--agtc-component-top-nav-tab-color-hover);
  }
}
:is(.site-nav a,.lang-switch button,.theme-toggle,.menu-btn):focus-visible{
  outline:2px solid var(--agtc-component-top-nav-tab-focus-ring);outline-offset:-4px;
}
.site-nav a[aria-current]{
  color:var(--agtc-component-top-nav-tab-color-active);font-weight:var(--agtc-component-top-nav-tab-font-weight-active);
  border-bottom-color:var(--agtc-component-top-nav-tab-indicator-color);
}
/* The way in: a button, with the tokens of agtc-top-nav */
.site-nav a.start{
  align-self:center;margin-inline-start:var(--agtc-component-top-nav-cta-gap);
  padding:var(--agtc-component-top-nav-cta-padding-y) var(--agtc-component-top-nav-cta-padding-x);
  border:0;border-radius:var(--agtc-component-top-nav-cta-radius);
  background:var(--agtc-component-top-nav-cta-background);
  font-weight:var(--agtc-component-top-nav-tab-font-weight-active);
}
${unvisited(['.site-nav a.start'], 'color-text-on-action')}
.site-nav a.start:is(a,:hover,[aria-current]){color:var(--agtc-component-top-nav-cta-color)}
@media(hover:hover){.site-nav a.start:hover{background:var(--agtc-component-top-nav-cta-background-hover)}}
.site-nav a.start:focus-visible{outline-offset:2px}
/* Storybook, GitHub, the language and the theme are not pages of the site: they stand apart from the menu. */
.site-tools{display:flex;align-items:stretch;margin-inline-start:var(--agtc-space-7)}
@media(max-width:1160px){.site-tools{margin-inline-start:var(--agtc-space-6)}}
/* Just above the phone menu, tabs of 16px would push the menu against the logo. */
@media(min-width:1024px) and (max-width:1060px){.site-nav>a:not(.start){padding-inline:var(--agtc-semantic-space-component-padding-md)}}
/* On a wide screen the name of a tool is for screen readers and the tooltip; on a phone everyone reads it. */
:is(.tool,.theme-toggle) svg{display:block;flex-shrink:0}
@media(min-width:1024px){
  .site-nav .tool{padding-inline:var(--agtc-semantic-space-component-padding-sm)}
  .tool-name{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
}
.lang-switch{display:flex}
.theme-toggle{margin-inline-end:calc(var(--agtc-component-top-nav-tab-padding-x)*-1)}
.menu-btn{display:none}
.menu-btn[aria-expanded="false"] .menu-close,.menu-btn[aria-expanded="true"] .menu-open{display:none}

/* Side list, and list of the sections of a page: they follow the reading */
.layout{display:flex;gap:var(--agtc-space-7);padding-inline:var(--site-gutter)}
.sidebar,.contents{
  position:sticky;top:0;align-self:flex-start;flex-shrink:0;
  max-height:100vh;overflow-y:auto;padding-block:var(--agtc-space-7);
}
.sidebar,.contents{width:var(--agtc-site-sidebar-width)}
:is(.sidebar,.contents) ul{list-style:none}
.sidebar-label{
  display:block;padding-block:var(--agtc-semantic-space-component-padding-xs);
  color:var(--agtc-semantic-color-text-primary);
  font-size:var(--agtc-semantic-typography-label-size);font-weight:var(--agtc-semantic-typography-label-bold-weight);
}
.sidebar a,.contents a{
  display:block;padding:var(--agtc-semantic-space-component-padding-xs) var(--agtc-semantic-space-component-padding-md);
  border-left:2px solid transparent;
  color:var(--agtc-semantic-color-text-secondary);font-size:var(--agtc-semantic-typography-label-size);text-decoration:none;
}
${unvisited(['.sidebar a', '.contents a'], 'color-text-secondary')}
@media(hover:hover){:is(.sidebar,.contents) a:hover{color:var(--agtc-semantic-color-text-primary);border-left-color:var(--agtc-semantic-color-border-strong)}}
:is(.sidebar,.contents) a:focus-visible{outline:2px solid var(--agtc-semantic-color-border-focus);outline-offset:-2px}
.sidebar a[aria-current]{
  color:var(--agtc-semantic-color-action-primary-text);font-weight:var(--agtc-semantic-typography-label-bold-weight);
  border-left-color:var(--agtc-semantic-color-action-primary);
}
.layout .content{flex:1;min-width:0}
.sidebar-toggle{
  display:none;align-items:center;gap:var(--agtc-semantic-space-control-gap);
  margin-bottom:var(--agtc-space-5);
  padding:var(--agtc-semantic-space-control-padding-y) var(--agtc-semantic-space-control-padding-x);
  border:1px solid var(--agtc-semantic-color-border-control);border-radius:var(--agtc-semantic-radius-control);
  background:none;color:var(--agtc-semantic-color-text-primary);cursor:pointer;
  font-family:inherit;font-size:var(--agtc-semantic-typography-label-size);font-weight:var(--agtc-semantic-typography-label-weight);
}
@media(hover:hover){.sidebar-toggle:hover{background:var(--agtc-semantic-color-background-subtle)}}
.sidebar-overlay{display:none;position:fixed;inset:0;z-index:110;background:var(--agtc-surface-overlay)}
.sidebar-overlay.active{display:block}

/* Footer */
.site-footer{
  padding:var(--agtc-space-7) var(--site-gutter) var(--agtc-space-6);
  border-top:1px solid var(--agtc-semantic-color-border-default);
  color:var(--agtc-semantic-color-text-secondary);font-size:var(--agtc-semantic-typography-label-size);
}
.footer-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--agtc-space-6) var(--agtc-space-5)}
.footer-heading{
  margin:0 0 var(--agtc-space-2);padding:0;border:0;letter-spacing:normal;
  color:var(--agtc-semantic-color-text-primary);font-size:inherit;font-weight:var(--agtc-semantic-typography-label-bold-weight);
}
.footer-col ul{margin:0;padding:0;list-style:none}
.footer-col li{margin:0;line-height:inherit}
.site-footer a{display:inline-block;min-width:var(--agtc-space-5);padding-block:var(--agtc-semantic-space-component-padding-xs);color:inherit;text-decoration:none}
${unvisited(['.site-footer a'], 'color-text-secondary')}
.site-footer a:hover{color:var(--agtc-semantic-color-text-primary);text-decoration:underline}
.footer-bottom{display:flex;flex-wrap:wrap;align-items:center;gap:var(--agtc-space-1) var(--agtc-space-5);margin-top:var(--agtc-space-7)}

.back-to-top{
  /* Follows the reading, then stops above the footer: it never covers a link there. */
  position:sticky;bottom:calc(var(--agtc-space-5) + var(--consent-bar-height,0px));z-index:90;
  display:flex;align-items:center;gap:var(--agtc-semantic-space-control-gap);
  height:var(--agtc-space-7);margin:calc(var(--agtc-space-7)*-1) var(--agtc-space-5) var(--agtc-space-5) auto;
  padding:var(--agtc-semantic-space-control-padding-y) var(--agtc-semantic-space-control-padding-x);
  border:1px solid var(--agtc-semantic-color-border-control);border-radius:var(--agtc-semantic-radius-control);
  background:var(--agtc-semantic-color-background-page);color:var(--agtc-semantic-color-text-primary);cursor:pointer;
  font-family:inherit;font-size:var(--agtc-semantic-typography-label-size);font-weight:var(--agtc-semantic-typography-label-weight);
}
@media(hover:hover){.back-to-top:hover{background:var(--agtc-semantic-color-background-subtle)}}
.back-to-top:not(.is-visible){visibility:hidden}

/* The menu becomes a full page below the header */
@media(max-width:1023px){
  .menu-btn{display:flex;order:2;margin-inline-end:calc(var(--agtc-component-top-nav-tab-padding-x)*-1)}
  .theme-toggle{margin:0}
  .site-nav{
    display:none;flex-direction:column;align-items:flex-start;
    position:absolute;inset:var(--agtc-header-height) 0 auto;height:calc(100dvh - var(--agtc-header-height));overflow-y:auto;
    padding:var(--agtc-space-5) var(--site-gutter) calc(var(--agtc-space-6) + var(--consent-bar-height,0px));
    background:var(--agtc-semantic-color-background-page);
  }
  .site-nav.is-open{display:flex}
  html:has(.site-nav.is-open){overflow:hidden}
  /* Safari on an iPhone shows the page under its own bar, below the menu. */
  .site-header:has(.site-nav.is-open)~[inert]{visibility:hidden}
  .site-nav a,.lang-switch button{
    padding:var(--agtc-semantic-space-component-padding-sm) 0;border:0;
    font-size:var(--agtc-semantic-typography-heading-4-size);
  }
  .site-nav a:not([aria-current]){color:var(--agtc-semantic-color-text-primary)}
${unvisited(['.site-nav a:not([aria-current])'], 'color-text-primary')}
  .tool{gap:var(--agtc-semantic-space-control-gap)}
  .site-nav a.start{
    align-self:flex-start;margin:var(--agtc-space-4) 0 0;
    padding:var(--agtc-component-top-nav-cta-padding-y) var(--agtc-component-top-nav-cta-padding-x);
    font-size:var(--agtc-semantic-typography-body-size);
  }
  .site-nav a.start:hover{text-decoration:none;background:var(--agtc-component-top-nav-cta-background-hover)}
  .site-tools{flex-direction:column;align-items:flex-start;margin:var(--agtc-space-6) 0 0}
  .lang-switch{margin-top:var(--agtc-space-5)}
  .lang-switch button{font-size:var(--agtc-semantic-typography-body-size)}
  .site-nav :is(a,button):hover{background:none;text-decoration:underline}
}
@media(max-width:768px){
  .layout{display:block}
  .contents{display:none}
  .sidebar{
    position:fixed;inset:0 auto 0 0;z-index:120;align-self:stretch;
    width:min(280px,85vw);max-height:none;padding-inline:var(--agtc-space-4);
    background:var(--agtc-semantic-color-background-surface-raised);
    box-shadow:var(--agtc-semantic-shadow-raised);
    visibility:hidden;transform:translateX(-100%);
    transition:transform .28s cubic-bezier(.4,0,.2,1),visibility 0s .28s;
  }
  .sidebar.open{visibility:visible;transform:none;transition:transform .28s cubic-bezier(.4,0,.2,1)}
  .sidebar-toggle{display:inline-flex}
  .footer-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
`; }

// Runs in <head>, before the first paint: the visitor's choice, else the device (ADR-119),
// and the language of the page, which screen readers use to pick a voice (WCAG 3.1.1).
// The language of a shared link (?lang=fr) stays on the next pages of the visit.
const firstPaintJS = `(function(d){var t,q,l;try{t=localStorage.getItem('agtc-theme');q=new URLSearchParams(location.search).get('lang');l=q||sessionStorage.getItem('agtc-lang');if(q==='fr'||q==='en')sessionStorage.setItem('agtc-lang',q)}catch(e){}`
  + `d.dataset.theme=t==='dark'||t==='light'?t:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';`
  + `d.lang=d.dataset.lang=l==='fr'?'fr':'en'})(document.documentElement)`;

// ─── HTML LAYOUT ───────────────────────────────────────────────────────────
const l2 = (fr, en) => fr === en ? fr : `<span class="lang-fr">${fr}</span><span class="lang-en">${en}</span>`;
const GITHUB_URL = 'https://github.com/gnegreiros-ux/agentica-design-system';

// Main menu: [French, English, page].
const MENU = [
  ['Pourquoi',   'Why',         'pourquoi.html'],
  ['Fondations', 'Foundations', 'foundations/index.html'],
  ['Tokens',     'Tokens',      'tokens/index.html'],
  ['Composants', 'Components',  'components/index.html'],
  ['Décisions',  'Decisions',   'decisions/index.html'],
];
// Getting started is an action, not a section: a button after the menu (guidelines/components/top-nav.md, "CTA").
const START = ['Démarrer', 'Get started', 'get-started.html'];
// The tools a developer looks for first: an icon in the header, a name in the menu of a phone.
const storybookIcon = size => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.34.24l-.12 2.71a.18.18 0 0 0 .29.15l1.06-.8.9.7a.18.18 0 0 0 .28-.14L18.65.1l1.33-.1a1.2 1.2 0 0 1 1.28 1.2v21.6A1.2 1.2 0 0 1 20 24l-16.1-.72a1.2 1.2 0 0 1-1.15-1.16L2 2.32a1.2 1.2 0 0 1 1.13-1.27l13.2-.83.01.02zM13.27 9.3c0 .47 3.16.24 3.59-.08 0-3.2-1.72-4.89-4.86-4.89-3.15 0-4.9 1.72-4.9 4.29 0 4.45 6 4.53 6 6.96 0 .7-.32 1.1-1.05 1.1-.96 0-1.35-.49-1.3-2.16 0-.36-3.65-.48-3.77 0-.27 4.03 2.23 5.2 5.1 5.2 2.79 0 4.97-1.49 4.97-4.18 0-4.77-6.1-4.64-6.1-7 0-.97.72-1.1 1.13-1.1.45 0 1.25.07 1.19 1.87z"/></svg>`;
const TOOLS = [
  ['Storybook', STORYBOOK_URL, storybookIcon(20)],
  ['GitHub', GITHUB_URL, icon('github', 20)],
];
const FOOTER = [
  ['Comprendre', 'Understand', [
    ['Pourquoi', 'Why', 'pourquoi.html'],
    ['Architecture', 'Architecture', 'architecture.html'],
    ['Qualité', 'Quality', 'qualite.html'],
    ['IA', 'AI', 'ia.html'],
  ]],
  ['Construire', 'Build', [
    ['Démarrer', 'Get started', 'get-started.html'],
    ['Fondations', 'Foundations', 'foundations/index.html'],
    ['Tokens', 'Tokens', 'tokens/index.html'],
    ['Composants', 'Components', 'components/index.html'],
    ['Librairie Figma', 'Figma library', 'resources.html'],
  ]],
  ['Consulter', 'Look up', [
    ['Documentation', 'Documentation', 'documentation.html'],
    ['Décisions', 'Decisions', 'decisions/index.html'],
    ['Agents IA', 'AI agents', 'agents/index.html'],
    ['Pipelines', 'Pipelines', 'pipelines/index.html'],
    ['Storybook', 'Storybook', STORYBOOK_URL],
    ['GitHub', 'GitHub', GITHUB_URL],
  ]],
  ['Suivre', 'Follow', [
    ['Audit', 'Audit', 'audit.html'],
    ['Changelog', 'Changelog', 'changelog.html'],
    ['Continuité', 'Continuity', 'continuite.html'],
    ['Brief IA', 'AI brief', 'ai-brief.html'],
    ['Confidentialité', 'Privacy', 'privacy.html'],
  ]],
];
const DESCRIPTION = 'Agentica — a design system built for humans who decide and AI agents who execute. Tokens, components, governance, and WCAG 2.2.';

// Marks the menu entry of a page from its own path: no page has to declare it.
// "page" on the entry itself, "true" on the entry of its section.
function markMenu(html, rel) {
  return html.replace(/ data-menu="([^"]+)"/g, (_, entry) =>
    rel === entry ? ' aria-current="page"'
      : entry.endsWith('/index.html') && rel.startsWith(entry.replace('index.html', '')) ? ' aria-current="true"' : '');
}

function siteHeader(base) {
  return `<header class="site-header">
  <a class="brand" href="${base}index.html">
    <img src="${base}img/logo-color.svg" alt="" class="logo-light" height="32" width="154" fetchpriority="high">
    <img src="${base}img/logo-color-white.svg" alt="" class="logo-dark" height="32" width="154" fetchpriority="high">
    <span class="visually-hidden">Agentica, ${l2('accueil', 'home')}</span>
  </a>
  <button class="menu-btn" type="button" data-menu-toggle aria-expanded="false" aria-controls="main-nav">
    <span class="menu-open">Menu</span><span class="menu-close">${l2('Fermer', 'Close')}</span>
  </button>
  <nav class="site-nav" id="main-nav" aria-labelledby="main-nav-name" data-main-nav>
    <span class="visually-hidden" id="main-nav-name">${l2('Menu principal', 'Main menu')}</span>
    ${MENU.map(([fr, en, page]) => `<a href="${base}${page}" data-menu="${page}">${l2(fr, en)}</a>`).join('\n    ')}
    <a class="start" href="${base}${START[2]}" data-menu="${START[2]}">${l2(START[0], START[1])}</a>
    <span class="site-tools">
    ${TOOLS.map(([name, url, mark]) => `<a class="tool" href="${url}" target="_blank" rel="noopener noreferrer" title="${name}">${mark}<span class="tool-name">${name}</span></a>`).join('\n    ')}
    <span class="lang-switch"><button type="button" data-lang="fr" lang="fr" aria-label="Lire en français">Français</button></span>
    </span>
  </nav>
  <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="false">
    <span class="visually-hidden">${l2('Thème sombre', 'Dark theme')}</span>
    <span class="icon-moon">${icon('moon', 20)}</span><span class="icon-sun">${icon('sun', 20)}</span>
  </button>
  <span class="visually-hidden" id="site-status" role="status"></span>
</header>`;
}

function siteFooter(base) {
  const link = ([fr, en, url]) => url.startsWith('http')
    ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${l2(fr, en)}</a>`
    : `<a href="${base}${url}">${l2(fr, en)}</a>`;
  return `<footer class="site-footer">
  <nav class="footer-grid" aria-labelledby="footer-name">
    <span class="visually-hidden" id="footer-name">${l2('Pied de page', 'Footer')}</span>
    ${FOOTER.map(([fr, en, links]) => `<div class="footer-col">
      <h2 class="footer-heading">${l2(fr, en)}</h2>
      <ul>${links.map(item => `<li>${link(item)}</li>`).join('')}</ul>
    </div>`).join('\n    ')}
  </nav>
  <div class="footer-bottom">
    <span>© 2026 Guilherme Negreiros</span>
    <a class="footer-contact" href="mailto:guilherme@gnegreiros.com">Contact</a>
    <a href="https://www.linkedin.com/in/gnegreiros/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
  </div>
</footer>`;
}

// subNav: the pages of a section, under the header. sidebar: the same, as a list on the left (a drawer on a phone).
// contents: the sections of the page itself, on the left. Each is a list of links, already written.
function layout({ title, pageTitle, depth = 0, subNav = '', sidebar = '', contents = '', body, context = '', styles = [], scripts = [] }) {
  const docTitle = esc(stripCodeSpans(pageTitle || `${title} — Agentica`));
  // The French title comes from the French heading of the page; site.js sets it with the language.
  const heading = body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';
  const frenchHeading = (heading.match(/<span class="lang-fr">([\s\S]*?)<\/span>\s*<span class="lang-en">/)?.[1] ?? heading).replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/\.$/, '');
  const frenchTitle = `${pageTitle?.match(/^(?:\d{3} |Agentica — )/)?.[0] ?? ''}${frenchHeading}${pageTitle?.startsWith('Agentica — ') ? '' : ' — Agentica'}`.replace(/"/g, '&quot;');
  const base = depth > 0 ? '../' : '';
  const marketing = context === 'marketing';

  return `<!DOCTYPE html>
<html lang="en" data-lang="en" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${DESCRIPTION}">
<meta name="author" content="Guilherme Negreiros">
<title>${docTitle}</title>
<meta name="agentica:title-fr" content="${frenchTitle}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Agentica">
<meta property="og:title" content="${docTitle}">
<meta property="og:description" content="${DESCRIPTION}">
<meta property="og:image" content="https://agentica.design/social.png">
<meta property="og:image:width" content="1076">
<meta property="og:image:height" content="681">
<meta property="og:url" content="__CANONICAL_URL__">
<link rel="canonical" href="__CANONICAL_URL__">
<meta name="twitter:card" content="summary_large_image">
<meta property="twitter:domain" content="agentica.design">
<meta property="twitter:url" content="__CANONICAL_URL__">
<meta name="twitter:title" content="${docTitle}">
<meta name="twitter:description" content="${DESCRIPTION}">
<meta name="twitter:image" content="https://agentica.design/social.png">
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Agentica',
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-32x32.png`,
  email: 'guilherme@gnegreiros.com',
  sameAs: ['https://github.com/gnegreiros-ux/agentica-design-system'],
})}</script>
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Agentica',
  url: SITE_URL,
  description: DESCRIPTION,
})}</script>
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': '__CANONICAL_URL__#webpage',
  url: '__CANONICAL_URL__',
  mainEntityOfPage: '__CANONICAL_URL__',
  headline: stripCodeSpans(pageTitle || `${title} — Agentica`),
  description: DESCRIPTION,
  dateModified: '__DATE_MODIFIED__',
  isPartOf: { '@type': 'WebSite', name: 'Agentica', url: SITE_URL },
  author: {
    '@type': 'Person',
    name: 'Guilherme Negreiros',
    url: 'https://www.linkedin.com/in/gnegreiros/',
    sameAs: ['https://github.com/gnegreiros-ux'],
  },
  publisher: { '@type': 'Organization', name: 'Agentica', url: SITE_URL },
})}</script>
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=Atkinson+Hyperlegible+Mono:ital,wght@0,400;0,700;1,400;1,700${marketing ? '&family=Special+Gothic:wght@400..700' : ''}&display=swap">
<script>${firstPaintJS}</script>
<link rel="stylesheet" href="${base}tokens.css">
<link rel="stylesheet" href="${base}site.css">${styles.map(file => `\n<link rel="stylesheet" href="${base}${file}">`).join('')}
<script src="${base}components/agtc.js" defer></script>
</head>
<body${context ? ` data-context="${context}"` : ''}>
<a class="skip-link" href="#main-content">
  <span class="lang-fr">Aller au contenu</span>
  <span class="lang-en">Skip to content</span>
</a>
${siteHeader(base)}
${subNav}${sidebar ? `<div class="sidebar-overlay" aria-hidden="true"></div>` : ''}
<div${sidebar || contents ? ' class="layout"' : ''}>
  ${sidebar && `<nav class="sidebar" id="site-sidebar" aria-labelledby="site-sidebar-name">${sidebar}</nav>`}${contents && `<nav class="contents" aria-labelledby="contents-name">${contents}</nav>`}
  <main${marketing ? '' : ' class="content"'} id="main-content" tabindex="-1">${sidebar && `<button class="sidebar-toggle" type="button" aria-expanded="false" aria-controls="site-sidebar" hidden>${icon('panel-left', 20)}${l2('Toutes les pages', 'All pages')}</button>`}${body}</main>
</div>
<button class="back-to-top" type="button" data-back-to-top>
  ${icon('chevron-up', 16)}
  <span class="lang-fr">Haut</span><span class="lang-en">Top</span>
</button>
${siteFooter(base)}
<script src="${base}site.js"></script>${scripts.map(file => `\n<script src="${base}${file}" defer></script>`).join('')}
</body>

</html>`;
}

// The documented components: [page, French, English]. The side list, the Components page and the Documentation page read it.
const COMPONENT_PAGES = [
  ['button.html', 'Bouton', 'Button'],
  ['icon.html', 'Icône', 'Icon'],
  ['input.html', 'Champ de saisie', 'Input'],
  ['textarea.html', 'Zone de texte', 'Textarea'],
  ['select.html', 'Liste de choix', 'Select'],
  ['badge.html', 'Badge', 'Badge'],
  ['image.html', 'Image', 'Image'],
  ['card.html', 'Carte', 'Card'],
  ['checkbox.html', 'Case à cocher', 'Checkbox'],
  ['radio.html', 'Bouton radio', 'Radio'],
  ['toggle.html', 'Interrupteur', 'Toggle'],
  ['table.html', 'Tableau', 'Table'],
  ['code-block.html', 'Bloc de code', 'Code block'],
  ['banner.html', 'Bannière', 'Banner'],
  ['link.html', 'Lien', 'Link'],
  ['segmented.html', 'Contrôle segmenté', 'Segmented control'],
  ['tabs.html', 'Onglets', 'Tabs'],
  ['feature-card.html', 'Carte éditoriale', 'Feature card'],
  ['top-nav.html', 'Barre de navigation', 'Top navigation'],
];

// ─── SITEMAP LASTMOD (deterministic — no build-clock date) ─────────────────
// A sitemap <lastmod> stamped with the build's wall-clock date changes on
// every rebuild, even with zero content changes — which made the
// site-freshness CI check (rebuilds dist/ and diffs it against the
// committed copy) fail on any day after dist/ was last committed. Instead,
// each page's lastmod is the most recent git commit date across the actual
// source files that feed that page — identical output on every rebuild
// until one of those sources really changes.
const gitDateCache = new Map();
function gitLastCommitISO(relPath) {
  if (gitDateCache.has(relPath)) return gitDateCache.get(relPath);
  let iso = null;
  try {
    iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', relPath], { cwd: ROOT, encoding: 'utf8' }).trim() || null;
  } catch { /* not tracked by git yet — no history to derive a date from */ }
  gitDateCache.set(relPath, iso);
  return iso;
}

// Every page must resolve to at least one source (BASE_SITEMAP_SOURCES is
// never empty) — there is no fallback to new Date() for any page.
const BASE_SITEMAP_SOURCES = [
  'site/build.js',
  'tokens/primitives.json',
  'tokens/semantic.json',
  'tokens/semantic.dark.json',
];

function sitemapSources(pagePath, adrs) {
  const decisions = adrs.map(a => `decisions/${a.file}`);
  if (MARKETING_PAGES.includes(pagePath)) {
    return [...BASE_SITEMAP_SOURCES, 'tokens/component.json', ...SHARED_SOURCES, ...MARKETING_SOURCES, ...decisions];
  }
  const adr = pagePath.match(/^decisions\/(adr-\d+)\.html$/);
  if (adr && !adrs.some(a => a.slug === adr[1])) throw new Error(`sitemap: no ADR data found for page "${pagePath}"`);
  return [...BASE_SITEMAP_SOURCES, ...SHARED_SOURCES, ...docsSources(pagePath, adr ? decisions.filter((_, i) => adrs[i].slug === adr[1]) : decisions)];
}

function pageLastmod(sources) {
  let maxTs = -Infinity;
  for (const src of sources) {
    const iso = gitLastCommitISO(src);
    if (!iso) continue;
    const ts = new Date(iso).getTime();
    if (ts > maxTs) maxTs = ts;
  }
  if (maxTs === -Infinity) {
    throw new Error(`sitemap: no git history for any of [${sources.join(', ')}] — cannot compute lastmod`);
  }
  return new Date(maxTs).toISOString().split('T')[0];
}

// ─── AUDIT DATE (deterministic — same reasoning as sitemap lastmod) ─────────
// audit.html used to show runAudit()'s wall-clock timestamp, so it changed on
// every rebuild and had to be excluded from site-freshness — which then let a
// stale verdict stay committed unnoticed (issue 134). The audit is a pure
// function of the sources that build site/dist/, so the date shown is the
// last commit touching any of them. site/dist/ itself is excluded, otherwise
// committing a rebuild would move the date and re-stale the page.
const AUDIT_SOURCES = [
  'site', 'tokens', 'decisions', 'guidelines', 'components', 'Brand',
  'package.json', 'package-lock.json',
];
function auditSourcesDate() {
  const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...AUDIT_SOURCES, ':(exclude)site/dist'], { cwd: ROOT, encoding: 'utf8' }).trim();
  if (!iso) throw new Error(`audit: no git history for any of [${AUDIT_SOURCES.join(', ')}] — cannot compute the audit date`);
  return new Date(iso);
}

// ─── ROBOTS.TXT + SITEMAP.XML ────────────────────────────────────────────────
function buildRobotsAndSitemap(adrs) {
  // robots.txt
  write(path.join(DIST, 'robots.txt'), [
    'User-agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=no',
    'Allow: /',
    '',
    '# Pages internes — non indexées',
    'Disallow: /audit.html',
    '',
    '# Bots d’entraînement IA bloqués (citation et usage par agent restent permis)',
    'User-agent: GPTBot',
    'Disallow: /',
    'User-agent: ClaudeBot',
    'Disallow: /',
    'User-agent: CCBot',
    'Disallow: /',
    'User-agent: meta-externalagent',
    'Disallow: /',
    'User-agent: Bytespider',
    'Disallow: /',
    '',
    '# Jetons d’opt-out d’entraînement (pas des robots d’exploration)',
    'User-agent: Google-Extended',
    'Disallow: /',
    'User-agent: Applebot-Extended',
    'Disallow: /',
    '',
    '# Délibérément autorisés : OAI-SearchBot, Claude-SearchBot, PerplexityBot,',
    '# DuckAssistBot — ce sont eux qui permettent une citation dans les réponses IA.',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n'));

  // sitemap.xml — every public page
  // Static pages (frequency + priority)
  const staticPages = [
    ['',                          'weekly',  '1.0'],
    ['get-started.html',          'monthly', '0.9'],
    ['pourquoi.html',             'monthly', '0.8'],
    ['architecture.html',         'monthly', '0.8'],
    ['qualite.html',              'monthly', '0.8'],
    ['ia.html',                   'monthly', '0.8'],
    ['documentation.html',        'monthly', '0.8'],
    ['continuite.html',           'monthly', '0.7'],
    ['resources.html',            'monthly', '0.8'],
    ['foundations/index.html',    'monthly', '0.8'],
    ['foundations/color.html',    'monthly', '0.8'],
    ['foundations/spacing.html',  'monthly', '0.8'],
    ['foundations/typography.html','monthly','0.8'],
    ['foundations/icons.html',    'monthly', '0.7'],
    ['foundations/contextes.html','monthly', '0.7'],
    ['components/index.html',     'monthly', '0.9'],
    ['components/button.html',    'monthly', '0.7'],
    ['components/input.html',     'monthly', '0.7'],
    ['components/badge.html',     'monthly', '0.7'],
    ['components/card.html',      'monthly', '0.7'],
    ['components/checkbox.html',  'monthly', '0.7'],
    ['components/radio.html',     'monthly', '0.7'],
    ['components/toggle.html',    'monthly', '0.7'],
    ['components/table.html',     'monthly', '0.7'],
    ['components/code-block.html','monthly', '0.7'],
    ['components/banner.html',    'monthly', '0.7'],
    ['components/link.html',      'monthly', '0.7'],
    ['components/segmented.html', 'monthly', '0.7'],
    ['components/tabs.html',      'monthly', '0.7'],
    ['components/icon.html',      'monthly', '0.7'],
    ['components/image.html',     'monthly', '0.7'],
    ['components/feature-card.html', 'monthly', '0.7'],
    ['components/top-nav.html',   'monthly', '0.7'],
    ['tokens/index.html',         'monthly', '0.8'],
    ['decisions/index.html',      'monthly', '0.8'],
    ['agents/index.html',         'monthly', '0.8'],
    ['pipelines/index.html',      'monthly', '0.8'],
    ['changelog.html',            'monthly', '0.6'],
    ['changelog-archive.html',    'yearly',  '0.3'],
    ['privacy.html',              'monthly', '0.3'],
  ];

  // Pages ADR
  const adrPages = adrs.map(a => [`decisions/${a.slug}.html`, 'monthly', '0.5']);

  // Pages pipeline
  const pipelinePages = PIPELINES.map(p => [`pipelines/${p.id}.html`, 'monthly', '0.6']);

  const allPages = [...staticPages, ...adrPages, ...pipelinePages];

  // lastmod = date the page's *rendered content* last changed, tracked in a
  // committed manifest (page → content hash + date). A new date is only
  // written when the hash differs, so rebuilds stay bit-identical (CI
  // site-freshness) and a change to one page no longer moves all of them.
  // The hash is taken before dateModified is stamped, then the same date goes
  // into the page's JSON-LD.
  const manifestPath = path.join(ROOT, 'site', 'sitemap-lastmod.json');
  const manifest = readJson(manifestPath);
  const nextManifest = {};
  const today = new Date().toISOString().split('T')[0];
  const stampPage = (rel) => {
    if (nextManifest[rel]) return;
    const fp = path.join(DIST, rel);
    const html = read(fp);
    if (!html) throw new Error(`sitemap: ${rel} missing from dist — cannot compute lastmod`);
    const hash = crypto.createHash('sha256').update(html).digest('hex').slice(0, 16);
    const prev = manifest[rel];
    // First time a page is tracked: seed with the git-derived date (no invented history).
    const date = prev && prev.hash === hash ? prev.lastmod
      : prev ? today
      : pageLastmod(sitemapSources(rel, adrs));
    nextManifest[rel] = { hash, lastmod: date };
    fs.writeFileSync(fp, stampDate(html, date), 'utf8');
  };
  const contentLastmod = (pagePath) => {
    const rel = pagePath || 'index.html';
    stampPage(rel);
    return nextManifest[rel].lastmod;
  };
  // Sitemap pages first (stable manifest order), then pages outside the sitemap.
  allPages.forEach(([pagePath]) => contentLastmod(pagePath));
  [...pendingDatePages]
    .map(fp => path.relative(DIST, fp).split(path.sep).join('/'))
    .sort()
    .forEach(stampPage);
  pendingDatePages.clear();

  const urls = allPages.map(([pagePath, freq, prio]) => {
    const url = pagePath ? `${SITE_URL}/${pagePath}` : SITE_URL;
    const lastmod = contentLastmod(pagePath);
    return `  <url>\n    <loc>${url}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n  </url>`;
  }).join('\n');

  fs.writeFileSync(manifestPath, JSON.stringify(nextManifest, null, 2) + '\n', 'utf8');
  write(path.join(DIST, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n'));
}

// ─── LOAD ADRS ──────────────────────────────────────────────────────────────
// Maps an ADR's `Status:` line to one of the four states decisions/README.md allows
// (proposed | active | superseded | deprecated) and to the agtc-badge variant that
// guidelines/components/badge.md assigns to that kind of status. Anything that is not
// recognisably proposed, superseded or deprecated is treated as active — the badge
// used to be hardcoded to "Active" for every ADR, whatever its real status.
function adrStatus(raw) {
  // Only the leading word counts (after any emoji): "Active — … superseded by ADR-104"
  // is still an active ADR whose detail mentions another one (ADR-065).
  const s = raw.replace(/^[^a-zà-ÿ]+/i, '').toLowerCase();
  if (/^(deprecated|d[ée]pr[ée]ci[ée])/.test(s)) return { key: 'deprecated' };
  if (/^(superseded|remplac[ée])/.test(s)) return { key: 'superseded' };
  if (/^(proposed|propos[ée])/.test(s)) return { key: 'proposed' };
  return { key: 'active' };
}
function loadADRs() {
  const files = fs.readdirSync(DEC_DIR).filter(f => f.match(/^ADR-\d+.*\.md$/i) && f !== 'README.md');
  return files.map(f => {
    const content = read(path.join(DEC_DIR, f));
    const numMatch = f.match(/^ADR-(\d+)/i);
    const num = numMatch ? parseInt(numMatch[1], 10) : 0;
    const titleMatch = content.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1].replace(/^ADR-\d+\s*—?\s*/,'').trim() : f;
    const dateMatch = content.match(/\*\*Date\s*:\*\*\s*(.+)/);
    // Matches both the French label (ADR-001–070, untranslated frontmatter) and the
    // English one (ADR-071+, and the translated English section of older ADRs — see
    // ADR-071). English always comes first in a bilingual file, so a single match()
    // naturally picks the right one for both cases.
    const decidersMatch = content.match(/\*\*(?:D[ée]cideurs|Decision-makers)\s*:\*\*\s*(.+)/);
    const typeMatch = content.match(/\*\*Type\s*:\*\*\s*(.+)/);
    // Same English-first logic as decidersMatch: "Status" (ADR-071+ and translated
    // sections) or "Statut" (untranslated French frontmatter).
    const statusMatch = content.match(/\*\*(?:Status|Statut)\s*:\*\*\s*(.+)/);
    const slug = `adr-${String(num).padStart(3,'0')}`;
    return { num, title, date: dateMatch ? dateMatch[1].trim() : '2026-05-28', deciders: decidersMatch ? decidersMatch[1].trim() : '', type: typeMatch ? typeMatch[1].trim() : '', status: adrStatus(statusMatch ? statusMatch[1] : ''), slug, content, file: f };
  }).sort((a,b) => a.num - b.num);
}

// ─── CHANGELOG ────────────────────────────────────────────────────────
// One entry per version, the latest first. Items hold HTML, in both languages.
const CHANGELOG = [
  {
    id: 'unreleased', ver: 'Unreleased', date: '',
    sections: [
      { fr:'Pages de présentation', en:'Marketing pages', items:[
        {fr:'Neuf pages refaites : accueil, Pourquoi, Architecture, Qualité, IA, Démarrer, Documentation, Librairie Figma et Agents IA ; chaque choix montré renvoie à la décision qui l\'explique',en:'Nine pages redone: home, Why, Architecture, Quality, AI, Get started, Documentation, Figma library and AI agents; each choice shown links to the decision that explains it'},
        {fr:'L\'accueil montre toutes les décisions et leurs liens ; un curseur les parcourt dans l\'ordre des dates',en:'The home page shows every decision and its links; a slider goes through them by date'},
        {fr:'Illustrations dessinées en code, en clair comme en sombre, à la place de 4,9 Mo d\'images (ADR-118)',en:'Illustrations drawn in code, in light and dark, in place of 4.9 MB of images (ADR-118)'},
        {fr:'Special Gothic pour ces pages ; Atkinson Hyperlegible reste la police du produit et de la documentation (ADR-117)',en:'Special Gothic for these pages; Atkinson Hyperlegible stays the typeface of the product and the documentation (ADR-117)'},
        {fr:'Recherche dans toutes les pages et les décisions, depuis la page Documentation',en:'Search across all pages and decisions, from the Documentation page'},
        {fr:'Une section pour les designers et une pour les développeurs, sur l\'accueil, dans Démarrer et dans la Documentation',en:'One section for designers and one for developers, on the home page, in Get started and in Documentation'},
        {fr:'Démarrer installe et applique les polices des deux contextes, produit et marketing ; le thème Angular Material, incomplet, n\'y est plus',en:'Get started installs and applies the typefaces of both contexts, product and marketing; the Angular Material theme, incomplete, is no longer listed'},
        {fr:'Sept styles de texte en Special Gothic dans la librairie Figma, sous <code>typography/marketing/</code> (ADR-117)',en:'Seven text styles in Special Gothic in the Figma library, under <code>typography/marketing/</code> (ADR-117)'},
      ]},
      { fr:'Documentation', en:'Documentation', items:[
        {fr:'Fondations en six pages : aperçu, couleurs, typographie, espacement, icônes et contextes',en:'Foundations in six pages: overview, colors, typography, spacing, icons and contexts'},
        {fr:'Tokens : un token à la fois, de sa valeur au composant qui l\'utilise, avec une recherche et les deux thèmes',en:'Tokens: one token at a time, from its value to the component that uses it, with a search and both themes'},
        {fr:'Composants : chaque règle à côté de son résultat, de son token et de son code ; attributs, événements et contenus viennent du paquet npm',en:'Components: each rule beside its result, its token and its code; attributes, events and slots come from the npm package'},
        {fr:'Décisions : une liste avec recherche et tri, et les décisions liées sur chaque page',en:'Decisions: a list with search and sorting, and the linked decisions on each page'},
        {fr:'Contrôles : deux pages de plus, la langue du dépôt et le suivi du projet ; ce qui bloque un commit ou une fusion est dit sur chacune',en:'Checks: two more pages, the repository language and project tracking; each one says whether it blocks a commit or a merge'},
        {fr:'Le rapport d\'accessibilité lit ses couleurs dans les tokens, en clair et en sombre ; quatre d\'entre elles étaient périmées',en:'The accessibility report reads its colors from the tokens, in light and in dark; four of them were out of date'},
        {fr:'Le brief IA est généré à partir du système : composants, tokens et liste complète des décisions',en:'The AI brief is generated from the system: components, tokens and the full list of decisions'},
      ]},
      { fr:'Cadre du site', en:'Site frame', items:[
        {fr:'Nouvel en-tête, nouvelles listes latérales et nouveau pied de page, sur toutes les pages ; le menu mène directement aux fondations, aux tokens, aux composants et aux décisions',en:'New header, side lists and footer on every page; the menu leads straight to foundations, tokens, components and decisions'},
        {fr:'Démarrer est un bouton, après le menu ; Storybook, GitHub, la langue et le thème forment un groupe à part, dans l\'en-tête de chaque page',en:'Get started is a button, after the menu; Storybook, GitHub, the language and the theme form a group of their own, in the header of every page'},
        {fr:'Chaque page suit le thème choisi, ou celui de l\'appareil, dès le premier affichage, page d\'accueil comprise (ADR-119)',en:'Every page follows the chosen theme, or the theme of the device, from the first paint, home page included (ADR-119)'},
        {fr:'Sur téléphone, plus aucun texte n\'est coupé sur le côté des pages Changelog, Couleurs, Typographie et Button',en:'On phones, the Changelog, Colors, Typography and Button pages no longer cut off text on the side'},
        {fr:'Un lien partagé en français garde le français sur les pages suivantes, titre de la page compris',en:'A link shared in French keeps French on the next pages, page title included'},
        {fr:'Avec un lecteur d\'écran, un nom de token se lit en une fois, et chaque exemple dessiné dit ce qu\'il montre',en:'With a screen reader, a token name is read in one go, and every drawn example says what it shows'},
        {fr:'Changer de thème, de langue, de couleur ou de décision est annoncé par un lecteur d\'écran',en:'A change of theme, language, color or decision is announced by a screen reader'},
      ]},
      { fr:'Mesure d\'audience', en:'Audience measurement', items:[
        {fr:'Mesure d\'audience avec Google Analytics, seulement après accord ; nouvelle <a href="privacy.html">page de confidentialité</a>, où l\'on peut changer d\'avis',en:'Audience measurement with Google Analytics, only after consent; new <a href="privacy.html">privacy page</a>, where the answer can be changed'},
      ]},
      { fr:'Composants de formulaire', en:'Form components', items:[
        {fr:'Un bouton, un champ, une case à cocher ou un interrupteur réactivé avec <code>disabled = false</code> fonctionne de nouveau ; il restait bloqué depuis la version 1.2.0',en:'A button, input, checkbox or toggle enabled again with <code>disabled = false</code> works again; it had stayed blocked since version 1.2.0'},
        {fr:'Une case à cocher obligatoire et désactivée ne déclenche plus d\'erreur JavaScript',en:'A disabled required checkbox no longer raises a JavaScript error'},
      ]},
      { fr:'Bouton', en:'Button', items:[
        {fr:'L\'icône placée à côté d\'un texte est muette : un lecteur d\'écran ne dit plus son nom interne, comme « trash-2 »',en:'The icon next to a text is silent: a screen reader no longer says its internal name, such as "trash-2"'},
      ]},
      { fr:'Contrôle segmenté', en:'Segmented control', items:[
        {fr:'<code>agtc-segmented</code> : un lecteur d\'écran dit le choix qui vient d\'être fait',en:'<code>agtc-segmented</code>: a screen reader says the choice that was just made'},
      ]},
      { fr:'Focus des composants', en:'Component focus', items:[
        {fr:'<code>focus()</code> fonctionne sur huit composants : il place le focus sur le contrôle interne, ou sur l\'élément sélectionné d\'un groupe radio, d\'un segmenté ou d\'onglets (ADR-116)',en:'<code>focus()</code> works on eight components: it moves the focus to the inner control, or to the selected item of a radio group, a segmented control or tabs (ADR-116)'},
      ]},
      { fr:'Onglets', en:'Tabs', items:[
        {fr:'<code>agtc-tabs</code> : la touche Tab atteint toujours un onglet, même quand aucun n\'est actif (onglets faits seulement de liens, ou onglet actif retiré)',en:'<code>agtc-tabs</code>: the Tab key always reaches a tab, even when none is active (tabs made only of links, or active tab removed)'},
      ]},
      { fr:'Couleurs', en:'Colors', items:[
        {fr:'Toutes les couleurs viennent de Radix Colors, sans modification, en clair et en sombre ; seuls le blanc pur et les deux couleurs du logo font exception (ADR-114)',en:'Every color comes from Radix Colors, unmodified, in light and dark; pure white and the two logo colors are the only exceptions (ADR-114)'},
        {fr:'Accent : Crimson. Couleur secondaire : Bronze. Avertissement : Amber. Gris : Slate. L\'information reste bleue en mode sombre, au lieu de prendre le turquoise de la marque (ADR-114)',en:'Accent: Crimson. Secondary: Bronze. Warning: Amber. Grays: Slate. Information stays blue in dark mode instead of taking the brand teal (ADR-114)'},
        {fr:'Le succès passe à Radix Grass, bien distinct du turquoise ; nouveau token <code>feedback.success-solid</code> pour les coches et pastilles pleines (ADR-112)',en:'Success moves to Radix Grass, clearly distinct from the teal; new token <code>feedback.success-solid</code> for filled marks and status dots (ADR-112)'},
        {fr:'Le turquoise reprend les paliers exacts de Radix ; nouveau token <code>action.primary-text</code> pour les liens, boutons secondaires et onglets actifs (ADR-113)',en:'Teal uses the exact Radix steps again; new token <code>action.primary-text</code> for links, secondary buttons and active tabs (ADR-113)'},
      ]},
      { fr:'Typographie marketing et illustrations', en:'Marketing typography and illustrations', items:[
        {fr:'28 nouveaux tokens : une police pour les pages marketing (ADR-117) et cinq matières pour des illustrations dessinées en code, en clair et en sombre (ADR-118)',en:'28 new tokens: a typeface for marketing pages (ADR-117) and five materials for illustrations drawn in code, in light and dark (ADR-118)'},
      ]},
      { fr:'Tokens de composant du site', en:'Component tokens on the site', items:[
        {fr:'Le site reprend les 189 tokens de composant tels que les composants publiés les lisent ; 26 manquaient, dont ceux des cases à cocher et des boutons radio, affichés sans bordure ni fond',en:'The site takes all 189 component tokens as the published components read them; 26 were missing, including those of checkboxes and radio buttons, shown with no border or background'},
        {fr:'Les tableaux de tokens des pages composant sont générés depuis <code>component.json</code> ; neuf lignes nommaient une autre référence, et les pages Checkbox, Radio et Toggle affichaient des noms de tokens qui n\'existent pas',en:'The token tables of the component pages are generated from <code>component.json</code>; nine rows named another reference, and the Checkbox, Radio and Toggle pages showed token names that do not exist'},
      ]},
      { fr:'Échelles fermées', en:'Closed scales', items:[
        {fr:'Chaque token sémantique cite un primitif, sans valeur en dur ni calcul ; les primitifs suivent trois échelles fermées : espacements, rayons et largeurs (ADR-120)',en:'Every semantic token cites a primitive, with no raw value or calculation; the primitives follow three closed scales: spacing, radii and widths (ADR-120)'},
        {fr:'Coins moins arrondis : 4px pour les boutons et les champs (6px avant), 8px pour les cartes, les tableaux, les bannières et les blocs de code (10px avant), 2px pour les cases à cocher (6px avant)',en:'Less rounded corners: 4px for buttons and inputs (was 6px), 8px for cards, tables, banners and code blocks (was 10px), 2px for checkboxes (was 6px)'},
        {fr:'Ombres de carte et d\'en-tête légèrement ajustées ; sections de page à 1200px (1180px avant) et textes d\'introduction à 720px (700px avant)',en:'Card and header shadows slightly adjusted; page sections at 1200px (was 1180px) and introduction text at 720px (was 700px)'},
      ]},
      { fr:'Décisions et explorateur de tokens', en:'Decisions and token explorer', items:[
        {fr:'Les pages des décisions affichent les listes numérotées, les puces écrites sur plusieurs lignes, les tableaux dans une liste et les cellules vides ; 106 pages sur 116 étaient touchées',en:'The decision pages show numbered lists, bullets written on several lines, tables inside a list and empty cells; 106 of the 116 pages were affected'},
        {fr:'L\'explorateur de tokens donne la référence des 173 tokens sémantiques qui en ont une ; la colonne affichait « — » partout',en:'The token explorer gives the reference of the 173 semantic tokens that have one; the column showed “—” everywhere'},
      ]},
      { fr:'Espacements de densité', en:'Density spacing', items:[
        {fr:'Les dix espacements <code>space.compact.*</code> et <code>space.comfortable.*</code> du paquet tokens ont leur valeur documentée ; ils étaient publiés sous forme de formules que les navigateurs ignorent, et valaient 0',en:'The ten <code>space.compact.*</code> and <code>space.comfortable.*</code> spacings of the tokens package have their documented value; they were published as formulas that browsers ignore, and resolved to 0'},
      ]},
      { fr:'Bouton critique', en:'Critical button', items:[
        {fr:'Un double-clic, une rafale de touchers ou la touche Entrée maintenue demandent la confirmation, mais ne confirment plus l\'action',en:'A double-click, a burst of taps or a held Enter key asks for confirmation but no longer confirms the action'},
        {fr:'La demande de confirmation est annoncée aux lecteurs d\'écran et fait partie du nom d\'un bouton qui a l\'attribut <code>label</code>',en:'The confirmation request is announced to screen readers and is part of the name of a button that has <code>label</code>'},
      ]},
      { fr:'Textes des composants', en:'Component text', items:[
        {fr:'Chaque texte écrit par un composant se remplace par un attribut, avec les mêmes valeurs par défaut en anglais : <code>agtc-input</code>, <code>agtc-radio-group</code>, <code>agtc-banner</code>, <code>agtc-button</code>, <code>agtc-link</code> et <code>agtc-image</code> (ADR-115)',en:'Every string a component writes itself can be replaced through an attribute, with the same English defaults: <code>agtc-input</code>, <code>agtc-radio-group</code>, <code>agtc-banner</code>, <code>agtc-button</code>, <code>agtc-link</code> and <code>agtc-image</code> (ADR-115)'},
      ]},
      { fr:'Formulaires', en:'Forms', items:[
        {fr:'Les champs <code>agtc-*</code> participent aux <code>&lt;form&gt;</code> natifs : envoi, réinitialisation, validation, <code>&lt;fieldset&gt;</code> désactivé ; <code>agtc-button type="submit"</code> envoie le formulaire ; <code>required</code> ajouté au groupe radio (ADR-111)',en:'The <code>agtc-*</code> form controls take part in native <code>&lt;form&gt;</code> elements: submission, reset, validation, disabled <code>&lt;fieldset&gt;</code>; <code>agtc-button type="submit"</code> submits the form; <code>required</code> added to the radio group (ADR-111)'},
      ]},
      { fr:'Corrections des formulaires', en:'Form fixes', items:[
        {fr:'Un gestionnaire de clic qui appelle <code>requestSubmit()</code> n\'envoie plus le formulaire deux fois',en:'A click handler that calls <code>requestSubmit()</code> no longer submits the form twice'},
        {fr:'<code>agtc-input</code> : Safari avec VoiceOver lit le message d\'erreur, et le navigateur l\'annonce quand il refuse l\'envoi',en:'<code>agtc-input</code>: Safari with VoiceOver reads the error message, and the browser announces it on a blocked submission'},
      ]},
      { fr:'Politique de version et de support', en:'Versioning and support policy', items:[
        {fr:'<code>VERSIONING.md</code> définit l\'API publique des deux paquets, la dépréciation (au moins 90 jours) et ce qui est pris en charge (ADR-110)',en:'<code>VERSIONING.md</code> defines the public API of both packages, deprecation (at least 90 days) and what is supported (ADR-110)'},
      ]},
      { fr:'Dates de modification du site', en:'Site modification dates', items:[
        {fr:'La page du composant <code>agtc-image</code>, absente du sitemap, y figure désormais',en:'The <code>agtc-image</code> component page, missing from the sitemap, is now listed'},
        {fr:'Le <code>lastmod</code> du sitemap et le <code>dateModified</code> JSON-LD d\'une page ne changent plus que si son contenu change : auparavant, chaque commit touchant les sources du site datait toutes les pages du jour',en:'A page\'s sitemap <code>lastmod</code> and JSON-LD <code>dateModified</code> now change only when its content changes: before, any commit touching the site sources dated every page that day'},
      ]},
      { fr:'Documentation pour les équipes consommatrices', en:'Consumer documentation', items:[
        {fr:'Le chargement des polices Atkinson Hyperlegible, que les paquets ne livrent pas, est documenté sur la page Démarrer et dans les READMEs ; le README racine commence par l\'installation depuis npm',en:'Loading the Atkinson Hyperlegible fonts, which the packages do not ship, is now documented on the Get started page and in the READMEs; the root README starts with the npm install'},
      ]},
      { fr:'Nouveau composant — liste de choix', en:'New component — select', items:[
        {fr:'<code>agtc-select</code> : un choix parmi une liste, de la même famille qu\'<code>agtc-input</code>. La liste ouverte est entièrement aux couleurs d\'Agentica, et non celle du système d\'exploitation. Elle suit le modèle ARIA « select-only combobox » : clavier complet, recherche par frappe, options désactivées, groupes (ADR-122)',en:'<code>agtc-select</code>: a choice from a list, of the same family as <code>agtc-input</code>. The open list is fully in Agentica\'s colors, not the operating system\'s. It follows the ARIA select-only combobox model: full keyboard, type-ahead, disabled options, groups (ADR-122)'},
        {fr:'La valeur choisie porte une coche, la ligne en cours un fond et un cadre : les deux ne se confondent pas. La liste s\'ouvre sous le champ, ou au-dessus quand la place manque. Les options viennent de la propriété <code>options</code>',en:'The chosen value carries a checkmark, the current row a background and a frame: the two are never mistaken. The list opens below the field, or above it when there is no room. Options come from the <code>options</code> property'},
        {fr:'Revue de patterns faite sur le W3C (APG), NN/g, GOV.UK, NYSDS, Carbon, Atlassian et Material 3 ; une vérification au lecteur d\'écran par une personne reste à faire avant la livraison',en:'Pattern review done on the W3C (APG), NN/g, GOV.UK, NYSDS, Carbon, Atlassian and Material 3; a screen-reader check by a person is still due before release'},
      ]},
      { fr:'Nouveau composant — zone de texte', en:'New component — textarea', items:[
        {fr:'<code>agtc-textarea</code> : champ de plusieurs lignes, de la même famille qu\'<code>agtc-input</code> (mêmes tokens, libellé, aide et erreur, association aux formulaires). <code>rows</code> règle la hauteur, <code>resizable</code> ajoute une poignée verticale (ADR-121)',en:'<code>agtc-textarea</code>: a multi-line field of the same family as <code>agtc-input</code> (same tokens, label, help and error, form association). <code>rows</code> sets the height, <code>resizable</code> adds a vertical handle (ADR-121)'},
        {fr:'Une seule limite, <code>maxlength</code> : elle affiche un compteur et ne bloque jamais la frappe. Au-delà, le champ devient rouge, dit combien de caractères sont en trop, et le formulaire refuse l\'envoi. Les lecteurs d\'écran entendent le compte quand on s\'arrête d\'écrire',en:'One limit, <code>maxlength</code>: it shows a counter and never blocks typing. Past it, the field turns red, says how many characters are too many, and the form refuses to submit. Screen readers hear the count when you stop typing'},
        {fr:'Revue de patterns faite sur GOV.UK, Atlassian, Material 3, USWDS, NYSDS, Web Awesome et Carbon ; page du composant, histoires Storybook et tests ajoutés',en:'Pattern review done on GOV.UK, Atlassian, Material 3, USWDS, NYSDS, Web Awesome and Carbon; component page, Storybook stories and tests added'},
      ]},
      { fr:'Paquet components — skill pour agents', en:'Components package — agent skill', items:[
        {fr:'<code>@agentica-ds/components</code> publie désormais un <code>SKILL.md</code> et un dossier <code>references/</code> (un fichier par élément : attributs, événements avec leur <code>detail</code>, slots, parts). Le catalogue et les fiches sont générés depuis <code>custom-elements.json</code> à chaque build ; seul le texte éditorial (règles, installation, formulaires, thème sombre) est écrit à la main. Un test de gouvernance échoue si un élément du manifeste manque au skill',en:'<code>@agentica-ds/components</code> now publishes a <code>SKILL.md</code> and a <code>references/</code> folder (one file per element: attributes, events with their <code>detail</code>, slots, parts). The catalogue and the references are generated from <code>custom-elements.json</code> on every build; only the editorial text (rules, installation, forms, dark mode) is written by hand. A governance test fails if an element of the manifest is missing from the skill'},
      ]},
      { fr:'Paquet components — manifeste et types', en:'Components package — manifest and types', items:[
        {fr:'<code>@agentica-ds/components</code> publie désormais <code>custom-elements.json</code> (Custom Elements Manifest : attributs, propriétés, événements avec le type de leur <code>detail</code>, slots, CSS parts) et des déclarations TypeScript : chaque élément <code>agtc-*</code> est typé dans <code>HTMLElementTagNameMap</code>, avec des surcharges <code>addEventListener</code> typées par élément. Le manifeste est généré à la publication par <code>@custom-elements-manifest/analyzer</code> à partir du JSDoc ajouté aux 18 composants (descriptions seulement, aucun changement de comportement), jamais committé ; les déclarations en sont dérivées, donc elles ne divergent pas. Un test de gouvernance installe le tarball dans un projet vide et le compile sous <code>tsc --strict</code>',en:'<code>@agentica-ds/components</code> now publishes <code>custom-elements.json</code> (Custom Elements Manifest: attributes, properties, events with their <code>detail</code> type, slots, CSS parts) and TypeScript declarations: every <code>agtc-*</code> element is typed in <code>HTMLElementTagNameMap</code>, with per-element typed <code>addEventListener</code> overloads. The manifest is generated at publish time by <code>@custom-elements-manifest/analyzer</code> from JSDoc added to the 18 components (descriptions only, no behaviour change) and never committed; the declarations are derived from it, so they cannot diverge. A governance test installs the tarball in an empty project and compiles it under <code>tsc --strict</code>'},
        {fr:'README du paquet corrigé : l\'import par composant s\'écrit sans extension (<code>@agentica-ds/components/agtc-button</code>) ; la forme <code>agtc-button.js</code> documentée ne se résolvait pas à travers les <code>exports</code>',en:'Package README fixed: per-component imports are extension-less (<code>@agentica-ds/components/agtc-button</code>); the documented <code>agtc-button.js</code> form did not resolve through the package <code>exports</code>'},
      ]},
      { fr:'Exemples par framework', en:'Framework examples', items:[
        {fr:'<code>framework-examples/angular-app</code> : application Angular standalone (sans zone, signals, templates stricts, sans Angular Material) qui rend les mêmes trois pages et importe les mêmes tests partagés. La matrice CI la teste sur Angular 21 (Node 20) et Angular 22 (Node 24). Son README documente la friction mesurée : <code>ngModel</code> et les formulaires réactifs ne fonctionnent qu\'avec <code>agtc-input</code> (via <code>ngDefaultControl</code>), les événements arrivent en <code>Event</code> brut, <code>CUSTOM_ELEMENTS_SCHEMA</code> désactive la vérification des gabarits, et l\'import global pèse environ 570 ko de plus qu\'un import composant par composant',en:'<code>framework-examples/angular-app</code>: standalone Angular app (zoneless, signals, strict templates, no Angular Material) rendering the same three pages and importing the same shared tests. The CI matrix tests it on Angular 21 (Node 20) and Angular 22 (Node 24). Its README documents the measured friction: <code>ngModel</code> and reactive forms only work with <code>agtc-input</code> (through <code>ngDefaultControl</code>), events arrive as a plain <code>Event</code>, <code>CUSTOM_ELEMENTS_SCHEMA</code> turns template checking off, and the global import costs about 570 kB more than importing components one by one'},
        {fr:'<code>framework-examples/</code> remplace <code>starter-kit/</code> (dont les dépendances <code>^0.1.3</code> ne fonctionnaient plus contre les versions publiées) : un exemple par framework, qui consomme les paquets npm publiés et rend les mêmes trois pages (<code>/kitchen-sink</code>, <code>/forms</code>, <code>/events</code>). Premier exemple : <code>vanilla-vite/</code> (HTML, JavaScript et Vite)',en:'<code>framework-examples/</code> replaces <code>starter-kit/</code> (whose <code>^0.1.3</code> dependencies no longer worked against the published versions): one example per framework, consuming the published npm packages and rendering the same three pages (<code>/kitchen-sink</code>, <code>/forms</code>, <code>/events</code>). First example: <code>vanilla-vite/</code> (HTML, JavaScript and Vite)'},
        {fr:'<code>framework-examples/shared-tests/</code> : assertions Playwright indépendantes du framework, importées par chaque exemple (18 composants définis et mis à niveau, formulaire, événements, aucune erreur console). Nouveau workflow <code>framework-examples.yml</code> : une matrice lue dans <code>matrix.json</code>, exécutée sur chaque changement des exemples et chaque lundi pour détecter une publication qui les casserait',en:'<code>framework-examples/shared-tests/</code>: framework-independent Playwright assertions imported by every example (18 components defined and upgraded, form, events, no console errors). New <code>framework-examples.yml</code> workflow: a matrix read from <code>matrix.json</code>, run on every change to the examples and every Monday to catch a release that would break them'},
      ]},
      { fr:'Gouvernance — skills Claude Code et tests du découplage', en:'Governance — Claude Code skills and decoupling tests', items:[
        {fr:'6 skills personnalisés (<code>quality-gate</code>, <code>ux-pattern-review</code>, <code>ai-component-metadata</code>, <code>ai-ds-composer</code>, <code>codebase-index</code>, <code>post-change-pipeline</code>) déplacés de fichiers plats <code>.claude/skills/&lt;nom&gt;.md</code>, invisibles au loader de Claude Code, vers le format qu\'il découvre réellement (<code>&lt;nom&gt;/SKILL.md</code>). Constaté dans cet ordre : le répertoire seul a suffi à faire apparaître les 6 dans la liste des skills invocables, avant l\'ajout de tout frontmatter (description de repli affichée à ce stade) ; le frontmatter YAML ajouté ensuite n\'a fait que remplacer cette description de repli par la description réelle. Convention actée dans <code>ADR-097</code> (#122, PR #125)',en:'6 custom skills (<code>quality-gate</code>, <code>ux-pattern-review</code>, <code>ai-component-metadata</code>, <code>ai-ds-composer</code>, <code>codebase-index</code>, <code>post-change-pipeline</code>) moved from flat <code>.claude/skills/&lt;name&gt;.md</code> files, invisible to Claude Code\'s skill loader, to the format it actually discovers (<code>&lt;name&gt;/SKILL.md</code>). Observed in this order: the directory alone was enough to make all 6 appear in the invocable-skill list, before any frontmatter was added (a fallback description shown at that stage); the YAML frontmatter added afterward only replaced that fallback with the real description. Convention recorded in <code>ADR-097</code> (#122, PR #125)'}, // audit-ignore: PR/issue numbers, not colors
        {fr:'<code>decisions/CHANGELOG-structure.md</code> créé : journal des déplacements/renommages mécaniques, distinct du <i>pourquoi</i> immuable d\'une ADR ; <code>decisions/README.md</code> gagne une note précisant qu\'un déplacement de fichier ne rend jamais seul une ADR <code>Superseded</code> (ADR-097, PR #125)',en:'<code>decisions/CHANGELOG-structure.md</code> created: a log of mechanical relocations/renames, distinct from an ADR\'s immutable <i>why</i>; <code>decisions/README.md</code> gains a note that a file move alone never marks an ADR <code>Superseded</code> (ADR-097, PR #125)'}, // audit-ignore: PR number, not a color
        {fr:'3 des 9 tests de la campagne C3 (frontière core/personnalisation du Clone) ajoutés sous <code>tests/governance/</code> : personnalisation appliquée à chacun des 5 paliers réels sans changement sous <code>core/</code> (<code>clone-personalization-tiers.spec.js</code>), réinstallation de <code>core/</code> qui écrase une modification directe sans perdre la personnalisation adjacente (<code>clone-core-reinstall-preserves-personalization.spec.js</code>), et — validation locale, sans lecture réseau, donc sans comparaison au paquet réellement publié sur le registre npm — la preuve que reconstruire <code>@agentica-ds/tokens</code>/<code>@agentica-ds/components</code> depuis la source versionnée est déterministe (deux reconstructions consécutives identiques), strictement identique à cette source (copie verbatim de <code>components/</code> et des quatre <code>tokens/*.json</code>), sans dérive R3/R4 (<code>packages-published-build-determinism.spec.js</code>). Les 6 autres tests de la campagne restent différés ou hors périmètre : <code>C3-03/04/05/07</code> faute de paquet npm distribué pour le core du Clone, <code>C3-06</code> faute d\'un <code>agentica.config.js</code> existant à valider, <code>C3-08</code> hors périmètre (test humain à froid) (PR #124)',en:'3 of campaign C3\'s 9 tests (the Clone\'s core/personalization boundary) added under <code>tests/governance/</code>: personalization applied at each of the 5 real tiers with no change under <code>core/</code> (<code>clone-personalization-tiers.spec.js</code>), reinstalling <code>core/</code> overwrites a direct modification without losing the adjacent personalization (<code>clone-core-reinstall-preserves-personalization.spec.js</code>), and — local validation, no network read, so no comparison against the package actually published on the npm registry — proof that rebuilding <code>@agentica-ds/tokens</code>/<code>@agentica-ds/components</code> from tracked source is deterministic (two consecutive rebuilds identical), strictly identical to that source (verbatim copy of <code>components/</code> and the four <code>tokens/*.json</code> files), with no R3/R4 drift (<code>packages-published-build-determinism.spec.js</code>). The campaign\'s 6 remaining tests stay deferred or out of scope: <code>C3-03/04/05/07</code> for lack of a distributed npm package for the Clone\'s core, <code>C3-06</code> for lack of an existing <code>agentica.config.js</code> to validate, <code>C3-08</code> out of scope (a cold, human usability test) (PR #124)'}, // audit-ignore: PR number, not a color
        {fr:'Campagne C4 (Master Skill) exécutée de bout en bout, protocole du plan de tests respecté à la lettre : dossier isolé hors du repo, agent neuf sans accès à ce dépôt. Les 5 phases s\'enchaînent dans l\'ordre attendu avec une pause de confirmation humaine à chacune des 5 frontières (<code>C4-02</code>, <code>C4-03</code> ✅), et l\'instance produite fait réellement mordre ses propres lints et validations de tokens dans les deux sens, rouge sur violation injectée puis vert après nettoyage (<code>C4-04</code> ✅, portée réduite — aucun <code>core/</code> construit à ce stade pour exercer la règle d\'accessibilité). Un vrai défaut trouvé (<code>C4-01</code> ❌ au sens strict) : les scripts d\'audit produits en Phase 03 plantaient sur l\'absence de <code>core/</code> au lieu de sortir proprement, révélé seulement après le commit fondateur, lors d\'une vérification <code>npm install</code> + <code>npm run audit</code> demandée après coup — pas une étape du script lui-même. Corrigé dans <code>master-skill/execution/03-audit-setup.md</code> : la phase doit désormais s\'exécuter réellement avant d\'être présentée à l\'humain, gérer l\'absence de <code>core/</code> par un exit propre, et produire un <code>.gitignore</code>',en:'Campaign C4 (Master Skill) run end-to-end, the test plan\'s protocol followed to the letter: an isolated folder outside the repo, a fresh agent with no access to this repository. The 5 phases run in the expected order with an explicit human-confirmation pause at each of the 5 boundaries (<code>C4-02</code>, <code>C4-03</code> ✅), and the produced instance makes its own lints and token validations genuinely bite in both directions — red on an injected violation, green after cleanup (<code>C4-04</code> ✅, reduced scope — no <code>core/</code> was built at this stage to exercise the accessibility rule). One real defect found (<code>C4-01</code> ❌ in the strict sense): the audit scripts produced in Phase 03 crashed on the absence of <code>core/</code> instead of exiting cleanly, only surfaced after the founding commit, during an <code>npm install</code> + <code>npm run audit</code> check requested afterward — not a step of the script itself. Fixed in <code>master-skill/execution/03-audit-setup.md</code>: the phase must now actually run before being presented to the human, handle the absence of <code>core/</code> with a clean exit, and produce a <code>.gitignore</code>'},
      ]},
      { fr:'Audit — règle 4 bloquante en CI', en:'Audit — Rule 4 now blocking in CI', items:[
        {fr:'<code>scripts/audit-tokens.js</code> : le motif <code>primitive-direct</code> passe de <code>warning</code> à <code>error</code> — <code>--ci</code> échoue désormais sur toute primitive consommée directement (règle 4 de <code>GOVERNANCE.md</code>, ADR-098, amende le comportement décrit dans ADR-012). L\'exemption des replis littéraux <code>var(--x, #fff)</code> ne couvre plus ce motif. Seule occurrence réelle : <code>--site-violet</code>, conservée sous <code>audit-ignore</code> justifié en attendant un token sémantique violet',en:'<code>scripts/audit-tokens.js</code>: the <code>primitive-direct</code> pattern moves from <code>warning</code> to <code>error</code> — <code>--ci</code> now fails on any primitive consumed directly (Rule 4 of <code>GOVERNANCE.md</code>, ADR-098, amends the behavior described in ADR-012). The literal-fallback exemption <code>var(--x, #fff)</code> no longer covers this pattern. Only real occurrence: <code>--site-violet</code>, kept under a justified <code>audit-ignore</code> until a semantic violet token exists'},
        {fr:'<code>scripts/audit-tokens.js</code> : le filtre <code>f.includes(\'dist\')</code> testait une sous-chaîne du chemin absolu — tout fichier dont le chemin contenait « dist » (un dossier <code>distribution/</code>, ou un clone du repo sous <code>~/distrib/</code>) échappait silencieusement à tout l\'audit, y compris <code>primitive-direct</code> désormais bloquant. Retiré : les dossiers <code>dist/</code> restent exclus par nom exact dans <code>getSourceFiles()</code>. Seule sortie générée qui n\'était exclue que par ce hasard, <code>tests/functional/fixtures/doc-generator-dist/</code>, est désormais listée explicitement dans <code>GENERATED_PATHS</code>. Et <code>--ci</code> fixe <code>process.exitCode</code> au lieu d\'appeler <code>process.exit(1)</code>, qui pouvait tronquer le détail des violations dans les logs CI (issue #118)',en:'<code>scripts/audit-tokens.js</code>: the <code>f.includes(\'dist\')</code> filter tested a substring of the absolute path — any file whose path contained “dist” (a <code>distribution/</code> folder, or a clone of the repo under <code>~/distrib/</code>) silently escaped the whole audit, including the now-blocking <code>primitive-direct</code>. Removed: <code>dist/</code> directories stay excluded by exact name in <code>getSourceFiles()</code>. The only generated output that was excluded by that accident, <code>tests/functional/fixtures/doc-generator-dist/</code>, is now listed explicitly in <code>GENERATED_PATHS</code>. And <code>--ci</code> sets <code>process.exitCode</code> instead of calling <code>process.exit(1)</code>, which could truncate the violation details in CI logs (issue #118)'}, // audit-ignore: issue number, not a color
        {fr:'<code>playwright.yml</code> : l\'étape « Upload updated snapshots » s\'exécute désormais en <code>always()</code> — un seul test rouge sans rapport ne jette plus les baselines correctement régénérées par <code>update_snapshots=true</code>, qui étaient jusqu\'ici écartées sans erreur (étape <code>skipped</code>). Un avertissement signale dans le résumé du run tout artefact issu d\'un run partiellement rouge, à relire avant de committer (issue #141)',en:'<code>playwright.yml</code>: the “Upload updated snapshots” step now runs under <code>always()</code> — a single unrelated failing test no longer discards baselines correctly regenerated by <code>update_snapshots=true</code>, which were until now silently dropped (step <code>skipped</code>). A warning in the run summary flags any artifact coming from a partially red run, to review before committing (issue #141)'}, // audit-ignore: issue number, not a color
        {fr:'Builds reproductibles : <code>style-dictionary/build.cjs</code> retire la ligne <code>Generated on &lt;date&gt;</code> que ses formats intégrés (CSS, JS, iOS, Android) tamponnaient avec l\'horloge — deux builds du même commit sont désormais identiques à l\'octet près, pour le paquet <code>@agentica-ds/tokens</code> publié comme pour <code>dist/tokens/</code> versionné. Le test C3-09 retire son contournement et compare les vrais octets publiés. Même correction pour <code>audit.html</code> : sa date provient de <code>git log</code> sur les sources de l\'audit plutôt que de l\'heure du build, ce qui permet à <code>site-freshness</code> de le vérifier à nouveau — un verdict d\'audit périmé resté commité passait jusqu\'ici inaperçu (issues #123, #134)',en:'Reproducible builds: <code>style-dictionary/build.cjs</code> drops the <code>Generated on &lt;date&gt;</code> line its built-in formats (CSS, JS, iOS, Android) stamped from the clock — two builds of the same commit are now byte-identical, for the published <code>@agentica-ds/tokens</code> package as well as the tracked <code>dist/tokens/</code>. The C3-09 test drops its workaround and compares the real published bytes. Same fix for <code>audit.html</code>: its date now comes from <code>git log</code> over the audit\'s sources instead of the build clock, so <code>site-freshness</code> checks it again — a stale committed audit verdict used to go unnoticed (issues #123, #134)'}, // audit-ignore: issue numbers, not colors
        {fr:'Titres d\'ADR : les spans de code Markdown (44 titres, ex. <code>agtc-input</code>) s\'affichent désormais en <code>&lt;code&gt;</code> dans le H1 de chaque page de décision et dans l\'index des décisions, au lieu de backticks bruts. Le texte est échappé d\'abord, puis enveloppé — le contenu d\'un span peut contenir <code>*</code>, <code>_</code> ou <code>&lt;</code>. Dans l\'index, le code d\'un titre n\'est plus coupé en plein mot (issue #147, volet B de #145)',en:'ADR titles: Markdown code spans (44 titles, e.g. <code>agtc-input</code>) now render as <code>&lt;code&gt;</code> in each decision page\'s H1 and in the decisions index, instead of raw backticks. Text is escaped first, then wrapped — a span\'s content may hold <code>*</code>, <code>_</code> or <code>&lt;</code>. In the index, code in a title no longer breaks mid-word (issue #147, part B of #145)'}, // audit-ignore: issue numbers, not colors
        {fr:'Storybook : les 7 stories d\'<code>agtc-image</code> s\'affichaient vides (14 captures Chromatic refusées). Deux causes : <code>.storybook/preview.js</code> n\'importait pas <code>agtc-image.js</code>, donc l\'élément n\'était jamais défini, et chaque story chargeait une image externe (<code>picsum.photos</code>) que le navigateur de capture de Chromatic ne récupère pas de façon fiable. Composant désormais enregistré, et images remplacées par des fixtures locales embarquées (<code>components/fixtures/</code>, JPEG + WebP) qui affichent leur propre format — la story WebP montre ainsi quelle source le navigateur a choisie (issue #151)',en:'Storybook: the 7 <code>agtc-image</code> stories rendered blank (14 Chromatic snapshots denied). Two causes: <code>.storybook/preview.js</code> never imported <code>agtc-image.js</code>, so the element was never defined, and every story loaded an external image (<code>picsum.photos</code>) that Chromatic\'s capture browser doesn\'t reliably fetch. The component is now registered, and the images are replaced by local bundled fixtures (<code>components/fixtures/</code>, JPEG + WebP) that print their own format — so the WebP story shows which source the browser picked (issue #151)'}, // audit-ignore: issue number, not a color
        {fr:'Storybook : <code>agtc-tabs</code> et <code>agtc-top-nav</code> n\'étaient jamais définis non plus (absents de <code>.storybook/preview.js</code>, non importés par leurs stories) — leurs 8 stories affichaient le HTML brut et leurs baselines Chromatic n\'avaient jamais vérifié le composant. Les deux sont désormais enregistrés ; les 104 stories ne contiennent plus aucun élément <code>agtc-*</code> non défini. Ce premier rendu réel a révélé un défaut de <code>agtc-top-nav</code>, suivi à part (issues #162, #164)',en:'Storybook: <code>agtc-tabs</code> and <code>agtc-top-nav</code> were never defined either (missing from <code>.storybook/preview.js</code>, not imported by their stories) — their 8 stories showed raw HTML and their Chromatic baselines had never checked the component. Both are now registered; none of the 104 stories contains an undefined <code>agtc-*</code> element anymore. This first real render surfaced an <code>agtc-top-nav</code> defect, tracked separately (issues #162, #164)'}, // audit-ignore: issue number, not a color
        {fr:'<code>agtc-top-nav</code> : les hrefs de type dossier (<code>\'../tokens/\'</code>), la forme documentée par la guideline du composant, sont désormais marqués actifs (<code>aria-current="page"</code> + indicateur) sur les pages de leur section — le dernier segment était lu comme un nom de fichier, aucun lien n\'était donc jamais actif avec cette forme. Le site, qui passe des hrefs <code>section/index.html</code>, n\'était pas touché. Test fonctionnel ajouté (<code>tests/functional/components/top-nav.spec.js</code>) ; les stories Storybook montrent enfin l\'état actif (issue #164)',en:'<code>agtc-top-nav</code>: directory-style hrefs (<code>\'../tokens/\'</code>), the form the component guideline documents, are now marked active (<code>aria-current="page"</code> + indicator) on their section\'s pages — the last segment was read as a file name, so no link was ever active with that form. The site, which passes <code>section/index.html</code> hrefs, was unaffected. Functional test added (<code>tests/functional/components/top-nav.spec.js</code>); the Storybook stories finally show the active state (issue #164)'}, // audit-ignore: issue number, not a color
        {fr:'<code>agtc-top-nav</code> : l\'ombre du panneau du menu mobile utilise désormais le token <code>semantic.shadow.raised</code>. Elle consommait <code>--agtc-shadow-md</code>, une variable définie uniquement par le CSS du site : dans toute application utilisant le paquet, le menu mobile n\'avait aucune ombre. Nouveau contrôle 5 de <code>scripts/audit-tokens.js</code> (bloquant en CI) : un composant ne peut consommer une variable <code>--agtc-*</code> absente de <code>@agentica-ds/tokens</code> que s\'il lui donne une valeur de repli ; test de gouvernance ajouté. Variante sombre des ombres suivie dans #210 (issue #208)',en:'<code>agtc-top-nav</code>: the mobile menu panel shadow now uses the <code>semantic.shadow.raised</code> token. It consumed <code>--agtc-shadow-md</code>, a variable defined only by the site CSS, so in any app using the package the mobile menu had no shadow. New check 5 in <code>scripts/audit-tokens.js</code> (blocking in CI): a component may only consume a <code>--agtc-*</code> variable missing from <code>@agentica-ds/tokens</code> if it gives it a fallback; governance test added. Dark-mode shadow variants tracked in #210 (issue #208)'}, // audit-ignore: issue number, not a color
        {fr:'ADR-103 — élévation en mode sombre : chaque token <code>semantic.shadow.*</code> non déprécié a désormais une variante sombre (même géométrie, opacité renforcée), et un nouveau token <code>background.surface-raised</code> éclaircit les menus, popovers et panneaux mobiles en sombre, comme chez Atlassian, Apple, Carbon et Radix. L\'échelle d\'ombres propre au site (<code>--agtc-shadow-sm/md/lg</code>) est retirée au profit des tokens. Nouveau contrôle 6 de <code>scripts/audit-tokens.js</code> (bloquant en CI) : une ombre sans variante sombre fait échouer l\'audit. <code>shadow.card-hover</code> est déprécié (issue #210)',en:'ADR-103 — dark-mode elevation: every non-deprecated <code>semantic.shadow.*</code> token now has a dark variant (same geometry, stronger opacity), and a new <code>background.surface-raised</code> token lightens menus, popovers and mobile panels in dark mode, as Atlassian, Apple, Carbon and Radix do. The site-only shadow scale (<code>--agtc-shadow-sm/md/lg</code>) is removed in favour of the tokens. New check 6 in <code>scripts/audit-tokens.js</code> (blocking in CI): a shadow with no dark variant fails the audit. <code>shadow.card-hover</code> is deprecated (issue #210)'}, // audit-ignore: issue number, not a color
        {fr:'Garde-fou <code>tests/governance/storybook-component-registration.spec.js</code> : échoue si un composant qui a des stories n\'est importé ni par <code>.storybook/preview.js</code> ni par sa propre story (en suivant les imports de façon transitive) — l\'élément n\'y serait jamais défini et Chromatic figerait un rendu vide. Ce trou était passé inaperçu deux fois (<code>agtc-image</code>, puis <code>agtc-tabs</code> et <code>agtc-top-nav</code>). Vérification statique, sans build Storybook, confrontée à un vrai build sur les 104 stories. Le gate PR Playwright se déclenche désormais aussi sur <code>components/**</code> et <code>.storybook/preview.js</code>, pour que ce contrôle tourne avant le merge',en:'Guard <code>tests/governance/storybook-component-registration.spec.js</code>: fails if a component with stories is imported neither by <code>.storybook/preview.js</code> nor by its own story (following imports transitively) — the element would never be defined there and Chromatic would baseline an empty render. That gap went unnoticed twice (<code>agtc-image</code>, then <code>agtc-tabs</code> and <code>agtc-top-nav</code>). Static check, no Storybook build, cross-checked against a real build on all 104 stories. The Playwright PR gate now also triggers on <code>components/**</code> and <code>.storybook/preview.js</code>, so this check runs before merge'},
        {fr:'Chromatic : quota de snapshots du plan gratuit de nouveau atteint. <code>chromatic.yml</code> ne se déclenche plus que sur ce qui construit Storybook (<code>components/</code>, <code>.storybook/</code>, <code>tokens/</code>, <code>style-dictionary/</code>, <code>package*.json</code>) — <code>site/build.js</code>, qui porte ce changelog, relançait à lui seul un build complet d\'environ 208 snapshots sur presque chaque PR. TurboSnap (<code>onlyChanged</code>) activé : seules les stories dont les dépendances ont changé sont capturées. Déclencheur passé de <code>pull_request</code> à <code>push</code> hors <code>main</code>, condition de TurboSnap. ADR-006 et documents de gouvernance mis à jour',en:'Chromatic: free-tier snapshot quota hit again. <code>chromatic.yml</code> now only triggers on what builds Storybook (<code>components/</code>, <code>.storybook/</code>, <code>tokens/</code>, <code>style-dictionary/</code>, <code>package*.json</code>) — <code>site/build.js</code>, which holds this changelog, alone triggered a full ~208-snapshot build on almost every PR. TurboSnap (<code>onlyChanged</code>) enabled: only stories whose dependencies changed get captured. Trigger moved from <code>pull_request</code> to <code>push</code> outside <code>main</code>, a TurboSnap requirement. ADR-006 and governance docs updated'},
        {fr:'<code>doc-generator</code> : chaque champ chemin/libellé du manifeste (<code>governance</code>, <code>site</code>, <code>tokens.*</code>, <code>components</code>, <code>audit.engine</code>) doit être une chaîne non vide — un mauvais type est rejeté en nommant le champ, le type attendu et le type reçu. Avant, un objet passait et s\'affichait « [object Object] » dans le site généré (sortie 0), et un nombre faisait planter <code>node:path</code> sans nommer le champ. Un fichier <code>site</code> qui n\'est pas du JSON valide nomme désormais le champ, le manifeste et le fichier. Aucune sortie écrite dans tous les cas de rejet ; le test de caractérisation #128 est remplacé par de vrais tests de rejet (issues #128, #129)',en:'<code>doc-generator</code>: every path/label manifest field (<code>governance</code>, <code>site</code>, <code>tokens.*</code>, <code>components</code>, <code>audit.engine</code>) must be a non-empty string — a wrong type is rejected, naming the field, the expected type and the type received. Before, an object went through and showed up as “[object Object]” in the generated site (exit 0), and a number crashed <code>node:path</code> without naming the field. A <code>site</code> file that isn\'t valid JSON now names the field, the manifest and the file. No output is written in any rejection case; the #128 characterization test is replaced by real rejection tests (issues #128, #129)'}, // audit-ignore: issue numbers, not colors
        {fr:'ADR-100 — le badge de conformité du <code>doc-generator</code> affiche un verdict d\'audit enregistré, jamais le drapeau <code>badgeEnabled</code>. Nouveau champ optionnel <code>audit.lastResult</code> (<code>passed</code>, <code>violationCount</code>, <code>ranAt</code>, <code>engine</code>), validé à la lecture ; sans lui, le site affiche « not verified » au lieu de « enabled ». Un audit stub n\'en enregistre jamais — celui du Clone l\'est encore, les sites affichent donc honnêtement « not verified ». <code>GOVERNANCE.md</code> gagne une phrase de principe, indépendante de tout outil (issue #130)',en:'ADR-100 — the <code>doc-generator</code> compliance badge shows a recorded audit verdict, never the <code>badgeEnabled</code> flag. New optional field <code>audit.lastResult</code> (<code>passed</code>, <code>violationCount</code>, <code>ranAt</code>, <code>engine</code>), validated on read; without it the site shows “not verified” instead of “enabled”. A stub audit never records one — the Clone\'s still is, so sites honestly show “not verified”. <code>GOVERNANCE.md</code> gains one tool-agnostic principle sentence (issue #130)'}, // audit-ignore: issue number, not a color
        {fr:'ADR-101 — le gate PR de <code>playwright.yml</code> (« Governance &amp; accessibility fixtures ») peut devenir un check obligatoire de <code>main</code> : le filtre <code>paths</code> du déclencheur <code>pull_request</code> est retiré (un check obligatoire sauté par ce filtre reste « en attente » et bloque toute PR) et le périmètre passe dans le job, via une étape <code>dorny/paths-filter</code> qui conditionne chaque étape suivante. Une PR hors périmètre passe en quelques secondes ; le test de couverture du gate verrouille ce montage (issue #149)',en:'ADR-101 — the <code>playwright.yml</code> PR gate (“Governance &amp; accessibility fixtures”) can become a required check on <code>main</code>: the <code>pull_request</code> trigger\'s <code>paths</code> filter is removed (a required check skipped by it stays “pending” and blocks every PR) and the scope moves inside the job, via a <code>dorny/paths-filter</code> step that guards every later step. An out-of-scope PR passes in seconds; the gate coverage test locks this setup (issue #149)'}, // audit-ignore: issue number, not a color
        {fr:'Clone : le test à froid C3-08 (2026-09-29) a bloqué dès l\'entrée — le package déballé n\'avait aucun point d\'entrée ni aucune indication sur l\'installation. Nouveau <code>clone/README.md</code> (Node seul requis, étapes, noms de fichiers suggérés, limites de la 0.1.0) ; le guide, la checklist et les exemples renvoient à la copie livrée de <code>GOVERNANCE.md</code> (<code>core/references/non-negotiable-foundation.md</code>) au lieu d\'un fichier absent ; le prérequis de la checklist ne suppose plus le Master Skill. Garde-fou <code>tests/governance/clone-package-self-contained.spec.js</code> sur le tarball réel',en:'Clone: the C3-08 cold walkthrough (2026-09-29) was blocked at the very start — the unpacked package had no entry point and nothing on installation. New <code>clone/README.md</code> (Node only, steps, suggested file names, 0.1.0 limitations); the guide, checklist and examples point to the shipped copy of <code>GOVERNANCE.md</code> (<code>core/references/non-negotiable-foundation.md</code>) instead of a missing file; the checklist prerequisite no longer assumes the Master Skill. Guard <code>tests/governance/clone-package-self-contained.spec.js</code> on the real tarball'},
        {fr:'ADR-104 — Chromatic est retiré du dépôt (ADR-066 l\'avait déjà remplacé par Playwright, sans finir le travail). Chaque story Storybook a maintenant sa capture Playwright, en clair et en sombre (<code>tests/visual/storybook/</code>, stories lues dans l\'index du build, jamais codées en dur). Storybook est publié avec le site sur <code>agentica.design/storybook/</code> au lieu de l\'hébergement Chromatic, qui ne suivait plus <code>main</code>. Supprimés : <code>chromatic.yml</code>, le script et l\'addon Chromatic, <code>.storybook/modes.js</code>, le contrôle <code>chromatic</code> des attestations de parité ; ADR-006 remplacée',en:'ADR-104 — Chromatic is removed from the repository (ADR-066 had already replaced it with Playwright, without finishing the job). Every Storybook story now has a Playwright snapshot, light and dark (<code>tests/visual/storybook/</code>, stories read from the build\'s index, never hard-coded). Storybook is published with the site at <code>agentica.design/storybook/</code> instead of Chromatic hosting, which no longer followed <code>main</code>. Removed: <code>chromatic.yml</code>, the Chromatic script and addon, <code>.storybook/modes.js</code>, the <code>chromatic</code> tool-parity control; ADR-006 superseded'},
      ]},
      { fr:'Tokens — schéma d\'annotation', en:'Tokens — annotation schema', items:[
        {fr:'ADR-102 — schéma d\'annotation des tokens, vérifié contre le JSON Schema officiel DTCG 2025.10 : <code>$description</code> devient l\'unique description (<code>$intent</code>, refusé par le schéma, y est fondu) ; <code>$extensions["com.agentica.usage"]</code> décrit l\'usage d\'un token (<code>role</code>, <code>use</code>, <code>doNotUse</code> obligatoires ; nouveau champ <code>alternative</code> lisible par un agent) ; <code>$extensions["com.agentica.governance"]</code> remplace <code>$metadata</code>. Sorties Style Dictionary identiques octet pour octet après migration en bac à sable ; la migration des fichiers existants suit (issue #203)',en:'ADR-102 — token annotation schema, checked against the official DTCG 2025.10 JSON Schema: <code>$description</code> becomes the single description (<code>$intent</code>, rejected by the schema, is folded into it); <code>$extensions["com.agentica.usage"]</code> describes how to use a token (<code>role</code>, <code>use</code>, <code>doNotUse</code> required; new agent-readable <code>alternative</code> field); <code>$extensions["com.agentica.governance"]</code> replaces <code>$metadata</code>. Style Dictionary output byte-for-byte identical after a sandbox migration; migrating existing files follows (issue #203)'}, // audit-ignore: issue number, not a color
        {fr:'HM-11 — 6 tokens sémantiques jamais consommés dépréciés (pas supprimés — ils font partie de l\'API publique de <code>@agentica-ds/tokens</code> sur 6 plateformes) : <code>brand.primary-hover</code>, <code>brand.accent-hover</code>, <code>brand.secondary-hover</code> (la couleur de marque est de l\'identité, pas de l\'interaction — ADR-048/050 ; utiliser <code>action.primary-hover</code>), <code>overlay.dark</code> (<code>rd-bg-fade</code> compose désormais <code>background.inverse</code> + <code>overlay.subtle</code>/<code>medium</code> ; utiliser <code>background.inverse</code>), et <code>space.layout.page-gutter</code> (valeur de mise en page du site, pas une API du DS ; aucune alternative). Chacun porte <code>$deprecated</code> (chaîne explicative DTCG) et, quand une alternative existe, <code>$extensions["com.agentica.usage"].alternative</code> (ADR-102) — <code>shadow.card-hover</code>, déjà déprécié depuis ADR-103, reçoit ce même champ structuré par cohérence. Sorties <code>dist/tokens/**</code> inchangées à l\'octet près ; l\'explorateur de tokens du site n\'affiche aujourd\'hui aucune distinction visuelle pour un token déprécié — constaté, non corrigé ici (issue #209)',en:'HM-11 — 6 never-consumed semantic tokens deprecated (not removed — they ship as part of <code>@agentica-ds/tokens</code>\' public API across 6 platforms): <code>brand.primary-hover</code>, <code>brand.accent-hover</code>, <code>brand.secondary-hover</code> (brand color is identity, not interaction — ADR-048/050; use <code>action.primary-hover</code>), <code>overlay.dark</code> (<code>rd-bg-fade</code> now composes <code>background.inverse</code> + <code>overlay.subtle</code>/<code>medium</code>; use <code>background.inverse</code>), and <code>space.layout.page-gutter</code> (a site layout value, not a design-system API; no alternative). Each carries <code>$deprecated</code> (DTCG explanatory string) and, where one exists, <code>$extensions["com.agentica.usage"].alternative</code> (ADR-102) — <code>shadow.card-hover</code>, already deprecated since ADR-103, gets the same structured field for consistency. <code>dist/tokens/**</code> output is byte-identical; the site\'s token explorer currently shows no visual distinction for a deprecated token — observed, not fixed here (issue #209)'}, // audit-ignore: issue number, not a color
      ]},
      { fr:'Internationalisation — labels d\'instances live et touche clavier', en:'Internationalization — live-instance labels and keyboard key', items:[
        {fr:'Les instances live <code>&lt;agtc-checkbox&gt;</code>, <code>&lt;agtc-icon&gt;</code>, <code>&lt;agtc-input&gt;</code>, <code>&lt;agtc-radio-group&gt;</code>, <code>&lt;agtc-toggle&gt;</code> ajoutées par le burn-down WCAG #245 avaient leurs attributs <code>label</code>/<code>helper-text</code>/<code>error-message</code>/<code>placeholder</code> codés en dur en français, invisible à <code>tests/functional/language.spec.js</code> car rendu dans le Shadow DOM, pas dans le DOM statique scanné par le test. Fix : attributs <code>data-label-fr</code>/<code>data-label-en</code> (+ variantes helper/error/placeholder) et une fonction <code>syncLiveLabels(lang)</code> dans <code>site/build.js</code> qui réécrit l\'attribut réel à chaque bascule EN/FR (issue #268, PR #269)',en:'The live instances <code>&lt;agtc-checkbox&gt;</code>, <code>&lt;agtc-icon&gt;</code>, <code>&lt;agtc-input&gt;</code>, <code>&lt;agtc-radio-group&gt;</code>, <code>&lt;agtc-toggle&gt;</code> added by the #245 WCAG burn-down had their <code>label</code>/<code>helper-text</code>/<code>error-message</code>/<code>placeholder</code> attributes hardcoded in French, invisible to <code>tests/functional/language.spec.js</code> because they render inside the Shadow DOM rather than the static DOM the test scans. Fix: <code>data-label-fr</code>/<code>data-label-en</code> attributes (plus helper/error/placeholder variants) and a <code>syncLiveLabels(lang)</code> function in <code>site/build.js</code> that rewrites the real attribute on every EN/FR toggle (issue #268, PR #269)'}, // audit-ignore: issue number, not a color
        {fr:'La cellule <code>&lt;code&gt;Espace&lt;/code&gt;</code> du tableau « Keyboard navigation » de la page guideline <code>radio</code> n\'était jamais enveloppée en <code>lang-fr</code>/<code>lang-en</code>, même en mode EN — bug statique préexistant, distinct du précédent, invisible au même test car son regex de détection exige un caractère accentué (« Espace » n\'en a pas). Enveloppé dans des spans <code>lang-fr</code>/<code>lang-en</code>, même motif que le reste de la page (PR #270)',en:'The <code>&lt;code&gt;Espace&lt;/code&gt;</code> cell of the "Keyboard navigation" table on the <code>radio</code> guideline page was never wrapped in <code>lang-fr</code>/<code>lang-en</code>, even in EN mode — a pre-existing static bug, distinct from the above, invisible to the same test because its detection regex requires an accented character ("Espace" has none). Wrapped in <code>lang-fr</code>/<code>lang-en</code> spans, the same pattern as the rest of the page (PR #270)'}, // audit-ignore: PR number, not a color
        {fr:'16 snapshots Playwright (chromium) régénérés suite à ces deux corrections — croissance légitime de page et texte français disparu, chaque diff vérifié pixel par pixel avant commit (PR #271)',en:'16 chromium Playwright snapshots regenerated following these two fixes — legitimate page growth and French text gone, every diff checked pixel-for-pixel before commit (PR #271)'}, // audit-ignore: PR number, not a color
      ]},
      { fr:'Figma — tri de l\'audit §22, 1 bug confirmé, dette de tokens', en:'Figma — §22 audit triage, 1 confirmed bug, token debt', items:[
        {fr:'Issue #277 (24 signalements §22) triée directement contre le fichier Figma réel plutôt que supposée valide ou périmée en bloc : 4 signalements overflow (<code>icon-suffix</code> sur Button, <code>focus-ring</code> sur Input/Tabs/Top-nav) confirmés périmés — l\'issue datait d\'avant le correctif de consolidation du 2026-11-18 (PR #278). Un signalement réel confirmé et corrigé : le <code>ComponentSet</code> <code>Icon</code> ne faisait que 32px de haut alors que sa variante <code>Size=Feature</code> (icône 32×32) en demandait 40 — agrandi, cascade vérifiée sur les frames parentes, 0 overflow après coup',en:'Issue #277 (24 §22 findings) triaged directly against the live Figma file rather than assumed valid or stale wholesale: 4 overflow findings (<code>icon-suffix</code> on Button, <code>focus-ring</code> on Input/Tabs/Top-nav) confirmed stale — the issue predated the 2026-11-18 consolidation fix (PR #278). One finding confirmed real and fixed: the <code>Icon</code> <code>ComponentSet</code> was only 32px tall while its <code>Size=Feature</code> variant (a 32×32 icon) needed 40 — grown, cascade verified on parent frames, 0 overflow afterward'}, // audit-ignore: issue/PR numbers, not colors
        {fr:'9 des 11 fills/strokes non liés du même tri reliés à des variables sémantiques existantes, valeur résolue identique au pixel près pour 4 d\'entre eux (gris <code>text/secondary</code>, blanc <code>text/on-dark</code>) ; 5 reliés à <code>text/primary</code> malgré un léger écart assumé (<code>#000000</code> → <code>#202020</code>, cohérent avec le reste du fichier). La page <code>↳ cover</code> est désormais exclue en permanence de tout audit/correction Figma (contenu de marque, pas une surface produit) — voir <code>figma-components.md</code> §22',en:'9 of 11 unbound fills/strokes from the same triage bound to existing semantic variables, resolved value pixel-identical for 4 of them (gray <code>text/secondary</code>, white <code>text/on-dark</code>); 5 bound to <code>text/primary</code> despite a small accepted shift (<code>#000000</code> → <code>#202020</code>, consistent with the rest of the file). The <code>↳ cover</code> page is now permanently excluded from every Figma audit/fix pass (brand content, not a product surface) — see <code>figma-components.md</code> §22'}, // audit-ignore: issue number, not a color
        {fr:'Gap de process découvert pendant le tri : les contrôles §22.1 (contraste) et §22.4 (<code>textStyleId</code> manquant) n\'ont jamais fait partie de <code>scripts/figma/audit-figma-file.js</code> consolidé par la PR #278 — toujours exécutés via des scripts ad hoc non versionnés. Suivi séparément (issue #295)',en:'Process gap found during triage: §22.1 (contrast) and §22.4 (missing <code>textStyleId</code>) checks were never part of the <code>scripts/figma/audit-figma-file.js</code> consolidated by PR #278 — still run via unversioned ad hoc scripts. Tracked separately (issue #295)'}, // audit-ignore: issue/PR numbers, not colors
      ]},
      { fr:'Lisibilité par agents IA — données structurées et focus clavier', en:'AI agent readiness — structured data and keyboard focus', items:[
        {fr:'Suite à un scan Agent Analyzer (agentexperiences.com) sur <code>agentica.design</code> (79/100) : chaque page gagne une entité <code>WebPage</code> en JSON-LD (<code>headline</code>, <code>dateModified</code> dérivé du même mécanisme git déterministe que le sitemap, auteur <code>Person</code> avec <code>url</code>/<code>sameAs</code> vers des profils réels — LinkedIn, GitHub) en plus des entités <code>Organization</code>/<code>WebSite</code> déjà présentes, qui ne décrivaient jamais la page elle-même. Corrige les 2 échecs « auteur sans profil lié » et « type de page absent du JSON-LD »',en:'Following an Agent Analyzer scan (agentexperiences.com) of <code>agentica.design</code> (79/100): every page gains a <code>WebPage</code> JSON-LD entity (<code>headline</code>, <code>dateModified</code> derived from the same deterministic git mechanism as the sitemap, a <code>Person</code> author with <code>url</code>/<code>sameAs</code> pointing to real profiles — LinkedIn, GitHub) alongside the existing <code>Organization</code>/<code>WebSite</code> entities, which never described the page itself. Fixes the 2 failing checks "author with no linked profile" and "page type missing from JSON-LD"'},
        {fr:'Le bouton « retour en haut », masqué visuellement (<code>opacity:0</code>) avant le premier défilement mais jusqu\'ici atteignable au clavier (Tab), reçoit <code>tabindex="-1"</code> par défaut, basculé à <code>0</code> seulement une fois visible — corrige le dernier échec du scan (contrôle de l\'arbre d\'accessibilité)',en:'The "back to top" button, visually hidden (<code>opacity:0</code>) before the first scroll but until now reachable by keyboard (Tab), gets <code>tabindex="-1"</code> by default, switched to <code>0</code> only once visible — fixes the scan\'s last failing check (accessibility-tree audit)'},
        {fr:'Lien de contact (<code>mailto:</code>) ajouté au footer de chaque page, à côté du lien LinkedIn, et l\'entité <code>Organization</code> du JSON-LD gagne un champ <code>email</code> — corrige l\'avertissement « qui gère le site, comment le joindre » du même scan',en:'A contact (<code>mailto:</code>) link added to every page\'s footer, next to the LinkedIn link, and the JSON-LD <code>Organization</code> entity gains an <code>email</code> field — fixes the same scan\'s "who runs the site, how to reach them" warning'},
        {fr:'Ce lien de contact a fait dériver 39 snapshots Playwright pleine page (chromium : 26 pages de composants, <code>button</code>, documentation, accueil) — le job chromium de <code>main</code> était rouge depuis le 2026-11-24 sans que personne ne régénère les baselines. Régénérées via <code>workflow_dispatch</code> (<code>update_snapshots=true</code>, approbation humaine) et diffées pixel par pixel avant commit : chaque écart desktop est la seule ligne « Contact », l\'accueil mobile grandit de 35 px. <code>main</code> de nouveau vert sur les 3 navigateurs (PR #310)',en:'This contact link drifted 39 full-page Playwright snapshots (chromium: 26 component pages, <code>button</code>, documentation, home) — <code>main</code>\'s chromium job had been red since 2026-11-24 with no one regenerating the baselines. Regenerated via <code>workflow_dispatch</code> (<code>update_snapshots=true</code>, human-approved) and diffed pixel-for-pixel before commit: every desktop diff is the lone "Contact" line, home mobile grows by 35px. <code>main</code> green again on all 3 browsers (PR #310)'}, // audit-ignore: PR number, not a color
      ]},
    ],
  },
  {
    id: 'v0-4-0', ver: 'v0.4.0', date: '2026-09-13', badge: {fr:'Master Skill + Clone',en:'Master Skill + Clone'},
    sections: [
      { fr:'Gouvernance — GOVERNANCE.md, source canonique', en:'Governance — GOVERNANCE.md, canonical source', items:[
        {fr:'<code>GOVERNANCE.md</code> créé à la racine du dépôt (PR #108) : source unique, brand-agnostique, des 4 règles non-négociables (WCAG 2.2 AA minimum, dernier mot toujours humain, jamais de style codé en dur, jamais de token primitif consommé directement), plus les sections Audit governance et Update governance. Ni le Master Skill ni le Clone ne gardent de copie éditée indépendamment',en:'<code>GOVERNANCE.md</code> created at the repo root (PR #108): a single, brand-agnostic source for the 4 non-negotiable rules (WCAG 2.2 AA minimum, the final word always belongs to a human, never a hard-coded style, never a primitive token consumed directly), plus Audit governance and Update governance sections. Neither the Master Skill nor the Clone keep an independently edited copy'}, // audit-ignore: PR number, not a color
        {fr:'<code>scripts/sync-governance.mjs</code> + <code>scripts/check-governance-sync.mjs</code> ajoutés : génèrent <code>references/non-negotiable-foundation.md</code> à chaque destination (<code>clone/core/references/</code>, <code>master-skill/references/</code>), exécution manuelle uniquement (<code>npm run sync:governance</code>), avec un check CI <code>governance-sync</code> qui échoue sur toute divergence sans jamais la corriger lui-même',en:'<code>scripts/sync-governance.mjs</code> + <code>scripts/check-governance-sync.mjs</code> added: generate <code>references/non-negotiable-foundation.md</code> at each destination (<code>clone/core/references/</code>, <code>master-skill/references/</code>), manual execution only (<code>npm run sync:governance</code>), with a <code>governance-sync</code> CI check that fails on any drift without ever fixing it itself'},
      ]},
      { fr:'Clone — squelette npm, core/personnalisation', en:'Clone — npm skeleton, core/personnalisation', items:[
        {fr:'<code>clone/</code> structuré comme package npm distribué (pas un scaffold one-shot) avec séparation stricte <code>core/</code> (jamais modifié) / <code>personnalisation/</code> (seule zone modifiable) — PR #109. Stubs d\'audit posés dans <code>core/audit/</code> pour les 3 vérifications de build (accessibilité via un adaptateur axe-core remplaçable, style codé en dur, consommation de token primitif)',en:'<code>clone/</code> structured as a distributed npm package (not a one-shot scaffold) with a strict <code>core/</code> (never modified) / <code>personnalisation/</code> (only modifiable zone) separation — PR #109. Audit stubs added under <code>core/audit/</code> for the 3 build-time checks (accessibility via a replaceable axe-core adapter, hard-coded style, primitive-token consumption)'}, // audit-ignore: PR number, not a color
        {fr:'Guide de personnalisation complet ajouté (PR #112) : <code>GUIDE.md</code> + <code>CHECKLIST.md</code>, et 5 sous-dossiers (<code>branding/</code>, <code>theme/</code>, <code>governance/</code>, <code>agent-config/</code>, <code>docs-site/</code>) chacun avec un exemple travaillé',en:'Full personalization guide added (PR #112): <code>GUIDE.md</code> + <code>CHECKLIST.md</code>, and 5 subfolders (<code>branding/</code>, <code>theme/</code>, <code>governance/</code>, <code>agent-config/</code>, <code>docs-site/</code>) each with a worked example'}, // audit-ignore: PR number, not a color
      ]},
      { fr:'Master Skill — format Agent Skills, logique d\'exécution', en:'Master Skill — Agent Skills format, execution logic', items:[
        {fr:'<code>master-skill/</code> structuré au format Agent Skills (<code>SKILL.md</code>, pour publication sur skills.sh) — PR #110, sans aucune dépendance technique vers le Clone',en:'<code>master-skill/</code> structured in the Agent Skills format (<code>SKILL.md</code>, for publication on skills.sh) — PR #110, with no technical dependency on the Clone'}, // audit-ignore: PR number, not a color
        {fr:'Logique d\'exécution rédigée (PR #111) : 5 phases (<code>00</code> architecture composants, <code>01</code> gouvernance, <code>02</code> tokens, <code>03</code> audit, <code>04</code> instructions agent) plus un checklist consolidé des points d\'arrêt humains. Web Components recommandé par défaut comme couche core (Brad Frost, <i>The Design System Ecosystem</i>) — toute dérogation exige un ADR documenté nommant le risque assumé',en:'Execution logic written (PR #111): 5 phases (<code>00</code> component architecture, <code>01</code> governance, <code>02</code> tokens, <code>03</code> audit, <code>04</code> agent instructions) plus a consolidated human-gates checklist. Web Components recommended by default as the core layer (Brad Frost, <i>The Design System Ecosystem</i>) — any deviation requires a documented ADR naming the assumed risk'}, // audit-ignore: PR number, not a color
      ]},
      { fr:'Générateur de documentation', en:'Documentation generator', items:[
        {fr:'<code>doc-generator/</code> ajouté (PR #113) : package indépendant, jamais bundlé, qui lit un contrat <code>design-system.manifest.json</code> et génère un site statique — indifféremment que l\'instance vienne du Clone ou du Master Skill, vérifié sur deux manifests simulés. Sortie jamais versionnée',en:'<code>doc-generator/</code> added (PR #113): a standalone, never-bundled package that reads a <code>design-system.manifest.json</code> contract and generates a static site — identically whether the instance came from the Clone or the Master Skill, verified against two simulated manifests. Output is never versioned'}, // audit-ignore: PR number, not a color
      ]},
      { fr:'Audit — couche primitive du Clone', en:'Audit — the Clone\'s primitive layer', items:[
        {fr:'<code>scripts/audit-tokens.js</code> gagne <code>PRIMITIVE_LAYER_PATHS</code> (PR #112) : exempte <code>clone/personnalisation/branding/</code> — la couche primitive du Clone — de la détection de valeurs codées en dur, un vrai trou structurel distinct de l\'exemption narrative <code>DOCS_AND_PLUGIN_PATHS</code> déjà en place ; <code>theme/</code> et <code>core/</code> restent dans le périmètre. Corrige au passage un vrai bug de contenu que l\'audit avait révélé : une valeur hex brute dans le mapping <code>feedback.error</code> de <code>theme/example.md</code>, remplacée par une vraie référence de primitif',en:'<code>scripts/audit-tokens.js</code> gains <code>PRIMITIVE_LAYER_PATHS</code> (PR #112): exempts <code>clone/personnalisation/branding/</code> — the Clone\'s primitive layer — from hardcoded-value detection, a real structural gap distinct from the existing narrative <code>DOCS_AND_PLUGIN_PATHS</code> exemption; <code>theme/</code> and <code>core/</code> stay in scope. Also fixes a real content bug the audit surfaced: a raw hex value in <code>theme/example.md</code>\'s <code>feedback.error</code> mapping, replaced with a proper primitive reference'}, // audit-ignore: PR number, not a color
      ]},
    ],
  },
  {
    id: 'v0-3-3', ver: 'v0.3.3', date: '2026-09-12', badge: {fr:'Packages npm v1.0.0',en:'npm packages v1.0.0'},
    sections: [
      { fr:'Site — interopérabilité IA', en:'Site — AI interoperability', items:[
        {fr:'5ᵉ bloc éditorial « Interopérabilité IA » ajouté à <code>ia.html</code>, pointant vers le comparatif par outil déjà publié sur <code>agents/index.html#autres-outils</code> (PR #97, suite de la PR #96)',en:'5th editorial block "AI interoperability" added to <code>ia.html</code>, linking to the per-tool comparison already shipped on <code>agents/index.html#autres-outils</code> (PR #97, following PR #96)'},
        {fr:'<code>How-to-devs.md</code> : nouvelle sous-section « Utiliser un autre outil IA (Codex, Copilot, Gemini) » + ligne <code>governance/ai-skills-reference.md</code> dans son tableau de fichiers ; note plus courte sur <code>How-to-designers.md</code> ; <code>How-to-without-agents.md</code> volontairement laissé tel quel — guide de repli zéro-agent, un axe différent du support multi-outils',en:'<code>How-to-devs.md</code>: new "Using another AI tool (Codex, Copilot, Gemini)" subsection + a <code>governance/ai-skills-reference.md</code> row in its Files table; shorter note on <code>How-to-designers.md</code>; <code>How-to-without-agents.md</code> deliberately left alone — the zero-agent fallback guide, a different axis from multi-tool support'},
        {fr:'Lien Changelog déplacé de la colonne « Documentation » vers « Explorer », dans le menu du header et le footer',en:'Changelog link moved from the "Documentation" to the "Explorer" column, in both the header menu and the footer'},
        {fr:'Contenu « Interopérabilité IA » marqué Bêta',en:'"AI interoperability" content marked Beta'},
      ]},
      { fr:'Tokens — largeur de conteneur de page', en:'Tokens — page container width', items:[
        {fr:'Nouvelle catégorie <code>semantic.layout</code> : 5 tokens de largeur max de conteneur (<code>cta</code> 600px, <code>intro</code> 700px, <code>docs</code> 960px, <code>default</code> 1180px, <code>wide</code> 1280px, ADR-096) ; 25 valeurs <code>max-width</code> brutes/dupliquées de <code>site/build.js</code> migrées vers ces tokens, <code>--agtc-content-max</code> devenu un simple alias',en:'New <code>semantic.layout</code> category: 5 page-container max-width tokens (<code>cta</code> 600px, <code>intro</code> 700px, <code>docs</code> 960px, <code>default</code> 1180px, <code>wide</code> 1280px, ADR-096); 25 raw/duplicated <code>max-width</code> values in <code>site/build.js</code> migrated to these tokens, <code>--agtc-content-max</code> now a thin alias'},
        {fr:'Lacune révélée par un vrai test d\'interopérabilité : GitHub Copilot, sur un clone du dépôt, a eu besoin d\'une largeur de conteneur de page, a correctement refusé de réutiliser <code>semantic.size.control.max-width</code> hors de son contrat (ADR-094), et a escaladé selon la règle d\'<code>AGENTS.md</code> sur tout changement touchant un token sémantique — aucune réponse gouvernée n\'existait pour la largeur de mise en page, comblé ici',en:'Gap surfaced by a real AI-tool interoperability test: GitHub Copilot, on a clone of this repo, needed a page container width, correctly refused to reuse <code>semantic.size.control.max-width</code> outside its ADR-094 contract, and escalated per <code>AGENTS.md</code>\'s rule for any change touching a semantic token — no governed answer existed for page-layout width, now closed'},
        {fr:'Ménage : CSS morte <code>.rd-cta-inner</code> supprimée, 2 valeurs isolées à 760px repliées sur le motif 700px déjà cohérent',en:'Cleanup: dead <code>.rd-cta-inner</code> CSS removed, 2 outlier 760px values folded into the already-consistent 700px pattern'},
      ]},
      { fr:'Gouvernance — pipeline de vérification du backlog', en:'Governance — backlog verification pipeline', items:[
        {fr:'<code>pipelines/backlog.md</code> ajouté : pipeline obligatoire qui vérifie/valide/complète GitHub Projects par rapport au diff complet d\'une PR, exécuté une fois à la fin de la PR (pas à chaque commit) — référencé depuis <code>post-change-pipeline.md</code>, <code>quality-gate.md</code> et le gabarit de PR de <code>git-workflow.md</code>. Déclenché par un audit le jour même ayant trouvé 22 statuts de ticket obsolètes et 7 références « Dépendance » périmées en comparant le tableau au <code>git log</code>',en:'<code>pipelines/backlog.md</code> added: a mandatory pipeline that verifies/validates/completes GitHub Projects against a PR\'s full diff, run once at PR completion (not per-commit) — referenced from <code>post-change-pipeline.md</code>, <code>quality-gate.md</code>, and <code>git-workflow.md</code>\'s PR template. Prompted by a same-day audit finding 22 stale ticket statuses and 7 stale "Dépendance" references by comparing the board against <code>git log</code>'},
      ]},
      { fr:'npm — relicenciement Apache 2.0, v1.0.0', en:'npm — Apache 2.0 relicense, v1.0.0', items:[
        {fr:'<code>@agentica-ds/tokens</code> et <code>@agentica-ds/components</code> passent de MIT à <b>Apache License 2.0</b>, exécutant le plan déjà annoncé dans le <code>CHANGELOG.md</code> de chaque package aux côtés du changement de licence du dépôt (ADR-095, v0.3.1) : <code>package.json</code>, <code>LICENSE</code>, section License du <code>README.md</code> et <code>NOTICE</code> mis à jour dans les deux packages, versions passées de 0.1.3 à <b>1.0.0</b>. Les versions MIT déjà publiées (jusqu\'à 0.1.3) restent inchangées',en:'<code>@agentica-ds/tokens</code> and <code>@agentica-ds/components</code> switch from MIT to <b>Apache License 2.0</b>, executing the plan each package\'s <code>CHANGELOG.md</code> already announced alongside the repo-wide license switch (ADR-095, v0.3.1): <code>package.json</code>, <code>LICENSE</code>, the <code>README.md</code> License section and <code>NOTICE</code> updated in both packages, versions bumped 0.1.3 → <b>1.0.0</b>. Already-published MIT versions (up to 0.1.3) are unaffected'},
      ]},
      { fr:'CI & tests', en:'CI & tests', items:[
        {fr:'Test Playwright de langue corrigé : 9 pages ADR (adr-081 à adr-089) citant littéralement le statut français « Terminé » (ADR-069) n\'avaient jamais été ajoutées aux exceptions connues, alors que le commentaire <code>lang-audit-ignore</code> qu\'elles portent déjà ne peut pas être vu par un scan du texte rendu — la CI était rouge sur chaque push vers <code>main</code> depuis le 2026-09-11 (10 runs consécutifs en échec)',en:'Playwright language test fixed: 9 ADR pages (adr-081 through adr-089) literally quoting the French "Terminé" status (ADR-069) had never been added to the known exceptions, even though the <code>lang-audit-ignore</code> comment they already carry can\'t be seen by a scan of rendered text — CI had been red on every push to <code>main</code> since 2026-09-11 (10 consecutive failing runs)'},
        {fr:'41 snapshots de référence Playwright (chromium) régénérés (<code>workflow_dispatch</code>, approbation humaine préalable) — devenus obsolètes depuis le symbole ™ du logo, l\'icône Figma du header, le bouton copier des blocs de code et le reflow de <code>semantic.layout.container</code> ; chaque diff inspecté individuellement, aucune régression',en:'41 chromium Playwright reference snapshots regenerated (<code>workflow_dispatch</code>, human-approved beforehand) — stale since the logo\'s ™ mark, the Figma header icon, the code-block copy button, and the <code>semantic.layout.container</code> reflow; every diff inspected individually, none a regression'},
        {fr:'Check CI <code>site-freshness</code> corrigé : chaque <code>&lt;lastmod&gt;</code> de <code>sitemap.xml</code> (145 URLs) était stampé avec l\'horloge du build (<code>new Date()</code>) au lieu du contenu réel des pages — le check (qui reconstruit <code>dist/</code> et le diffe contre la version commitée) échouait donc un jour sur deux, indépendamment de tout vrai changement. Chaque <code>lastmod</code> est désormais le commit Git le plus récent parmi les sources réelles de la page ; stabilité vérifiée sur plusieurs builds avec horloge de processus falsifiée (même jour, +3 jours, −5 jours, +1 an) — sortie identique bit à bit dans tous les cas',en:'CI <code>site-freshness</code> check fixed: every <code>&lt;lastmod&gt;</code> in <code>sitemap.xml</code> (145 URLs) was stamped with the build\'s wall clock (<code>new Date()</code>) instead of the pages\' real content — the check (which rebuilds <code>dist/</code> and diffs it against the committed copy) therefore failed every other day, regardless of any real change. Each <code>lastmod</code> is now the most recent git commit across the page\'s actual sources; stability verified across several builds with a faked process clock (same day, +3 days, −5 days, +1 year) — bit-identical output in every case'},
      ]},
      { fr:'Composants — corrections', en:'Components — fixes', items:[
        {fr:'Storybook : fond et couleur de texte non peints en mode sombre dans la preview — désormais posés depuis les mêmes tokens sémantiques que le site',en:'Storybook: preview background/text color left unpainted in dark mode — now set from the same semantic tokens the site itself uses'},
        {fr:'<code>agtc-checkbox</code> : les 2 glyphs SVG codés en dur (coche/tiret) remplacés par <code>agtc-icon</code> (Lucide), cohérent avec badge/banner/button/link/segmented/tabs',en:'<code>agtc-checkbox</code>: the 2 hardcoded inline SVG glyphs (check/dash) replaced with <code>agtc-icon</code> (Lucide), consistent with badge/banner/button/link/segmented/tabs'},
        {fr:'<code>agtc-feature-card</code> : marge basse de l\'icône codée en dur (<code>.875rem</code>) remplacée par le token <code>semantic.space.component.padding.lg</code>',en:'<code>agtc-feature-card</code>: hardcoded icon <code>margin-bottom</code> (<code>.875rem</code>) replaced with the <code>semantic.space.component.padding.lg</code> token'},
        {fr:'Émoji ✅ du tableau de props du composant <code>icon</code> lui-même remplacé par le motif Lucide <code>circle-check</code> déjà utilisé ailleurs sur cette page (<code>governance/rules/no-emoji-icons.md</code>)',en:'✅ emoji in the <code>icon</code> component\'s own props table replaced with the Lucide <code>circle-check</code> pattern already used elsewhere on that page (<code>governance/rules/no-emoji-icons.md</code>)'},
      ]},
    ],
  },
  {
    id: 'v0-3-2', ver: 'v0.3.2', date: '2026-09-11', badge: {fr:'Interopérabilité IA',en:'AI interoperability'},
    sections: [
      { fr:'Gouvernance — migration vers governance/', en:'Governance — migration to governance/', items:[
        {fr:'<code>AGENTS.md</code> devient la seule source de vérité pour la gouvernance — lu nativement par Copilot, Cursor, Codex, Windsurf, Amp et Devin, pas seulement par Claude Code (issue #92, PR #93)',en:'<code>AGENTS.md</code> becomes the single source of truth for governance — read natively by Copilot, Cursor, Codex, Windsurf, Amp and Devin, not just Claude Code (issue #92, PR #93)'},
        {fr:'<code>.claude/rules/</code> et <code>.claude/instructions/</code> déplacés vers <code>governance/rules/</code> et <code>governance/instructions/</code> (<code>git mv</code>, historique préservé) ; <code>.claude/skills/</code> reste en place — implémentation propre à Claude Code',en:'<code>.claude/rules/</code> and <code>.claude/instructions/</code> moved to <code>governance/rules/</code> and <code>governance/instructions/</code> (<code>git mv</code>, history preserved); <code>.claude/skills/</code> stays in place — Claude Code-specific implementation'},
        {fr:'<code>CLAUDE.md</code> créé — adaptateur mince qui importe <code>@AGENTS.md</code>, ne contient que ce qui est spécifique à Claude Code',en:'<code>CLAUDE.md</code> created — a thin adapter importing <code>@AGENTS.md</code>, containing only what\'s Claude Code-specific'},
        {fr:'<code>governance/ai-skills-reference.md</code> créé : documente ce que chaque skill Claude Code automatise et pourquoi, pour que les équipes sur un autre outil sachent quoi reproduire',en:'<code>governance/ai-skills-reference.md</code> created: documents what each Claude Code skill automates and why, so teams on a different tool know what to reproduce'},
      ]},
      { fr:'Gouvernance — garde-fou de parité entre outils', en:'Governance — tool parity gate', items:[
        {fr:'<code>scripts/check-tool-parity.js</code> + <code>.github/workflows/tool-parity.yml</code> ajoutés (issue #94, PR #95) : pour chaque config d\'outil IA détectée dans le dépôt, exige une attestation <code>governance/tool-parity/&lt;outil&gt;.md</code> où un humain déclare, pour chaque contrôle, « Replaced » ou « Accepted absence » — signé et daté',en:'<code>scripts/check-tool-parity.js</code> + <code>.github/workflows/tool-parity.yml</code> added (issue #94, PR #95): for every AI-tool config detected in the repo, requires a <code>governance/tool-parity/&lt;tool&gt;.md</code> attestation where a human records, per control, "Replaced" or "Accepted absence" — signed and dated'},
        {fr:'<code>.codex/hooks.json</code> supprimé : doublon égaré identique octet pour octet à <code>.claude/settings.json</code>, et Codex CLI n\'a de toute façon aucun système de hooks (confirmé dans sa documentation officielle) — n\'aurait jamais pu fonctionner',en:'<code>.codex/hooks.json</code> removed: a stray duplicate, byte-for-byte identical to <code>.claude/settings.json</code>, and Codex CLI has no hooks mechanism at all anyway (confirmed against its official docs) — could never have worked'},
        {fr:'4 contrôles auparavant appliqués seulement « par instruction » à Claude Code deviennent de vrais gates CI indépendants de l\'outil : <code>tokens-audit.yml</code>, <code>site-freshness.yml</code>, <code>commit-lint.yml</code> rejoignent <code>lang-audit.yml</code> (déjà actif)',en:'4 controls previously enforced only "by instruction" to Claude Code become real, tool-agnostic CI gates: <code>tokens-audit.yml</code>, <code>site-freshness.yml</code>, <code>commit-lint.yml</code> join <code>lang-audit.yml</code> (already active)'},
        {fr:'<code>tool-parity</code> et les 3 nouveaux gates ajoutés aux checks requis de protection de branche sur <code>main</code> et <code>develop</code>',en:'<code>tool-parity</code> and the 3 new gates added to required branch-protection checks on <code>main</code> and <code>develop</code>'},
      ]},
      { fr:'Gouvernance — portage des skills vers d\'autres outils IA', en:'Governance — porting skills to other AI tools', items:[
        {fr:'7 skills cœur (<code>ai-component-metadata</code>, <code>ai-ds-composer</code>, <code>codebase-index</code>, <code>quality-gate</code>, <code>ux-pattern-review</code>, <code>document</code>, <code>post-change-pipeline</code>) portées vers <code>.agents/skills/&lt;nom&gt;/SKILL.md</code> (PR #96), le format ouvert Agent Skills (agentskills.io, gouvernance Linux Foundation AAIF) — chargées automatiquement par Codex CLI et GitHub Copilot CLI, sans aucune installation',en:'7 core skills (<code>ai-component-metadata</code>, <code>ai-ds-composer</code>, <code>codebase-index</code>, <code>quality-gate</code>, <code>ux-pattern-review</code>, <code>document</code>, <code>post-change-pipeline</code>) ported to <code>.agents/skills/&lt;name&gt;/SKILL.md</code> (PR #96), the open Agent Skills format (agentskills.io, Linux Foundation AAIF governance) — auto-loaded by Codex CLI and GitHub Copilot CLI, no install step'},
        {fr:'<code>.gemini/settings.json</code> + <code>.gemini/hooks/*.js</code> ajoutés : Gemini CLI a un vrai système de hooks (contrairement à Codex/Copilot), les rappels ADR et revue de patterns UX y sont reconstruits nativement — attestation <code>governance/tool-parity/gemini.md</code> signée',en:'<code>.gemini/settings.json</code> + <code>.gemini/hooks/*.js</code> added: Gemini CLI has a real hooks system (unlike Codex/Copilot), the ADR and UX-pattern-review reminders were rebuilt natively for it — <code>governance/tool-parity/gemini.md</code> attestation signed'},
      ]},
      { fr:'Ménage', en:'Cleanup', items:[
        {fr:'Code mort retiré de <code>site/build.js</code> : <code>applyThemeImages()</code> ne s\'appliquait plus à aucun élément généré depuis que la page d\'accueil est figée en mode sombre — <code>governance/rules/illustrations-source.md</code> corrigé en conséquence',en:'Dead code removed from <code>site/build.js</code>: <code>applyThemeImages()</code> no longer applied to any generated element since the home page was fixed to dark mode — <code>governance/rules/illustrations-source.md</code> updated to match'},
        {fr:'Dossier <code>Redesign/</code> supprimé (vide, scratch personnel)',en:'<code>Redesign/</code> folder removed (empty, personal scratch)'},
      ]},
    ],
  },
  {
    id: 'v0-3-1', ver: 'v0.3.1', date: '2026-09-11', badge: {fr:'Licence Apache 2.0',en:'Apache 2.0 license'},
    sections: [
      { fr:'Licence', en:'License', items:[
        {fr:'Passage du code du dépôt de MIT à <b>Apache License 2.0</b> (issue #87, PR #88) : <code>LICENSE</code> remplacé, <code>NOTICE</code> ajouté (crédite Lit — BSD-3-Clause, Lucide — ISC, Style Dictionary — Apache-2.0, <code>@radix-ui/colors</code> — MIT, Atkinson Hyperlegible — SIL OFL 1.1), <code>package.json</code> <code>license</code> → <code>Apache-2.0</code>, mention de copyright ajoutée à <code>README.md</code>',en:'Repository code license switched from MIT to <b>Apache License 2.0</b> (issue #87, PR #88): <code>LICENSE</code> replaced, <code>NOTICE</code> added (credits Lit — BSD-3-Clause, Lucide — ISC, Style Dictionary — Apache-2.0, <code>@radix-ui/colors</code> — MIT, Atkinson Hyperlegible — SIL OFL 1.1), <code>package.json</code> <code>license</code> → <code>Apache-2.0</code>, copyright notice added to <code>README.md</code>'},
        {fr:'<code>CONTRIBUTING.md</code> ajouté : contributions externes régies par le Developer Certificate of Origin (commit <code>Signed-off-by</code>), pas de Contributor License Agreement',en:'<code>CONTRIBUTING.md</code> added: external contributions governed by the Developer Certificate of Origin (<code>Signed-off-by</code> commits), no Contributor License Agreement'},
        {fr:'<code>TRADEMARK.md</code> ajouté : séparation code/marque — le nom et le logo Agentica restent une marque distincte, actuellement non enregistrée (™), non couverte par la licence Apache 2.0 du code',en:'<code>TRADEMARK.md</code> added: code/brand separation — the Agentica name and logo remain a separate, currently unregistered (™) trademark, not covered by the code\'s Apache 2.0 license'},
        {fr:'ADR-095 créé : documente pourquoi CC BY 4.0 (licence prévue pour le futur fichier Figma Community, ADR-081) reste cohérente avec Apache 2.0 — les deux licences sont permissives et ne demandent qu\'une attribution. ADR-081 marqué <code>Superseded</code> plutôt que réécrit (un ADR est immuable une fois actif) ; <code>.claude/rules/figma-library-governance.md</code> et la copy publique du site (page Resources, bandeau parité Figma/code) corrigées pour ne plus citer le MIT',en:'ADR-095 created: documents why CC BY 4.0 (the license set aside for the future Figma Community File, ADR-081) stays consistent with Apache 2.0 — both licenses are permissive and require only attribution. ADR-081 marked <code>Superseded</code> rather than rewritten (an ADR is immutable once active); <code>.claude/rules/figma-library-governance.md</code> and the site\'s public copy (Resources page, Figma/code-parity banner) fixed to stop citing MIT'},
        {fr:'Relicenciement des sous-packages npm <code>@agentica-ds/tokens</code> et <code>@agentica-ds/components</code> différé : les versions déjà publiées restent MIT, seule la prochaine version majeure de chacun passera à Apache-2.0 (entrée <code>Unreleased</code> ajoutée à chaque <code>CHANGELOG.md</code>, suivi dans l\'issue #89, laissée ouverte jusqu\'à publication)',en:'Relicensing of the <code>@agentica-ds/tokens</code> and <code>@agentica-ds/components</code> npm sub-packages deferred: already-published versions stay MIT, only the next major version of each switches to Apache-2.0 (<code>Unreleased</code> entry added to each <code>CHANGELOG.md</code>, tracked in issue #89, left open until publication)'},
      ]},
      { fr:'Marque', en:'Brand', items:[
        {fr:'Symbole ™ (pas ® — aucun enregistrement formel déposé, ex. OPIC/CIPO) ajouté au mot-symbole « Agentica » sur les 4 variantes de couleur du logo (<code>color</code>, <code>color white</code>, <code>white</code>, <code>black</code>, PR #90) : tracé vectoriel officiel exporté du fichier Figma dédié à la marque (pas un texte approximatif), positionné à droite du mot-symbole en exposant — convention standard de placement d\'une marque non enregistrée',en:'™ symbol (not ® — no formal registration filed, e.g. CIPO) added next to the "Agentica" wordmark across the logo\'s 4 color variants (<code>color</code>, <code>color white</code>, <code>white</code>, <code>black</code>, PR #90): official vector artwork exported from the dedicated Brand Figma file (not hand-drawn text), positioned to the right of the wordmark in superscript — the standard placement convention for an unregistered trademark'},
        {fr:'Nouvelle variante <code>Logo Agentica - teal wordmark.svg</code> ajoutée (icône + texte teal uni, #12A594) — pas encore consommée par le site, ajoutée pour un usage futur',en:'New <code>Logo Agentica - teal wordmark.svg</code> variant added (solid-teal icon + wordmark, #12A594) — not yet consumed by the site, added for future use'}, // audit-ignore: historical changelog prose naming an SVG asset's fixed color, not a live CSS declaration
        {fr:'Titre de <code>README.md</code> mis à jour en « Agentica™ »',en:'<code>README.md</code> title updated to "Agentica™"'},
      ]},
    ],
  },
  {
    id: 'v0-3-0', ver: 'v0.3.0', date: '2026-09-10', badge: {fr:'Communauté Figma',en:'Figma Community'},
    sections: [
      { fr:'Gouvernance', en:'Governance', items:[
        {fr:'Protection de branche configurée sur <code>main</code> et <code>develop</code> : PR obligatoire, check <code>lang-audit</code> requis, force-push et suppression bloqués — 0 approbation exigée tant que le dépôt a un seul mainteneur (auto-approbation impossible sur GitHub), avec bascule prévue vers 1/2 approbations dès l\'arrivée d\'un second contributeur (ADR-076)',en:'Branch protection configured on <code>main</code> and <code>develop</code>: PR required, <code>lang-audit</code> check required, force-push and deletion blocked — 0 required approvals while the repository has a single maintainer (GitHub cannot self-approve a PR), with a planned move to 1/2 approvals once a second contributor joins (ADR-076)'},
        {fr:'Issue #9 (révision visuelle automatique, ouverte depuis le 2026-07-14) fermée : les snapshots des composants concernés avaient déjà été resynchronisés dans <code>70b44fa</code>, CI Playwright verte depuis',en:'Issue #9 (automatic visual review, open since 2026-07-14) closed: the affected components\' snapshots had already been re-synced in <code>70b44fa</code>, Playwright CI green since'},
        {fr:'<code>enforce_admins</code> activé sur <code>main</code> et <code>develop</code> suite à un incident : un push direct a silencieusement contourné la protection fraîchement configurée. Plus aucun bypass admin possible, même en urgence (ADR-077, amende ADR-076)',en:'<code>enforce_admins</code> enabled on <code>main</code> and <code>develop</code> after an incident: a direct push silently bypassed the just-configured protection. No admin bypass remains possible, even in an emergency (ADR-077, amends ADR-076)'},
        {fr:'<code>lang-audit.yml</code> : déclencheur <code>push</code> étendu de <code>main</code> seul à <code>main</code> + <code>develop</code> — un push fusionné sur <code>develop</code> n\'échappait à toute validation CI (corrigé via PR #35)',en:'<code>lang-audit.yml</code>: <code>push</code> trigger extended from <code>main</code> only to <code>main</code> + <code>develop</code> — a merged push to <code>develop</code> previously escaped all CI validation (fixed via PR #35)'},
      ]},
      { fr:'Gouvernance Figma', en:'Figma governance', items:[
        {fr:'Sécurité d\'écriture Tokens Studio → GitHub mise en place (ADR-078) : branche <code>agentica/proposals</code> créée (depuis <code>main</code>) comme seule destination d\'écriture autorisée ; compte de service dédié <code>agentica-tokens-bot</code> (Write, pas Admin) ; sync Tokens Studio pointée sur <code>main</code>, lecture vérifiée (82 requêtes, 0 erreur, aucune écriture tentée — conforme à la sync en lecture seule d\'ADR-011)',en:'Tokens Studio → GitHub write-access safety in place (ADR-078): <code>agentica/proposals</code> branch created (off <code>main</code>) as the sole allowed write destination; dedicated <code>agentica-tokens-bot</code> service account (Write, not Admin); Tokens Studio sync pointed at <code>main</code>, read verified (82 requests, 0 errors, no write attempted — consistent with ADR-011\'s read-only sync)'},
        {fr:'Audit §22 automatisé sur toute la librairie (ADR-079) : agent cloud planifié hebdomadaire (lundis 6h) qui vérifie les 9 catégories §22 sur l\'ensemble du fichier Figma — plus seulement les pages récemment modifiées. Rapport silencieux si propre, issue GitHub (<code>figma-audit</code>) si violation ou échec du run. Comble l\'angle mort de l\'incident du 2026-07-09 (10 Text Styles sur 11 sans variable bindée, détecté seulement par comparaison humaine manuelle)',en:'Automated §22 audit across the whole library (ADR-079): weekly scheduled cloud agent (Mondays 6am) checking all 9 §22 categories against the entire Figma file — not just recently modified pages. Silent report when clean, GitHub issue (<code>figma-audit</code>) on any violation or run failure. Closes the blind spot from the 2026-07-09 incident (10 of 11 Text Styles with no bound variable, caught only by manual human comparison)'},
        {fr:'Règle de tri de contenu pour la future Community File (ADR-080) : les pages d\'identité de marque (<code>COVER</code>, <code>FOUNDATIONS &gt; logos</code>) restent privées par principe — règle par catégorie, pas une liste figée, pour s\'appliquer automatiquement aux futures pages génériques. Volet audit pré-publication ajouté pour couvrir le cas d\'un logo imbriqué dans un futur composant (ex. top-nav, bandeau)',en:'Content triage rule for the future Community File (ADR-080): brand-identity pages (<code>COVER</code>, <code>FOUNDATIONS &gt; logos</code>) stay private by principle — a category rule, not a fixed list, so it automatically applies to future generic pages. Pre-publication audit clause added to cover a logo nested inside a future component (e.g. top-nav, banner)'},
        {fr:'Licence de la future Community File tranchée : CC BY 4.0, cohérente avec le MIT du code (ADR-081)',en:'Future Community File licence decided: CC BY 4.0, consistent with the code\'s MIT licence (ADR-081)'},
        {fr:'Composants Brand/logo séparés dans un fichier Figma dédié, publié comme librairie et consommé par instances cross-file — la page logo n\'a plus besoin d\'être exclue manuellement du futur Community File (ADR-082)',en:'Brand/logo components separated into a dedicated Figma file, published as a library and consumed via cross-file instances — the logo page no longer needs manual exclusion from the future Community File (ADR-082)'},
        {fr:'Script d\'audit consolidé <code>scripts/figma/audit-figma-file.js</code> (7 checks : bindings orphelins, propriétés non liées, lineHeight cassé, clipping en cascade, débordements, références obsolètes après renommage, liens internes cassés) — exécution devenue obligatoire avant la fin de toute session Figma mutative, pas seulement aux déclencheurs existants du §22 (ADR-090)',en:'Consolidated audit script <code>scripts/figma/audit-figma-file.js</code> (7 checks: orphaned bindings, unbound properties, broken lineHeight, cascading clipping, overflows, stale references after a rename, broken internal links) — now mandatory before ending any mutating Figma session, not just the existing §22 triggers (ADR-090)'},
        {fr:'Librairies Figma publiées sur Figma Community : <code>Agentica</code> (design system) et <code>Agentica | Lucide Icons</code> (3 449 icônes, taguée v1.1.0) — <code>Agentica | Brand</code> reste privée par décision explicite, vérifiée sans aucun logo imbriqué dans un composant publié',en:'Figma libraries published to Figma Community: <code>Agentica</code> (design system) and <code>Agentica | Lucide Icons</code> (3,449 icons, tagged v1.1.0) — <code>Agentica | Brand</code> stays private by explicit decision, verified with no logo nested inside any published component'},
        {fr:'Les 43 pages du fichier <code>Agentica | Lucide Icons</code> (GETTING STARTED + 42 catégories) alignées sur le standard visuel du fichier principal : canvas gris, <code>Main frame</code> unique, en-tête sombre, footer REFERENCES avec de vrais liens hypertexte (lucide.dev, dépôt source, ADR-022, <code>agtc-icon.js</code>) au lieu des placeholders jamais finalisés',en:'All 43 pages of the <code>Agentica | Lucide Icons</code> file (GETTING STARTED + 42 categories) aligned to the main file\'s visual standard: gray canvas, single <code>Main frame</code>, dark header, REFERENCES footer with real hyperlinks (lucide.dev, source repo, ADR-022, <code>agtc-icon.js</code>) instead of never-finalized placeholders'},
        {fr:'ADR-022 vérifié à jour (la licence Lucide est ISC depuis le 2026-07-31, aucune correction nécessaire côté dépôt) ; texte du fichier Figma corrigé pour refléter cet état (il décrivait encore la correction comme restant à faire) ; nettoyage de contenu hérité — 2 instances <code>doc/property-row</code> avec une valeur invisible erronée et 2 pages (Sports, Sustainability) portant chacune un doublon exact de leur en-tête et grille, tous déplacés en <code>_trash</code> plutôt que supprimés',en:'ADR-022 verified up to date (Lucide\'s license has been ISC since 2026-07-31, nothing to fix on the repo side); the Figma file\'s own text corrected to match (it still described the fix as pending); legacy content cleanup — 2 <code>doc/property-row</code> instances with an erroneous invisible value and 2 pages (Sports, Sustainability) each carrying an exact duplicate of their header and grid, all moved to <code>_trash</code> rather than deleted'},
      ]},
      { fr:'Composants', en:'Components', items:[
        {fr:'Contrat de largeur pour les contrôles interactifs (ADR-094) : <code>semantic.size.control.{min-width,max-width}</code> (64px / 480px) — <code>agtc-input.js</code> désormais borné plutôt que de s\'étirer sans limite ou de descendre sous une largeur utilisable. Valeurs choisies après recherche (Baymard, NN/g, WCAG 1.4.8, Carbon Design System)',en:'Width contract for interactive controls (ADR-094): <code>semantic.size.control.{min-width,max-width}</code> (64px / 480px) — <code>agtc-input.js</code> now bounded instead of stretching unbounded or shrinking below a usable width. Values chosen after research (Baymard, NN/g, WCAG 1.4.8, Carbon Design System)'},
        {fr:'<code>agtc-image</code> — nouveau Web Component : <code>width</code>/<code>height</code> obligatoires (anti-CLS), <code>loading="lazy"</code> par défaut avec option <code>priority</code>, support WebP via <code>&lt;picture&gt;</code>, skeleton de chargement optionnel, repli si l\'image échoue (ADR-083)',en:'<code>agtc-image</code> — new Web Component: required <code>width</code>/<code>height</code> (anti-CLS), <code>loading="lazy"</code> by default with a <code>priority</code> opt-in, WebP support via <code>&lt;picture&gt;</code>, optional loading skeleton, fallback on failed load (ADR-083)'},
        {fr:'Les 9 illustrations de la home page migrées vers <code>agtc-image</code> ; composant <code>agtc-illustration</code> distinct abandonné (aurait fait doublon une fois le wrapper allégé) — ratio anti-CLS corrigé au passage (768×512, vrai ratio 3:2 des PNG sources) (ADR-084)',en:'All 9 home page illustrations migrated to <code>agtc-image</code>; a separate <code>agtc-illustration</code> component was dropped (would have duplicated it once the wrapper was scoped down) — anti-CLS ratio corrected along the way (768×512, the source PNGs\' true 3:2 ratio) (ADR-084)'},
        {fr:'<code>agtc-top-nav</code> confirmé comme architecture "mix" (comme <code>agtc-table</code>/<code>banner</code>/<code>code-block</code>) : le site utilise du HTML <code>.site-nav</code> écrit à la main plutôt que le composant réel, intentionnellement — un bloc de code mort pour un menu mobile qui ne s\'exécutait jamais supprimé au passage (ADR-087)',en:'<code>agtc-top-nav</code> confirmed as "mix" architecture (like <code>agtc-table</code>/<code>banner</code>/<code>code-block</code>): the site intentionally uses hand-written <code>.site-nav</code> HTML rather than the real component — a dead mobile-menu code block that never ran removed along the way (ADR-087)'},
      ]},
      { fr:'Gouvernance & outillage', en:'Governance & tooling', items:[
        {fr:'Registre <code>relationships</code> (<code>npm run relationships</code>) : parcourt les <code>$extensions</code> des tokens et les en-têtes <code>Relations:</code> des guidelines/règles pour générer un index typé des liens entre décisions, tokens et composants — concepts empruntés à DSDS (Design System Documentation Schema) sans migration de format (ADR-086)',en:'<code>relationships</code> registry (<code>npm run relationships</code>): walks token <code>$extensions</code> and guideline/rule <code>Relations:</code> headers to generate a typed index of links between decisions, tokens and components — concepts borrowed from DSDS (Design System Documentation Schema) without migrating to its format (ADR-086)'},
        {fr:'Validation programmatique des contrats (<code>npm run validate:contracts</code>, désormais dans <code>npm test</code>) : forme DTCG, intégrité des références ADR, chemins de contrat, synchronisation tokens/guidelines, présence de la section UX Patterns Reference',en:'Programmatic contract validation (<code>npm run validate:contracts</code>, now part of <code>npm test</code>): DTCG shape, ADR reference integrity, contract paths, tokens/guidelines sync, UX Patterns Reference section presence'},
        {fr:'Nouvelle règle "discipline de statut" : toujours passer un ticket GitHub Projects à "En cours" au démarrage du travail, jamais directement à "Terminé"',en:'New "status discipline" rule: always move a GitHub Projects ticket to "In progress" when work starts, never jump straight to "Done"'},
        {fr:'Décision de couleurs du logo (<code>logo-black</code>/<code>logo-gray</code>) formalisée rétroactivement dans un ADR — la contrainte existait déjà dans le code mais n\'était jamais couverte par une décision documentée (ADR-088)',en:'Logo colour decision (<code>logo-black</code>/<code>logo-gray</code>) formalized retroactively in an ADR — the constraint already existed in code but was never covered by a documented decision (ADR-088)'},
      ]},
      { fr:'Site', en:'Site', items:[
        {fr:'Nouvelle page <code>resources.html</code> (Mode Marketing) : promotion de la librairie Figma Agentica — fonctionnalités, étapes pour dupliquer le fichier, rappel de licence CC BY 4.0 (ADR-081) ; mise à jour avec l\'URL réelle de la librairie Figma Community (remplace le placeholder) et une note de dépendance vers <code>Agentica | Lucide Icons</code>, publiée séparément',en:'New <code>resources.html</code> page (Marketing Mode): promotes the Agentica Figma library — features, steps to duplicate the file, CC BY 4.0 licence reminder (ADR-081); updated with the real Figma Community library URL (replacing the placeholder) and a dependency note pointing to the separately published <code>Agentica | Lucide Icons</code>'},
        {fr:'Icône Figma ajoutée dans la barre d\'outils du header (à côté de GitHub et Storybook), pointant vers la librairie principale sur Figma Community',en:'Figma icon added to the header toolbar (next to GitHub and Storybook), linking to the main library on Figma Community'},
        {fr:'Section « Concevoir dans Figma, construire en code » ajoutée à <code>get-started.html</code> ; liens vers la librairie Figma ajoutés à <code>documentation.html</code>, au menu principal et au footer partagé',en:'"Design in Figma, build in code" section added to <code>get-started.html</code>; links to the Figma library added to <code>documentation.html</code>, the main nav menu and the shared footer'},
        {fr:'<code>sitemap.xml</code> : 6 pages Marketing historiques (<code>pourquoi</code>/<code>architecture</code>/<code>qualite</code>/<code>ia</code>/<code>documentation</code>/<code>continuite</code>) qui n\'y figuraient jamais, ajoutées avec <code>resources.html</code>',en:'<code>sitemap.xml</code>: 6 historical Marketing pages (<code>pourquoi</code>/<code>architecture</code>/<code>qualite</code>/<code>ia</code>/<code>documentation</code>/<code>continuite</code>) that were never listed there, added along with <code>resources.html</code>'},
      ]},
      { fr:'Dette de tokens résorbée', en:'Token debt resolved', items:[
        {fr:'<code>audit-tokens.js</code> : ~5 800 → 0 violation critique. Exclusions de chemin ajoutées (build généré, ADR historiques, scripts Figma, docs narratifs) + mécanisme <code>audit-ignore</code> (miroir de <code>lang-audit-ignore</code>) (ADR-085, ADR-089)',en:'<code>audit-tokens.js</code>: ~5,800 → 0 critical violations. Path exclusions added (generated build output, historical ADRs, Figma scripts, narrative docs) + an <code>audit-ignore</code> escape hatch (mirroring <code>lang-audit-ignore</code>) (ADR-085, ADR-089)'},
        {fr:'7 tokens fantômes promus (<code>fontWeight.bold</code>/<code>display</code>, <code>radius.pill</code>, <code>radius.control-tight</code>, <code>color.border.strong</code>, <code>color.brand.tertiary</code>) — corrige au passage un vrai bug (<code>radius-pill</code> valait <code>999px</code> au lieu de <code>9999px</code>)',en:'7 phantom tokens promoted (<code>fontWeight.bold</code>/<code>display</code>, <code>radius.pill</code>, <code>radius.control-tight</code>, <code>color.border.strong</code>, <code>color.brand.tertiary</code>) — fixes a real bug along the way (<code>radius-pill</code> was <code>999px</code>, not <code>9999px</code>)'},
        {fr:'Le mode sombre du site consommait une copie dupliquée à la main au lieu de <code>tokens/semantic.dark.json</code> (qui existait déjà, jamais raccordé) — corrigé, plus un second bloc <code>[data-theme="dark"]</code> entièrement mort supprimé',en:'The site\'s dark mode consumed a hand-duplicated copy instead of <code>tokens/semantic.dark.json</code> (which already existed, never wired up) — fixed, plus a second, entirely dead <code>[data-theme="dark"]</code> block removed'},
        {fr:'Vraie palette Radix dark ajoutée (<code>tokens/primitives.dark.json</code>, 9 échelles, <code>@radix-ui/colors</code> v3.0.0) — référence pour de futurs tokens, pas encore raccordée à un build',en:'Real Radix dark palette added (<code>tokens/primitives.dark.json</code>, 9 scales, <code>@radix-ui/colors</code> v3.0.0) — a reference for future tokens, not yet wired into a build target'},
      ]},
      { fr:'Accessibilité', en:'Accessibility', items:[
        {fr:'Contraste corrigé sur <code>pipelines/index.html</code> : mauvais token de couleur (teal calibré pour fond clair) utilisé sur un fond sombre — remplacé par le token prévu pour ce cas',en:'Contrast fixed on <code>pipelines/index.html</code>: wrong colour token (a teal calibrated for light backgrounds) used against a dark background — replaced with the token meant for exactly this case'},
        {fr:'3 findings <code>axe-core</code> réels corrigés sur <code>ai-brief.html</code> : 2 contrastes (code inline, étiquette de langage) + 1 accès clavier (zone défilable sans <code>tabindex</code>)',en:'3 real <code>axe-core</code> findings fixed on <code>ai-brief.html</code>: 2 contrast issues (inline code, language label) + 1 keyboard-access issue (scrollable region with no <code>tabindex</code>)'},
        {fr:'<code>scripts/axe-audit.js</code> rendu résilient : un timeout sur une seule page faisait crasher tout le run et perdre les résultats des autres pages — désormais isolé par page (comme <code>smoke-test.js</code>), une page en échec est enregistrée comme ignorée plutôt que de tout arrêter',en:'<code>scripts/axe-audit.js</code> made resilient: a single page\'s timeout used to crash the entire run and lose every other page\'s results — now isolated per page (like <code>smoke-test.js</code>), a failing page is recorded as skipped instead of aborting the whole run'},
      ]},
    ],
  },
  {
    id: 'v0-2-0', ver: 'v0.2.0', date: '2026-07-20', badge: {fr:'Bêta',en:'Beta'},
    sections: [
      { fr:'Tokens — Dark mode dual-mode', en:'Tokens — Dark mode dual-mode', items:[
        {fr:'<code>tokens/semantic.dark.json</code> — 38 tokens delta (valeurs qui changent entre light et dark), DTCG-conforme, pattern "deux fichiers, un seul build CSS" (ADR-065)',en:'<code>tokens/semantic.dark.json</code> — 38 delta tokens (values that change between light and dark), DTCG-compliant, "two files, one CSS build" pattern (ADR-065)'},
        {fr:'Style Dictionary : second run → <code>dist/tokens/css/dark.css</code> sous sélecteur <code>[data-theme="dark"] { … color-scheme: dark; }</code>',en:'Style Dictionary: second run → <code>dist/tokens/css/dark.css</code> under <code>[data-theme="dark"] { … color-scheme: dark; }</code> selector'},
        {fr:'Convention <code>text.on-dark</code> — renommage de <code>on-inverse</code> → <code>on-dark</code> sur tous les tokens (plus explicite pour les équipes produit)',en:'<code>text.on-dark</code> convention — renamed <code>on-inverse</code> → <code>on-dark</code> across all tokens (clearer for product teams)'},
      ]},
      { fr:'Composants', en:'Components', items:[
        {fr:'<code>agtc-feature-card</code> — nouveau Web Component (glassmorphism, variantes default/marketing, niveaux de titre 1–6, revue UX P1–P8 approuvée, ADR-063)',en:'<code>agtc-feature-card</code> — new Web Component (glassmorphism, default/marketing variants, heading levels 1–6, UX review P1–P8 approved, ADR-063)'},
        {fr:'Correction contraste <code>agtc-feature-card</code> : 10 violations Chromatic (ratio 1.12) → 0. Cause : <code>text.primary</code> sur fond glassmorphism toujours sombre → remplacé par <code>text.on-dark</code>',en:'<code>agtc-feature-card</code> contrast fix: 10 Chromatic violations (ratio 1.12) → 0. Root cause: <code>text.primary</code> on always-dark glassmorphism background → replaced with <code>text.on-dark</code>'},
      ]},
      { fr:'Storybook & Chromatic', en:'Storybook & Chromatic', items:[
        {fr:'<code>@storybook/addon-themes</code> — toggle dark/light dans la toolbar Storybook (<code>withThemeByDataAttribute</code>, <code>data-theme</code> sur <code>&lt;html&gt;</code>)',en:'<code>@storybook/addon-themes</code> — dark/light toggle in Storybook toolbar (<code>withThemeByDataAttribute</code>, <code>data-theme</code> on <code>&lt;html&gt;</code>)'},
        {fr:'Chromatic Story Modes — 2 snapshots par story (light #fcfcfc / dark #0a0c11), baselines séparées. Résout les régressions visuelles dark/light non détectées',en:'Chromatic Story Modes — 2 snapshots per story (light #fcfcfc / dark #0a0c11), separate baselines. Resolves undetected dark/light visual regressions'}, // audit-ignore: resolved values cited in a changelog entry
      ]},
      { fr:'Performance', en:'Performance', items:[
        {fr:'Home page 1 453 KB → 65 KB (−95 %) : illustrations SVG chargées en lazy-load via <code>IntersectionObserver</code>, jamais inlinées dans le HTML',en:'Home page 1,453 KB → 65 KB (−95%): SVG illustrations lazy-loaded via <code>IntersectionObserver</code>, never inlined in HTML'},
        {fr:'Google Fonts non-bloquant : <code>@import</code> supprimé de <code>site.css</code> → <code>&lt;link&gt;</code> dans <code>&lt;head&gt;</code> avec <code>preconnect</code> — élimine 2 allers-retours réseau',en:'Non-blocking Google Fonts: <code>@import</code> removed from <code>site.css</code> → <code>&lt;link&gt;</code> in <code>&lt;head&gt;</code> with <code>preconnect</code> — eliminates 2 network round trips'},
      ]},
      { fr:'Site & Redesign V2', en:'Site & Redesign V2', items:[
        {fr:'Redesign site V2 complet : mode sombre par défaut (<code>data-theme="dark"</code>), glassmorphism, aurora hero, footer 4 colonnes, sidebar gauche pages agents, logo 3 couleurs',en:'Full site V2 redesign: dark mode by default (<code>data-theme="dark"</code>), glassmorphism, aurora hero, 4-column footer, left sidebar for agent pages, 3-colour logo'},
        {fr:'Mode clair V2 fonctionnel : token adaptatifs <code>background-page</code>, bloc <code>[data-theme="light"]</code>, 4 combinaisons dark/light × marketing/produit (ADR-064)',en:'Working V2 light mode: adaptive <code>background-page</code> tokens, <code>[data-theme="light"]</code> block, 4 dark/light × marketing/product combinations (ADR-064)'},
        {fr:'Documentation dark mode sur la page Démarrer : snippets HTML/JS/CSS, règle <code>text.on-dark</code> documentée',en:'Dark mode documentation on Get started page: HTML/JS/CSS snippets, <code>text.on-dark</code> rule documented'},
      ]},
      { fr:'Gouvernance', en:'Governance', items:[
        {fr:'ADR-063 (<code>agtc-feature-card</code>), ADR-064 (mode clair V2), ADR-065 (dark mode dual-mode) — 65 ADRs au total',en:'ADR-063 (<code>agtc-feature-card</code>), ADR-064 (V2 light mode), ADR-065 (dark mode dual-mode) — 65 ADRs total'},
      ]},
      { fr:'Gouvernance & synchronisation Figma', en:'Governance & Figma sync', items:[
        {fr:'Audit complet Figma ↔ code via MCP Figma : 1 470+ variables vérifiées (tokens non-couleur + 654 tokens couleur, Text Styles, Effect Styles) contre <code>tokens/*.json</code>',en:'Full Figma ↔ code audit via Figma MCP: 1,470+ variables verified (non-color tokens + 654 color tokens, Text Styles, Effect Styles) against <code>tokens/*.json</code>'},
        {fr:'2 dérives de valeur corrigées côté Figma : échelle <code>fontSize</code> primitive (rem×4 au lieu de px), espacement densité <code>compact</code>/<code>comfortable</code> (valait 0 au lieu des formules floor/ceil ADR-025)',en:'2 value drifts fixed on the Figma side: primitive <code>fontSize</code> scale (rem×4 instead of px), <code>compact</code>/<code>comfortable</code> density spacing (was 0 instead of the ADR-025 floor/ceil formulas)'},
        {fr:'822 variables Figma reclassées de <code>ALL_SCOPES</code> vers des scopes explicites (<code>GAP</code>, <code>CORNER_RADIUS</code>, <code>FONT_SIZE</code>, <code>TEXT_FILL</code>, <code>FRAME_FILL</code>/<code>SHAPE_FILL</code>, <code>STROKE_COLOR</code>, <code>EFFECT_COLOR</code>) — conforme aux bonnes pratiques du design system builder Figma',en:'822 Figma variables reclassified from <code>ALL_SCOPES</code> to explicit scopes (<code>GAP</code>, <code>CORNER_RADIUS</code>, <code>FONT_SIZE</code>, <code>TEXT_FILL</code>, <code>FRAME_FILL</code>/<code>SHAPE_FILL</code>, <code>STROKE_COLOR</code>, <code>EFFECT_COLOR</code>) — aligned with Figma design-system-builder best practices'},
      ]},
      { fr:'Tests — Stratégie Playwright', en:'Testing — Playwright strategy', items:[
        {fr:'ADR-066 : Playwright remplace Chromatic pour les pages du site (limite mensuelle de snapshots gratuits atteinte le 2026-07-01) — deux périmètres distincts, Chromatic conservé pour les stories composants',en:'ADR-066: Playwright replaces Chromatic for site pages (free monthly snapshot quota reached 2026-07-01) — two distinct scopes, Chromatic kept for component stories'},
        {fr:'Infrastructure complète : projets chromium/firefox/webkit, snapshots de référence committées dans <code>tests/visual/snapshots/</code>, exécution dans l\'image Docker officielle Playwright pour éliminer les faux positifs de rendu entre OS',en:'Full infrastructure: chromium/firefox/webkit projects, reference snapshots committed under <code>tests/visual/snapshots/</code>, run inside the official Playwright Docker image to eliminate cross-OS rendering false positives'},
        {fr:'Rafraîchissement des snapshots de référence exclusivement via <code>workflow_dispatch</code> avec approbation humaine explicite — jamais automatisé (ADR-066, ADR-004)',en:'Reference snapshots refreshed exclusively via <code>workflow_dispatch</code> with explicit human approval — never automated (ADR-066, ADR-004)'},
        {fr:'Items optionnels : audit accessibilité axe-core, ouverture automatique d\'une issue GitHub sur régression visuelle détectée, rapport HTML publié sur GitHub Pages',en:'Optional add-ons: axe-core accessibility audit, automatic GitHub issue on detected visual regression, HTML report published to GitHub Pages'},
      ]},
      { fr:'Dette de tokens résorbée', en:'Token debt resolved', items:[
        {fr:'<code>agtc-feature-card</code> : 3 défauts corrigés — fond/bordure d\'overlay codés en dur → nouveaux tokens <code>semantic.color.background.overlay-dark</code> / <code>semantic.color.border.overlay-dark</code>, référence vers un token de couleur d\'accent inexistant corrigée',en:'<code>agtc-feature-card</code>: 3 defects fixed — hardcoded overlay background/border → new <code>semantic.color.background.overlay-dark</code> / <code>semantic.color.border.overlay-dark</code> tokens, reference to a non-existent accent color token fixed'},
        {fr:'<code>agtc-button</code> : nouveaux tokens de typographie <code>label-bold</code>/<code>detail-bold</code>, composant aligné dessus (audit Figma)',en:'<code>agtc-button</code>: new <code>label-bold</code>/<code>detail-bold</code> typography tokens, component aligned to them (Figma audit)'},
        {fr:'<code>agtc-code-block</code> : 3 valeurs de typographie codées en dur corrigées (<code>line-height</code>, <code>font-weight</code>, <code>letter-spacing</code>) — seul consommateur du token <code>semantic.typography.mono.family</code> du dépôt',en:'<code>agtc-code-block</code>: 3 hardcoded typography values fixed (<code>line-height</code>, <code>font-weight</code>, <code>letter-spacing</code>) — the repo\'s only consumer of the <code>semantic.typography.mono.family</code> token'},
        {fr:'Nouvelle catégorie de token <code>letterSpacing</code> (ADR-067), puis étendue à une échelle complète de 11 valeurs — résorbe la dette des 9 variables <code>--agtc-tracking-*</code> du site, ~50 sites d\'appel repointés vers les tokens (ADR-068)',en:'New <code>letterSpacing</code> token category (ADR-067), later extended to a full 11-value scale — resolves the debt on the site\'s 9 <code>--agtc-tracking-*</code> variables, ~50 call sites repointed to tokens (ADR-068)'},
      ]},
      { fr:'Gouvernance Figma', en:'Figma governance', items:[
        {fr:'Charte de gouvernance de la librairie Figma : le code fait foi, jamais l\'inverse ; cycle de vie d\'une modification — page de staging, règle no-delete (jamais <code>.remove()</code>, déplacer vers une frame <code>_corbeille</code>), rapport 10 points avant toute revue humaine',en:'Figma library governance charter: code is the source of truth, never the reverse; change lifecycle — staging page, no-delete rule (never <code>.remove()</code>, move to a <code>_corbeille</code> frame instead), 10-point report before any human review'},
        {fr:'Audit étendu : vérification de la parité code↔Figma après toute instruction visuelle humaine directe, méthode de test de combinaisons variantes × états × contenu (technique EightShapes)',en:'Extended audit: code↔Figma parity check after any direct human visual instruction, variant × state × content combination test method (EightShapes technique)'},
        {fr:'Les 15 Text Styles de la librairie (typographie standard + nouvelle typographie mono de documentation) sont désormais intégralement bindés à des Variables Figma — plus aucune valeur de typographie codée en dur',en:'All 15 library Text Styles (standard typography + new documentation mono typography) are now fully bound to Figma Variables — no more hardcoded typography values'},
      ]},
      { fr:'Plan de continuité sans agents IA', en:'Continuity plan without AI agents', items:[
        {fr:'Guide <code>How-to-without-agents.md</code> et 8 scripts <code>scripts/continuity/</code> : marche à suivre humaine si l\'accès aux agents IA devient indisponible, pour l\'équipe système de design et les équipes produits consommatrices',en:'<code>How-to-without-agents.md</code> guide and 8 <code>scripts/continuity/</code> scripts: human fallback procedure if AI agent access becomes unavailable, for both the design system team and consuming product teams'},
        {fr:'Nouvelle page <code>continuite.html</code> publiée sur le site (Mode Produit), synthétisant le plan par équipe',en:'New <code>continuite.html</code> page published on the site (Product Mode), summarizing the plan by team'},
      ]},
      { fr:'Site', en:'Site', items:[
        {fr:'Refactor du pattern de layout : un seul conteneur unifie les deux patterns de mise en page avec sidebar',en:'Layout pattern refactor: a single container now unifies both sidebar layout patterns'},
        {fr:'Section Durabilité de la page d\'accueil reformulée (accroche marketing sur l\'absence de dépendance/verrouillage aux agents IA)',en:'Home page Durability section reworded (marketing framing around freedom from AI agent lock-in/dependency)'},
        {fr:'Lien vers la page Continuité ajouté au footer (partagé par toutes les pages) et à la page Documentation',en:'Link to the Continuity page added to the footer (shared across all pages) and to the Documentation page'},
      ]},
      { fr:'Gestion de projet', en:'Project management', items:[
        {fr:'Migration du suivi de projet vers <a href="https://github.com/users/gnegreiros-ux/projects/1">GitHub Projects</a> (ADR-069, remplace ADR-016) : 100 items migrés (91 chantiers historiques + 1 en attente + 8 tickets de backlog), champs <code>Status</code>/<code>Domaine</code>/<code>Dépendance</code>/<code>ADR</code>/<code>Date</code>, vues Board/Par domaine/Historique',en:'Project tracking migrated to <a href="https://github.com/users/gnegreiros-ux/projects/1">GitHub Projects</a> (ADR-069, replaces ADR-016): 100 items migrated (91 historical items + 1 pending + 8 backlog tickets), <code>Status</code>/<code>Domaine</code>/<code>Dépendance</code>/<code>ADR</code>/<code>Date</code> fields, Board/By domain/History views'},
        {fr:'<code>log/kit-construction.md</code> et son hook <code>PostToolUse</code> de journalisation automatique retirés du dépôt — le suivi de tâches ne vit plus dans un fichier versionné',en:'<code>log/kit-construction.md</code> and its automatic <code>PostToolUse</code> logging hook removed from the repo — task tracking no longer lives in a versioned file'},
        {fr:'Champ <code>Priorité</code> (P0 à P3) ajouté au projet ; backlog découpé en 4 chantiers (traduction anglaise, nettoyage du dépôt, gouvernance Figma, Community File Figma) totalisant 23 sous-tickets priorisés, chacun rattaché à son parent via le champ <code>Dépendance</code>',en:'<code>Priority</code> field (P0 to P3) added to the project; backlog split into 4 initiatives (English translation, repository cleanup, Figma governance, Figma Community File) totalling 23 prioritized sub-tickets, each linked to its parent via the <code>Dependency</code> field'},
      ]},
      { fr:'Nettoyage du dépôt', en:'Repository cleanup', items:[
        {fr:'<code>AGENTS.md</code> corrigé : la section citait encore GitHub Issues, <code>CONTEXT.md</code> et <code>docs/adr/</code> (boilerplate d\'un template jamais adapté), en contradiction avec <code>project-overview.md</code> (GitHub Projects exclusif, ADR-069) — 3 fichiers <code>docs/agents/*.md</code> obsolètes supprimés',en:'<code>AGENTS.md</code> fixed: the section still referenced GitHub Issues, <code>CONTEXT.md</code> and <code>docs/adr/</code> (boilerplate from a template never adapted to this repo), contradicting <code>project-overview.md</code> (GitHub Projects exclusive, ADR-069) — 3 obsolete <code>docs/agents/*.md</code> files removed'},
        {fr:'Références mortes vers <code>Redesign/AI anti-patters.md</code> et <code>deux-contextes.md</code> (supprimés le 2026-06-20) corrigées dans <code>contexts-utilisation.md</code> et <code>guidelines/foundations/contextes.md</code>',en:'Dead references to <code>Redesign/AI anti-patters.md</code> and <code>deux-contextes.md</code> (deleted 2026-06-20) fixed in <code>contexts-utilisation.md</code> and <code>guidelines/foundations/contextes.md</code>'},
        {fr:'Workflow CI mort <code>deploy-redesign.yml</code> retiré (remplacé depuis longtemps par <code>deploy-site.yml</code>) ; branche <code>feature/redesign</code> supprimée (vérifiée fusionnée)',en:'Dead <code>deploy-redesign.yml</code> CI workflow removed (long superseded by <code>deploy-site.yml</code>); <code>feature/redesign</code> branch deleted (verified merged)'},
        {fr:'Artefacts orphelins racine retirés : script de capture d\'écran ad hoc, note de handoff obsolète, rapport de test encore suivi malgré <code>.gitignore</code>',en:'Orphaned root artifacts removed: ad hoc screenshot script, stale handoff note, test report still tracked despite <code>.gitignore</code>'},
        {fr:'Dossier <code>Redesign/</code> (25 Mo, prototype d\'exploration déjà clos) archivé hors dépôt (intégrité vérifiée par checksums) puis supprimé',en:'<code>Redesign/</code> folder (25 MB, already-closed exploration prototype) archived outside the repo (integrity verified via checksums), then removed'},
        {fr:'Dossier <code>illustrations/</code> (3 diagrammes SVG v1 approuvés mais jamais intégrés au site, ADR-051) retiré — remplacé par le système d\'illustrations PNG <code>Brand/illustrations/</code>',en:'<code>illustrations/</code> folder (3 approved v1 SVG diagrams, never integrated into the site, ADR-051) removed — replaced by the <code>Brand/illustrations/</code> PNG illustration system'},
      ]},
      { fr:'Internationalisation', en:'Internationalization', items:[
        {fr:'ADR-070 : l\'anglais devient la langue par défaut du dépôt, en 6 chantiers priorisés, pour le partage avec la communauté internationale',en:'ADR-070: English becomes the repository\'s default language, split into 6 prioritized initiatives, to support sharing with the international community'},
        {fr:'Documentation racine (<code>README</code>, <code>AGENTS.md</code>, <code>DESIGN.md</code>, les 3 guides <code>How-to-*.md</code>) entièrement traduite — l\'anglais remplace le français, aucune version FR conservée dans ces fichiers',en:'Root documentation (<code>README</code>, <code>AGENTS.md</code>, <code>DESIGN.md</code>, all 3 <code>How-to-*.md</code> guides) fully translated — English replaces French, no FR version kept in these files'},
        {fr:'Langue par défaut du site basculée de fr à en (<code>&lt;html lang&gt;</code>, <code>data-lang</code>, replis JS, sélecteur FR/EN) — le français reste pleinement disponible via le sélecteur, parité <code>lang-fr</code>/<code>lang-en</code> vérifiée sur les 104 pages',en:'Site default language switched from fr to en (<code>&lt;html lang&gt;</code>, <code>data-lang</code>, JS fallbacks, FR/EN switcher) — French remains fully available via the switcher, <code>lang-fr</code>/<code>lang-en</code> parity verified across all 104 pages'},
      ]},
      { fr:'Publication npm', en:'npm publication', items:[
        {fr:'<code>@agentica-ds/tokens</code> et <code>@agentica-ds/components</code> publiés sur le registre npm public (ADR-072, ADR-073) — monorepo npm workspaces, versioning indépendant via Changesets, ESM uniquement',en:'<code>@agentica-ds/tokens</code> and <code>@agentica-ds/components</code> published to the public npm registry (ADR-072, ADR-073) — npm workspaces monorepo, independent versioning via Changesets, ESM only'},
        {fr:'Publication automatisée en CI (ADR-074) via <code>changesets/action</code> et npm Trusted Publishing (OIDC) — aucun secret <code>NPM_TOKEN</code> statique à stocker ni faire tourner',en:'Automated CI publishing (ADR-074) via <code>changesets/action</code> and npm Trusted Publishing (OIDC) — no static <code>NPM_TOKEN</code> secret to store or rotate'},
        {fr:'<code>starter-kit/</code> ajouté au dépôt : projet Vite minimal et fonctionnel (tokens clair/sombre + 4 composants), vérifié par un vrai <code>npm install</code> et build contre le registre — copiable tel quel par une équipe produit',en:'<code>starter-kit/</code> added to the repository: minimal, working Vite project (light/dark tokens + 4 components), verified with a real <code>npm install</code> and build against the registry — ready for a product team to copy as-is'},
        {fr:'Dépôt GitHub renommé <code>agentic-design-system</code> → <code>agentica-design-system</code>, pour cohérence avec la marque Agentica et le scope npm <code>@agentica-ds</code> ; toutes les références internes mises à jour',en:'GitHub repository renamed <code>agentic-design-system</code> → <code>agentica-design-system</code>, for consistency with the Agentica brand and the <code>@agentica-ds</code> npm scope; all internal references updated'},
        {fr:'Page <code>get-started.html</code> : flux d\'installation réécrit en npm-first, matrice d\'intégration par framework (Angular/Vue/React/Vanilla)',en:'<code>get-started.html</code> page: install flow rewritten npm-first, per-framework integration matrix (Angular/Vue/React/Vanilla)'},
      ]},
      { fr:'Site — refonte de la page Get Started', en:'Site — Get Started page redesign', items:[
        {fr:'Hiérarchie visuelle textuelle : bloc « Démarrage rapide », étapes converties en cartes numérotées, mode sombre rétrogradé en sous-bloc optionnel (au lieu d\'une fausse 4<sup>e</sup> étape « 2b »), sélecteur de framework converti en onglets <code>agtc-tabs</code> interactifs',en:'Textual visual hierarchy: "Quickstart" block, steps converted into numbered cards, dark mode demoted to an optional sub-block (instead of a fake 4th "2b" step), framework picker converted into interactive <code>agtc-tabs</code>'},
        {fr:'Passage au vrai gabarit marketing (<code>fullWidth:true</code>, sections <code>.shell</code>) — la page utilisait par erreur le gabarit Documentation malgré son attribut <code>data-context="marketing"</code>, cause racine du rendu en « long article »',en:'Switched to the real marketing layout (<code>fullWidth:true</code>, <code>.shell</code> sections) — the page had mistakenly been using the Documentation layout despite its <code>data-context="marketing"</code> attribute, the root cause of the "long article" look'},
        {fr:'Bandes de fond alternées et logos technologiques réels ajoutés (bande de logos couleur « Plateformes de sortie », logo par panneau d\'onglet framework) — un seul dégradé sur la page, conforme à la règle anti-pattern marketing',en:'Alternating background bands and real technology logos added (colored logo strip in "Output platforms", a logo on each framework tab panel) — a single gradient on the page, per the marketing anti-pattern rule'},
        {fr:'Bug pré-existant corrigé sur l\'ensemble du site : le regex d\'auto-habillage des <code>&lt;table&gt;</code> doublait silencieusement le <code>&lt;div class="table-wrap"&gt;</code> sur toute table déjà enveloppée à la main',en:'Pre-existing site-wide bug fixed: the <code>&lt;table&gt;</code> auto-wrap regex silently double-wrapped the <code>&lt;div class="table-wrap"&gt;</code> on every hand-wrapped table'},
        {fr:'Animation de fondu au scroll (<code>[data-reveal]</code>) retirée de cette page à la demande explicite de l\'utilisateur — inchangée sur les autres pages marketing',en:'Scroll fade-in animation (<code>[data-reveal]</code>) removed from this page per explicit user request — unchanged on other marketing pages'},
      ]},
      { fr:'Internationalisation — validation anglais du dépôt', en:'Internationalization — repository English validation', items:[
        {fr:'3 bugs structurels de bascule FR/EN corrigés dans <code>site/build.js</code> (texte français figé jamais basculé en mode EN) : lien nav « IA », tableau d\'intégration framework de <code>get-started.html</code>, tableaux « matrice de déclenchement » des pages <code>pipelines/*.html</code> — indétectables par un simple grep, révélés uniquement par un rendu réel de la page',en:'3 structural FR/EN toggle bugs fixed in <code>site/build.js</code> (French text stuck, never switched in EN mode): "AI" nav link, <code>get-started.html</code>\'s framework integration table, the "trigger matrix" tables on <code>pipelines/*.html</code> pages — undetectable by a plain grep, only caught by actually rendering the page'},
        {fr:'Contenu résiduel en français hors zones bilingues nettoyé : 8 scripts <code>scripts/continuity/*.sh</code>, <code>.githooks/pre-push</code>, 4 workflows GitHub Actions, <code>starter-kit/</code> entier, 13 valeurs <code>$description</code>/<code>$intent</code> dans <code>tokens/*.json</code>',en:'Residual French content outside bilingual zones cleaned up: 8 <code>scripts/continuity/*.sh</code> scripts, <code>.githooks/pre-push</code>, 4 GitHub Actions workflows, all of <code>starter-kit/</code>, 13 <code>$description</code>/<code>$intent</code> values in <code>tokens/*.json</code>'},
        {fr:'11 fichiers renommés de français vers anglais (<code>How-to-sans-agents.md</code> → <code>How-to-without-agents.md</code>, etc.), ~25 références croisées mises à jour — décision documentée dans <code>ADR-075</code> (amende ADR-070)',en:'11 files renamed from French to English (<code>How-to-sans-agents.md</code> → <code>How-to-without-agents.md</code>, etc.), ~25 cross-references updated — decision documented in <code>ADR-075</code> (amends ADR-070)'},
        {fr:'Nouvel outillage de prévention : <code>scripts/audit-language.js</code> (<code>npm run lang-audit</code>, scan repo-wide), <code>tests/functional/language.spec.js</code> (rendu réel des ~125 pages en <code>data-lang=en</code>, seul outil capable d\'attraper les bugs structurels ci-dessus), gate CI <code>lang-audit.yml</code> sur chaque push/PR',en:'New prevention tooling: <code>scripts/audit-language.js</code> (<code>npm run lang-audit</code>, repo-wide scan), <code>tests/functional/language.spec.js</code> (real rendering of all ~125 pages with <code>data-lang=en</code>, the only tool able to catch the structural bugs above), <code>lang-audit.yml</code> CI gate on every push/PR'},
      ]},
    ]
  },
  {
    id: 'v0-1-0', ver: 'v0.1.0', date: '2026-06-19', badge: null,
    sections: [
      { fr:'Fondations', en:'Foundations', items:[
        {fr:'Architecture de tokens 3 niveaux : primitifs → sémantiques → composant (DTCG-conforme)',en:'3-layer token architecture: primitives → semantic → component (DTCG-compliant)'},
        {fr:'Palette de couleurs Radix UI (échelles 12 niveaux), espacement grille 4px, typographie Atkinson Hyperlegible',en:'Radix UI color palette (12-step scales), 4px spacing grid, Atkinson Hyperlegible typography'},
        {fr:'Bibliothèque d\'icônes Lucide — 1 500+ icônes, 3 tailles, contrats d\'accessibilité WCAG 1.1.1',en:'Lucide icon library — 1,500+ icons, 3 sizes, WCAG 1.1.1 accessibility contracts'},
      ]},
      { fr:'Composants', en:'Components', items:[
        {fr:'14 Web Components (Lit) : Button, Input, Badge, Card, Checkbox, Radio, Toggle, Table, Code Block, Banner, Link, Icon, Segmented, Top Nav',en:'14 Web Components (Lit): Button, Input, Badge, Card, Checkbox, Radio, Toggle, Table, Code Block, Banner, Link, Icon, Segmented, Top Nav'},
        {fr:'Variantes Button : primary, secondary, ghost, critical — confirmation obligatoire pour les actions irréversibles',en:'Button variants: primary, secondary, ghost, critical — required confirmation for irreversible actions'},
        {fr:'Tokens de composant institutionnels dans <code>tokens/component.json</code>',en:'Institutional component tokens in <code>tokens/component.json</code>'},
      ]},
      { fr:'Gouvernance & Agents', en:'Governance & Agents', items:[
        {fr:'62 ADRs (Architecture Decision Records) — toutes les décisions tracées et justifiées',en:'62 ADRs (Architecture Decision Records) — all decisions traced and justified'},
        {fr:'4 types d\'agents IA : Designer, Developer, QA, Documentation',en:'4 AI agent types: Designer, Developer, QA, Documentation'},
        {fr:'Conformité WCAG 2.1 AA — audit intégré, 0 violation critique',en:'WCAG 2.1 AA compliance — built-in audit, 0 critical violations'},
        {fr:'Pipeline qualité complet : tokens-audit, WCAG, UX patterns, ADR, docs, site rebuild',en:'Full quality pipeline: tokens-audit, WCAG, UX patterns, ADR, docs, site rebuild'},
      ]},
      { fr:'Site & Documentation', en:'Site & Documentation', items:[
        {fr:'Générateur de site statique sur-mesure (Node.js), bilingue FR/EN',en:'Custom static site generator (Node.js), bilingual FR/EN'},
        {fr:'Storybook publié sur Chromatic — canvas interactif, previews, specs',en:'Storybook published on Chromatic — interactive canvas, previews, specs'},
        {fr:'Sync Figma ↔ JSON via Tokens Studio',en:'Figma ↔ JSON sync via Tokens Studio'},
      ]},
    ]
  },
];

// ─── PAGE: AUDIT ────────────────────────────────────────────────────────────
// audit.html itself is left out: it does not exist yet, or dates from the previous build.
const AUDIT_FILE = path.join(DIST, 'audit.html');

// The Quality page quotes the audit. Written before the sitemap hashes the page.
function writeAuditFigures(r) {
  const quality = path.join(DIST, 'qualite.html');
  const thousands = separator => String(r.totalPassed).replace(/\B(?=(\d{3})+$)/g, separator);
  const n = r.totalViolations;
  const figures = {
    PAGES: r.pageCount, CHECKS_FR: thousands('&nbsp;'), CHECKS_EN: thousands(','),
    RESULT_FR: n ? `${n}&nbsp;violation${n > 1 ? 's' : ''}` : 'aucune violation',
    RESULT_EN: n ? `${n}&nbsp;violation${n > 1 ? 's' : ''}` : 'no violation',
  };
  write(quality, Object.entries(figures).reduce((html, [key, value]) => html.split(`__AUDIT_${key}__`).join(value), read(quality)));
}

// ─── MAIN BUILD ─────────────────────────────────────────────────────────────
// ─── VALIDATION: phantom CSS variables ───────────────────────────────────────
// Anti-regression guardrail. Any `var(--agtc-…)` referenced in the generated
// CSS/HTML MUST have a definition (`--agtc-…:`) somewhere in the output.
// An orphaned reference fails SILENTLY in CSS (the property is
// ignored) — this is exactly the badge zero-padding bug (2026-06-02,
// `--agtc-primitive-space-3` never emitted). This check fails the build.
function validateCssVars() {
  const cssFiles = [], htmlFiles = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const fp = path.join(dir, e.name);
      if (e.isDirectory()) walk(fp);
      else if (e.name.endsWith('.css')) cssFiles.push(fp);
      else if (e.name.endsWith('.html')) htmlFiles.push(fp);
    }
  })(DIST);

  // Definitions: only in the .css files (tokens.css, site.css) — that's where
  // every `--agtc-…: …` lives.
  const defined = new Set();
  const defRe = /(--agtc-[a-z0-9-]+)\s*:/gi;
  for (const fp of cssFiles) {
    let m; const css = fs.readFileSync(fp, 'utf8');
    while ((m = defRe.exec(css))) defined.add(m[1]);
  }

  // References with NO fallback only: `var(--x)` closed directly by `)`.
  // `var(--x, …)` doesn't fail silently (has a fallback), so it's ignored.
  const referenced = new Map(); // nom -> fichier exemple
  const refRe = /var\(\s*(--agtc-[a-z0-9-]+)\s*\)/gi;
  const collectRefs = (text, fp) => {
    let m;
    while ((m = refRe.exec(text))) if (!referenced.has(m[1])) referenced.set(m[1], path.relative(DIST, fp));
  };
  for (const fp of cssFiles) collectRefs(fs.readFileSync(fp, 'utf8'), fp);
  for (const fp of htmlFiles) {
    // Exclude displayed code examples (<pre>/<code>) — this isn't applied
    // styling but documentation showing the real token names.
    const html = fs.readFileSync(fp, 'utf8')
      .replace(/<pre\b[\s\S]*?<\/pre>/gi, '')
      .replace(/<code\b[\s\S]*?<\/code>/gi, '');
    collectRefs(html, fp);
  }

  const dangling = [...referenced].filter(([name]) => !defined.has(name));
  if (dangling.length) {
    console.error(`\n✗ ${dangling.length} variable(s) CSS fantôme(s) — référencées mais jamais définies :`);
    for (const [name, file] of dangling) console.error(`    ${name}   (ex: ${file})`);
    console.error('  → Définir ces tokens (souvent dans tokensCSS()) ou corriger la référence.\n');
    process.exit(1);
  }
  console.log(`✓ Variables CSS : ${defined.size} définies · ${referenced.size} référencées · 0 fantôme`);
}

function build() {
  console.log('\nAgentica — build\n');
  ensureDir(DIST);
  ensureDir(path.join(DIST, 'foundations'));
  ensureDir(path.join(DIST, 'components'));
  ensureDir(path.join(DIST, 'tokens'));
  ensureDir(path.join(DIST, 'decisions'));
  ensureDir(path.join(DIST, 'agents'));
  ensureDir(path.join(DIST, 'pipelines'));

  write(path.join(DIST, 'tokens.css'), tokensCSS());
  write(path.join(DIST, 'site.css'), siteCSS() + frameCSS() + read(path.join(__dirname, 'shared', 'shared.css')));
  write(path.join(DIST, 'site.js'), siteJS() + measurementJS());
  bundleComponents();
  // The component pages read custom-elements.json. It is generated and never committed: without this line,
  // the build works on a machine that has already built the package, and fails on a fresh clone.
  execFileSync(process.execPath, [path.join(ROOT, 'packages', 'components', 'build.js')], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });

  // Copy the social image (OG image)
  const socialSrc = path.join(__dirname, '..', 'Brand', 'agentica-social-image.png');
  const socialDst = path.join(DIST, 'social.png');
  if (fs.existsSync(socialSrc)) fs.copyFileSync(socialSrc, socialDst);

  // Favicons from Brand/Favicon/
  const brandFaviconDir = path.join(__dirname, '..', 'Brand', 'Favicon');
  ['favicon.ico','favicon-16x16.png','favicon-32x32.png','apple-touch-icon.png','android-chrome-192x192.png','android-chrome-512x512.png'].forEach(f => {
    const src = path.join(brandFaviconDir, f);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(DIST, f));
  });
  write(path.join(DIST, 'site.webmanifest'), JSON.stringify({
    name: 'Agentica',
    short_name: 'Agentica',
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ],
    theme_color: SEM['color-brand-primary'],
    background_color: SEM['color-background-surface'],
    display: 'standalone'
  }, null, 2));

  // SVG logo from Brand/logo/
  const logoSrc = path.join(__dirname, '..', 'Brand', 'logo', 'Logo Agentica - teal.svg');
  if (fs.existsSync(logoSrc)) fs.copyFileSync(logoSrc, path.join(DIST, 'logo.svg'));

  ensureDir(path.join(DIST, 'img'));

  // Full color-white logo (symbol + wordmark) for the header and footer
  const logoColorWhite = path.join(__dirname, '..', 'Brand', 'logo', 'Logo Agentica - color white.svg');
  if (fs.existsSync(logoColorWhite)) fs.copyFileSync(logoColorWhite, path.join(DIST, 'img', 'logo-color-white.svg'));

  const logoColor = path.join(__dirname, '..', 'Brand', 'logo', 'Logo Agentica - color.svg');
  if (fs.existsSync(logoColor)) fs.copyFileSync(logoColor, path.join(DIST, 'img', 'logo-color.svg'));

  // The only photo-like illustration a page shows: the example of the Image component. The drawings of the
  // marketing pages are written in code (ADR-118); their source images stay in Brand/illustrations/.
  const pageImages = ['IMG-AGENTICA.png'];
  fs.readdirSync(path.join(DIST, 'img')).filter(f => f.startsWith('IMG-') && !pageImages.includes(f)).forEach(f => fs.rmSync(path.join(DIST, 'img', f)));
  pageImages.forEach(f => fs.copyFileSync(path.join(ROOT, 'Brand', 'illustrations', f), path.join(DIST, 'img', f)));

  // Integration logos (frameworks / platforms / tools) from Brand/integrations/
  // Shown in their official brand colors → copied as-is, served via <img>.
  const integrationsSrc = path.join(__dirname, '..', 'Brand', 'integrations');
  if (fs.existsSync(integrationsSrc)) {
    const integrationsDst = path.join(DIST, 'integrations');
    ensureDir(integrationsDst);
    fs.readdirSync(integrationsSrc)
      .filter(f => f.endsWith('.svg'))
      .forEach(f => fs.copyFileSync(path.join(integrationsSrc, f), path.join(integrationsDst, f)));
  }

  const adrs = loadADRs();
  const shared = createHelpers({ l2, esc, adrs });
  const site = {
    root: ROOT, dist: DIST, write, layout, l2, esc, icon, adrs, shared, pipelines: PIPELINES, components: COMPONENT_PAGES,
    urls: { storybook: STORYBOOK_URL, github: GITHUB_URL, figma: FIGMA_COMMUNITY_URL, figmaIcons: FIGMA_LUCIDE_COMMUNITY_URL },
    tokens: marketingTokens(),
  };
  // The weave, on the home page and in the documentation: one file of data, one that draws.
  const inShared = file => read(path.join(__dirname, 'shared', file));
  write(path.join(DIST, 'decisions.js'), `// Generated from decisions/ADR-*.md and site/shared/decision-titles.json\nwindow.AGTC_DECISIONS = {nodes:[\n${shared.nodes.map(node => JSON.stringify(node)).join(',\n')}\n],links:${JSON.stringify(shared.links)}};\n`);
  write(path.join(DIST, 'weave.js'), `(() => {\nconst describeDecision = (module => {\n${inShared('decision-text.js')}\nreturn module.exports;\n})({});\n${inShared('weave.js')}\nwindow.agtcWeave = { createWeave, describeDecision };\n})();\n`);
  buildMarketing(site);
  const docs = buildDocs({
    ...site, changelog: CHANGELOG, marketingPages: MARKETING_PAGES, manualChecks: MANUAL_CHECKS,
    data: { primitives, semantic: semanticData, dark: semanticDarkData, component: componentData, componentTokenRows },
  });
  const audit = runAudit({ excludeFile: AUDIT_FILE });  // after every page: it reads them all
  writeAuditFigures(audit);
  buildRobotsAndSitemap(adrs);
  const auditDate = auditSourcesDate();
  docs.audit(audit, auditDate);
  // Not in the sitemap: its date is the audit date it already displays.
  fs.writeFileSync(AUDIT_FILE, stampDate(read(AUDIT_FILE), auditDate.toISOString().split('T')[0]), 'utf8');
  pendingDatePages.delete(AUDIT_FILE);

  validateCssVars();  // garde-fou : aucune var(--agtc-…) orpheline dans la sortie

  console.log(`\n✓ ${pagesWritten.size} pages written to site/dist/\n`);
}

// ─── WATCH MODE ─────────────────────────────────────────────────────────────
if (process.argv.includes('--watch')) {
  build();
  try {
    const chokidar = require('chokidar');
    const watched = [
      path.join(ROOT, 'tokens'),
      path.join(ROOT, 'decisions'),
      path.join(ROOT, 'guidelines'),
      path.join(ROOT, 'site', 'shared'),
      path.join(ROOT, 'site', 'marketing'),
      path.join(ROOT, 'site', 'docs'),
    ];
    console.log('Watching for changes… (Ctrl+C to stop)\n');
    chokidar.watch(watched, { ignoreInitial: true }).on('change', (fp) => {
      console.log(`Changed: ${path.relative(ROOT, fp)}`);
      build();
    });
  } catch {
    console.log('chokidar not found — run npm install to enable watch mode');
  }
} else {
  build();
}
