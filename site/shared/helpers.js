// What the marketing pages and the documentation share: the decisions and the small pieces of HTML.
// Every text comes in French and in English; site.css shows one of them.
const fs = require('fs');
const path = require('path');

const SOURCES = ['helpers.js', 'shared.css', 'weave.js', 'decision-text.js', 'decision-titles.json'].map(file => `site/shared/${file}`);

// A French colon or question mark never starts a line: the space before it does not break.
const keepTogether = text => text.replace(/ (?=[:;?!»](?:[\s"]|$))|(?<=«) /g, '\u00a0');
// The same for a whole page, outside the code and the attributes.
const keepTogetherInPage = html => html.split(/(<(script|style|pre|code)\b[\s\S]*?<\/\2>|<[^>]+>)/)
  .map((part, i) => i % 3 === 0 ? keepTogether(part) : i % 3 === 1 ? part : '').join('');

function createHelpers({ l2: t, esc, adrs }) {
  // ─── Decisions ─────────────────────────────────────────────────────────────
  const titles = JSON.parse(keepTogether(fs.readFileSync(path.join(__dirname, 'decision-titles.json'), 'utf8')));
  const id = adr => String(adr.num).padStart(3, '0');
  const known = new Map(adrs.map((adr, i) => [id(adr), i]));
  const untitled = adrs.map(id).filter(n => titles[n]?.length !== 2);
  if (untitled.length) throw new Error(`site/shared/decision-titles.json: add a short title, in French and in English, for ADR ${untitled.join(', ')}`);
  // Names and roles only: "Human (Name, Role)" becomes "Name, Role".
  const people = text => text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '')
    .replace(/^Human\s*(\([^)]*\))?,?\s*/, '').replace(/\s*\(([^)]*(?:Lead|Designer))\)/g, ', $1').replace(/\s*\([^)]*\)/g, '')
    .replace(/\s+—\s+/, ', ').replace(/\s*·\s*/g, ', ').replace(/^[,\s]+/, '');
  const nodes = adrs.map(adr => ({ id: id(adr), date: adr.date.slice(0, 10), title: titles[id(adr)], by: people(adr.deciders), state: adr.status.key }));
  // Two decisions are linked when one cites the other.
  const links = [...new Set(adrs.flatMap(adr => [...adr.content.matchAll(/ADR-(\d{3})/g)]
    .filter(([, n]) => n !== id(adr) && known.has(n)).map(([, n]) => [id(adr), n].sort().join('-'))))]
    .sort().map(pair => pair.split('-').map(n => known.get(n)));
  const linked = i => links.filter(pair => pair.includes(i)).map(([a, b]) => a === i ? b : a);

  // ─── HTML ──────────────────────────────────────────────────────────────────
  // at(file) says which page is being written: links are relative to it.
  let base = '';
  const at = file => { base = '../'.repeat(file.split('/').length - 1); return base; };
  const number = n => t(String(n).replace(/\B(?=(\d{3})+$)/g, '&nbsp;'), String(n).replace(/\B(?=(\d{3})+$)/g, ','));
  const link = (url, text, className = '') => {
    const away = /^https:/.test(url);
    return `<a href="${away || url.startsWith('#') ? url : base + url}"${className && ` class="${className}"`}${away ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>`;
  };
  const cta = (url, text) => link(url, text, 'cta-btn cta-btn-primary');
  const ref = n => {
    if (!known.has(n)) throw new Error(`Decision ${n} is cited on a page of the site but does not exist`);
    return link(`decisions/adr-${n}.html`, t(`Décision&nbsp;${n}`, `Decision&nbsp;${n}`), 'ref');
  };
  // Long names break after a dot, a hyphen or a slash. Safari hands each piece to VoiceOver as a text of its own:
  // data-whole keeps the name whole there (see site.js).
  const whole = html => `<code${html.includes('<wbr>') ? ' data-whole' : ''}>${html}</code>`;
  const code = text => whole(esc(text.replace(/(?<=[.(/-])(?=[a-z])/g, '\0')).replace(/\0/g, '<wbr>').replace(/var\(<wbr>/g, '<wbr>var('));
  const block = (language, text) => `<pre class="code-block"><code class="lang-${language}">${esc(text)}</code></pre>`;
  // An attribute holds one language only: the name goes in a hidden element, which holds both.
  const name = (key, fr, en) => `<span class="visually-hidden" id="${key}">${t(fr, en)}</span>`;
  // What a drawn example shows, for those who do not see it.
  const seen = (fr, en) => `<span class="visually-hidden">${t(fr, en)}</span>`;
  const sample = seen('Échantillon de la couleur', 'Color sample');
  const list = (className, items, tag = 'ul') => `<${tag} class="${className}" role="list">${items.map(item => `<li>${item}</li>`).join('')}</${tag}>`;
  const table = (columns, widths, rows) => `<div class="table-wrap" data-rules><table class="rules">`
    + `<colgroup>${widths.map(w => `<col style="width:${w}%">`).join('')}</colgroup>`
    + `<thead><tr>${columns.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>`
    + `<tbody>${rows.map(([head, ...cells]) => `<tr><th scope="row">${head}</th>${cells.map((cell, i) => `<td><span class="cell-name">${columns[i + 1]}</span><div>${cell}</div></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const rule = (title, text, decision) => `<h3>${title}</h3>${text && `<p>${text}</p>`}${decision ? ref(decision) : ''}`;
  // A choice between a few values. site.js fills the control and shows the matching [data-when] elements.
  const choice = (key, fr, en, options) => `<div class="choice"><agtc-segmented data-choice="${key}" value="${options[0][0]}" label="${en}" data-label-fr="${fr}" data-label-en="${en}" data-options="${esc(JSON.stringify(options)).replace(/"/g, '&quot;')}"></agtc-segmented></div>`;
  const when = (key, value, first) => `data-for="${key}" data-when="${value}"${first ? '' : ' hidden'}`;

  // A date written out, from "2026-05-28".
  const day = date => {
    const text = locale => new Date(`${date.slice(0, 10)}T12:00`).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    return t(text('fr-CA').replace(/^1 /, '1er '), text('en-CA'));
  };
  // The contrast between two colors, rounded down: 4.49 does not become 4.5.
  const luminance = hex => {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return .2126 * r + .7152 * g + .0722 * b;
  };
  const contrast = (a, b) => {
    const [low, high] = [a, b].map(luminance).sort((x, y) => x - y), ratio = (Math.floor((high + .05) / (low + .05) * 10) / 10).toFixed(1);
    return t(`${ratio.replace('.', ',')}&nbsp;pour&nbsp;1`, `${ratio}&nbsp;to&nbsp;1`);
  };

  return { t, esc, nodes, links, linked, known, at, number, link, cta, ref, code, block, name, seen, sample, list, table, rule, choice, when, day, contrast };
}

module.exports = { createHelpers, keepTogether, keepTogetherInPage, SOURCES };
