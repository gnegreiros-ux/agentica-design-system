// Decision list, AI brief, and the weave on the pages of a decision and of a component.
// Runs after site.js, which fills the segmented controls.
document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const inLang = ([fr, en]) => root.lang === 'fr' ? fr : en;

  // ── Examples whose options are set by a script ───────────
  // data-options and data-tabs hold [value, French, English]. site.js fills the choices of the page itself.
  const examples = [['agtc-segmented[data-options]:not([data-choice])', 'options'], ['agtc-tabs[data-tabs]', 'tabs']]
    .flatMap(([selector, property]) => [...document.querySelectorAll(selector)].map(element => [element, property, JSON.parse(element.dataset[property])]));
  const fill = () => examples.forEach(([element, property, items]) => { element[property] = items.map(([value, fr, en]) => ({ value, label: inLang([fr, en]) })); });
  fill();
  document.addEventListener('displaychange', fill);

  // ── The weave ────────────────────────────────────────────
  // data-ring: the decision of the page, or the decisions behind a component.
  const canvas = document.querySelector('[data-ring]');
  if (canvas && window.agtcWeave) {
    const { nodes, links } = window.AGTC_DECISIONS, { createWeave, describeDecision } = window.agtcWeave;
    const ids = canvas.dataset.ring.split(' ').map(id => nodes.findIndex(node => node.id === id));
    const linked = i => links.filter(pair => pair.includes(i)).map(([a, b]) => a === i ? b : a);
    const address = i => `${canvas.dataset.base || ''}adr-${nodes[i].id}.html`;
    const buttons = document.querySelectorAll('[data-decision]');
    const text = document.querySelector('.ring-text');
    let shown = ids[0];
    const show = i => {
      shown = i;
      buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.decision === nodes[i].id));
      if (!text) return;
      if (i === ids[0] && !buttons.length) {
        const all = linked(i);
        text.innerHTML = inLang(describeDecision(nodes[i], all.filter(j => j < i).length, all.filter(j => j > i).length).links);
      } else {
        const link = document.createElement('a');
        link.href = address(i);
        link.textContent = `${inLang(['Décision', 'Decision'])} ${nodes[i].id}, ${inLang(nodes[i].title)}`;
        text.replaceChildren(link);
      }
    };
    const weave = createWeave(canvas, { nodes, links }, {
      box: canvas.parentElement, start: ids[0], onPick: show,
      ...(buttons.length ? { group: ids } : { around: true, onOpen: i => { if (i !== ids[0]) location.href = address(i); } }),
    });
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      weave.pick(ids[i]);
      window.agtcSay([`Décision ${button.dataset.decision} choisie`, `Decision ${button.dataset.decision} selected`]);
    }));
    document.addEventListener('displaychange', () => show(shown));
    show(shown);
  }

  // ── The brief for an AI assistant ────────────────────────
  const copy = document.getElementById('copy-brief-btn');
  copy?.addEventListener('click', async () => {
    const said = document.querySelector('.copied');
    try {
      await navigator.clipboard.writeText(document.getElementById('brief-pre').textContent);
      window.agtcTrack?.('brief_copy');
      said.textContent = inLang(['Copié. Collez-le dans votre assistant.', 'Copied. Paste it into your assistant.']);
    } catch {
      said.textContent = inLang(['La copie a échoué. Téléchargez le fichier.', 'Copying failed. Download the file.']);
    }
  });

  // ── The list of decisions ────────────────────────────────
  const list = document.getElementById('decision-list');
  if (list) {
    const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();
    // Both languages are searched: a title found in one is found in the other.
    const rows = [...list.children].map(row => ({ row, text: plain(row.textContent), number: +row.dataset.number, links: +row.dataset.links }));
    const status = document.getElementById('decision-status'), none = document.getElementById('decision-none');
    let later;
    document.getElementById('decision-search').addEventListener('agtc-input', event => {
      const words = plain(event.detail.value).split(/\s+/).filter(Boolean);
      let found = 0;
      rows.forEach(({ row, text }) => { row.hidden = !words.every(word => text.includes(word)); found += !row.hidden; });
      list.hidden = !found; none.hidden = found > 0;
      clearTimeout(later);
      later = setTimeout(() => { status.textContent = `${found} ${inLang([found > 1 ? 'décisions' : 'décision', found === 1 ? 'decision' : 'decisions'])}`; }, 1000);
    });
    document.querySelector('[data-choice="order"]').addEventListener('change', event => {
      const byLinks = event.detail.value === 'linked';
      list.append(...rows.sort((a, b) => (byLinks ? b.links - a.links : 0) || b.number - a.number).map(({ row }) => row));
    });
  }
});
