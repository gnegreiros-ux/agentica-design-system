// The Tokens page: the three levels and their threads, every token, and the rules to use them.
module.exports = function buildTokens({ h, blocks, allTokens, tokens, dist, write }) {
  const { t, number, code, block, table, rule, ref, choice, when } = h;
  const { page, lead, section, next, here } = blocks;
  const count = level => allTokens.tokens.filter(token => token.l === level).length;
  const primary = tokens.light['color-action-primary'];
  const readers = tokens.readers('semantic.color.action.primary').length;
  const LEVELS = [['c', 'Composants', 'Components'], ['s', 'Intentions', 'Intentions'], ['p', 'Valeurs', 'Values']];
  const FORMATS = [
    ['css', 'CSS', 'css', '@import "@agentica-ds/tokens/css";\n@import "@agentica-ds/tokens/css/dark";\n\n.panel { color: var(--agtc-semantic-color-text-primary); }'],
    ['js', 'JavaScript', 'js', "import { SemanticColorActionPrimary } from '@agentica-ds/tokens/js';"],
    ['tailwind', 'Tailwind', 'js', "// tailwind.config.js\nimport agtc from '@agentica-ds/tokens/tailwind';\n\nexport default { theme: { extend: agtc } };"],
  ];
  const swatch = (color, name) => `<span><i class="swatch" style="background:${color}"></i>${name}</span>`;

  page({
    file: 'tokens/index.html', title: 'Tokens', scripts: ['token-data.js', 'loom.js'],
    body: () => `<h1>Tokens</h1>${lead('Un composant demande une intention, l’intention donne une valeur. Chaque trait est un token&nbsp;: choisissez-en un pour suivre son chemin.', 'A component asks for an intention, the intention gives a value. Each mark is a token: choose one to follow its path.')}
<noscript><p>${t('Cette page se lit avec JavaScript. Les mêmes tokens sont dans', 'This page needs JavaScript. The same tokens are in')} ${h.link('https://github.com/gnegreiros-ux/agentica-design-system/tree/main/tokens', code('tokens/'))}.</p></noscript>
<div class="loom">
  <div class="rails">${LEVELS.map(([level, fr, en]) => `<p><b>${t(fr, en)}</b> <span>${number(count(level))}&nbsp;tokens</span></p>`).join('')}</div>
  <div class="loom-view"><canvas id="loom" aria-hidden="true"></canvas></div>
  <div class="path" id="path"></div>
</div>
${section(t('Trouver un token', 'Find a token'), `<div class="tools">
  <agtc-input id="token-search" class="token-search" type="search" icon="search" autocomplete="off" label="A name, a use or a value, such as ${primary}" data-label-fr="Un nom, un usage ou une valeur, comme ${primary}" data-label-en="A name, a use or a value, such as ${primary}"></agtc-input>
  <div class="choice"><agtc-segmented id="token-level" value="s" label="Level" data-label-fr="Niveau" data-label-en="Level"></agtc-segmented></div>
</div>
<div id="token-list"></div>
<p id="token-none" hidden>${t('Aucun token à ce niveau.', 'No token at this level.')}</p>
<p class="visually-hidden" id="token-status" role="status"></p>`)}
${section(t('Écrire l’intention, pas la valeur', 'Write the intention, not the value'), table([t('Règle', 'Rule'), t('Rendu', 'Result'), 'Token', 'Code'], [33, 19, 24, 24], [
      [rule(t('Une valeur ne s’utilise jamais seule', 'A value is never used on its own'), t('Elle ne dit pas à quoi elle sert. Une erreur bloque le code du système qui l’emploie.', 'It does not say what it is for. An error blocks any system code that uses it.'), '098'), `<div class="swatches">${swatch(primary, code(primary))}</div>`, code('primitive.color.teal.11'), `<p>${t('Rien à écrire.', 'Nothing to write.')}</p>`],
      [rule(t('Une intention dit à quoi elle sert', 'An intention says what it is for'), t('C’est le niveau à écrire dans un produit. Le thème sombre suit sans rien changer.', 'This is the level to write in a product. The dark theme follows with no change.'), '001'), `<div class="swatches">${swatch(primary, t('Clair', 'Light'))}${swatch(tokens.dark['color-action-primary'], t('Sombre', 'Dark'))}</div>`, code('semantic.color.action.primary'), code('var(--agtc-semantic-color-action-primary)')],
      [rule(t('Un composant passe toujours par une intention', 'A component always goes through an intention'), t(`Changer «&nbsp;action principale&nbsp;» met à jour ${readers}&nbsp;tokens de composants d’un coup.`, `Changing “primary action” updates ${readers}&nbsp;component tokens at once.`), '059'), `<agtc-button variant="primary">${t('Enregistrer', 'Save')}</agtc-button>`, code('component.button.primary.background'), code('<agtc-button variant="primary">')],
    ]))}
${section(t('Dans votre projet', 'In your project'), `${block('bash', 'npm install @agentica-ds/tokens')}
<div class="formats">${choice('format', 'Format', 'Format', FORMATS.map(([key, name]) => [key, name]))}
${FORMATS.map(([key, , language, text], i) => `<div ${when('format', key, !i)}>${block(language, text)}</div>`).join('')}</div>`)}
${section(t('Une intention ne change pas sans accord', 'An intention does not change without approval'), '', { text: `${t('Elle touche tous les produits à la fois. Le changement s’écrit d’abord, avec ses contrastes mesurés, puis une personne l’approuve.', 'It affects every product at once. The change is written first, with its contrasts measured, then a person approves it.')} ${ref('113')}` })}
<div class="ending">${next('components/index.html', 'Composants', 'Components')}</div>`,
  });
  write(`${dist}/token-data.js`, `// Generated from tokens/*.json and site/docs/token-texts.json.\nwindow.AGTC_TOKENS = {families:${JSON.stringify(allTokens.families)},tokens:[\n${allTokens.tokens.map(token => JSON.stringify(token)).join(',\n')}\n]};\n`);
  write(`${dist}/loom.js`, here('loom.js'));
};
