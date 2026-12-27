// The checks a change goes through before it is saved, then before it is merged: the list, and one page for each.
// Their texts are in pipelines-data.js.
module.exports = function buildPipelines({ h, blocks, pipelines, esc }) {
  const { t, link, ref, list } = h;
  const { page, lead, section, grid, pairs, next, onGitHub } = blocks;
  const checks = pipelines.filter(item => item.when !== 'gate');
  const address = item => `pipelines/${item.id}.html`;
  const sidebar = { name: t('Contrôles', 'Checks'), items: pipelines.map(item => [address(item), t(...item.title)]) };
  // A file or a folder is code; anything else is a sentence, in both languages.
  const changed = names => /[/.]/.test(names[0]) ? names.map(name => `<code>${esc(name)}</code>`).join(', ') : t(...names);

  const WHEN = {
    commit: ['Avant chaque commit', 'Before each commit'],
    merge: ['Avant chaque fusion', 'Before each merge'],
    planned: ['Pas encore en service', 'Not running yet'],
  };
  const failure = item => item.when === 'planned' ? null
    : item.when === 'commit' ? (item.github ? ['Bloque le commit et la fusion', 'Blocks the commit and the merge'] : ['Bloque le commit', 'Blocks the commit'])
      : item.github ? ['Bloque la fusion', 'Blocks the merge'] : ['À corriger avant la fusion', 'To fix before the merge'];
  const who = item => item.when === 'planned' ? null
    : item.when === 'gate' ? ['Un agent IA ou une personne', 'An AI agent or a person']
      : !item.github ? ['Un agent IA ou une personne', 'An AI agent or a person']
        : item.when === 'merge' ? ['GitHub, sur chaque pull request', 'GitHub, on each pull request']
          : ['Un agent IA ou une personne, puis GitHub sur chaque pull request', 'An AI agent or a person, then GitHub on each pull request'];

  // ─── A page per check ──────────────────────────────────────────────────────
  pipelines.forEach((item, i) => {
    const following = pipelines[i + 1], gate = item.when === 'gate';
    const facts = [
      [t('Quand', 'When'), t(...WHEN[gate ? 'commit' : item.when])],
      who(item) && [t('Qui le lance', 'Who runs it'), t(...who(item))],
      gate ? [t('Sans accord', 'Without approval'), t('Rien n’est enregistré', 'Nothing is saved')] : failure(item) && [t('En cas d’échec', 'If it fails'), t(...failure(item))],
    ].filter(Boolean);
    const columns = item.columns?.map(column => t(...column)) ?? [t('Contrôle', 'Check'), t('Ce qui est attendu', 'What is expected')];
    page({
      file: address(item), title: item.title[1], sidebar,
      body: () => `<h1>${t(...item.title)}</h1>
${lead(...item.lead, item.decision)}
<section><h2 class="visually-hidden">${t('En bref', 'In short')}</h2>${pairs(facts, 'brief-facts')}</section>
${gate
    ? section(t('Dans l’ordre', 'In order'), list('in-order', item.steps.map(([title, text, decision]) => `<div><h3>${t(...title)}</h3><p>${t(...text)}${decision ? ` ${ref(decision)}` : ''}</p></div>`), 'ol'))
      + section(t('Les contrôles qu’il lance', 'The checks it runs'), overview('commit'))
    : section(item.checksTitle ? t(...item.checksTitle) : item.when === 'planned' ? t('Ce qu’il vérifiera', 'What it will check') : t('Ce qu’il vérifie', 'What it checks'),
      grid(columns, item.checks.map(([title, text, decision]) => [`<strong>${t(...title)}</strong>`, `${t(...text)}${decision ? ` ${ref(decision)}` : ''}`]), [34, 66]), { text: item.note && t(...item.note) })
      + section(t('Quand un fichier change', 'When a file changes'), grid([t('Changement', 'Change'), t('Effet', 'Effect')], item.triggers.map(([names, effect]) => [changed(names), t(...effect)]), [50, 50]))
      + (item.command ? section(item.commandTitle ? t(...item.commandTitle) : t('Lancer ce contrôle', 'Run this check'), h.block('bash', item.command)) : '')}
<div class="ending">${following ? next(address(following), ...following.title) : next('continuite.html', 'Travailler sans agent IA', 'Working without AI agents')}<p>${onGitHub(gate ? '.claude/skills/quality-gate/SKILL.md' : `.claude/skills/pipelines/${item.id}.md`, 'La règle complète, sur GitHub', 'The full rule, on GitHub')}</p></div>`,
    });
  });

  // ─── The list ──────────────────────────────────────────────────────────────
  function overview(when) {
    const items = checks.filter(item => item.when === when);
    const columns = [t('Contrôle', 'Check'), t('Ce qu’il garantit', 'What it guarantees'), ...(when === 'planned' ? [] : [t('En cas d’échec', 'If it fails')])];
    return grid(columns, items.map(item => [link(address(item), t(...item.title)), t(...item.lead), ...(failure(item) ? [t(...failure(item))] : [])]), when === 'planned' ? [28, 72] : [28, 50, 22], [1]);
  }
  const running = checks.filter(item => item.when !== 'planned').length;
  page({
    file: 'pipelines/index.html', title: 'Pipelines',
    body: () => `<h1>${t(`${running} contrôles entre une idée et le site`, `${running} checks between an idea and the site`)}</h1>
${lead('Chaque changement les traverse. Un outil en exécute une partie, une personne garde la décision.', 'Every change goes through them. A tool runs some of them, a person keeps the decision.', '029')}
${section(t('Avant chaque commit', 'Before each commit'), overview('commit'), { text: t(`${link('pipelines/quality-gate.html', 'L’orchestrateur')} les lance dans cet ordre, puis attend l’accord d’une personne.`, `${link('pipelines/quality-gate.html', 'The orchestrator')} runs them in this order, then waits for a person’s approval.`) })}
${section(t('Avant chaque fusion', 'Before each merge'), overview('merge'), { text: t('GitHub refait aussi les contrôles qu’un outil peut lire&nbsp;: tokens, langue, site et commits.', 'GitHub also runs again the checks a tool can read: tokens, language, site and commits.') })}
${section(t('Prévus', 'Planned'), overview('planned'))}
<div class="ending">${next('continuite.html', 'Travailler sans agent IA', 'Working without AI agents')}<p>${link('audit.html', t('Le rapport d’accessibilité', 'The accessibility report'))}</p></div>`,
  });
};
