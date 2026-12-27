// The nine marketing pages (ADR-057, ADR-117, ADR-118), in French and in English.
// build.js calls this file with its own helpers and token data; every figure below is counted, never typed.
// To change a text, change it here. The titles and the brand voice are in site/contenu.md.
const fs = require('fs');
const path = require('path');
const describeDecision = require('../shared/decision-text.js');
const createDrawings = require('./drawings.js');

const SOURCES = ['pages.js', 'marketing.css', 'marketing.js', 'drawings.js'].map(file => `site/marketing/${file}`);

const PAGES = ['index.html', 'pourquoi.html', 'architecture.html', 'qualite.html', 'ia.html', 'get-started.html', 'documentation.html', 'resources.html', 'agents/index.html'];

function buildMarketing(site) {
  const { root, dist, write, layout, l2: t, esc, icon, adrs, tokens, components, pipelines, urls } = site;
  const here = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

  const { nodes, links, linked, known, at, number, link, cta, ref, code, block, name, seen, sample, list, table, rule, choice, when } = site.shared;
  const DECISIONS = nodes.length;

  // ─── Helpers ───────────────────────────────────────────────────────────────
  const split = (title, text) => `<div class="title-and-text"><h2>${title}</h2><p class="lead">${text}</p></div>`;
  const closing = (title, ...actions) => `<section class="closing"><h2>${title}</h2><div class="actions">${actions.join('')}</div></section>`;
  // The two audiences of the site, always with the same icon and in the same order.
  const craft = (mark, fr, en, text, pages) => `<h3>${icon(mark, 24)}${t(fr, en)}</h3><p>${text}</p>${list('paths', pages.map(([url, label]) => link(url, label)))}`;
  const opening = (title, lead) => `<div class="opening"><h1 class="page-title">${title}</h1><p class="lead">${lead}</p></div>`;
  const drawnOpening = (place, title, lead, more, picture) => `<div class="opening-drawn ${place}"><div><h1 class="page-title">${title}</h1><p class="lead">${lead}</p>${more}</div>${picture}</div>`;
  // confirm-label is an attribute: site.js writes it in the language of the page.
  const critical = `<agtc-button variant="critical" confirm-label="Confirm?" data-confirm-fr="Confirmer&nbsp;?" data-confirm-en="Confirm?" data-done-fr="Dossier supprimé" data-done-en="Folder deleted">${t('Supprimer le dossier', 'Delete the folder')}</agtc-button>`;

  // ─── Drawings ──────────────────────────────────────────────────────────────
  const usedIcons = {};
  const innerSvg = key => icon(key).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/\/>/g, '/>');
  const engine = createDrawings(new Proxy({}, {
    get: (_, key) => {
      if (!innerSvg(key)) throw new Error(`site/marketing/drawings.js: no Lucide icon "${key}"`);
      return (usedIcons[key] ??= innerSvg(key));
    },
  }));
  const drawing = (key, { wide = false, counts = [] } = {}) => {
    const ratio = phone => engine[key](phone, counts).match(/viewBox="([^"]+)"/)[1].split(' ').slice(2).join('/');
    return `<figure class="drawing${wide ? ' wide-drawing' : ''}" data-drawing="${key}"${counts.length ? ` data-counts="${counts}"` : ''} style="--ratio:${ratio(false)};--ratio-phone:${ratio(true)}" aria-hidden="true"></figure>`;
  };

  const page = ({ file, title, pageTitle, body, scripts = [] }) => {
    const base = at(file), html = body();
    write(path.join(dist, file), layout({
      title, pageTitle, depth: base ? 1 : 0, fullWidth: true, context: 'marketing', body: html,
      styles: ['marketing.css'],
      scripts: [...(html.includes('data-drawing=') ? ['drawings.js'] : []), ...scripts, 'marketing.js'],
    }));
  };

  // ─── Home ──────────────────────────────────────────────────────────────────
  const START = known.get('062') ?? DECISIONS - 1;
  page({
    file: 'index.html', title: 'Home', pageTitle: 'Agentica — A design system built on decisions', scripts: ['decisions.js', 'weave.js'],
    body: () => {
      const near = linked(START);
      const first = describeDecision(nodes[START], near.filter(j => j < START).length, near.filter(j => j > START).length);
      const day = i => t(...describeDecision(nodes[i], 0, 0).date);
      return `
<div class="weave" id="weave" data-start="${START}">
  <canvas aria-hidden="true"></canvas>
  <div class="weave-text">
    <h1 class="page-title">${t('Un système de design bâti sur des&nbsp;décisions.', 'A design system built on&nbsp;decisions.')}</h1>
    <p class="lead">${t('Agentica réunit des composants, des tokens et des règles d’accessibilité. Derrière chaque choix, vous retrouvez la décision&nbsp;: pourquoi, quand et par qui.', 'Agentica brings together components, tokens and accessibility rules. Behind every choice you find the decision: why, when and by whom.')}</p>
    <div class="actions">${cta('components/index.html', t('Explorer les composants', 'Explore the components'))}${link('decisions/index.html', t('Lire les décisions', 'Read the decisions'))}</div>
  </div>
  <div class="weave-box"></div>
  <div class="weave-decision">
    <div class="summary">
      <span class="number" data-text="number">${t(...first.number)}</span>
      <strong><a href="decisions/adr-${nodes[START].id}.html" data-text="title">${t(...first.title)}</a></strong>
      <p>${icon('user-round', 16)}<span data-text="author">${t(...first.author)}</span></p>
      <p>${icon('waypoints', 16)}<span data-text="links" role="text">${t(...first.links)}</span></p>
    </div>
    <span class="when" data-text="date" style="--at:${(START / (DECISIONS - 1)).toFixed(4)}" aria-hidden="true">${t(...first.date)}</span>
    ${name('time-name', 'Parcourir les décisions dans le temps', 'Browse the decisions over time')}
    <input type="range" min="1" max="${DECISIONS}" value="${START + 1}" aria-labelledby="time-name">
    <div class="weave-ends" aria-hidden="true"><span>${t('Première décision', 'First decision')}<br>${day(0)}</span><span>${t('Dernière décision', 'Latest decision')}<br>${day(DECISIONS - 1)}</span></div>
  </div>
</div>
<section>
  ${split(t('Les équipes accumulent des décisions invisibles.', 'Teams accumulate invisible decisions.'), t('Elles se dispersent entre Figma, GitHub, Slack et Confluence. La documentation vieillit, la raison se perd, et quelques experts deviennent indispensables.', 'They scatter across Figma, GitHub, Slack and Confluence. Documentation ages, the reason gets lost, and a few experts become indispensable.'))}
  ${drawing('context', { wide: true })}
</section>
<section>
  <h2>${t('Chaque règle se lit jusqu’au code.', 'Every rule reads all the way to the code.')}</h2>
  <p class="lead">${t('Une librairie vous donne un bouton. Agentica vous donne aussi la raison, le token et la consigne que suivent les agents IA.', 'A library gives you a button. Agentica also gives you the reason, the token and the instruction AI agents follow.')}</p>
  ${table([t('Décision', 'Decision'), t('Rendu', 'Result'), 'Token', 'Code', t('Agents IA', 'AI agents')], [28, 19, 17, 19, 17], [
    [rule(t('On dit critique, pas danger.', 'We say critical, not danger.'), t('Le nom annonce ce que le système doit faire&nbsp;: demander confirmation.', 'The name says what the system must do: ask for confirmation.'), '005'),
      critical, code('component.button.critical'), code('<agtc-button variant="critical">'), code('"requires-confirmation": true')],
    [rule(t('Tout se mesure par multiples de 4&nbsp;px.', 'Everything is measured in multiples of 4&nbsp;px.'), t('Une seule unité, pour tous les produits.', 'One unit, for every product.'), '020'),
      `<div class="scale" aria-hidden="true">${[4, 8, 12, 16, 20, 24, 32, 40].map(h => `<i style="height:${h}px"></i>`).join('')}</div>${seen('Huit barres, de 4 à 40&nbsp;px', 'Eight bars, from 4 to 40&nbsp;px')}`,
      code('semantic.space.control.padding-x'), code('var(--agtc-semantic-space-control-padding-x)'), `<p>${t('Aucun espacement écrit en dur.', 'No hard-coded spacing.')}</p>`],
    [rule(t('Le focus se voit partout.', 'Focus is visible everywhere.'), t('Au clavier, chacun sait où il se trouve.', 'With a keyboard, everyone knows where they are.'), '055'),
      `<span class="focus-shown"><agtc-button variant="secondary">${t('Enregistrer', 'Save')}</agtc-button></span>`,
      code('semantic.color.border.focus'), code('outline-color: var(--agtc-semantic-color-border-focus)'), `<p>${t('Aucun élément interactif sans focus visible.', 'No interactive element without a visible focus.')}</p>`],
  ])}
</section>
<section class="beside">
  ${drawing('human')}
  <div>
    <h2>${t('Les agents proposent, une personne décide.', 'Agents propose, a person decides.')}</h2>
    <dl class="reasons">
      <div><dt>${icon('bot', 24)}${t('Un contrat que les agents IA savent lire', 'A contract AI agents can read')}</dt><dd>${t('Chaque variante dit quand l’utiliser et quand s’abstenir.', 'Each variant says when to use it and when not to.')} ${ref('102')}</dd></div>
      <div><dt>${icon('user-check', 24)}${t('Le dernier mot à une personne', 'A person has the final word')}</dt><dd>${t('Les agents signalent les écarts. Un humain approuve, et la décision rejoint la trame.', 'Agents flag deviations. A human approves, and the decision joins the weave.')} ${ref('004')}</dd></div>
    </dl>
  </div>
</section>
<section>
  <h2>${t('Les frameworks passent, les décisions restent.', 'Frameworks come and go, decisions stay.')}</h2>
  ${drawing('tree', { wide: true, counts: [DECISIONS] })}
  <dl class="reasons in-two">
    <div><dt>${icon('blocks', 24)}${t('Des composants web natifs', 'Native web components')}</dt><dd>${t('Le même bouton sert dans une page HTML et dans une application Angular. Changer de framework ne change pas la règle.', 'The same button works in an HTML page and in an Angular app. Changing framework does not change the rule.')} ${ref('002')}</dd></div>
    <div><dt>${icon('braces', 24)}${t('Des tokens dans un standard ouvert', 'Tokens in an open standard')}</dt><dd>${t('Le format du W3C, compilé en variables CSS, en JavaScript et pour Tailwind.', 'The W3C format, compiled to CSS variables, JavaScript and Tailwind.')} ${ref('052')}</dd></div>
  </dl>
</section>
<section>
  <h2>${t('Deux métiers, une seule source.', 'Two crafts, one source.')}</h2>
  ${list('columns two', [
    craft('pen-tool', 'Designers', 'Designers', t('Dessinez avec les composants et les variables de la librairie Figma.', 'Design with the components and variables of the Figma library.'), [
      ['get-started.html#designers', t('Démarrer dans Figma', 'Get started in Figma')], ['resources.html', t('Voir la librairie Figma', 'See the Figma library')], ['foundations/index.html', t('Parcourir les fondations', 'Browse the foundations')]]),
    craft('braces', 'Développeurs', 'Developers', t('Installez les paquets npm dans une page HTML, Angular, Vue ou React.', 'Install the npm packages in an HTML, Angular, Vue or React page.'), [
      ['get-started.html#developers', t('Installer les paquets', 'Install the packages')], ['tokens/index.html', t('Explorer les tokens', 'Explore the tokens')], [urls.storybook, t('Ouvrir Storybook', 'Open Storybook')]]),
  ])}
</section>
${closing(t('Voyez une règle de près.', 'See one rule up close.'), cta('components/button.html', t('Ouvrir la page du bouton', 'Open the button page')))}`;
    },
  });

  // ─── Why ───────────────────────────────────────────────────────────────────
  const luminance = hex => {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
    return .2126 * r + .7152 * g + .0722 * b;
  };
  const whiteOn = hex => (Math.floor(1.05 / (luminance(hex) + .05) * 100) / 100).toFixed(2);
  // The values each decision recorded at the time: history, not colors of the page.
  const teals = [
    ['024', '#12a594', '29 mai 2026', 'May 29, 2026', 'Le turquoise devient la couleur de la marque et des boutons.', 'Teal becomes the color of the brand and of the buttons.', 'Guilherme Negreiros, Design System Lead'], // audit-ignore: value recorded by ADR-024
    ['048', '#008573', '5 juin 2026', 'June 5, 2026', 'Le texte blanc se lit mal. Il faut 4,5&nbsp;pour&nbsp;1&nbsp;: on prend un pas plus foncé.', 'White text is hard to read. It needs 4.5&nbsp;to&nbsp;1, so we take a darker step.', 'Design System Lead'], // audit-ignore: value recorded by ADR-048
    ['050', '#007a68', '6 juin 2026', 'June 6, 2026', 'Mesuré sur le vrai fond de page, un lien turquoise donne 4,45&nbsp;pour&nbsp;1. On fonce à la main.', 'Measured on the real page background, a teal link gives 4.45&nbsp;to&nbsp;1. We darken it by hand.', 'Principal Designer'], // audit-ignore: value recorded by ADR-050
    ['113', '#008573', '23 décembre 2026', 'December 23, 2026', 'Retour au pas exact de Radix. Cette teinte remplit les boutons, une plus foncée écrit les liens.', 'Back to the exact Radix step. This shade fills the buttons, a darker one writes the links.', 'Guilherme Negreiros, Design System Lead'], // audit-ignore: value recorded by ADR-113
  ];
  page({
    file: 'pourquoi.html', title: 'Why', pageTitle: 'Why Agentica — Decisions that keep their reason',
    body: () => `
${opening(t('Qui a choisi ce turquoise, et pourquoi&nbsp;?', 'Who chose this teal, and why?'), t('Un produit numérique accumule des milliers de décisions invisibles. Agentica les garde, avec leur raison, lisibles par les équipes comme par les agents IA.', 'A digital product accumulates thousands of invisible decisions. Agentica keeps them, with their reason, readable by teams and AI agents alike.'))}
<ol class="teals" role="list">${teals.map(([n, hex, dayFr, dayEn, fr, en, who]) => {
  const ratio = whiteOn(hex);
  return `<li style="background:${hex}"${ratio < 4.5 ? ' class="dark-text"' : ''}><span class="sample" aria-hidden="true">Aa</span><p>${t(`Texte blanc&nbsp;: ${ratio.replace('.', ',')} pour 1`, `White text: ${ratio} to 1`)}</p><p class="reason">${t(fr, en)}</p><p>${t(dayFr, dayEn)}<br>${who}</p>${ref(n)}</li>`;
}).join('')}</ol>
<section>${split(t('La couleur de décembre est celle du 5&nbsp;juin.', 'December’s color is the one from June&nbsp;5.'), t('Sans les raisons écrites, on croirait à une hésitation. Avec elles, on sait ce qui a été mesuré, et on ne refait pas le débat.', 'Without the written reasons, it would look like hesitation. With them, you know what was measured, and the debate is not repeated.'))}</section>
<section>
  ${split(t('Une seule source, lue par tous.', 'One source, read by everyone.'), t('Quand les équipes changent, les décisions disparaissent avec elles. Ici, le design, le code et l’accessibilité s’appuient sur le même texte.', 'When teams change, decisions disappear with them. Here, design, code and accessibility rely on the same text.'))}
  ${drawing('source', { wide: true })}
</section>
<section>
  <h2>${t('Sans règle, un agent IA improvise.', 'Without a rule, an AI agent improvises.')}</h2>
  <p class="lead">${t('Demandez un bouton pour supprimer un dossier. Cliquez sur les deux réponses, puis changez le thème de la page&nbsp;: une seule suit la règle.', 'Ask for a button that deletes a folder. Click both answers, then switch the page theme: only one follows the rule.')}</p>
  <div class="compare">
    <div><h3>${t('Sans la règle', 'Without the rule')}</h3>
      <div class="specimen"><button type="button" data-no-rule style="background:#ce2c31;color:white;border:0;border-radius:4px;padding:10px 16px;font:inherit;cursor:pointer">${t('Supprimer le dossier', 'Delete the folder')}</button></div><!-- audit-ignore: the mistake this example shows -->
      ${code('<button style="background: #ce2c31">')}<!-- audit-ignore: the mistake this example shows -->
      ${list('marks', [icon('x', 20) + t('La couleur est écrite en dur.', 'The color is hard-coded.'), icon('x', 20) + t('Un seul clic, et le dossier disparaît.', 'One click, and the folder is gone.')])}</div>
    <div><h3>${t('Avec la règle', 'With the rule')}</h3>
      <div class="specimen">${critical}</div>
      ${code('<agtc-button variant="critical">')}
      ${list('marks', [icon('check', 20) + t('La couleur suit le token, en clair comme en sombre.', 'The color follows the token, in light and dark.'), icon('check', 20) + t('Le bouton demande confirmation.', 'The button asks for confirmation.')])}${ref('005')}</div>
  </div>
</section>
<section>
  <h2>${t('Le contrôle reste humain.', 'Control stays human.')}</h2>
  <p class="lead">${t('Quatre rôles d’agent observent et proposent. Aucun n’a le dernier mot.', 'Four agent roles observe and propose. None has the final word.')} ${ref('004')}</p>
  ${table([t('Agent IA', 'AI agent'), t('Il propose', 'It proposes'), t('Il ne fait jamais', 'It never does')], [28, 38, 34], [
    ['Design', t('Signale les écarts dans Figma.', 'Flags deviations in Figma.'), t('Modifier un fichier Figma de lui-même.', 'Change a Figma file on its own.')],
    [t('Développement', 'Development'), t('Prépare une correction du code.', 'Prepares a code fix.'), t('L’intégrer sans l’accord d’une personne.', 'Merge it without a person’s approval.')],
    ['Documentation', t('Rédige l’historique et les notes d’accessibilité.', 'Drafts the changelog and accessibility notes.'), t('Les publier sans validation.', 'Publish them without review.')],
    [t('Qualité', 'Quality'), t('Teste l’accessibilité et l’apparence.', 'Tests accessibility and appearance.'), t('Approuver une fusion.', 'Approve a merge.')],
  ].map(([who, does, never]) => [`<h3>${who}</h3>`, `<p class="strong">${does}</p>`, `<p>${never}</p>`]))}
</section>
<section class="aside">
  <div><h2>${t('La qualité ne repose pas sur la mémoire.', 'Quality does not rely on memory.')}</h2>
    <p class="lead">${t('À chaque changement, sept contrôles se lancent seuls. Un seul échec bloque la fusion.', 'At every change, seven checks run on their own. A single failure blocks the merge.')} ${ref('101')}</p></div>
  ${list('lines', [
    [t('Aucune valeur écrite en dur', 'No hard-coded value'), 'tokens-audit'],
    [t('Le site entier reste accessible', 'The whole site stays accessible'), 'full-audit'],
    [t('Les règles et les composants passent leurs tests', 'Rules and components pass their tests'), 'Governance & accessibility'],
    [t('Le site publié correspond au dépôt', 'The published site matches the repository'), 'site-freshness'],
    [t('Chaque changement est décrit de la même façon', 'Every change is described the same way'), 'commit-lint'],
    [t('Le contenu du dépôt reste en anglais', 'Repository content stays in English'), 'lang-audit'],
    [t('Chaque outil IA suit les mêmes garde-fous', 'Every AI tool follows the same safeguards'), 'tool-parity'],
  ].map(([what, check]) => what.startsWith('<') ? `<span>${what}</span>${code(check)}` : `${what}${code(check)}`))}
</section>
<section>
  <h2>${t('Le système tient sans agent IA.', 'The system stands without AI agents.')}</h2>
  <p class="lead">${t('Tokens, contrats et règles sont des fichiers versionnés dans Git. Ce qu’un agent lance, une personne peut le lancer.', 'Tokens, contracts and rules are files versioned in Git. Whatever an agent runs, a person can run.')} ${link('continuite.html', t('Lire le plan de continuité', 'Read the continuity plan'))}</p>
  <dl class="columns four commands">${[
    [t('Compiler les tokens', 'Compile the tokens'), 'npm run tokens'],
    [t('Trouver les valeurs en dur', 'Find hard-coded values'), 'node scripts/audit-tokens.js --ci'],
    [t('Vérifier l’accessibilité', 'Check accessibility'), 'npm run axe'],
    [t('Reconstruire le site', 'Rebuild the site'), 'node site/build.js'],
  ].map(([what, command]) => `<div><dt>${what}</dt><dd>${code(command)}</dd></div>`).join('')}</dl>
</section>
${closing(t('Ouvrez une décision, lisez sa raison.', 'Open a decision, read its reason.'), cta('decisions/index.html', t('Lire les décisions', 'Read the decisions')), link('get-started.html', t('Installer Agentica', 'Install Agentica')))}`,
  });

  // ─── Architecture ──────────────────────────────────────────────────────────
  const HUES = [['teal', 'Teal 11'], ['crimson', 'Crimson 11'], ['slate', 'Slate 12']];
  const readers = tokens.readers('semantic.color.action.primary');
  page({
    file: 'architecture.html', title: 'Architecture', pageTitle: 'Architecture — One value, three levels',
    body: () => `
${drawnOpening('title-above', t('Une valeur,<br>trois niveaux.', 'One value,<br>three levels.'), t('Une couleur n’entre jamais directement dans un composant. Elle passe par une intention, que les équipes et les agents IA savent lire.', 'A color never goes straight into a component. It passes through an intention that teams and AI agents can read.'), '', drawing('levels'))}
<section>
  <h2>${t('De la valeur au composant.', 'From value to component.')}</h2>
  ${table([t('Niveau', 'Level'), t('Exemple', 'Example'), t('Valeur', 'Value'), t('Qui l’utilise', 'Who uses it')], [36, 27, 14, 23], [
    [rule(t('Primitif', 'Primitive'), `${t('La valeur brute&nbsp;: une couleur, un espacement, un rayon. Il y en a', 'The raw value: a color, a spacing, a radius. There are')} ${number(tokens.count.primitive)}.`, '098'),
      code('primitive.color.teal.11'), `<span class="swatch" style="background:var(--agtc-semantic-color-action-primary)"></span>${sample}`, `<p>${t('Aucun composant directement. Un token sémantique la choisit.', 'No component directly. A semantic token picks it.')}</p>`],
    [rule(t('Sémantique', 'Semantic'), `${t('L’intention&nbsp;: à quoi sert la valeur. Il y en a', 'The intention: what the value is for. There are')} ${number(tokens.count.semantic)}.`, '001'),
      code('semantic.color.action.primary'), `<span class="swatch" style="background:var(--agtc-semantic-color-action-primary)"></span>${sample}`, `<p>${t('Les composants, les pages et les agents IA.', 'Components, pages and AI agents.')}</p>`],
    [rule(t('Composant', 'Component'), `${t('Le contrat&nbsp;: ce qu’un composant prend, et rien d’autre. Il y en a', 'The contract: what a component takes, and nothing else. There are')} ${number(tokens.count.component)}.`, '004'),
      code('component.button.primary.background'), `<agtc-button variant="primary">${t('Enregistrer', 'Save')}</agtc-button>`, `<p>${t('Le composant seul. Le modifier demande l’accord d’une personne.', 'That component only. Changing it takes a person’s approval.')}</p>`],
  ])}
</section>
<section>
  ${split(t('Changez la valeur une seule fois.', 'Change the value once.'), t(`Donnez une autre teinte à l’action principale. ${readers.length} tokens de composant la lisent&nbsp;: tout suit, sans toucher au code.`, `Give the primary action another hue. ${readers.length} component tokens read it: everything follows, without touching the code.`))}
  <div class="trial framed" data-hue="teal" data-hue-of="hue">
    <div>${choice('hue', 'Teinte de l’action principale', 'Primary action hue', HUES)}
      <p class="chain" role="status">${code('semantic.color.action.primary')}<span class="swatch" aria-hidden="true"></span>${HUES.map(([value, label], i) => `<span ${when('hue', value, !i)}>${code(`primitive.color.${label.toLowerCase().replace(' ', '.')}`)}</span>`).join('')}</p></div>
    <div class="live" inert>
      <agtc-button variant="primary">${t('Enregistrer', 'Save')}</agtc-button><agtc-button variant="secondary">${t('Annuler', 'Cancel')}</agtc-button>
      <agtc-checkbox checked label="Email" data-label-fr="Courriel" data-label-en="Email"></agtc-checkbox><agtc-toggle checked label="Notifications"></agtc-toggle>
    </div>
  </div>
</section>
<section class="aside">
  <div><h2>${t('Une source, cinq lecteurs.', 'One source, five readers.')}</h2><p class="lead">${t('Personne ne recopie une valeur. Chacun lit le même fichier.', 'Nobody copies a value. Everyone reads the same file.')}</p></div>
  ${list('lines', [
    [t('Les composants', 'Components'), t('leurs couleurs, leurs espacements, leurs rayons', 'their colors, spacings and radii')],
    [t('La documentation', 'The documentation'), t('ce site, reconstruit depuis les mêmes fichiers', 'this site, rebuilt from the same files')],
    ['Figma', t('les mêmes valeurs, en Variables', 'the same values, as Variables')],
    ['Storybook', t('chaque composant, dans chaque état', 'every component, in every state')],
    [t('Les agents IA', 'AI agents'), t('l’intention et la consigne d’usage', 'the intention and how to use it')],
  ].map(([who, what]) => `<span>${who}</span><span>${what}</span>`))}
</section>
<section>
  <h2>${t('La raison reste avec la valeur.', 'The reason stays with the value.')}</h2>
  <p class="lead">${t('Chaque choix d’architecture est écrit&nbsp;: la question, les options écartées, celle qu’on a retenue. En voici un.', 'Every architecture choice is written down: the question, the options rejected, the one kept. Here is one.')} ${ref('002')}</p>
  <div class="columns">
    <div><h3>${t('La question', 'The question')}</h3><p>${t('Comment livrer des composants qui fonctionnent partout, sans imposer un framework&nbsp;?', 'How do we ship components that work everywhere, without imposing a framework?')}</p></div>
    <div><h3>${t('Écarté', 'Rejected')}</h3><p>${t('React, Stencil, Angular Elements, les composants web de Vue et les librairies existantes.', 'React, Stencil, Angular Elements, Vue web components and existing libraries.')}</p></div>
    <div><h3>${t('Retenu', 'Kept')}</h3><p>${t('Des composants web natifs, écrits avec Lit.', 'Native web components, written with Lit.')}</p></div>
  </div>
</section>
${closing(t('Suivez un token de bout en bout.', 'Follow a token end to end.'), cta('tokens/index.html', t('Explorer les tokens', 'Explore the tokens')), link('decisions/index.html', t('Lire les décisions', 'Read the decisions')))}`,
  });

  // ─── Quality ───────────────────────────────────────────────────────────────
  // __AUDIT_…__: build.js writes the figures once the audit has read every page, this one included.
  // No date here: the audit date follows the last commit, so it would re-date this page at every commit.
  const gray = (theme, step) => tokens.gray[theme][step];
  page({
    file: 'qualite.html', title: 'Quality', pageTitle: 'Quality — Nothing gets in unchecked',
    body: () => {
      const always = `<p>${t('À chaque changement proposé.', 'On every proposed change.')}</p>`, blocked = `<p>${t('La fusion est bloquée.', 'The merge is blocked.')}</p>`;
      return `
${drawnOpening('title-below', t('Rien n’entre<br>sans contrôle.', 'Nothing gets in<br>unchecked.'), t('Les tokens, l’accessibilité, l’apparence et la documentation passent des tests. Ensuite, une personne approuve.', 'Tokens, accessibility, appearance and documentation go through tests. Then a person approves.'), '', drawing('checks'))}
<section>
  <h2>${t('Quatre portes à franchir.', 'Four gates to pass.')}</h2>
  ${table([t('Contrôle', 'Check'), t('Ce qu’il cherche', 'What it looks for'), t('Quand', 'When'), t('En cas d’échec', 'If it fails')], [22, 36, 20, 22], [
    [rule(t('Les tokens', 'Tokens'), '', '098'), `<p>${t('Une valeur écrite en dur, ou un primitif utilisé directement.', 'A hard-coded value, or a primitive used directly.')}</p>`, always, blocked],
    [rule(t('L’accessibilité', 'Accessibility'), '', '101'), `<p>${t('Un contraste trop faible, un nom absent, un titre mal placé. Le niveau visé est WCAG&nbsp;2.2&nbsp;AA.', 'A contrast too low, a missing name, a misplaced heading. The target is WCAG&nbsp;2.2&nbsp;AA.')}</p>`, always, blocked],
    [rule(t('L’apparence', 'Appearance'), '', '066'), `<p>${t('Un écart entre l’écran et son image de référence, en clair et en sombre.', 'A gap between the screen and its reference image, in light and dark.')}</p>`, `<p>${t('Après chaque fusion.', 'After every merge.')}</p>`, `<p>${t('L’écart est signalé. Une personne approuve toute nouvelle image.', 'The gap is reported. A person approves any new image.')}</p>`],
    [rule('Documentation', '', '029'), `<p>${t('Un site qui ne correspond plus aux sources, un composant sans exemple vivant.', 'A site that no longer matches its sources, a component without a live example.')}</p>`, always, blocked],
  ])}
</section>
<section>
  ${split(t('Choisissez un gris, le contrôle répond.', 'Pick a gray, the check answers.'), t('Un texte courant doit garder un contraste d’au moins 4,5&nbsp;pour&nbsp;1 avec son fond. La mesure se fait ici, sur le fond de cette page.', 'Body text must keep a contrast of at least 4.5&nbsp;to&nbsp;1 with its background. It is measured here, on this page’s background.'))}
  <div class="framed" id="grays">
    <p class="gray-sample" aria-hidden="true">${t('Lisible par tous', 'Readable by all')}</p>
    ${name('gray-name', 'Pas de gris', 'Gray step')}
    <div class="grays" role="group" aria-labelledby="gray-name">${Array.from({ length: 12 }, (_, i) => i + 1).map(step => `<button type="button" aria-pressed="${step === 11}"><i style="background:light-dark(${gray('light', step)},${gray('dark', step)})"></i><span class="visually-hidden">Slate </span>${step}</button>`).join('')}</div>
    <p class="gray-answer"><span class="passes" hidden>${icon('circle-check', 24)}</span><span class="fails" hidden>${icon('circle-x', 24)}</span><span data-answer></span></p>
  </div>
</section>
<section class="aside">
  <div><h2>${t('Un rapport avant chaque commit.', 'A report before every commit.')}</h2><p class="lead">${t('L’outil liste ce qu’il a vérifié. La personne approuve, ou demande une correction.', 'The tool lists what it checked. The person approves, or asks for a fix.')} ${ref('029')}</p></div>
  ${list('lines', [
    ['Tokens', t('aucune valeur en dur', 'no hard-coded value')],
    [t('Accessibilité', 'Accessibility'), t('contraste, focus, taille des cibles', 'contrast, focus, target size')],
    [t('Patterns UX', 'UX patterns'), t('comparés à des sources reconnues', 'compared with recognized sources')],
    [t('Décisions', 'Decisions'), t('respectées, ou une nouvelle à écrire', 'respected, or a new one to write')],
    ['Documentation', t('guides, exemples et site à jour', 'guides, examples and site up to date')],
  ].map(([what, how]) => `<span>${what}</span><span>${how}</span>`))}
</section>
<section>
  <h2 class="figures">${t('__AUDIT_PAGES__&nbsp;pages, __AUDIT_CHECKS_FR__&nbsp;vérifications, __AUDIT_RESULT_FR__.', '__AUDIT_PAGES__&nbsp;pages, __AUDIT_CHECKS_EN__&nbsp;checks, __AUDIT_RESULT_EN__.')}</h2>
  <p class="lead">${t(`${tokens.manualChecks} critères restent à vérifier à la main, comme le clavier, le zoom et l’ordre de lecture.`, `${tokens.manualChecks} criteria still need a person, such as keyboard, zoom and reading order.`)} ${link('audit.html', t('Lire l’audit', 'Read the audit'))}</p>
</section>
<section>
  <h2>${t('Les contrôles tournent sans agent IA.', 'The checks run without AI agents.')}</h2>
  <p class="lead">${t('Le rapport, l’audit d’accessibilité et la revue Figma ont chacun un équivalent manuel, déjà écrit.', 'The report, the accessibility audit and the Figma review each have a manual equivalent, written down.')} ${link('continuite.html', t('Lire le plan de continuité', 'Read the continuity plan'))}</p>
</section>
${closing(t('Voyez une règle appliquée.', 'See a rule applied.'), cta('components/button.html', t('Ouvrir la page du bouton', 'Open the button page')), link('pipelines/index.html', t('Voir tous les contrôles', 'See all the checks')))}`;
    },
  });

  // ─── AI ────────────────────────────────────────────────────────────────────
  const intentions = [
    ['primary', 'Action', 'Action', 'color.action.primary', 'Le bouton principal, l’action la plus importante de la page', 'The primary button, the most important action on the page', '113'],
    ['text', 'Texte', 'Text', 'color.text.secondary', 'Un texte d’appoint, une légende, une donnée secondaire', 'Supporting text, a caption, secondary data', '008'],
    ['danger', 'Erreur', 'Error', 'color.feedback.danger', 'Une erreur, une action qu’on ne peut pas annuler', 'An error, an action that cannot be undone', '005'],
    ['focus', 'Focus', 'Focus', 'color.border.focus', 'Le contour de l’élément actif au clavier', 'The outline of the element that has keyboard focus', '055'],
  ];
  page({
    file: 'ia.html', title: 'AI', pageTitle: 'AI — Automate without giving up control',
    body: () => `
${opening(t('Automatiser sans abandonner le contrôle.', 'Automate without giving up control.'), `${t('Les agents IA écrivent, vérifient et proposent. Une personne garde le dernier mot, et la règle le dit noir sur blanc.', 'AI agents write, check and propose. A person keeps the final word, and the rule says so in writing.')} ${ref('004')}`)}
<div class="scene">${drawing('summit', { wide: true })}</div>
<section>
  <h2>${t('Proposer, oui. Décider, non.', 'Propose, yes. Decide, no.')}</h2>
  ${table(['Action', t('L’agent IA', 'The AI agent'), t('La personne', 'The person')], [40, 30, 30], [
    [t('Lire les règles et les contrats', 'Read the rules and contracts'), 'check', t('Oui, seul', 'Yes, alone'), t('Écrit les règles', 'Writes the rules')],
    [t('Écrire du code avec les tokens', 'Write code with the tokens'), 'check', t('Oui, seul', 'Yes, alone'), t('Relit avant la fusion', 'Reviews before the merge')],
    [t('Corriger un écart', 'Fix a deviation'), 'minus', t('Propose une correction', 'Proposes a fix'), t('Approuve ou refuse', 'Approves or refuses')],
    [t('Changer un token sémantique', 'Change a semantic token'), 'x', t('Non, il prépare la demande', 'No, it prepares the request'), t('Approuve la demande', 'Approves the request')],
    [t('Changer le contrat d’un composant', 'Change a component contract'), 'x', t('Non', 'No'), t('Le Principal Designer décide', 'The Principal Designer decides')],
    [t('Mettre en production', 'Release to production'), 'x', t('Non', 'No'), t('Valide la mise en ligne', 'Validates the release')],
  ].map(([action, mark, agent, person]) => [`<h3>${action}</h3>`, `<p class="marked strong">${icon(mark, 20)}<span>${agent}</span></p>`, `<p>${person}</p>`]))}
</section>
<section>
  ${split(t('Un agent lit une intention, pas une couleur.', 'An agent reads an intention, not a color.'), t('Une valeur seule ne dit rien. Le token ajoute à quoi elle sert et pourquoi on l’a choisie.', 'A bare value says nothing. The token adds what it is for and why it was chosen.'))}
  <div class="framed">${choice('intention', 'Intention à lire', 'Intention to read', intentions.map(([value, fr, en]) => [value, fr, en]))}
    ${intentions.map(([value, , , token, fr, en, decision], i) => {
      const css = token.replaceAll('.', '-');
      return `<div class="intention" ${when('intention', value, !i)}>
      <p class="raw"><span class="swatch" style="background:var(--agtc-semantic-${css})"></span><code><span class="on-light">${tokens.light[css]}</span><span class="on-dark">${tokens.dark[css]}</span></code></p>
      <dl><div><dt>${t('Nom', 'Name')}</dt><dd>${code(token)}</dd></div><div><dt>${t('Usage', 'Use')}</dt><dd>${t(fr, en)}</dd></div><div><dt>${t('Raison', 'Reason')}</dt><dd>${ref(decision)}</dd></div></dl></div>`;
    }).join('')}
  </div>
</section>
<section>
  <h2>${t('Ce qui se passe quand on demande un bouton.', 'What happens when you ask for a button.')}</h2>
  ${list('columns four', [
    [t('Il lit', 'It reads'), t('Le point d’entrée du dépôt, les quatre règles, puis le contrat du composant.', 'The repository’s entry point, the four rules, then the component’s contract.')],
    [t('Il écrit', 'It writes'), t('Avec les composants et les tokens qui existent. Il n’en invente pas.', 'With the components and tokens that exist. It invents none.')],
    [t('Les contrôles se lancent', 'The checks run'), t('Tokens, accessibilité, langue, documentation. Un échec bloque la fusion.', 'Tokens, accessibility, language, documentation. A failure blocks the merge.')],
    [t('Une personne tranche', 'A person decides'), t('Elle lit le changement, l’approuve ou le renvoie.', 'They read the change, approve it or send it back.')],
  ].map(([title, text]) => `<h3>${title}</h3><p>${text}</p>`), 'ol')}
</section>
<section>${split(t('Un seul point d’entrée, plusieurs outils.', 'One entry point, several tools.'), `${t('Le fichier <code>AGENTS.md</code> porte les règles pour Claude Code, Codex, GitHub Copilot et Gemini CLI. Les trois derniers sont en bêta&nbsp;: leurs adaptations n’ont pas encore servi en conditions réelles.', 'The <code>AGENTS.md</code> file carries the rules for Claude Code, Codex, GitHub Copilot and Gemini CLI. The last three are in beta: their adaptations have not yet been used in real conditions.')} ${link('agents/index.html', t('Comparer les outils', 'Compare the tools'))}`)}</section>
${closing(t('Donnez le contexte à votre IA.', 'Give your AI the context.'), cta('ai-brief.html', t('Copier le brief IA', 'Copy the AI brief')), link('agents/index.html', t('Lire la page des agents', 'Read the agents page')))}`,
  });

  // ─── Get started ───────────────────────────────────────────────────────────
  // Both contexts belong to the system: each one loads its typeface (ADR-117).
  const FONTS = {
    product: ['atkinson-hyperlegible/400', 'atkinson-hyperlegible/700', 'atkinson-hyperlegible-mono/400', 'atkinson-hyperlegible-mono/700'],
    marketing: ['special-gothic/400', 'special-gothic/500', 'special-gothic/700'],
  };
  const imports = fonts => fonts.map(font => `import '@fontsource/${font}.css';`).join('\n');
  const ENTRY = `// Product
${imports(FONTS.product)}

// Marketing
${imports(FONTS.marketing)}

// Tokens and components
import '@agentica-ds/tokens/css';
import '@agentica-ds/tokens/css/dark';
import '@agentica-ds/components';`;
  const CONTEXTS = `body {
  font-family: var(--agtc-semantic-typography-fontFamily);
}
body[data-context="marketing"] {
  font-family: var(--agtc-semantic-marketing-typography-family);
}`;
  const typeface = (context, fr, en, face) => `<div class="${context}"><p>${t(fr, en)}</p><p class="face">${face}</p><agtc-button variant="secondary">${t('Enregistrer', 'Save')}</agtc-button></div>`;
  const TAGS = '<agtc-button variant="primary">Save</agtc-button>\n<agtc-button variant="critical">Delete the folder</agtc-button>';
  const indent = (text, by) => text.replace(/\n/g, `\n${' '.repeat(by)}`);
  const environments = [
    { value: 'html', label: 'HTML',
      load: t('Un seul fichier d’entrée, avec un outil comme Vite, Webpack ou esbuild.', 'One entry file, with a tool such as Vite, Webpack or esbuild.'),
      loadCode: block('js', ENTRY), writeCode: block('html', TAGS),
      note: t('Sans outil de build, les tokens se chargent avec deux balises <code>link</code>. Les composants, eux, demandent un outil de build.', 'Without a build tool, tokens load with two <code>link</code> tags. The components do need a build tool.') },
    { value: 'angular', label: 'Angular',
      load: t('Les styles vont dans <code>angular.json</code>, les composants dans <code>main.ts</code>.', 'Styles go in <code>angular.json</code>, components in <code>main.ts</code>.'),
      loadCode: block('json', `"styles": [\n${[...[...FONTS.product, ...FONTS.marketing].map(font => `@fontsource/${font}`), '@agentica-ds/tokens/css/all', '@agentica-ds/tokens/css/dark'].map(file => `  "node_modules/${file}.css",\n`).join('')}  "src/styles.css"\n]`) + block('ts', "import '@agentica-ds/components';"),
      writeCode: block('ts', `@Component({\n  schemas: [CUSTOM_ELEMENTS_SCHEMA],\n  template: \`\n    <agtc-button variant="primary" (agtc-click)="save()">Save</agtc-button>\n  \`,\n})\nexport class SaveBar {\n  save() {}\n}`),
      note: `${t('Testé automatiquement avec Angular 21 et 22.', 'Tested automatically with Angular 21 and 22.')} ${link(`${urls.github}/tree/main/framework-examples/angular-app`, t('Voir l’application complète', 'See the full app'))}` },
    { value: 'vue', label: 'Vue',
      load: t('Dites à Vue que les balises <code>agtc-</code> sont des éléments HTML.', 'Tell Vue that <code>agtc-</code> tags are HTML elements.'),
      loadCode: block('js', "// vite.config.js\nvue({\n  template: {\n    compilerOptions: {\n      isCustomElement: (tag) => tag.startsWith('agtc-'),\n    },\n  },\n})") + block('js', ENTRY),
      writeCode: block('html', `<template>\n  ${indent(TAGS, 2)}\n</template>`),
      note: t('Les événements s’écoutent comme ceux d’une balise HTML.', 'Listen to events as on any HTML tag.') },
    { value: 'react', label: 'React',
      load: t('Rien à configurer à partir de React&nbsp;19.', 'Nothing to configure from React&nbsp;19 on.'),
      loadCode: block('js', ENTRY),
      writeCode: block('jsx', `export default function App() {\n  return (\n    <>\n      ${indent(TAGS, 6)}\n    </>\n  );\n}`),
      note: t('Avant React&nbsp;19, les objets et les tableaux passent par une <code>ref</code>.', 'Before React&nbsp;19, objects and arrays go through a <code>ref</code>.') },
  ];
  const each = render => environments.map((env, i) => `<div ${when('environment', env.value, !i)}>${render(env)}</div>`).join('');
  const inFigma = lines => list('lines', lines.map(([what, how]) => `<span>${what}</span><span>${how}</span>`));
  page({
    file: 'get-started.html', title: 'Get started', pageTitle: 'Get started — In Figma or in code',
    body: () => `
${opening(t('Commencez dans votre outil.', 'Start in your own tool.'), t('Figma pour les designers, npm pour les développeurs. Les noms sont les mêmes des deux côtés.', 'Figma for designers, npm for developers. The names are the same on both sides.'))}
<nav class="crafts" aria-labelledby="crafts-name">
  ${name('crafts-name', 'Choisir votre métier', 'Choose your craft')}
  ${list('columns two', [
    ['designers', 'pen-tool', 'Designers', 'Designers', t('Quatre étapes dans Figma', 'Four steps in Figma')],
    ['developers', 'braces', 'Développeurs', 'Developers', t('Quatre étapes avec npm', 'Four steps with npm')],
  ].map(([id, mark, fr, en, text]) => `<a href="#${id}">${icon(mark, 24)}<strong>${t(fr, en)}</strong><span>${text}</span></a>`))}
</nav>
<section id="designers">
  ${split('Designers', t('La librairie s’ouvre dans Figma. Il n’y a rien à installer.', 'The library opens in Figma. There is nothing to install.'))}
  ${list('steps', [
    `<div><h3>${t('1. Dupliquer', '1. Duplicate')}</h3><p>${t('Copiez le fichier dans votre espace Figma.', 'Copy the file to your Figma workspace.')}</p></div><div>${inFigma([
      [t('Les composants et les variables', 'The components and the variables'), link(urls.figma, t('Ouvrir la librairie', 'Open the library'))],
      [t('Les icônes Lucide', 'The Lucide icons'), link(urls.figmaIcons, t('Ouvrir le fichier des icônes', 'Open the icon file'))],
    ])}</div>`,
    `<div><h3>${t('2. Activer', '2. Enable')}</h3><p>${t('Publiez votre copie comme librairie, puis ajoutez-la à vos fichiers.', 'Publish your copy as a library, then add it to your files.')}</p></div><div>${inFigma([
      [t('Dans votre copie', 'In your copy'), '<code>Assets</code>, <code>Libraries</code>, <code>Publish</code>'],
      [t('Dans vos fichiers', 'In your files'), `<code>Assets</code>, <code>Libraries</code>, ${t('puis votre copie', 'then your copy')}`],
    ])}<p class="note">${t('Figma réserve la publication à ses forfaits payants. Avec le forfait gratuit, dessinez dans votre copie.', 'Figma keeps publishing for its paid plans. On the free plan, design in your copy.')}</p></div>`,
    `<div><h3>${t('3. Choisir le contexte et le thème', '3. Choose the context and the theme')}</h3><p>${t('Chaque contexte a sa police et ses styles de texte.', 'Each context has its typeface and its text styles.')} ${ref('117')}</p></div><div>${inFigma([
      [t('Produit', 'Product'), t('Atkinson Hyperlegible, avec les styles <code>typography/</code>', 'Atkinson Hyperlegible, with the <code>typography/</code> styles')],
      ['Marketing', t('Special Gothic, avec les styles <code>typography/marketing/</code>', 'Special Gothic, with the <code>typography/marketing/</code> styles')],
      [t('Thème', 'Theme'), t('le mode <code>Light</code> ou <code>Dark</code> de la collection <code>semantic</code>', 'the <code>Light</code> or <code>Dark</code> mode of the <code>semantic</code> collection')],
    ])}<p class="note">${t('Dans Figma, les composants restent en Atkinson Hyperlegible. Dans le code, ils prennent la police de la page.', 'In Figma, the components stay in Atkinson Hyperlegible. In code, they take the typeface of the page.')}</p></div>`,
    `<div><h3>${t('4. Placer un composant', '4. Place a component')}</h3><p>${t('Choisissez une variante. Le développeur écrit le même mot.', 'Pick a variant. The developer writes the same word.')}</p><div class="result">${critical}</div></div><div>${inFigma([
      [code('Variant=Critical'), code('variant="critical"')], [code('State=Loading'), code('loading')],
    ])}<p class="note">${link('resources.html', t('Voir toute la correspondance', 'See the full mapping'))}</p></div>`,
  ], 'ol')}
</section>
<section id="developers">
  ${split(t('Développeurs', 'Developers'), t('Les composants sont des éléments HTML. Ils fonctionnent avec ou sans framework.', 'The components are HTML elements. They work with or without a framework.'))}
  ${choice('environment', 'Votre environnement', 'Your environment', environments.map(env => [env.value, env.label]))}
  ${list('steps', [
    `<div><h3>${t('1. Installer', '1. Install')}</h3><p>${t('Les tokens, les composants, Lit et les polices des deux contextes.', 'The tokens, the components, Lit and the fonts of both contexts.')}</p></div><div>${block('bash', 'npm install @agentica-ds/tokens @agentica-ds/components lit\nnpm install @fontsource/atkinson-hyperlegible \\\n  @fontsource/atkinson-hyperlegible-mono \\\n  @fontsource/special-gothic')}</div>`,
    `<div><h3>${t('2. Charger', '2. Load')}</h3>${each(env => `<p>${env.load}</p>`)}</div><div>${each(env => env.loadCode)}</div>`,
    `<div><h3>${t('3. Choisir le contexte et le thème', '3. Choose the context and the theme')}</h3><p>${t('Produit et thème clair par défaut. Un attribut change l’un ou l’autre, et vos composants suivent.', 'Product and light theme by default. One attribute changes either, and your components follow.')} ${ref('117')}</p><div class="typefaces">${typeface('product', 'Produit', 'Product', 'Atkinson Hyperlegible')}${typeface('marketing', 'Marketing', 'Marketing', 'Special Gothic')}</div></div><div>${block('css', CONTEXTS)}${block('html', '<html data-theme="dark">\n<body data-context="marketing">')}<p class="note">${t('Les deux règles vont dans votre feuille de style.', 'Both rules go in your style sheet.')} ${link('foundations/contextes.html', t('Comparer les deux contextes', 'Compare the two contexts'))}</p></div>`,
    `<div><h3>${t('4. Écrire', '4. Write')}</h3><p>${t('Le bouton critique demande une confirmation avant d’agir. Ce comportement est déjà dans le composant.', 'The critical button asks for confirmation before it acts. That behavior is already in the component.')} ${ref('005')}</p><div class="result"><agtc-button variant="primary">${t('Enregistrer', 'Save')}</agtc-button>${critical}</div></div><div>${each(env => `${env.writeCode}<p class="note">${env.note}</p>`)}</div>`,
  ], 'ol')}
  <h3 class="more">${t('Les tokens, en trois formats', 'The tokens, in three formats')}</h3>
  ${table([t('Plateforme', 'Platform'), t('Où le trouver', 'Where to find it'), 'Format'], [28, 40, 32], [
    ['CSS', '@agentica-ds/tokens/css', t('Variables CSS', 'CSS variables')],
    ['JavaScript', '@agentica-ds/tokens/js', t('Exports ES6', 'ES6 exports')],
    ['Tailwind', '@agentica-ds/tokens/tailwind', t('Extension de configuration', 'Configuration extension')],
  ].map(([platform, where, format]) => [`<span class="strong">${platform}</span>`, code(where), `<p>${format}</p>`]))}
</section>
<section>
  <h2>${t('Une seule règle à retenir.', 'One rule to remember.')}</h2>
  <p class="lead">${t('Dans Figma comme dans le code, nommez une intention, jamais une valeur.', 'In Figma as in code, name an intention, never a value.')} ${ref('001')}</p>
  <div class="compare">
    <div><h3>${t('À faire', 'Do')}</h3><p class="marked strong">${icon('check', 20)}${code('semantic/color/text/secondary')}</p><p class="marked strong">${icon('check', 20)}${code('var(--agtc-semantic-color-text-secondary)')}</p></div>
    <div><h3>${t('À éviter', 'Avoid')}</h3><p class="marked strong">${icon('x', 20)}${code('#60646c')}</p></div><!-- audit-ignore: the mistake this example shows -->
  </div>
</section>
${closing(t('Choisissez votre prochain composant.', 'Pick your next component.'), cta('components/index.html', t('Voir les composants', 'See the components')), link('agents/index.html', t('Préparer un agent IA', 'Prepare an AI agent')))}`,
  });

  // ─── Documentation ─────────────────────────────────────────────────────────
  const shelves = [
    { title: t('Comprendre', 'Understand'), text: t('Le pourquoi, la structure et les règles.', 'The why, the structure and the rules.'), pages: [
      ['pourquoi.html', t('Pourquoi Agentica', 'Why Agentica')], ['architecture.html', 'Architecture'], ['qualite.html', t('Qualité', 'Quality')], ['ia.html', t('IA', 'AI')], ['agents/index.html', t('Règles des agents IA', 'AI agent rules')]] },
    { title: 'Designers', text: t('Dessiner avec la librairie Figma.', 'Design with the Figma library.'), pages: [
      ['get-started.html#designers', t('Démarrer dans Figma', 'Get started in Figma')], ['resources.html', t('Librairie Figma', 'Figma library')], [urls.figmaIcons, t('Icônes Lucide pour Figma', 'Lucide icons for Figma')]] },
    { title: t('Développeurs', 'Developers'), text: t('Installer les paquets, suivre les versions.', 'Install the packages, follow the releases.'), pages: [
      ['get-started.html#developers', t('Démarrer avec npm', 'Get started with npm')], [urls.storybook, 'Storybook'], [urls.github, 'GitHub'], ['changelog.html', 'Changelog'], ['ai-brief.html', t('Brief IA', 'AI brief')]] },
    { title: t('Fondations', 'Foundations'), text: t('Les valeurs communes à tous les écrans.', 'The values every screen shares.'), pages: [
      ['foundations/color.html', t('Couleur', 'Color')], ['foundations/spacing.html', t('Espacement', 'Spacing')], ['foundations/typography.html', t('Typographie', 'Typography')], ['foundations/icons.html', t('Icônes', 'Icons')], ['foundations/contextes.html', t('Contextes', 'Contexts')], ['tokens/index.html', t('Explorateur de tokens', 'Token explorer')]] },
    { title: t('Composants', 'Components'), text: t('L’usage, les états et l’accessibilité de chacun.', 'Usage, states and accessibility for each.'), pages: components.map(([file, fr, en]) => [`components/${file}`, t(fr, en)]) },
    { title: t('Décisions', 'Decisions'), text: t('La raison de chaque choix, avec les options écartées.', 'The reason for every choice, with the options rejected.'), pages: [['decisions/index.html', t(`Parcourir les ${DECISIONS} décisions`, `Browse the ${DECISIONS} decisions`)]] },
    { title: t('Contrôles', 'Checks'), text: t('Ce qui est vérifié avant et après la fusion.', 'What is checked before and after the merge.'), pages: [
      ...pipelines.map(p => [`pipelines/${p.id}.html`, t(...p.title)]), ['audit.html', t('Rapport d’accessibilité', 'Accessibility report')], ['continuite.html', t('Continuité sans agent IA', 'Continuity without AI agents')]] },
  ];
  page({
    file: 'documentation.html', title: 'Documentation', pageTitle: 'Documentation — Every rule, component and decision', scripts: ['decisions.js'],
    body: () => {
      const [understand, designers, developers, foundations, parts, , checks] = shelves.map(shelf => shelf.pages.length);
      return `
${drawnOpening('title-above', t('Tout est écrit.', 'It is all written down.'), t(`Les règles, les fondations, les composants, les contrôles et les ${DECISIONS} décisions.`, `The rules, the foundations, the components, the checks and all ${DECISIONS} decisions.`),
    '<agtc-input class="find" id="find" type="search" icon="search" autocomplete="off" label="Search for a page" data-label-fr="Chercher une page" data-label-en="Search for a page"></agtc-input>',
    drawing('stacks', { counts: [DECISIONS, parts, checks, foundations, understand + designers + developers] }))}
<p class="visually-hidden" id="find-status" role="status"></p>
<section id="found" hidden><h2></h2><ul class="lines found" role="list"></ul></section>
<section id="shelves">${shelves.map(shelf => `<div class="shelf"><div><h2>${shelf.title}</h2><p>${shelf.text}</p></div>${list('', shelf.pages.map(([url, label]) => link(url, label)))}</div>`).join('')}</section>
${closing(t('Première visite&nbsp;?', 'First visit?'), cta('get-started.html', t('Démarrer', 'Get started')), link('pourquoi.html', t('Comprendre pourquoi il existe', 'Understand why it exists')))}`;
    },
  });

  // ─── Figma library ─────────────────────────────────────────────────────────
  const variants = [['Primary', 'Enregistrer', 'Save'], ['Secondary', 'Annuler', 'Cancel'], ['Critical', 'Supprimer', 'Delete'], ['Ghost', 'Plus tard', 'Later']];
  page({
    file: 'resources.html', title: 'Figma library', pageTitle: 'Figma library — The same button, designed and coded',
    body: () => `
${drawnOpening('title-below', t('Le même bouton, dessiné et codé.', 'The same button, designed and coded.'), t('La librairie Figma porte les mêmes tokens et les mêmes noms que le code.', 'The Figma library carries the same tokens and the same names as the code.'), `<div class="actions">${cta(urls.figma, t('Dupliquer dans Figma', 'Duplicate in Figma'))}${link('get-started.html#designers', t('Suivre les étapes', 'Follow the steps'))}</div>`, drawing('mirror'))}
<section>
  ${split(t('Un nom, deux outils.', 'One name, two tools.'), t('Choisissez une variante. Le designer et le développeur lisent la même chose.', 'Pick a variant. The designer and the developer read the same thing.'))}
  <div class="framed">${choice('variant', 'Variante du bouton', 'Button variant', variants.map(([v]) => [v.toLowerCase(), v]))}
    ${variants.map(([v, fr, en], i) => `<div class="pair" ${when('variant', v.toLowerCase(), !i)}><div><h3>Figma</h3><p>${code(`Variant=${v}`)}</p></div><agtc-button variant="${v.toLowerCase()}"${v === 'Critical' ? ' confirm-label="Confirm?" data-confirm-fr="Confirmer&nbsp;?" data-confirm-en="Confirm?"' : ''}>${t(fr, en)}</agtc-button><div><h3>Code</h3><p>${code(`variant="${v.toLowerCase()}"`)}</p></div></div>`).join('')}
  </div>
</section>
<section>
  <h2>${t('D’une propriété Figma à un attribut.', 'From a Figma property to an attribute.')}</h2>
  ${table([t('Dans Figma', 'In Figma'), t('Dans le code', 'In the code'), t('Ce que ça règle', 'What it sets')], [32, 32, 36], [
    [code('Variant=Critical'), code('variant="critical"'), t('Le style du bouton, donc son rôle.', 'The button’s style, so its role.')],
    [code('State=Disabled'), code('disabled'), t('Le bouton ne répond plus.', 'The button no longer responds.')],
    [code('State=Loading'), code('loading'), t('L’attente, sans changer la largeur.', 'The wait, without changing the width.')],
    [`${code('State=Hover')}<br>${code('State=Focus')}`, `<p>${t('Rien à écrire', 'Nothing to write')}</p>`, t('Le composant réagit seul au survol et au clavier.', 'The component reacts to hover and keyboard on its own.')],
    [code('semantic/color/action/primary'), code('semantic.color.action.primary'), t('La même intention, en Variable et en token.', 'The same intention, as a Variable and as a token.')],
  ].map(([figma, html, what]) => [`<span class="strong">${figma}</span>`, html, `<p>${what}</p>`]))}
</section>
<section class="aside">
  <div><h2>${t('Ce que vous recevez.', 'What you get.')}</h2><p class="lead">${t('En cas d’écart, le code fait foi et la librairie est corrigée.', 'If they differ, the code wins and the library is corrected.')}</p></div>
  ${list('lines', [
    [t('Les tokens', 'Tokens'), t('en Variables, sur trois niveaux', 'as Variables, on three levels')],
    [t('Les thèmes', 'Themes'), t('clair et sombre', 'light and dark')],
    [t('Les styles de texte', 'Text styles'), t('Atkinson Hyperlegible pour le produit, Special Gothic pour le marketing', 'Atkinson Hyperlegible for the product, Special Gothic for marketing')],
    [t('Les composants', 'Components'), t('leurs variantes et leurs états', 'their variants and states')],
    [t('Les icônes', 'Icons'), link(urls.figmaIcons, t('3&nbsp;449 icônes Lucide, dans un fichier à part', '3,449 Lucide icons, in a separate file'))],
  ].map(([what, how]) => `<span>${what}</span><span>${how}</span>`))}
</section>
<section>${split(t('Libre, avec attribution.', 'Free, with attribution.'), `${t('Le fichier Figma est sous licence CC&nbsp;BY&nbsp;4.0 et le code sous Apache&nbsp;2.0. Vous pouvez les modifier et vous en servir dans un produit commercial.', 'The Figma file is licensed under CC&nbsp;BY&nbsp;4.0 and the code under Apache&nbsp;2.0. You can change them and use them in commercial products.')} ${ref('095')}`)}</section>
${closing(t('Passez du dessin au code.', 'Go from design to code.'), cta('get-started.html#developers', t('Installer les paquets', 'Install the packages')), link('components/index.html', t('Lire les guides', 'Read the guides')))}`,
  });

  // ─── AI agents ─────────────────────────────────────────────────────────────
  const inRepo = file => {
    if (!fs.existsSync(path.join(root, file))) throw new Error(`site/marketing/pages.js: ${file} does not exist in the repository`);
    return file;
  };
  const folder = dir => link(`${urls.github}/tree/main/${inRepo(dir)}`, code(`${dir}/`));
  page({
    file: 'agents/index.html', title: 'AI agents', pageTitle: 'AI agents — The rules they follow',
    body: () => `
${opening(t('Les règles des agents IA.', 'The rules for AI agents.'), t('Ce qu’un agent lit, ce qu’il peut faire et le moment où il doit s’arrêter.', 'What an agent reads, what it may do and when it must stop.'))}
<section>
  <h2>${t('Ce qu’un agent peut faire.', 'What an agent may do.')}</h2>
  <div class="compare">
    <div><h3>${t('Autorisé', 'Allowed')}</h3>${list('marks', [
      t('Lire tous les fichiers du dépôt', 'Read every file in the repository'), t('Générer du code qui respecte les contrats', 'Generate code that follows the contracts'), t('Repérer les écarts de tokens', 'Spot token drift'),
      t('Proposer des corrections', 'Propose fixes'), t('Créer une branche <code>fix/</code> ou <code>docs/</code>', 'Create a <code>fix/</code> or <code>docs/</code> branch'), t('Ouvrir une PR avec sa description complète', 'Open a PR with a full description'),
    ].map(text => `${icon('check', 20)}<span>${text}</span>`))}</div>
    <div><h3>${t('Interdit', 'Forbidden')}</h3>${list('marks', [
      t('Fusionner une PR sans accord humain', 'Merge a PR without human approval'), t('Pousser directement sur <code>main</code>', 'Push directly to <code>main</code>'), t('Modifier <code>tokens/component.json</code> sans accord explicite', 'Change <code>tokens/component.json</code> without explicit approval'),
      t('Inventer une variante ou un token', 'Invent a variant or a token'), t('Écrire une valeur en dur', 'Hard-code a value'), t('Ignorer une règle d’accessibilité', 'Ignore an accessibility rule'),
    ].map(text => `${icon('x', 20)}<span>${text}</span>`))}</div>
  </div>
</section>
<section>${split(t('Le moment où il s’arrête.', 'When it stops.'), `${t('Dès qu’un token sémantique ou un token de composant doit changer, l’agent remet la décision à une personne. Il ne peut pas approuver son propre changement.', 'As soon as a semantic or component token must change, the agent hands the decision to a person. It cannot approve its own change.')} ${ref('004')}`)}</section>
<section class="aside">
  <div><h2>${t('Huit fichiers à lire, dans l’ordre.', 'Eight files to read, in order.')}</h2><p class="lead">${t('Avant toute action dans le dépôt.', 'Before any action in the repository.')}</p></div>
  ${list('lines reading', [
    ['AGENTS.md', t('Le point d’entrée', 'The entry point')], ['DESIGN.md', t('Le contrat de marque', 'The brand contract')],
    ['governance/rules/foundation.md', t('Les quatre règles non négociables', 'The four non-negotiable rules')], ['governance/rules/project-overview.md', t('Le contexte du projet', 'The project context')],
    ['governance/rules/tokens-system.md', t('Les règles des tokens', 'The token rules')], ['governance/rules/development.md', t('Les règles de développement', 'The development rules')],
    ['guidelines/components/button.md', t('Le contrat du composant concerné', 'The contract of the component at hand')], ['governance/instructions/session-spec.md', t('L’aide-mémoire de la session', 'The session quick reference')],
  ].map(([file, what]) => `${link(`${urls.github}/blob/main/${inRepo(file)}`, code(file))}<span>${what}</span>`), 'ol')}
</section>
<section>
  <h2>${t('Selon votre outil.', 'Depending on your tool.')}</h2>
  <p class="lead">${t('Codex, Copilot et Gemini sont en bêta&nbsp;: leurs adaptations n’ont pas encore servi dans une vraie session. Si un rappel ne se déclenche pas, signalez-le.', 'Codex, Copilot and Gemini are in beta: their adaptations have not yet been used in a real session. If a reminder does not fire, report it.')} ${link(`${urls.github}/issues`, t('Ouvrir une issue', 'Open an issue'))}</p>
  ${table([t('Outil', 'Tool'), t('Lit AGENTS.md', 'Reads AGENTS.md'), t('Compétences', 'Skills'), t('Rappels automatiques', 'Automatic reminders')], [22, 26, 26, 26], [
    ['Claude Code', t('Oui, par <code>CLAUDE.md</code>', 'Yes, through <code>CLAUDE.md</code>'), folder('.claude/skills'), t('Oui', 'Yes')],
    ['Codex CLI', t('Oui', 'Yes'), folder('.agents/skills'), t('Non', 'No')],
    ['GitHub Copilot', t('Oui', 'Yes'), folder('.agents/skills'), t('Non', 'No')],
    ['Gemini CLI', t('Oui, par <code>GEMINI.md</code>', 'Yes, through <code>GEMINI.md</code>'), t('Pas encore', 'Not yet'), t('Décisions et patterns UX', 'Decisions and UX patterns')],
  ].map(([tool, reads, skills, reminders]) => [`<h3>${tool}</h3>`, `<p>${reads}</p>`, `<p>${skills}</p>`, `<p>${reminders}</p>`]))}
</section>
${closing(t('Commencez par le point d’entrée.', 'Start with the entry point.'), cta(`${urls.github}/blob/main/AGENTS.md`, t('Ouvrir AGENTS.md', 'Open AGENTS.md')), link(urls.github, t('Contribuer sur GitHub', 'Contribute on GitHub')))}`,
  });

  // ─── Files for the browser ─────────────────────────────────────────────────
  // drawings.js also runs in Node: here it becomes a constant of its script.
  const constant = (key, file) => `const ${key} = (module => {\n${here(file)}\nreturn module.exports;\n})({});\n`;
  // The live preview of Architecture: the component tokens that read the primary action, read again inside it.
  const css = here('marketing.css') + `.trial{${readers.map(token => `--agtc-component-${token}:var(--agtc-semantic-color-action-primary)`).join(';')}}\n`;
  write(path.join(dist, 'marketing.css'), css);
  write(path.join(dist, 'drawings.js'), `(() => {\n${constant('createDrawings', 'drawings.js')}const drawings = createDrawings(${JSON.stringify(usedIcons)});
// A phone has its own framing. A drawing is written shortly before it comes into view (governance/rules/performance.md).
const phone = window.matchMedia('(max-width:600px)');
const draw = figure => { figure.innerHTML = drawings[figure.dataset.drawing](phone.matches, (figure.dataset.counts || '').split(',').map(Number)); };
const figures = document.querySelectorAll('[data-drawing]');
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  observer.unobserve(entry.target);
  draw(entry.target);
}), { rootMargin: '600px' });
figures.forEach(figure => observer.observe(figure));
phone.addEventListener('change', () => figures.forEach(figure => figure.firstChild && draw(figure)));
})();\n`);
  write(path.join(dist, 'marketing.js'), here('marketing.js'));
}

module.exports = { buildMarketing, PAGES, SOURCES };
