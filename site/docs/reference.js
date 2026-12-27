// The pages people consult now and then: continuity, changelog, AI brief, privacy and the accessibility report.
const createBrief = require('./brief.js');

// A page stays under 150 KB (governance/rules/performance.md): older versions go to a second page.
const CHANGELOG_LIMIT = 110000;

module.exports = function buildReference(site) {
  const { h, blocks, dist, write, esc, changelog, manualChecks, urls } = site;
  const { t, link, ref, code, number, day, list } = h;
  const { page, lead, section, grid, pairs, more, next, onGitHub } = blocks;

  // ─── Working without AI agents ─────────────────────────────────────────────
  const script = file => onGitHub(`scripts/continuity/${file}.sh`, 'Le script', 'The script');
  const WORK = [t('Travail', 'Work'), t('Sans agent IA', 'Without an AI agent'), t('Pour aider', 'To help')];
  page({
    file: 'continuite.html', title: 'Continuity', pageTitle: 'Continuity without AI agents — Agentica',
    contents: [['#equipe-systeme', t('L’équipe du système', 'The system team')], ['#equipes-produit', t('Les équipes produit', 'Product teams')], ['#commandes', t('Les commandes', 'The commands')]],
    body: () => `<h1>${t('Travailler sans agent IA', 'Working without AI agents')}</h1>
${lead('Agentica n’a pas besoin d’un agent IA pour fonctionner. Tokens, contrats et règles sont des fichiers dans Git&nbsp;: une personne lance les mêmes commandes et suit les mêmes règles.', 'Agentica does not need an AI agent to work. Tokens, contracts and rules are files in Git: a person runs the same commands and follows the same rules.', '004')}
${section(t('L’équipe du système', 'The system team'), grid(WORK, [
    [t('Lancer les outils', 'Run the tools'), t('Rien ne change&nbsp;: ce sont les mêmes commandes.', 'Nothing changes: the commands are the same.'), script('1-1-existing-tools')],
    [t('Contrôler avant un commit', 'Check before a commit'), t(`Le script pose chaque question et attend la réponse. ${link('pipelines/ux-patterns.html', 'Les patterns UX')} et ${link('pipelines/adr-triggers.html', 'les décisions à écrire')} restent un jugement humain.`, `The script asks each question and waits for the answer. ${link('pipelines/ux-patterns.html', 'UX patterns')} and ${link('pipelines/adr-triggers.html', 'decisions to write')} remain a human judgment.`), script('1-2-manual-quality-gate')],
    [t('Tenir Figma à jour', 'Keep Figma up to date'), t('On lit le code du composant avant de toucher à Figma, on relie chaque valeur à une variable à la main, et on ne supprime rien. Les grands chantiers attendent.', 'Read the component’s code before touching Figma, link each value to a variable by hand, and delete nothing. Large projects wait.'), script('1-3-figma-checklist')],
    [t('Écrire les décisions et suivre le projet', 'Write decisions and track the project'), t(`Rien ne change&nbsp;: c’est déjà un travail humain. ${ref('069')}`, `Nothing changes: it is already human work. ${ref('069')}`), script('1-4-adr-log-reminder')],
  ], [28, 54, 18], [1]), { id: 'equipe-systeme' })}
${section(t('Les équipes produit', 'Product teams'), grid(WORK, [
    [t('Installer Agentica', 'Install Agentica'), t(`Rien ne change&nbsp;: ${link('get-started.html', 'l’installation')} se fait avec npm.`, `Nothing changes: ${link('get-started.html', 'installation')} is done with npm.`), script('2-1-product-installation')],
    [t('Vérifier son produit', 'Check a product'), t('Le script cherche les valeurs écrites en dur. Pour l’accessibilité&nbsp;: WebAIM Contrast Checker et l’extension axe DevTools.', 'The script looks for hard-coded values. For accessibility: WebAIM Contrast Checker and the axe DevTools extension.'), script('2-2-product-checklist')],
    [t('Tenir un délai serré', 'Meet a tight deadline'), t('Une valeur en dur reste interdite. Si le délai ne tient pas, on en parle, on ne contourne pas.', 'A hard-coded value is still forbidden. If the deadline does not hold, talk about it, do not work around it.'), script('2-3-anti-bypass')],
    [t('Lever un doute', 'Settle a doubt'), t('La question va au Design System Lead ou au Principal Designer.', 'The question goes to the Design System Lead or the Principal Designer.'), script('2-4-escalation-contact')],
  ], [28, 54, 18], [1]), { id: 'equipes-produit' })}
${section(t('Les commandes', 'The commands'), grid([t('Tâche', 'Task'), t('Commande', 'Command')], [
    [t('Compiler les tokens', 'Compile the tokens'), 'npm run tokens'],
    [t('Reconstruire le site', 'Rebuild the site'), 'node site/build.js'],
    [t('Vérifier les tokens', 'Check the tokens'), 'node scripts/audit-tokens.js --ci'],
    [t('Vérifier l’accessibilité', 'Check accessibility'), 'npm run axe'],
    [t('Lancer les tests', 'Run the tests'), 'npx playwright test --project=chromium'],
    [t('Vérifier un produit', 'Check a product'), 'bash scripts/continuity/2-2-product-checklist.sh <project-path>'],
  ].map(([task, command]) => [task, code(command)]), [40, 60]), { id: 'commandes' })}
<div class="ending">${next('get-started.html', 'Démarrer', 'Get started')}<p>${onGitHub('How-to-without-agents.md', 'Le plan complet, sur GitHub', 'The full plan, on GitHub')}</p></div>`,
  });

  // ─── Changelog ─────────────────────────────────────────────────────────────
  const [latest] = changelog.filter(version => version.date);
  const version = item => {
    const changes = n => t(`${n} changement${n > 1 ? 's' : ''}`, `${n} change${n > 1 ? 's' : ''}`);
    const about = item.date ? `${day(item.date)}${item.badge ? `. ${t(item.badge.fr, item.badge.en)}` : ''}` : t(`Depuis la version ${latest.ver.slice(1)}`, `Since version ${latest.ver.slice(1)}`);
    return section(item.date ? item.ver : t('Prochaine version', 'Next version'), item.sections.map(group =>
      more(`${t(group.fr, group.en)} <small><span class="visually-hidden">, </span>${changes(group.items.length)}</small>`, `<ul>${group.items.map(entry => `<li>${t(entry.fr, entry.en)}</li>`).join('')}</ul>`)).join(''), { id: item.id, text: about });
  };
  const versions = changelog.map(item => ({ item, html: version(item) }));
  let weight = 0;
  const split = versions.findIndex(({ html }) => (weight += Buffer.byteLength(html)) > CHANGELOG_LIMIT);
  const parts = split > 0 ? [versions.slice(0, split), versions.slice(split)] : [versions];
  const FILES = ['changelog.html', 'changelog-archive.html'];
  parts.forEach((part, i) => {
    const file = FILES[i];
    page({
      file, title: i ? 'Changelog, first versions' : 'Changelog', scripts: ['docs.js'],
      contents: parts.flatMap((other, j) => other.map(({ item }) => [`${j === i ? '' : FILES[j]}#${item.id}`, item.date ? item.ver : t('Prochaine version', 'Next version')])),
      body: () => `<h1>${i ? t('Changelog, premières versions', 'Changelog, first versions') : 'Changelog'}</h1>
${i ? '' : lead('Ce qui a changé dans Agentica, version par version. Ouvrez un sujet pour lire ses changements.', 'What changed in Agentica, version by version. Open a topic to read its changes.')}
${part.map(({ html }) => html).join('\n')}
<div class="ending">${i ? next(FILES[0], 'Les versions récentes', 'Recent versions') : parts[1] ? next(FILES[1], 'Les premières versions', 'The first versions') : ''}<p>${link(`${urls.github}/issues`, t('Proposer un changement, sur GitHub', 'Propose a change, on GitHub'))}</p></div>`,
    });
  });

  // ─── AI brief ──────────────────────────────────────────────────────────────
  const brief = createBrief({ ...site, componentTexts: require('./components-data.js')(h) });
  write(`${dist}/context.md`, brief);
  page({
    file: 'ai-brief.html', title: 'AI Brief', pageTitle: 'Agentica AI Brief — Structured context for AI agents', scripts: ['docs.js'],
    contents: [['#usage', t('L’utiliser', 'Use it')], ['#examples', t('Ce qu’il permet', 'What it allows')], ['#brief', t('Le texte', 'The text')]],
    body: () => `<h1>${t('Brief pour votre IA', 'Brief for your AI')}</h1>
${lead('Un seul texte donne à votre assistant IA les règles, les composants et les décisions d’Agentica.', 'A single text gives your AI assistant the rules, components and decisions of Agentica.')}
<div class="actions"><agtc-button variant="primary" id="copy-brief-btn">${t('Copier le brief', 'Copy the brief')}</agtc-button>${link('context.md', t('Télécharger le fichier', 'Download the file')).replace('<a ', '<a download="agentica-context.md" ')}</div>
<p class="copied" role="status"></p>
${section(t('L’utiliser', 'Use it'), list('in-order', [
    [['Copiez le brief', 'Copy the brief'], ['Le texte entier est dans votre presse-papiers.', 'The whole text is in your clipboard.']],
    [['Collez-le dans votre assistant', 'Paste it into your assistant'], ['Claude, Copilot, ChatGPT, Gemini&nbsp;: c’est votre premier message.', 'Claude, Copilot, ChatGPT, Gemini: it is your first message.']],
    [['Posez vos questions', 'Ask your questions'], ['Demandez-lui de citer le token ou la décision, puis vérifiez.', 'Ask it to cite the token or the decision, then check.']],
  ].map(([title, text]) => `<div><h3>${t(...title)}</h3><p>${t(...text)}</p></div>`), 'ol'), { id: 'usage' })}
${section(t('Ce qu’il permet', 'What it allows'), grid([t('Question', 'Question'), t('Réponse attendue', 'Expected answer')], [
    [t('Quel token pour le fond d’un bouton primaire&nbsp;?', 'Which token for the background of a primary button?'), `${code('--agtc-component-button-primary-background')}`],
    [t('Puis-je changer ce token&nbsp;?', 'Can I change this token?'), t(`Pas seul. Un token de composant est un contrat&nbsp;: le Principal Designer doit approuver. ${ref('004')}`, `Not alone. A component token is a contract: the Principal Designer must approve. ${ref('004')}`)],
    [t('Quel bouton pour supprimer un compte&nbsp;?', 'Which button to delete an account?'), t(`La variante critique, avec une confirmation. ${ref('005')}`, `The critical variant, with a confirmation. ${ref('005')}`)],
    [t('Pourquoi un lien visité garde-t-il sa couleur dans le menu&nbsp;?', 'Why does a visited link keep its color in the menu?'), t(`Un menu n’est pas une liste de lectures. ${ref('047')}`, `A menu is not a reading list. ${ref('047')}`)],
  ], [44, 56]), { id: 'examples' })}
${section(t('Le texte', 'The text'), `<pre class="brief" id="brief-pre" tabindex="0" role="region" aria-labelledby="brief-name" lang="en">${esc(brief)}</pre>${h.name('brief-name', 'Texte du brief', 'Text of the brief')}`, { id: 'brief', text: t('Il est en anglais, et il est refait à partir des fichiers du système à chaque construction du site.', 'It is rebuilt from the files of the system each time the site is built.') })}
<div class="ending">${next('agents/index.html', 'Agents IA', 'AI agents')}</div>`,
  });

  // ─── Privacy ───────────────────────────────────────────────────────────────
  const consent = (value, fr, en) => `<agtc-button variant="secondary" data-consent="${value}">${t(fr, en)}</agtc-button>`;
  const status = (value, fr, en) => `<p data-consent-status="${value}" hidden>${t(fr, en)}</p>`;
  const plain = items => `<ul>${items.map(item => `<li>${t(...item)}</li>`).join('')}</ul>`;
  page({
    file: 'privacy.html', title: 'Privacy', pageTitle: 'Privacy and audience measurement — Agentica',
    contents: [['#choice', t('Votre choix', 'Your choice')], ['#measured', t('Ce qui est mesuré', 'What is measured')], ['#google', t('Qui traite ces données', 'Who processes this data')], ['#always', t('Sans votre accord', 'Without your consent')], ['#contact', 'Contact']],
    body: () => `<h1>${t('Confidentialité', 'Privacy')}</h1>
${lead('Ce site fonctionne sans compte et sans publicité. Il ne mesure rien tant que vous ne l’acceptez pas.', 'This site works without an account and without advertising. It measures nothing unless you accept.')}
${section(t('Votre choix', 'Your choice'), `<div data-consent-control hidden><div role="status">${status('none', 'Vous n’avez pas encore répondu&nbsp;: rien n’est mesuré.', 'You have not answered yet: nothing is measured.')}${status('granted', 'Vous avez <strong>accepté</strong> la mesure d’audience.', 'You <strong>accepted</strong> audience measurement.')}${status('denied', 'La mesure d’audience est <strong>refusée</strong>&nbsp;: rien n’est mesuré.', 'Audience measurement is <strong>declined</strong>: nothing is measured.')}</div>
<div class="consent-actions">${consent('denied', 'Refuser', 'Decline')}${consent('granted', 'Accepter', 'Accept')}</div></div>
<noscript><p>${t('Sans JavaScript, rien n’est mesuré.', 'Without JavaScript, nothing is measured.')}</p></noscript>
<p>${t('Vous pouvez changer d’avis ici à tout moment. Un refus efface les témoins de Google Analytics de votre navigateur. Si votre navigateur envoie le signal Global Privacy Control, nous le traitons comme un refus.', 'You can change your mind here at any time. Declining deletes the Google Analytics cookies from your browser. If your browser sends the Global Privacy Control signal, we treat it as a refusal.')}</p>`, { id: 'choice' })}
${section(t('Ce qui est mesuré si vous acceptez', 'What is measured if you accept'), `${plain([
    ['Les pages vues, le défilement, la durée de la visite et le site d’où vous venez', 'Pages viewed, scrolling, visit duration and the site you came from'],
    ['Le type d’appareil, le navigateur, sa langue et une position approximative (pays, région, ville)', 'Device type, browser, its language and an approximate location (country, region, city)'],
    ['La copie d’un exemple de code ou du brief IA, jamais le contenu de votre presse-papiers', 'Copying a code example or the AI brief, never the content of your clipboard'],
    ['Les recherches de tokens, si elles ressemblent à un nom de token, et le nombre de résultats', 'Token searches, when they look like a token name, and the number of results'],
    ['Les clics vers d’autres sites, Storybook ou le courriel de contact', 'Clicks to other sites, Storybook or the contact email'],
    ['La langue et le thème du site que vous utilisez, et leur changement', 'The site language and theme you use, and switching them'],
  ])}<p>${t('Ces données servent uniquement à améliorer le site et sa documentation. Les fonctions publicitaires de Google restent désactivées.', 'This data is only used to improve the site and its documentation. Google’s advertising features stay off.')}</p>`, { id: 'measured' })}
${section(t('Qui traite ces données', 'Who processes this data'), `<p>${t('Google Analytics, chargé par Google Tag Manager. Google peut traiter ces données hors du Québec et du Canada. Les témoins <code>_ga</code> distinguent un navigateur d’un autre&nbsp;; ils ne contiennent ni votre nom ni votre courriel. Les données liées à un navigateur sont conservées 14&nbsp;mois au maximum.', 'Google Analytics, loaded by Google Tag Manager. Google may process this data outside Quebec and Canada. The <code>_ga</code> cookies tell one browser from another; they hold neither your name nor your email. Data tied to a browser is kept for 14&nbsp;months at most.')} ${link('https://policies.google.com/privacy', t('Règles de confidentialité de Google', 'Google privacy policy'))}</p>`, { id: 'google' })}
${section(t('Ce qui existe sans votre accord', 'What exists without your consent'), plain([
    ['Votre navigateur garde vos préférences de thème et de langue, et votre réponse sur la mesure d’audience. Ces informations ne quittent pas votre appareil.', 'Your browser stores your theme and language preferences, and your answer about audience measurement. This information does not leave your device.'],
    ['Le site est hébergé par GitHub Pages et ses polices viennent de Google Fonts&nbsp;: comme tout serveur, ils reçoivent votre adresse IP.', 'The site is hosted by GitHub Pages and its fonts come from Google Fonts: like any server, they receive your IP address.'],
  ]), { id: 'always' })}
${section('Contact', `<p>${t('Responsable des renseignements personnels&nbsp;: Guilherme Negreiros,', 'Person in charge of personal information: Guilherme Negreiros,')} <a href="mailto:guilherme@gnegreiros.com">guilherme@gnegreiros.com</a>. ${t('Écrivez-lui pour toute question, ou pour consulter ou faire effacer vos données.', 'Write with any question, or to access or delete your data.')}</p>`, { id: 'contact' })}`,
  });

  // ─── Accessibility report ──────────────────────────────────────────────────
  // Written last: the audit reads every other page. date: the last commit that touched a source of the site.
  return function audit(r, date) {
    const found = r.allViolations, n = r.totalViolations;
    const toronto = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date).map(part => [part.type, part.value]));
    const moment = `${day(`${toronto.year}-${toronto.month}-${toronto.day}`)}${t(`, ${toronto.hour}&nbsp;h&nbsp;${toronto.minute}, heure de Montréal`, `, ${toronto.hour}:${toronto.minute}, Montreal time`)}`;
    const message = text => esc(text).replaceAll('"', '&quot;');
    const ratio = value => t(`${String(value.toFixed(2)).replace('.', ',')}&nbsp;pour&nbsp;1`, `${value.toFixed(2)}&nbsp;to&nbsp;1`);
    // No letters for a border, nor for a disabled text, which no reader has to read here.
    const swatch = c => c.text.startsWith('border.') || !c.required ? `<span aria-hidden="true" style="background:${c.bg};outline:2px solid ${c.fg}"></span>` : `<span aria-hidden="true" style="color:${c.fg};background:${c.bg}">Aa</span>`;
    const sample = c => `<span class="sample-pair">${swatch(c)}${c.pass ? ratio(c.ratio) : `<strong>${ratio(c.ratio)}, ${t('insuffisant', 'too low')}</strong>`}</span>`;
    const pairsOf = theme => r.contrastResults.filter(c => c.theme === theme), dark = pairsOf('dark');
    const defects = items => grid([t('Page', 'Page'), t('Critère', 'Criterion'), t('Défaut', 'Defect')], items.map(item => [code(item.file), item.criterion, `<span lang="en">${message(item.msg)}</span>`]), [30, 14, 56]);
    page({
      file: 'audit.html', title: 'Audit WCAG', pageTitle: 'Audit WCAG 2.2',
      contents: [['#result', t('Résultat', 'Result')], ['#contrast', t('Contrastes', 'Contrast')], ['#people', t('À vérifier par une personne', 'To check by a person')]],
      body: () => `<h1>${t('Rapport d’accessibilité', 'Accessibility report')}</h1>
${n ? lead(`L’analyse automatique trouve ${n}&nbsp;défaut${n > 1 ? 's' : ''} dans les ${r.pageCount}&nbsp;pages de ce site.`, `The automatic analysis finds ${n} defect${n > 1 ? 's' : ''} in the ${r.pageCount} pages of this site.`)
    : lead(`L’analyse automatique ne trouve aucun défaut dans les ${r.pageCount}&nbsp;pages de ce site.`, `The automatic analysis finds no defect in the ${r.pageCount} pages of this site.`)}
${section(t('Résultat', 'Result'), `${pairs([
    [t('Norme', 'Standard'), 'WCAG 2.2, AA'],
    [t('Vérifications réussies', 'Checks passed'), number(r.totalPassed)],
    [t('Défauts', 'Defects'), String(n)],
    [t('Avertissements', 'Warnings'), String(r.totalWarnings)],
    [t('Date', 'Date'), moment],
  ], 'brief-facts')}${found.length || r.allWarnings.length ? defects([...found, ...r.allWarnings]) : ''}`, { id: 'result', text: t(`Un script lit le code de chaque page&nbsp;: structure, titres, noms, tailles. ${link('pipelines/axe-core.html', 'axe-core')} ouvre ensuite chaque page dans un navigateur, en clair et en sombre.`, `A script reads the code of each page: structure, titles, names, sizes. ${link('pipelines/axe-core.html', 'axe-core')} then opens each page in a browser, in light and in dark.`) })}
${section(t('Contrastes', 'Contrast'), grid([t('Couleurs', 'Colors'), t('Clair', 'Light'), t('Sombre', 'Dark'), 'Minimum'], pairsOf('light').map((c, i) => [t(c.labelFr, c.labelEn), sample(c), sample(dark[i]), c.required ? t(`${String(c.required).replace('.', ',')}&nbsp;pour&nbsp;1`, `${c.required}&nbsp;to&nbsp;1`) : t('Aucun&nbsp;: la norme l’exempte', 'None: the standard exempts it')]), [34, 22, 22, 22]), { id: 'contrast', text: t(`Les couleurs sont lues dans les tokens. ${ref('050')}`, `The colors are read from the tokens. ${ref('050')}`) })}
${section(t('À vérifier par une personne', 'To check by a person'), grid([t('Critère', 'Criterion'), t('Ce qu’il faut essayer', 'What to try')], manualChecks.map(check => [`<strong>${check.criterion}</strong> ${t(check.titleFr, check.titleEn)}`, t(check.descFr, check.descEn)]), [40, 60]), { id: 'people', text: t('Un script ne voit pas tout. Ces critères demandent un clavier, un lecteur d’écran et du jugement.', 'A script does not see everything. These criteria need a keyboard, a screen reader and judgment.') })}
<div class="ending">${next('qualite.html', 'Qualité', 'Quality')}<p>${link('pipelines/index.html', t('Tous les contrôles', 'All the checks'))}</p></div>`,
    });
  };
};
