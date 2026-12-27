// The components: the list, and one page for each. Their texts and examples are in components-data.js.
// What a developer looks up comes from the package: attributes, events and contents from custom-elements.json,
// tokens from component.json, the studied patterns from guidelines/components/.
const fs = require('fs');
const path = require('path');
const { createMarkdown, sections } = require('./markdown.js');

const TAGS = { radio: ['agtc-radio-group', 'agtc-radio'] };
const NUMBERS = { fr: ['', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six'], en: ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'] };

module.exports = function buildComponents({ root, h, blocks, icon, esc, tokens, components, urls, data, allTokens }) {
  const { t, code, link, table, rule, contrast, nodes, known } = h;
  const { page, lead, section, grid, more, next, onGitHub } = blocks;
  const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  const texts = require('./components-data.js')(h);
  const french = read('site/docs/components-reference.json');
  const manifest = Object.fromEntries(read('packages/components/custom-elements.json').modules.flatMap(module => module.declarations ?? []).filter(item => item.tagName).map(item => [item.tagName, item]));
  const contract = data.component;
  const names = new Map(allTokens.tokens.map(token => [`${{ c: 'component', s: 'semantic', p: 'primitive' }[token.l]}.${token.n}`, token]));
  const RULE = [t('Règle', 'Rule'), t('Rendu', 'Result'), 'Token', 'Code'];
  const sidebar = { name: t('Composants', 'Components'), items: components.map(([file, fr, en]) => [`components/${file}`, t(fr, en)]) };

  // `code` between backticks, in the short texts of the reference.
  const ticks = text => esc(text).replace(/`([^`]+)`/g, '<code>$1</code>');
  const both = value => Array.isArray(value) ? t(...value.map(code)) : code(value);
  const critical = `<span class="on-light">${contrast(tokens.light['color-text-on-danger'], tokens.light['color-feedback-danger'])}</span><span class="on-dark">${contrast(tokens.dark['color-text-on-danger'], tokens.dark['color-feedback-danger'])}</span>`;

  // ─── The reference: what the package says, with its French ─────────────────
  // English comes from the package. A name without its French text stops the build.
  const described = (tag, kind, key, item) => {
    const text = french[tag]?.[kind]?.[key];
    if (!text) throw new Error(`site/docs/components-reference.json: describe ${tag} ${kind} "${key}" in French`);
    return t(ticks(text), ticks(item.description.split('\n').join(' ')));
  };
  const visible = list => (list ?? []).filter(item => !(item.name ?? '').startsWith('_'));
  const reference = tag => {
    const item = manifest[tag], title = (fr, en) => t(`${fr} <code>${tag}</code>`, `${en} <code>${tag}</code>`);
    const attributes = visible(item.attributes), events = visible(item.events), slots = visible(item.slots);
    const none = `<span aria-hidden="true">—</span><span class="visually-hidden">${t('aucune', 'none')}</span>`;
    return more(title('Attributs de', 'Attributes of'), grid([t('Attribut', 'Attribute'), t('Rôle', 'Role'), t('Par défaut', 'Default')],
      attributes.map(attribute => [`<code>${attribute.name}</code>`, described(tag, 'attributes', attribute.name, attribute), !attribute.default || ['undefined', "''"].includes(attribute.default) ? none : code(attribute.default.replace(/^'(.*)'$/, '$1'))]), [24, 54, 22]))
      + (events.length ? more(title('Événements de', 'Events of'), grid([t('Événement', 'Event'), t('Quand', 'When')],
        events.map(event => [`<code>${event.name}</code>`, described(tag, 'events', event.name, event)]), [30, 70])) : '')
      + (slots.length ? more(title('Contenus de', 'Slots of'), grid(['Slot', t('Contenu', 'Content')],
        slots.map(slot => [slot.name ? `<code>${slot.name}</code>` : t('Par défaut', 'Default'), described(tag, 'slots', slot.name ?? '', slot)]), [30, 70])) : '');
  };
  // The tokens of a component; for one that has none of its own, the intentions it reads.
  const tokenTable = name => {
    const own = contract[name] && [...names.keys()].filter(key => key.startsWith(`component.${name}.`)).map(key => key.slice('component.'.length).replaceAll('.', '-'));
    const source = fs.readFileSync(path.join(root, `components/agtc-${name}.js`), 'utf8');
    const intentions = [...new Set([...source.matchAll(/var\((--agtc-semantic-[\w-]+)/g)].map(([, variable]) => variable))]
      .flatMap(variable => [...names].filter(([key]) => `--agtc-${key.replaceAll('.', '-')}` === variable || (key.startsWith('semantic.') && `--agtc-${key.replaceAll('.', '-')}`.startsWith(`${variable}-`))));
    const rows = own ? data.componentTokenRows(own)
      : [...new Map(intentions)].map(([key, token]) => `<tr class="token-row"><td><code>--agtc-${key.replaceAll('.', '-')}</code></td><td><code>${key}</code></td><td>${esc(token.v).replace(/,(?=\S)/g, ',<wbr>')}</td></tr>`).join('');
    if (!rows) throw new Error(`components/${name}.html: no token found`);
    return more('Tokens', `<div class="table-wrap" data-grid><table class="grid"><colgroup><col style="width:46%"><col style="width:36%"><col style="width:18%"></colgroup><thead><tr><th scope="col">${t('Variable CSS', 'CSS variable')}</th><th scope="col">${t('Intention', 'Intention')}</th><th scope="col">${t('Valeur en clair', 'Light value')}</th></tr></thead><tbody>${rows}</tbody></table></div>`);
  };
  const markdown = createMarkdown({
    esc, repository: `${urls.github}/blob/main`, folder: 'guidelines/components',
    decision: (n, text) => known.has(n) && link(`decisions/adr-${n}.html`, text),
  });
  const patterns = name => {
    const own = sections(fs.readFileSync(path.join(root, `guidelines/components/${name}.md`), 'utf8')).sections.find(([title]) => title === 'UX Patterns Reference');
    if (!own) throw new Error(`guidelines/components/${name}.md: the section "UX Patterns Reference" is missing`);
    return more(t('Les pratiques étudiées', 'The practices we studied'), `<p class="note lang-fr">${icon('languages', 20)}<span>Ce relevé existe en anglais seulement.</span></p><div class="prose" lang="en">${markdown.join(markdown.blocks(own[1]))}</div>`);
  };

  // What an agent reads before it places the component.
  const agents = name => {
    const node = (texts[name].contract ?? [name]).reduce((from, key) => from?.[key], contract);
    if (!node) return '';
    const { role, doNotUse, decision } = node.$extensions?.['com.agentica.usage'] ?? {};
    const text = { ...(role && { role }), ...node.$metadata, ...(doNotUse && { doNotUse }), ...(decision && { decision }) };
    return section(t('Ce que lisent les agents IA', 'What AI agents read'), h.block('json', `"${(texts[name].contract ?? [name]).join('.')}": ${JSON.stringify(text, null, 2)}`).replace('<pre class="', '<pre class="wrapped '),
      { text: t('Un agent qui écrit du code lit ce contrat avant de placer le composant.', 'An agent that writes code reads this contract before placing the component.') });
  };

  // ─── A page per component ──────────────────────────────────────────────────
  const missing = components.map(([file]) => file.replace('.html', '')).filter(name => !texts[name]);
  if (missing.length) throw new Error(`site/docs/components-data.js: write the page of ${missing.join(', ')}`);
  components.forEach(([file, fr, en], i) => {
    const name = file.replace('.html', ''), own = texts[name], following = components[i + 1];
    const tags = TAGS[name] ?? [`agtc-${name}`];
    const checked = token => { if (!names.has(token)) throw new Error(`components/${file}: the token ${token} does not exist`); return code(token); };
    const stage = own.dark ? 'stage dark' : 'stage';
    page({
      file: `components/${file}`, title: en, sidebar, scripts: ['decisions.js', 'weave.js', 'docs.js'],
      body: () => `<div class="component-top${own.wide ? ' wide' : ''}">
<div><h1>${t(fr, en)}</h1>${lead(...own.lead)}</div>
<div class="${stage} demo">${own.demo}${own.note ? `<p>${t(...own.note)}</p>` : ''}</div>
</div>
${section(t('De la règle au code', 'From rule to code'), table(RULE, [33, 21, 21, 25], own.rules.map(([title, text, decision, result, token, source]) =>
    [rule(t(...title), t(...text), decision), result.replace('{contrast}', critical), token ? checked(token) : `<p>${t('Aucun token&nbsp;: la règle porte sur le comportement.', 'No token: the rule is about behavior.')}</p>`, both(source)])))}
${section(t('À faire, à éviter', 'Do and don’t'), `<div class="do">${own.practice.map(([good, example, text]) => `<div class="${good ? 'yes' : 'no'}"><h3>${icon(good ? 'circle-check' : 'circle-x', 24)}${good ? t('À faire', 'Do') : t('À éviter', 'Don’t')}</h3><div class="${stage}">${example}</div><p>${t(...text)}</p></div>`).join('')}</div>`)}
${section(t(...own.chooseTitle), `<dl class="pick">${own.choose.map(([example, label, text]) => `<div><dt>${example ? `<div>${example}</div>` : ''}<code>${esc(label)}</code></dt><dd>${t(...text)}</dd></div>`).join('')}</dl>`)}
${agents(name)}
${section(t('D’où viennent ces règles', 'Where these rules come from'), `<div class="why"><div class="ring"><canvas data-ring="${own.decisions.join(' ')}" data-base="../decisions/" aria-hidden="true"></canvas></div><div><ul role="list">${own.decisions.map(n => {
    const node = nodes[known.get(n)];
    return `<li><button type="button" data-decision="${n}" aria-pressed="false"><b>${n}</b><strong>${t(...node.title.map(esc))}</strong><small>${h.day(node.date)}</small></button></li>`;
  }).join('')}</ul><p class="ring-text" role="text"></p></div></div>`, { text: own.decisions.length > 1
    ? t(`${NUMBERS.fr[own.decisions.length]} décisions ont façonné ce composant. Choisissez-en une pour voir ce qu’elle touche dans le reste du système.`, `${NUMBERS.en[own.decisions.length]} decisions shaped this component. Choose one to see what it touches in the rest of the system.`)
    : t('Une décision a façonné ce composant. Voyez ce qu’elle touche dans le reste du système.', 'One decision shaped this component. See what it touches in the rest of the system.') })}
<section id="reference"><h2>${t('Référence', 'Reference')}</h2><div>${tags.map(reference).join('')}${own.keys ? more(t('Clavier', 'Keyboard'), grid([t('Touche', 'Key'), t('Effet', 'Effect')], own.keys.map(([keys, text]) => [keys.split(', ').map(key => key.split(' ').map(k => `<kbd>${k}</kbd>`).join(' ')).join(', '), t(...text)]), [30, 70])) : ''}${tokenTable(name)}${patterns(name)}</div></section>
<div class="ending">${following ? next(`components/${following[0]}`, following[1], following[2]) : next('decisions/index.html', 'Décisions', 'Decisions')}<p>${onGitHub(`guidelines/components/${name}.md`, 'Le guide complet, sur GitHub', 'The full guide, on GitHub')}</p></div>`,
    });
  });

  // ─── The list ──────────────────────────────────────────────────────────────
  // inert: these examples are pictures, the working ones are on their own page.
  page({
    file: 'components/index.html', title: 'Components', scripts: ['docs.js'],
    body: () => `<h1>${t(`${components.length} composants`, `${components.length} components`)}</h1>
${lead('Des composants web natifs, écrits une seule fois. Ils fonctionnent dans une page HTML et dans Angular.', 'Native web components, written once. They work in an HTML page and in Angular.', '002')}
<ul class="gallery" role="list">${components.map(([file, fr, en]) => {
    const own = texts[file.replace('.html', '')];
    return `<li><div class="stage${own.dark ? ' dark' : ''}" inert>${own.mini ?? own.demo}</div><h2>${link(`components/${file}`, t(fr, en))}</h2><p>${t(...own.lead)}</p></li>`;
  }).join('')}</ul>
<div class="ending">${next('decisions/index.html', 'Décisions', 'Decisions')}<p>${link(urls.storybook, t('Essayer les composants dans Storybook', 'Try the components in Storybook'))}</p></div>`,
  });
};
