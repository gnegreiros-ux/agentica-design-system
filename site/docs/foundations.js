// The Foundations: an overview, then color, spacing, typography, icons and contexts.
const HUES = [
  ['teal', 'Teal', 'marque et action', 'brand and action'], ['crimson', 'Crimson', 'accent rare', 'rare accent'],
  ['bronze', 'Bronze', 'secondaire', 'secondary'], ['slate', 'Slate', 'texte et fonds', 'text and backgrounds'],
  ['grass', 'Grass', 'réussite', 'success'], ['amber', 'Amber', 'avertissement', 'warning'],
  ['red', 'Red', 'erreur et action critique', 'error and critical action'], ['blue', 'Blue', 'information', 'information'],
];
const PAGES = [
  ['foundations/color.html', 'Couleur', 'Color'], ['foundations/spacing.html', 'Espacement', 'Spacing'], ['foundations/typography.html', 'Typographie', 'Typography'],
  ['foundations/icons.html', 'Icônes', 'Icons'], ['foundations/contextes.html', 'Contextes', 'Contexts'],
];

module.exports = function buildFoundations({ h, blocks, allTokens, tokens, dist, write }) {
  const { t, ref, code, table, rule, choice, when, link, contrast } = h;
  const { page, lead, section, pairs, next, onGitHub } = blocks;
  const named = new Map(allTokens.tokens.map((token, i) => [`${token.l}.${token.n}`, i]));
  const light = name => allTokens.tokens[named.get(name)].v;
  const px = name => parseFloat(light(name)) * (light(name).endsWith('rem') ? 16 : 1);
  const decimal = n => t(String(n).replace('.', ','), String(n));
  const RULE = [t('Règle', 'Rule'), t('Rendu', 'Result'), 'Token', 'Code'], WIDTHS = [31, 19, 25, 25];

  const subNav = { name: t('Fondations', 'Foundations'), items: PAGES.map(([file, fr, en]) => [file, t(fr, en)]) };
  const foundation = (i, { intro, body, guide, scripts }) => {
    const [file, fr, en] = PAGES[i], following = PAGES[i + 1];
    page({
      file, title: en, subNav, scripts,
      body: () => `<h1>${t(fr, en)}</h1>${intro()}${body()}
<div class="ending">${following ? next(...following) : next('tokens/index.html', 'Tokens', 'Tokens')}<p>${onGitHub(guide, 'Le guide complet, sur GitHub', 'The full guide, on GitHub')}</p></div>`,
    });
  };

  // ─── Color ─────────────────────────────────────────────────────────────────
  // A step is tall when an intention uses it. In the dark theme, an intention without a dark value keeps the light one.
  const uses = night => i => allTokens.tokens.filter(token => token.l === 's' && ((night && token.k) || token.r || []).includes(i));
  const step = (hue, n, night) => {
    const i = named.get(`p.${night ? 'color-dark' : 'color'}.${hue}.${n}`);
    return { value: allTokens.tokens[i].v, users: uses(night)(i) };
  };
  const board = night => `<div class="board ${night ? 'night' : 'day'}" ${when('scheme', night ? 'dark' : 'light', !night)}>
${HUES.map(([hue, name, fr, en]) => `<div class="hue"><p><b>${name}</b><span>${t(fr, en)}</span></p><div class="hue-steps">${Array.from({ length: 12 }, (_, j) => {
    const { value, users } = step(hue, j + 1, night);
    return users.length
      ? `<button type="button" data-step="${hue}-${j + 1}" aria-pressed="false" style="background:${value}"><span class="visually-hidden">${name} ${j + 1}, ${value}, ${users.length} intention${users.length > 1 ? 's' : ''}</span></button>`
      : `<i style="background:${value}"></i>`;
  }).join('')}</div></div>`).join('\n')}
<div class="hue numbers" aria-hidden="true"><p></p><div class="hue-steps">${Array.from({ length: 12 }, (_, j) => `<span>${j + 1}</span>`).join('')}</div></div>
</div>`;
  const usage = night => Object.fromEntries(HUES.flatMap(([hue, name]) => Array.from({ length: 12 }, (_, j) => [hue, name, j + 1])).flatMap(([hue, name, n]) => {
    const { value, users } = step(hue, n, night);
    return users.length ? [[`${hue}-${n}`, { name: `${name} ${n}`, value, users: users.map(token => [token.n, ...token.t]) }]] : [];
  }));
  const swatches = (...items) => `<div class="swatches">${items.map(([token, name]) => `<span><i class="swatch" style="background:var(--agtc-semantic-${token})"></i>${name}</span>`).join('')}</div>`;
  const secondary = theme => contrast(theme['color-text-secondary'], theme['color-background-page']);
  foundation(0, {
    guide: 'guidelines/foundations/color.md', scripts: ['color.js'],
    intro: () => lead('Les teintes viennent de Radix, sans retouche. Une intention leur donne un rôle.', 'The hues come from Radix, untouched. An intention gives them a role.', '113'),
    body: () => `
<section>
  <div class="head"><div><h2>${t('Huit teintes, douze pas', 'Eight hues, twelve steps')}</h2><p class="intro">${t('Un pas haut sert au moins une intention. Choisissez-en un pour voir laquelle.', 'A tall step serves at least one intention. Choose one to see which.')}</p></div>
  ${choice('scheme', 'Thème', 'Theme', [['light', 'Clair', 'Light'], ['dark', 'Sombre', 'Dark']])}</div>
  ${board(false)}
  ${board(true)}
  <div class="picked" id="picked" role="status"></div>
</section>
${section(t('Choisir une couleur', 'Choosing a color'), table(RULE, WIDTHS, [
    [rule(t('Un turquoise remplit, un autre écrit', 'One teal fills, another writes'), t('Le pas 11 porte les boutons. Le pas 12, plus foncé, garde les liens lisibles.', 'Step 11 carries the buttons. Step 12, darker, keeps links readable.'), '113'),
      swatches(['color-action-primary', t('Remplir', 'Fill')], ['color-action-primary-text', t('Écrire', 'Write')]), code('semantic.color.action.primary-text'), code('color: var(--agtc-semantic-color-action-primary-text)')],
    [rule(t('La réussite a son propre vert', 'Success has its own green'), t('Grass se distingue du turquoise de la marque.', 'Grass stands apart from the brand teal.'), '112'),
      swatches(['color-feedback-success-solid', t('Réussite', 'Success')], ['color-brand-primary', t('Marque', 'Brand')]), code('semantic.color.feedback.success'), code('color: var(--agtc-semantic-color-feedback-success)')],
    [rule(t('Le contraste se mesure sur le vrai fond', 'Contrast is measured on the real background'), t('Au moins 4,5&nbsp;pour&nbsp;1 pour un texte, dans les deux thèmes.', 'At least 4.5&nbsp;to&nbsp;1 for text, in both themes.'), '050'),
      `<p>${t('Texte secondaire', 'Secondary text')}<br><span class="on-light">${secondary(tokens.light)}</span><span class="on-dark">${secondary(tokens.dark)}</span></p>`, code('semantic.color.text.secondary'), code('color: var(--agtc-semantic-color-text-secondary)')],
  ]))}`,
  });
  write(`${dist}/color.js`, `// Generated from tokens/*.json: the intentions behind each step of the Color page.\nconst COLOR_USES = ${JSON.stringify({ light: usage(false), dark: usage(true) })};\n${blocks.here('color.js')}`);

  // ─── Spacing ───────────────────────────────────────────────────────────────
  const STEPS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16];
  const save = t('Enregistrer', 'Save');
  const density = (key, name) => {
    const token = `space${key && `-${key}`}-control-padding`, size = side => light(`s.space.${key && `${key}.`}control.padding-${side}`).replace('px', '');
    return `<div><span class="padded" style="padding:var(--agtc-semantic-${token}-y) var(--agtc-semantic-${token}-x)"><span>${save}</span></span><small>${name}<br>${size('y')} × ${size('x')} px</small></div>`;
  };
  foundation(1, {
    guide: 'guidelines/foundations/spacing.md',
    intro: () => lead('Une grille de 4&nbsp;pixels. Une valeur hors de l’échelle est un écart.', 'A 4-pixel grid. A value off the scale is a deviation.', '020'),
    body: () => `
<section><h2 class="visually-hidden">${t('L’échelle', 'The scale')}</h2>
  <div class="stage gauge">${STEPS.map(n => `<div><i style="width:${light(`p.space.${n}`)};height:${light(`p.space.${n}`)}" aria-hidden="true"></i><span>${light(`p.space.${n}`).replace('px', '')}</span></div>`).join('')}</div>
</section>
${section(t('Choisir un espace', 'Choosing a space'), table(RULE, WIDTHS, [
    [rule(t('Prendre un pas de l’échelle', 'Take a step from the scale'), t('Entre 14 et 16, la grille tranche&nbsp;: 16.', 'Between 14 and 16, the grid decides: 16.'), '020'), `<div class="densities">${density('', t('Normale', 'Normal'))}</div>`, code('semantic.space.control.padding-x'), code('padding-inline: var(--agtc-semantic-space-control-padding-x)')],
    [rule(t('Changer de densité, rester sur la grille', 'Change density, stay on the grid'), t('Compacte pour un tableau de données, aérée pour une page de lecture.', 'Compact for a data table, comfortable for a reading page.'), '025'),
      `<div class="densities">${density('compact', t('Compacte', 'Compact'))}${density('', t('Normale', 'Normal'))}${density('comfortable', t('Aérée', 'Comfortable'))}</div>`, code('semantic.space.compact.control.padding-x'), code('var(--agtc-semantic-space-compact-control-padding-x)')],
  ]))}`,
  });

  // ─── Typography ────────────────────────────────────────────────────────────
  const LADDER = [
    ['hero', 'Titre d’accueil', 'Hero title'], ['heading.1', 'Titre 1', 'Heading 1'], ['heading.2', 'Titre 2', 'Heading 2'], ['heading.3', 'Titre 3', 'Heading 3'], ['heading.4', 'Titre 4', 'Heading 4'],
    ['heading.5', 'Titre 5', 'Heading 5'], ['body', 'Texte courant', 'Body text'], ['label', 'Libellé', 'Label'], ['detail', 'Détail', 'Detail'],
  ];
  const line = ([key, fr, en]) => {
    const variable = part => `var(--agtc-semantic-typography-${key.replace('.', '-')}-${part})`;
    return `<li><span style="font-size:${variable('size')};font-weight:${variable('weight')};line-height:${variable('line-height')}">${t(fr, en)}</span><span>${decimal(px(`s.typography.${key}.size`))}&nbsp;px, ${t('interligne', 'line height')} ${decimal(parseFloat(light(`s.typography.${key}.line-height`)))}</span>${code(`typography.${key}`)}</li>`;
  };
  const LETTERS = t('I majuscule, l minuscule, chiffre 1, O majuscule, chiffre 0', 'Capital I, lowercase l, digit 1, capital O, digit 0');
  const face = (className, name, text, sample, facts) => `<div class="${className}"><h3>${name}</h3><p>${text}</p>${sample}${pairs(facts)}</div>`;
  const CONTEXT = t('Contexte', 'Context'), HERE = t('Sur ce site', 'On this site'), WHY = t('Pourquoi', 'Why');
  foundation(2, {
    guide: 'guidelines/foundations/typography.md',
    intro: () => lead('Deux polices, une par contexte. Atkinson Hyperlegible sert le produit, Special Gothic sert le marketing.', 'Two typefaces, one per context. Atkinson Hyperlegible serves the product, Special Gothic serves marketing.'),
    body: () => `
<section><h2 class="visually-hidden">${t('Les deux polices', 'The two typefaces')}</h2>
  <div class="two">
  ${face('product', 'Atkinson Hyperlegible', t('Pour lire, chercher et agir. Les signes qu’on confond ailleurs restent distincts.', 'To read, search and act. Signs that look alike elsewhere stay distinct.'),
      `<p class="sample"><span aria-hidden="true">Il1</span> <span aria-hidden="true">O0</span><span class="visually-hidden">${LETTERS}</span></p>`,
      [[CONTEXT, t('Produit et documentation', 'Product and documentation')], [HERE, t('Fondations, tokens, composants, décisions', 'Foundations, tokens, components, decisions')], [WHY, ref('021')]])}
  ${face('marketing', 'Special Gothic', t('Pour présenter une idée, en grand. Peu de mots, beaucoup d’espace.', 'To present an idea, large. Few words, plenty of space.'),
      `<p class="sample" aria-hidden="true">${t('Décider', 'Decide')}</p>`,
      [[CONTEXT, 'Marketing'], [HERE, t('Accueil et pages de présentation', 'Home and overview pages')], [WHY, ref('117')]])}
  </div>
</section>
${section(t('Neuf tailles pour le produit', 'Nine sizes for the product'), `<ul class="ladder" role="list">${LADDER.map(line).join('')}</ul>`,
      { text: `${t('Du titre d’accueil au plus petit détail. Chaque pas vaut environ 1,2&nbsp;fois le précédent.', 'From the hero title to the smallest detail. Each step is about 1.2&nbsp;times the previous one.')} ${ref('023')}` })}`,
  });

  // ─── Icons ─────────────────────────────────────────────────────────────────
  const SIZES = [['inline', 'Dans un texte', 'In text'], ['control', 'Dans un contrôle', 'In a control'], ['nav', 'Dans la navigation', 'In navigation']];
  const search = t('Chercher', 'Search');
  foundation(3, {
    guide: 'guidelines/components/icon.md',
    intro: () => lead('Une seule bibliothèque, Lucide. Le trait s’épaissit avec la taille, pour garder le même poids à l’œil.', 'A single library, Lucide. The stroke thickens with size, to keep the same visual weight.', '091'),
    body: () => `
<section><h2 class="visually-hidden">${t('Trois tailles', 'Three sizes')}</h2>
  <div class="sizes">${SIZES.map(([size, fr, en]) => `<div><div class="stage"><agtc-icon name="search" size="${size}" decorative></agtc-icon></div><h3>${t(fr, en)}</h3><p>${px(`s.icon.size.${size}`)}&nbsp;px, ${t('trait de', 'stroke')} ${decimal(parseFloat(light(`s.icon.strokeWidth.${size}`)))}</p>${code(`size="${size}"`)}</div>`).join('')}</div>
</section>
${section(t('Nommer une icône', 'Naming an icon'), table([RULE[0], RULE[1], 'Code'], [40, 25, 35], [
    [rule(t('Seule, elle porte un nom', 'On its own, it carries a name'), t('Sans texte à côté, le nom est lu par les lecteurs d’écran.', 'With no text beside it, screen readers read the name.'), '022'), `<agtc-button variant="secondary" icon-only icon="search" label="Search" data-label-fr="Chercher" data-label-en="Search"></agtc-button>`, t(code('<agtc-icon name="search" label="Chercher">'), code('<agtc-icon name="search" label="Search">'))],
    [rule(t('Près d’un mot, elle reste muette', 'Next to a word, it stays silent'), t('Le mot dit déjà tout. La lire deux fois gênerait.', 'The word says it all. Reading it twice would get in the way.'), '022'), `<agtc-button variant="secondary" icon="search">${search}</agtc-button>`, code('<agtc-icon name="search" decorative>')],
  ]))}`,
  });

  // ─── Contexts ──────────────────────────────────────────────────────────────
  const context = (className, name, text, typeface, title, gap, attribute) => `<div class="${className}"><h3>${name}</h3><p>${text}</p>
<div class="proof" aria-hidden="true"><span style="font-size:${px(title)}px">Aa</span><i style="height:${light(gap)}"></i></div>
${pairs([[t('Police', 'Typeface'), typeface], [t('Plus grand titre de section', 'Largest section title'), `${px(title)} px`], [t('Entre deux sections', 'Between two sections'), light(gap).replace('px', ' px')]])}${attribute}</div>`;
  foundation(4, {
    guide: 'guidelines/foundations/contextes.md',
    intro: () => lead('Le même système parle de deux façons. Ce site utilise les deux&nbsp;: l’accueil présente, la documentation explique.', 'The same system speaks in two ways. This site uses both: the home page presents, the documentation explains.', '057'),
    body: () => `
<section><h2 class="visually-hidden">${t('Les deux contextes', 'The two contexts')}</h2>
  <div class="two">
  ${context('marketing', 'Marketing', t('Pour présenter une vision à quelqu’un qui découvre.', 'To present a vision to someone discovering it.'), 'Special Gothic', 's.marketing.typography.display.size', 's.marketing.space.section-breathing', code('data-context="marketing"'))}
  ${context('product', t('Produit', 'Product'), t('Pour agir, chercher, travailler.', 'To act, search and work.'), 'Atkinson Hyperlegible', 's.typography.heading.1.size', 's.space.layout.section', `<p>${t('Par défaut, sans attribut', 'By default, no attribute')}</p>`)}
  </div>
</section>
${section(t('Lequel choisir&nbsp;?', 'Which one to choose?'), pairs([
    [t('La page doit convaincre ou accueillir&nbsp;?', 'Must the page convince or welcome?'), 'Marketing'],
    [t('Elle documente un composant ou un token&nbsp;?', 'Does it document a component or a token?'), t('Produit', 'Product')],
    [t('Vous hésitez&nbsp;?', 'Not sure?'), t('Produit', 'Product')],
  ], 'questions'))}`,
  });

  // ─── Overview ──────────────────────────────────────────────────────────────
  const OVERVIEW = [
    [t('Huit teintes de Radix, et une intention pour chaque usage.', 'Eight hues from Radix, and an intention for each use.'), `<div class="mini-hues">${HUES.map(([hue]) => `<i style="background:var(--agtc-primitive-color-${hue}-9)"></i>`).join('')}</div>`],
    [t('Dix pas, tous sur une grille de 4&nbsp;pixels.', 'Ten steps, all on a 4-pixel grid.'), `<div class="mini-gauge">${STEPS.map(n => `<i style="width:${light(`p.space.${n}`)};height:${light(`p.space.${n}`)}"></i>`).join('')}</div>`],
    [t('Deux polices&nbsp;: une pour le produit, une pour le marketing.', 'Two typefaces: one for the product, one for marketing.'), '<div class="mini-type"><span class="product">Aa</span><span class="marketing">Aa</span></div>'],
    [t('Une bibliothèque, trois tailles, et un nom quand l’icône est seule.', 'One library, three sizes, and a name when the icon stands alone.'), `<div class="mini-icons">${SIZES.map(([size]) => `<agtc-icon name="search" size="${size}" decorative></agtc-icon>`).join('')}</div>`],
    [t('Présenter ou expliquer&nbsp;: deux façons de parler, un seul système.', 'Present or explain: two ways to speak, one system.'), `<div class="mini-contexts"><span class="marketing">Marketing</span><span class="product">${t('Produit', 'Product')}</span></div>`],
  ];
  page({
    file: 'foundations/index.html', title: 'Foundations', subNav,
    body: () => `<h1>${t('Fondations', 'Foundations')}</h1>${lead('Ce que tous les composants partagent. Cinq pages courtes, chacune reliée aux décisions qui l’expliquent.', 'What every component shares. Five short pages, each linked to the decisions that explain it.')}
<ul class="overview" role="list">${PAGES.map(([file, fr, en], i) => `<li><div><h2>${link(file, t(fr, en))}</h2><p>${OVERVIEW[i][0]}</p></div><div class="stage" aria-hidden="true">${OVERVIEW[i][1]}</div></li>`).join('')}</ul>`,
  });
};
