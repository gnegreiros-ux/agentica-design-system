// The checks, in the order the quality gate runs them. Their rules are in .claude/skills/pipelines/<id>.md:
// change the rule there first, then its summary here. Every text is [French, English].
//   when     commit: before each commit · merge: before each merge · planned: not running yet
//   github   true when a required check of the main branch runs it again on each pull request
//   checks   [what is checked, what is expected, the decision behind it]
//   triggers [the files that change, what happens]
const ALL = ['Tous les fichiers', 'Every file'];

module.exports = [
  {
    id: 'quality-gate', when: 'gate', decision: '029',
    title: ['Orchestrateur qualité', 'Quality orchestrator'],
    lead: ['Il lance les contrôles dans l’ordre, réunit leurs résultats dans un seul rapport, puis attend l’accord d’une personne.', 'It runs the checks in order, gathers their results in one report, then waits for a person’s approval.'],
    steps: [
      [['Lire les fichiers modifiés', 'Read the changed files'], ['La liste vient de Git.', 'The list comes from Git.']],
      [['Choisir les contrôles', 'Choose the checks'], ['Chaque contrôle dit quels fichiers le concernent.', 'Each check says which files concern it.']],
      [['Les exécuter dans l’ordre', 'Run them in order'], ['Tokens, langue, accessibilité, patterns UX, décisions, documentation.', 'Tokens, language, accessibility, UX patterns, decisions, documentation.']],
      [['Présenter un seul rapport', 'Present one report'], ['Il nomme ce qui passe, ce qui échoue et ce qui demande une décision.', 'It names what passes, what fails and what needs a decision.']],
      [['Attendre l’accord d’une personne', 'Wait for a person’s approval'], ['Sans accord explicite, rien n’est enregistré.', 'Without explicit approval, nothing is saved.'], '027'],
      [['Créer le commit', 'Create the commit'], ['Le site est reconstruit ensuite, dans son propre commit.', 'The site is rebuilt afterwards, in its own commit.']],
    ],
  },
  {
    id: 'tokens-audit', when: 'commit', github: true, decision: '012',
    title: ['Cohérence des tokens', 'Token consistency'],
    lead: ['Aucune valeur écrite en dur, aucune référence vers un token qui n’existe pas.', 'No hard-coded value, no reference to a token that does not exist.'],
    checks: [
      [['Valeurs en dur', 'Hard-coded values'], ['Aucune couleur ni police écrite à la main dans un composant ou dans le site.', 'No color or typeface written by hand in a component or in the site.']],
      [['Trois niveaux', 'Three levels'], ['Un composant ne lit jamais une primitive directement.', 'A component never reads a primitive directly.'], '098'],
      [['Références', 'References'], ['Chaque token cité existe.', 'Every token cited exists.'], '120'],
      [['Couleurs', 'Colors'], ['Chaque couleur est un palier exact de Radix.', 'Every color is an exact Radix step.'], '114'],
      [['Échelles fermées', 'Closed scales'], ['Espacements, rayons et largeurs restent dans leur liste.', 'Spacing, radii and widths stay on their list.'], '120'],
      [['Tailles de texte', 'Text sizes'], ['Elles suivent l’échelle Minor Third.', 'They follow the Minor Third scale.'], '023'],
      [['Tokens inutilisés', 'Unused tokens'], ['Ils sont signalés, sans bloquer.', 'They are reported, without blocking.']],
    ],
    triggers: [
      [['tokens/primitives.json', 'tokens/semantic.json'], ['Vérification complète', 'Full check']],
      [['tokens/component.json'], ['Vérification complète, et accord du Principal Designer', 'Full check, and the Principal Designer’s approval']],
      [['components/', 'site/'], ['Recherche des valeurs en dur', 'Search for hard-coded values']],
    ],
    command: 'node scripts/audit-tokens.js --ci',
  },
  {
    id: 'language-audit', when: 'commit', github: true, decision: '071',
    title: ['Langue du dépôt', 'Repository language'],
    lead: ['Le code, les règles et les nouvelles décisions sont en anglais. Les pages de ce site existent dans les deux langues.', 'Code, rules and new decisions are in English. The pages of this site exist in both languages.'],
    checks: [
      [['Texte français', 'French text'], ['Aucun mot français hors des fichiers bilingues du site.', 'No French word outside the bilingual files of the site.'], '071'],
      [['Noms de fichiers', 'File names'], ['Ils sont en anglais.', 'They are in English.'], '075'],
      [['Pages affichées en anglais', 'Pages shown in English'], ['Plus aucun mot français à l’écran.', 'No French word left on the screen.']],
    ],
    triggers: [
      [ALL, ['Recherche de français', 'Search for French']],
      [['site/'], ['Lecture de chaque page en anglais', 'Every page read in English']],
    ],
    command: 'npm run lang-audit',
  },
  {
    id: 'wcag', when: 'commit', decision: '050',
    title: ['Conformité WCAG 2.2', 'WCAG 2.2 compliance'],
    lead: ['Une personne ou un agent vérifie ce qu’un outil automatique ne voit pas toujours.', 'A person or an agent checks what an automatic tool does not always see.'],
    checks: [
      [['Contraste du texte', 'Text contrast'], ['4,5 pour 1 au moins, 3 pour 1 pour les grands textes. Critère 1.4.3.', 'At least 4.5 to 1, and 3 to 1 for large text. Criterion 1.4.3.']],
      [['Contraste des icônes et des bordures', 'Contrast of icons and borders'], ['3 pour 1 au moins. Critère 1.4.11.', 'At least 3 to 1. Criterion 1.4.11.']],
      [['Espacement du texte', 'Text spacing'], ['Rien ne se perd quand l’espacement augmente. Critère 1.4.12.', 'Nothing is lost when spacing increases. Criterion 1.4.12.']],
      [['Focus visible', 'Visible focus'], ['Un contour sur chaque élément interactif, jamais caché par l’en-tête. Critères 2.4.7 et 2.4.11.', 'An outline on every interactive element, never hidden by the header. Criteria 2.4.7 and 2.4.11.']],
      [['Nom des boutons', 'Button names'], ['Le nom lu à voix haute contient le texte affiché. Critère 2.5.3.', 'The name read aloud contains the text shown. Criterion 2.5.3.']],
      [['Taille des cibles', 'Target size'], ['24&nbsp;px de côté au moins. Critère 2.5.8.', 'At least 24&nbsp;px on each side. Criterion 2.5.8.']],
      [['Animations', 'Animations'], ['Elles s’arrêtent quand la personne demande moins de mouvement.', 'They stop when the person asks for less motion.']],
      [['Lecteur d’écran', 'Screen reader'], ['Quand la structure d’un composant change, une personne écoute le résultat.', 'When the structure of a component changes, a person listens to the result.']],
    ],
    triggers: [
      [['tokens/'], ['Contrastes, si une couleur change', 'Contrasts, if a color changes']],
      [['components/'], ['Structure, focus et rôles', 'Structure, focus and roles']],
      [['site/'], ['Focus et taille des cibles', 'Focus and target size']],
    ],
  },
  {
    id: 'ux-patterns', when: 'commit', decision: '036',
    title: ['Revue des patterns UX', 'UX pattern review'],
    lead: ['Avant de publier un composant, on étudie les pratiques reconnues, et une personne choisit lesquelles suivre.', 'Before publishing a component, we study recognized practices, and a person chooses which ones to follow.'],
    checks: [
      [['Sources', 'Sources'], ['Chaque pratique est présentée avec un lien vers sa source.', 'Each practice is presented with a link to its source.'], '036'],
      [['États et erreurs', 'States and errors'], ['Tous les états sont couverts, et le moment de la validation est décidé.', 'Every state is covered, and the moment of validation is decided.']],
      [['Pratiques trompeuses', 'Deceptive practices'], ['Aucune.', 'None.']],
      [['Autres systèmes de design', 'Other design systems'], ['Les noms et les propriétés sont comparés avant d’être fixés.', 'Names and properties are compared before being set.'], '108'],
      [['Trace', 'Record'], ['La décision est écrite dans le guide, le code, Storybook, le site et la décision du composant.', 'The decision is written in the guide, the code, Storybook, the site and the component’s decision.']],
    ],
    triggers: [
      [['Nouveau composant', 'New component'], ['Revue complète', 'Full review']],
      [['Nouvelle variante, nouvel état', 'New variant, new state'], ['Revue complète', 'Full review']],
      [['Validation ou message d’erreur', 'Validation or error message'], ['Revue de ce point', 'Review of this point']],
      [['Correction sans effet sur l’usage', 'Fix with no effect on use'], ['Aucune revue', 'No review']],
    ],
  },
  {
    id: 'adr-conformity', when: 'commit', decision: '004',
    title: ['Conformité aux décisions', 'Compliance with decisions'],
    lead: ['Chaque changement respecte les décisions en vigueur. Sinon, il s’arrête et une personne tranche.', 'Every change follows the decisions in force. Otherwise it stops and a person decides.'],
    checks: [
      [['Niveaux de tokens', 'Token levels'], ['Primitive, intention, composant, dans cet ordre.', 'Primitive, intention, component, in this order.'], '001'],
      [['Accord humain', 'Human approval'], ['Aucune fusion sans l’accord d’une personne.', 'No merge without a person’s approval.'], '004'],
      [['Grille de 4&nbsp;px', '4&nbsp;px grid'], ['Chaque espacement en est un multiple.', 'Every spacing is a multiple of it.'], '020'],
      [['Polices', 'Typefaces'], ['Elles viennent d’un token, jamais d’un nom écrit à la main.', 'They come from a token, never from a name written by hand.'], '021'],
      [['Versions', 'Versions'], ['Rien de public ne disparaît sans préavis de 90&nbsp;jours.', 'Nothing public disappears without 90&nbsp;days’ notice.'], '110'],
      [['Clair et sombre', 'Light and dark'], ['Une page fonctionne dans les deux thèmes.', 'A page works in both themes.'], '119'],
    ],
    triggers: [
      [ALL, ['Comparaison avec les décisions en vigueur', 'Comparison with the decisions in force']],
      [['tokens/component.json'], ['Accord du Principal Designer', 'The Principal Designer’s approval']],
    ],
  },
  {
    id: 'adr-triggers', when: 'commit', decision: '029',
    title: ['Décisions à écrire', 'Decisions to write'],
    lead: ['Un changement qui crée une nouvelle décision ne passe pas tant qu’elle n’est pas écrite.', 'A change that creates a new decision does not pass until that decision is written.'],
    note: ['Deux «&nbsp;oui&nbsp;» suffisent&nbsp;: il faut écrire une décision.', 'Two “yes” answers are enough: a decision must be written.'],
    checksTitle: ['Quatre questions', 'Four questions'],
    columns: [['Question', 'Question'], ['Pourquoi la poser', 'Why ask it']],
    checks: [
      [['Est-ce nouveau&nbsp;?', 'Is it new?'], ['Aucune décision existante ne couvre ce choix.', 'No existing decision covers this choice.']],
      [['Plusieurs équipes sont-elles touchées&nbsp;?', 'Does it affect several teams?'], ['Designers, développeurs, agents IA.', 'Designers, developers, AI agents.']],
      [['Est-ce difficile à défaire&nbsp;?', 'Is it hard to undo?'], ['Plus c’est difficile, plus il faut écrire pourquoi.', 'The harder it is, the more the reason must be written.']],
      [['A-t-on rejeté d’autres solutions&nbsp;?', 'Were other solutions rejected?'], ['Il faut alors dire lesquelles, et pourquoi.', 'Then we must say which ones, and why.']],
    ],
    triggers: [
      [['Police, palette, échelle, icônes', 'Typeface, palette, scale, icons'], ['Décision à écrire', 'Decision to write']],
      [['Nouveau composant', 'New component'], ['Décision à écrire', 'Decision to write']],
      [['Sens d’un token', 'Meaning of a token'], ['Décision à écrire', 'Decision to write']],
      [['Valeur corrigée, page ajoutée', 'Value fixed, page added'], ['Aucune décision', 'No decision']],
    ],
  },
  {
    id: 'docs', when: 'commit', decision: '029',
    title: ['Documentation complète', 'Complete documentation'],
    lead: ['Un changement n’est terminé que lorsque sa documentation l’est aussi.', 'A change is finished only when its documentation is too.'],
    checks: [
      [['Guide', 'Guide'], ['Le guide du composant ou de la fondation dit la même chose que le code.', 'The guide of the component or foundation says the same thing as the code.']],
      [['Décision', 'Decision'], ['Elle est écrite et inscrite dans la liste.', 'It is written and added to the list.']],
      [['Changelog', 'Changelog'], ['Ce que les gens verront y figure, dans les deux langues.', 'What people will see is in it, in both languages.']],
      [['Suivi du projet', 'Project tracking'], ['Il se fait dans GitHub Projects, jamais dans un fichier.', 'It happens in GitHub Projects, never in a file.'], '069'],
      [['Français et anglais', 'French and English'], ['Aucun texte du site n’existe dans une seule langue.', 'No text on the site exists in one language only.']],
    ],
    triggers: [
      [['tokens/'], ['Guide de la fondation', 'Guide of the foundation']],
      [['components/'], ['Guide du composant et Storybook', 'Guide of the component and Storybook']],
      [['decisions/'], ['Liste des décisions', 'List of decisions']],
    ],
  },
  {
    id: 'site', when: 'commit', github: true, decision: '029',
    title: ['Reconstruction du site', 'Site rebuild'],
    lead: ['Ce site est généré à partir des tokens, des décisions et des guides. Il est reconstruit à chaque changement.', 'This site is generated from the tokens, decisions and guides. It is rebuilt at every change.'],
    checks: [
      [['Construction', 'Build'], ['Elle se termine sans erreur.', 'It ends without an error.']],
      [['Variables CSS', 'CSS variables'], ['Chaque variable utilisée est définie.', 'Every variable used is defined.']],
      [['Pages', 'Pages'], ['Titre, description et image de partage sont présents.', 'Title, description and sharing image are present.']],
      [['Décisions', 'Decisions'], ['Listes et tableaux s’affichent comme ils ont été écrits.', 'Lists and tables appear as they were written.']],
      [['Fraîcheur', 'Freshness'], ['Le site publié correspond au dernier commit.', 'The published site matches the latest commit.']],
    ],
    triggers: [
      [['site/', 'tokens/', 'decisions/', 'guidelines/', 'Brand/'], ['Reconstruction, dans un commit à part', 'Rebuild, in a separate commit']],
    ],
    command: 'node site/build.js',
  },
  {
    id: 'commit', when: 'commit', github: true, decision: '014',
    title: ['Format du commit', 'Commit format'],
    lead: ['Le dernier contrôle. Il vérifie le message et ce qui part avec lui.', 'The last check. It verifies the message and what goes with it.'],
    checks: [
      [['Message', 'Message'], ['Un type, un domaine, une description en minuscules.', 'A type, a scope, a description in lowercase.'], '014'],
      [['Contenu', 'Content'], ['Un seul changement cohérent par commit.', 'One coherent change per commit.']],
      [['Secrets', 'Secrets'], ['Aucun mot de passe, aucun chemin de poste personnel.', 'No password, no path from a personal computer.']],
      [['Contournement', 'Bypass'], ['<code>--no-verify</code> est interdit&nbsp;: on corrige la cause.', '<code>--no-verify</code> is forbidden: we fix the cause.']],
    ],
    triggers: [[['Chaque commit', 'Every commit'], ['Toujours exécuté, en dernier', 'Always runs, last']]],
    command: 'type(scope): short description in lowercase\n\n# feat  fix  token  docs  a11y  style  refactor  test  chore  ci',
    commandTitle: ['Le format', 'The format'],
  },
  {
    id: 'axe-core', when: 'merge', github: true, decision: '007',
    title: ['Accessibilité avec axe-core', 'Accessibility with axe-core'],
    lead: ['axe-core lit chaque page du site comme un navigateur l’affiche, et cherche les défauts d’accessibilité.', 'axe-core reads every page of the site as a browser shows it, and looks for accessibility defects.'],
    checks: [
      [['Toutes les pages', 'Every page'], ['Aucun défaut critique ou sérieux.', 'No critical or serious defect.']],
      [['Trois affichages', 'Three displays'], ['Ordinateur, téléphone, et mode sombre.', 'Computer, phone, and dark mode.']],
      [['Seule exception', 'Only exception'], ['Le logo, que la norme exclut du contraste.', 'The logo, which the standard excludes from contrast.']],
    ],
    triggers: [[['Chaque pull request', 'Every pull request'], ['Toutes les pages sont relues', 'Every page is read again']]],
    command: 'node site/build.js\nnpm run axe',
  },
  {
    id: 'playwright', when: 'merge', github: true, decision: '066',
    title: ['Tests avec Playwright', 'Tests with Playwright'],
    lead: ['Des tests parcourent le site et les composants comme une personne&nbsp;: au clavier, dans les deux langues, dans les deux thèmes.', 'Tests go through the site and the components like a person: with the keyboard, in both languages, in both themes.'],
    checks: [
      [['Règles du système', 'Rules of the system'], ['Tokens, décisions et tableaux du site disent la même chose que leurs sources. À chaque pull request concernée.', 'Tokens, decisions and tables of the site say the same thing as their sources. On every pull request concerned.'], '101'],
      [['Composants', 'Components'], ['Clavier, focus, formulaires et langues.', 'Keyboard, focus, forms and languages.'], '010'],
      [['Parcours', 'Journeys'], ['Navigation, langue et recherche, dans Chromium, Firefox et WebKit, après la fusion.', 'Navigation, language and search, in Chromium, Firefox and WebKit, after the merge.'], '066'],
      [['Images de référence', 'Reference images'], ['Les pages principales et chaque exemple de Storybook sont comparés à leur image approuvée.', 'The main pages and every Storybook example are compared with their approved image.'], '104'],
    ],
    triggers: [
      [['components/', 'tokens/', 'decisions/', 'site/'], ['Règles du système, avant la fusion', 'Rules of the system, before the merge']],
      [['Fusion sur main', 'Merge into main'], ['Tous les tests', 'All tests']],
    ],
    command: 'npx playwright test --project=chromium',
  },
  {
    id: 'backlog', when: 'merge', decision: '069',
    title: ['Suivi du projet', 'Project tracking'],
    lead: ['À la fin d’une pull request, les tickets de GitHub Projects disent ce qui a vraiment été fait.', 'At the end of a pull request, the tickets in GitHub Projects say what was really done.'],
    checks: [
      [['Statut', 'Status'], ['Chaque ticket concerné correspond au contenu réel de la pull request.', 'Every ticket concerned matches the real content of the pull request.']],
      [['Dépendances', 'Dependencies'], ['Aucun ticket n’est bloqué par un travail déjà terminé.', 'No ticket is blocked by work already done.']],
      [['Nouveaux travaux', 'New work'], ['Ce qui a été découvert en route a son ticket.', 'What was discovered along the way has its ticket.']],
    ],
    triggers: [[['Fin d’une pull request', 'End of a pull request'], ['Relecture des tickets concernés', 'Tickets concerned read again']]],
  },
  {
    id: 'style-dictionary', when: 'planned', decision: '003',
    title: ['Sorties de Style Dictionary', 'Style Dictionary outputs'],
    lead: ['Style Dictionary compile déjà les tokens. Il reste à vérifier automatiquement chacun des formats produits.', 'Style Dictionary already compiles the tokens. Checking each format it produces automatically remains to be done.'],
    checks: [
      [['Compilation', 'Compilation'], ['Elle se termine sans erreur.', 'It ends without an error.']],
      [['Références', 'References'], ['Aucune ne reste sans valeur dans les fichiers produits.', 'None is left without a value in the files produced.']],
      [['Valeurs', 'Values'], ['Elles sont identiques aux sources, dans chaque format.', 'They are identical to the sources, in every format.']],
    ],
    triggers: [[['tokens/'], ['Compilation complète', 'Full compilation']]],
    command: 'npm run tokens',
  },
  {
    id: 'storybook', when: 'planned', decision: '009',
    title: ['Exemples de Storybook', 'Storybook examples'],
    lead: ['Storybook montre déjà les composants. Il reste à vérifier automatiquement que ses exemples suivent leur contrat.', 'Storybook already shows the components. Checking automatically that its examples follow their contract remains to be done.'],
    checks: [
      [['Exemples', 'Examples'], ['Chaque composant a les siens.', 'Every component has its own.']],
      [['Variantes', 'Variants'], ['Ce sont celles du contrat du composant.', 'They are those of the component’s contract.']],
      [['Valeurs en dur', 'Hard-coded values'], ['Aucune dans les exemples.', 'None in the examples.']],
    ],
    triggers: [[['components/', 'tokens/component.json'], ['Construction de Storybook', 'Storybook build']]],
    command: 'npm run build-storybook',
  },
];
