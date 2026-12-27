// The decisions: the list, and one page for each file of decisions/.
const { createMarkdown, sections, words } = require('./markdown.js');

const STATES = {
  active: ['Active', 'Active'], proposed: ['Proposée, pas encore en vigueur', 'Proposed, not yet in force'],
  deprecated: ['Abandonnée, gardée pour mémoire', 'Abandoned, kept for the record'], superseded: ['Remplacée', 'Superseded'],
};
const SHORT = { proposed: ['Proposée', 'Proposed'], deprecated: ['Abandonnée', 'Abandoned'], superseded: ['Remplacée', 'Superseded'] };
// How a section of a decision is recognized: the title changes with the language and the author.
const KINDS = [
  ['decision', /^(les )?décisions?\b|^decisions?\b/], ['why', /^context/], ['ruledOut', /^alternatives?\b|^rejected alt/],
  ['changes', /^conséquences?|^consequences?/], ['trigger', /^incidents?\b/],
];
const TITLES = {
  decision: ['La décision', 'The decision'], why: ['Pourquoi', 'Why'], trigger: ['Ce qui l’a déclenchée', 'What triggered it'], ruledOut: ['Ce qui a été écarté', 'What was ruled out'],
  changes: ['Ce que ça change', 'What it changes'], more: ['Dans le détail', 'In detail'], related: ['Décisions liées', 'Related decisions'],
};
const IDS = { decision: 'decision', why: 'why', trigger: 'trigger', ruledOut: 'ruled-out', changes: 'changes', more: 'details', related: 'related' };
const GROUP_ICONS = [
  [/agent/, 'bot'], [/accessib|wcag/, 'accessibility'], [/designer|figma/, 'pen-tool'], [/développeu|developer|composant|component|code|ci/, 'braces'],
  [/coût|cost|dette|debt|vigilance/, 'scale'], [/gouvernance|governance/, 'user-check'], [/token/, 'tag'], [/équipe|team|humain|human|utilisat|user/, 'users'],
];

module.exports = function buildDecisions({ h, blocks, adrs, icon, esc, urls, write }) {
  const { t, nodes, linked, known } = h;
  const { page, componentNames } = blocks;
  const near = nodes.map((_, i) => linked(i).sort((a, b) => a - b));

  // ─── One language of one decision ──────────────────────────────────────────
  // Every function below returns HTML in one language only.
  function writer(french, number) {
    const md = createMarkdown({
      esc, french, repository: `${urls.github}/blob/main`, folder: 'decisions',
      decision: (n, text) => known.has(n) && n !== number && `<a href="adr-${n}.html">${text}</a>`,
    });
    const more = french ? 'Lire la suite' : 'Read more';
    // Keeps the beginning in view and folds the rest when it is long.
    const cut = (parts, limit) => {
      let n = 0;
      for (let i = 0; i < parts.length; i++) {
        if (i && n + parts[i][1] > limit && parts.slice(i).reduce((sum, [, w]) => sum + w, 0) > 60) {
          // A title is never left alone above the fold.
          while (i > 1 && /^<h[34]|^<p><strong>(?:(?!<\/strong>).)*<\/strong><\/p>$/.test(parts[i - 1][0])) i--;
          return `${md.join(parts.slice(0, i))}<details class="rest"><summary>${more}</summary>${md.join(parts.slice(i))}</details>`;
        }
        n += parts[i][1];
      }
      return md.join(parts);
    };
    const fold = (title, lines, open) => `<details class="more"${open ? ' open' : ''}><summary><h3>${md.plain(title)}</h3></summary><div>${md.join(md.blocks(lines))}</div></details>`;
    const body = (lines, limit) => {
      const { head, sections: parts } = sections(lines.join('\n'), 3);
      if (parts.length < 2) return cut(md.blocks(lines), limit);
      return `${cut(md.blocks(head), limit)}<div class="folds">${parts.map(([title, own], i) => fold(title.replace(/^(?:(?:Décision|Decision|Partie|Part)\s+\w+|\d+)\s*[.—–:-]+\s*/, ''), own, !i && words(own) < 260)).join('')}</div>`;
    };
    // The consequences, by audience: each bold line alone opens a group.
    const groups = lines => {
      const own = [[null, []]];
      for (const line of lines) {
        const title = line.trim().match(/^\*\*([^*]+?)\s*:?\s*\*\*\s*:?\s*$/)?.[1];
        if (title) own.push([title, []]); else own.at(-1)[1].push(line);
      }
      if (own.length < 3) return body(lines, 170);
      return `${md.join(md.blocks(own[0][1]))}<dl class="groups">${own.slice(1).map(([title, text]) => {
        const name = title.replace(/^(Pour (?:les |la |le |l['’])?|For (?:the )?)/, '');
        return `<div><dt>${icon(GROUP_ICONS.find(([pattern]) => pattern.test(name.toLowerCase()))?.[1] ?? 'info', 20)}${md.inline(name[0].toUpperCase() + name.slice(1))}</dt><dd>${cut(md.blocks(text), 110)}</dd></div>`;
      }).join('')}</dl>`;
    };
    return {
      decision: lines => body(lines, 230), why: lines => body(lines, 130), trigger: lines => body(lines, 110), changes: groups,
      ruledOut: lines => md.join(md.blocks(lines, { ruledOut: true })),
      more: parts => parts.map(([title, lines]) => fold(title, lines)).join(''),
    };
  }
  function read(text) {
    const parts = { more: [] };
    for (const [title, lines] of sections(text).sections) {
      const kind = KINDS.find(([, pattern]) => pattern.test(title.toLowerCase()))?.[0];
      // A decision written in parts ("Part A", "Part B") stays one decision.
      if (/^(part|partie) [a-z]\b/i.test(title)) (parts.decision ??= []).push(`### ${title}`, ...lines);
      else if (kind && !parts[kind]) parts[kind] = lines;
      else parts.more.push([title, lines]);
    }
    if (!parts.more.length) delete parts.more;
    return parts;
  }

  // ─── One page per decision ─────────────────────────────────────────────────
  adrs.forEach((adr, k) => {
    const node = nodes[k], file = `decisions/adr-${node.id}.html`;
    const [english, french] = adr.content.split(/\n<!--\s*FR\s*-->\n/);
    const texts = [[true, french], [false, english]].filter(([, text]) => text).map(([inFrench, text]) => [inFrench, read(text), writer(inFrench, node.id)]);
    // A section exists as soon as one language has it.
    const kinds = Object.keys(TITLES).filter(kind => kind !== 'related' && texts.some(([, parts]) => parts[kind]));
    const written = kind => texts.map(([inFrench, parts, write]) => parts[kind] ? `<div class="prose ${french ? `lang-${inFrench ? 'fr' : 'en'}` : ''}" ${french ? '' : 'lang="en"'}>${write[kind](parts[kind])}</div>` : '').join('');

    const replacedBy = adr.status.key === 'superseded' && adr.content.match(/Superseded[^\n]*?ADR-(\d{3})/)?.[1];
    const about = [...new Set([...(english.match(/\*\*Relations\s*:\*\*\s*(.+)/)?.[1] ?? '').matchAll(/guidelines\/components\/([a-z-]+)\.md/g)].map(([, name]) => name))].filter(name => componentNames[name]);
    const facts = () => [
      [adr.status.key === 'active' ? 'circle-check' : 'info', t('État', 'Status'), t(...STATES[node.state]) + (replacedBy ? ` ${t('par la', 'by')} ${h.link(`decisions/adr-${replacedBy}.html`, t(`décision&nbsp;${replacedBy}`, `decision&nbsp;${replacedBy}`))}` : '')],
      ['calendar', 'Date', `<time datetime="${node.date}">${h.day(node.date)}</time>`],
      ['user-round', t('Décideurs', 'Decision-makers'), node.by ? t(`${node.state === 'proposed' ? 'Proposée' : 'Décidée'} par ${esc(node.by)}`, `${node.state === 'proposed' ? 'Proposed' : 'Decided'} by ${esc(node.by)}`) : t('Auteur non indiqué', 'Author not given')],
      ...(about.length ? [['blocks', t('Composants concernés', 'Components concerned'), about.map(name => h.link(`components/${name}.html`, t(...componentNames[name]))).join(', ')]] : []),
    ].map(([name, label, value], i) => `<div${!i && node.state === 'active' ? ' class="on"' : ''}><dt>${icon(name, 20)}<span class="visually-hidden">${label}</span></dt><dd>${value}</dd></div>`).join('');
    const row = i => `<li>${h.link(`decisions/adr-${nodes[i].id}.html`, `<b>${nodes[i].id}</b><span>${t(...nodes[i].title.map(esc))}</span>`, 'row')}</li>`;
    const related = () => [['before', t('Prises avant', 'Made before'), near[k].filter(i => i < k)], ['after', t('Venues après', 'Came after'), near[k].filter(i => i > k)]]
      .filter(([, , list]) => list.length).map(([name, title, list]) => `<div><h3 class="${name}">${title}</h3><ul role="list">${list.map(row).join('')}</ul></div>`).join('');
    const step = (i, fr, en) => nodes[i] ? h.link(`decisions/adr-${nodes[i].id}.html`, `<small>${t(fr, en)}</small><span>${t(...nodes[i].title.map(esc))}</span>`) : '<span></span>';

    page({
      file, title: node.title[1], pageTitle: `${node.id} ${node.title[1]} — Agentica`, scripts: ['decisions.js', 'weave.js', 'docs.js'],
      contents: [...kinds, ...(near[k].length ? ['related'] : [])].map(kind => [`#${IDS[kind]}`, t(...TITLES[kind])]),
      body: () => `<div class="decision-top">
<div><p class="decision-number" role="text">${t('Décision', 'Decision')} ${node.id}</p><h1>${t(...node.title.map(esc))}</h1><dl class="facts">${facts()}</dl></div>
<div><div class="ring"><canvas data-ring="${node.id}" aria-hidden="true"></canvas></div><p class="ring-text" role="text"></p></div>
</div>
${french ? '' : `<p class="note lang-fr">${icon('languages', 20)}<span>Le texte de cette décision existe en anglais seulement.</span></p>`}
${kinds.map(kind => `<section id="${IDS[kind]}"><h2>${t(...TITLES[kind])}</h2>${written(kind)}</section>`).join('\n')}
${near[k].length ? `<section id="${IDS.related}"><h2>${t(...TITLES.related)}</h2><div class="related">${related()}</div></section>` : ''}
<nav class="steps" aria-labelledby="steps-name">${h.name('steps-name', 'Autres décisions', 'Other decisions')}${step(k - 1, 'Décision précédente', 'Previous decision')}${step(k + 1, 'Décision suivante', 'Next decision')}</nav>`,
    });
  });

  // ─── The list ──────────────────────────────────────────────────────────────
  const most = Math.max(...near.map(list => list.length)), active = nodes.filter(node => node.state === 'active').length;
  const count = n => t(n ? `${n}&nbsp;lien${n > 1 ? 's' : ''}` : 'Aucun lien', n ? `${n}&nbsp;link${n > 1 ? 's' : ''}` : 'No links');
  page({
    file: 'decisions/index.html', title: 'Decisions', scripts: ['docs.js'],
    body: () => `<h1>${t(`${nodes.length} décisions`, `${nodes.length} decisions`)}</h1>
<p class="lead">${t(`Chacune dit ce qui a été choisi, pourquoi, et ce qui a été écarté. ${active} sont en vigueur&nbsp;; les autres restent lisibles, pour mémoire.`, `Each one says what was chosen, why, and what was ruled out. ${active} are in force; the others stay readable, for the record.`)}</p>
<div class="tools decision-tools">
  <agtc-input id="decision-search" class="token-search" type="search" icon="search" autocomplete="off" label="Search for a decision" data-label-fr="Chercher une décision" data-label-en="Search for a decision"></agtc-input>
  ${h.choice('order', 'Trier', 'Sort', [['recent', 'Les plus récentes', 'Most recent'], ['linked', 'Les plus reliées', 'Most linked']])}
</div>
<ul class="decision-list" id="decision-list" role="list">${nodes.map((node, i) => `<li data-links="${near[i].length}" data-number="${node.id}">${h.link(`decisions/adr-${node.id}.html`, `<b>${node.id}</b><strong>${t(...node.title.map(esc))}${SHORT[node.state] ? `<em>${t(...SHORT[node.state])}</em>` : ''}</strong><time datetime="${node.date}">${h.day(node.date)}</time><span class="weight"><i style="width:${Math.round(near[i].length / most * 100)}%"></i><span>${count(near[i].length)}</span></span>`)}</li>`).reverse().join('')}</ul>
<p id="decision-none" hidden>${t('Aucune décision ne contient ces mots.', 'No decision contains these words.')}</p>
<p class="visually-hidden" id="decision-status" role="status"></p>`,
  });
};
