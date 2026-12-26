// The documentation: foundations, tokens, components, decisions, pipelines, audit, changelog, AI brief,
// continuity and privacy, in French and in English. The marketing pages are in site/marketing/.
// build.js calls this file with its own helpers and data; every figure below is counted, never typed.
// To change a text, change it in the file of its page.
const fs = require('fs');
const path = require('path');
const { tokenData } = require('./tokens-data.js');

const PARTS = ['foundations', 'tokens', 'components', 'decisions', 'pipelines', 'reference'];
const FRAME = ['site/docs/pages.js', 'site/docs/docs.css', 'site/docs/docs.js'];
const TOKENS = ['tokens/component.json', 'site/docs/tokens-data.js', 'site/docs/token-texts.json'];

// What each page is made from, for its date in the sitemap. decisions: the files of the decisions it shows.
function docsSources(page, decisions) {
  const [folder, name] = page.includes('/') ? page.split('/') : ['reference', page];
  const file = part => `site/docs/${part}.js`;
  if (folder === 'decisions') return [...FRAME, file('decisions'), file('markdown'), ...decisions];
  if (folder === 'foundations') return [...FRAME, file('foundations'), ...TOKENS, ...decisions];
  if (folder === 'tokens') return [...FRAME, file('tokens'), ...TOKENS, ...decisions];
  if (folder === 'components') {
    const guide = `guidelines/components/${name.replace('.html', '.md')}`;
    return [...FRAME, file('components'), file('components-data'), 'site/docs/components-reference.json', file('markdown'), 'tokens/component.json', 'packages/components/custom-elements.json', ...(name === 'index.html' ? [] : [guide]), ...decisions];
  }
  if (folder === 'pipelines') return [...FRAME, file('pipelines'), file('pipelines-data')];
  return [...FRAME, file('reference'), ...(name === 'ai-brief.html' ? [file('brief'), file('components-data'), 'tokens/component.json', ...decisions] : [])];
}

function buildDocs(site) {
  const { dist, write, layout } = site;
  const h = site.shared, { t, at, link } = h;
  const componentNames = Object.fromEntries(site.components.map(([file, fr, en]) => [file.replace('.html', ''), [fr, en]]));
  const here = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

  // ─── Writing a page ────────────────────────────────────────────────────────
  // subNav, sidebar: [page, name] lists. contents: [id, name], the sections of the page.
  const entries = (items, current) => items.map(([url, text]) => `<li>${link(url, text).replace('<a ', url === current ? '<a aria-current="page" ' : '<a ')}</li>`).join('');
  const page = ({ file, title, pageTitle, body, subNav, sidebar, contents, scripts = [] }) => {
    const base = at(file), html = body();
    write(path.join(dist, file), layout({
      title, pageTitle, depth: base ? 1 : 0, body: html, styles: ['docs.css'], scripts,
      subNav: subNav && `<nav class="sub-nav" aria-labelledby="sub-nav-name"><span class="visually-hidden" id="sub-nav-name">${subNav.name}</span><ul role="list">${entries(subNav.items, file)}</ul></nav>`,
      sidebar: sidebar && `<span class="sidebar-label" id="site-sidebar-name">${sidebar.name}</span><ul role="list">${entries(sidebar.items, file)}</ul>`,
      contents: contents && `<span class="visually-hidden" id="contents-name">${t('Dans cette page', 'On this page')}</span><ul role="list">${entries(contents)}</ul>`,
    }));
  };

  // ─── Blocks of the documentation ───────────────────────────────────────────
  const blocks = {
    page, componentNames, here,
    lead: (fr, en, decision) => `<p class="lead">${t(fr, en)}</p>${decision ? `<p class="lead-ref">${h.ref(decision)}</p>` : ''}`,
    section: (title, body, { id = '', text = '' } = {}) => `<section${id && ` id="${id}"`}><h2>${title}</h2>${text && `<p class="intro">${text}</p>`}${body}</section>`,
    // A table to consult: it becomes a list of rows on a phone, where each value takes the name of its column.
    // quiet: the columns whose text says enough without that name.
    grid: (columns, rows, widths = [], quiet = columns.length === 2 ? [1] : []) => `<div class="table-wrap" data-grid><table class="grid">${widths.length ? `<colgroup>${widths.map(w => `<col style="width:${w}%">`).join('')}</colgroup>` : ''}<thead><tr>${columns.map(c => c ? `<th scope="col">${c}</th>` : '<td></td>').join('')}</tr></thead><tbody>${rows.map(([head, ...cells]) => `<tr><th scope="row">${head}</th>${cells.map((cell, i) => `<td>${columns[i + 1] && !quiet.includes(i + 1) ? `<span class="cell-name">${columns[i + 1]}</span>` : ''}<div>${cell}</div></td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
    // [name, text] pairs, one line each.
    pairs: (items, className = '') => `<dl class="pairs${className && ` ${className}`}">${items.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join('')}</dl>`,
    more: (title, body, open = false) => `<details class="more"${open ? ' open' : ''}><summary><h3>${title}</h3></summary><div>${body}</div></details>`,
    next: (file, fr, en) => `<p class="next"><span>${t('Ensuite&nbsp;:', 'Next:')}</span> ${link(file, t(fr, en))}</p>`,
    onGitHub: (file, fr, en) => link(`${site.urls.github}/blob/main/${file}`, t(fr, en)),
  };

  // ─── Data shared by several pages ──────────────────────────────────────────
  const tokens = tokenData({ ...site.data, componentNames });
  const context = { ...site, h, blocks, allTokens: tokens };

  const [foundations, tokensPage, components, decisions, pipelines, reference] = PARTS.map(part => require(`./${part}.js`));
  foundations(context);
  tokensPage(context);
  components(context);
  decisions(context);
  pipelines(context);
  const audit = reference(context);

  write(path.join(dist, 'docs.css'), here('docs.css'));
  write(path.join(dist, 'docs.js'), here('docs.js'));
  return { audit };
}

module.exports = { buildDocs, docsSources };
