// The demos of the marketing pages. They use the real components and read the real tokens.
(() => {
  const root = document.documentElement;
  const all = selector => [...document.querySelectorAll(selector)];
  const isFrench = () => root.dataset.lang === 'fr';
  const inLang = ([fr, en]) => isFrench() ? fr : en;
  // Writes both languages the way the pages do: site.css shows one of them.
  const both = (element, [fr, en]) => { element.innerHTML = `<span class="lang-fr">${fr}</span><span class="lang-en">${en}</span>`; };

  // ── A choice between a few values ──
  // data-options holds [value, label] or [value, French, English].
  all('[data-choice]').forEach(control => {
    const options = JSON.parse(control.dataset.options);
    const label = () => { control.options = options.map(([value, fr, en = fr]) => ({ value, label: inLang([fr, en]) })); };
    label();
    document.addEventListener('displaychange', label);
    control.addEventListener('change', event => {
      const { value } = event.detail;
      all(`[data-for="${control.dataset.choice}"]`).forEach(element => { element.hidden = element.dataset.when !== value; });
      const trial = control.closest('[data-hue]');
      if (trial) trial.dataset.hue = value;
    });
  });

  // ── Delete a folder: with the rule, and without it ──
  const say = (button, done) => {
    if (button.dataset.busy) return;
    const before = button.innerHTML;
    button.dataset.busy = 'true';
    both(button, done);
    setTimeout(() => { button.innerHTML = before; delete button.dataset.busy; }, 2200);
  };
  all('[data-done-fr]').forEach(button => button.addEventListener('agtc-confirm', () => say(button, [button.dataset.doneFr, button.dataset.doneEn])));
  all('[data-no-rule]').forEach(button => button.addEventListener('click', () => say(button, ['Dossier supprimé', 'Folder deleted'])));

  // ── Pick a gray: the contrast is measured on the background of the page ──
  const grays = document.getElementById('grays');
  if (grays) {
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const luminance = color => {
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      const [r, g, b] = [...context.getImageData(0, 0, 1, 1).data].map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
      return .2126 * r + .7152 * g + .0722 * b;
    };
    const measure = () => {
      const color = getComputedStyle(grays.querySelector('[aria-pressed="true"] i')).backgroundColor;
      const [low, high] = [color, getComputedStyle(document.body).backgroundColor].map(luminance).sort((a, b) => a - b);
      // Rounded down: 4.499 does not pass.
      const ratio = Math.floor((high + .05) / (low + .05) * 100) / 100, passes = ratio >= 4.5;
      grays.querySelector('.gray-sample').style.color = color;
      grays.querySelector('.passes').hidden = !passes;
      grays.querySelector('.fails').hidden = passes;
      const text = ratio.toFixed(2);
      both(grays.querySelector('[data-answer]'), [
        `${text.replace('.', ',')} pour 1. ${passes ? 'Le contrôle passe.' : 'Le contrôle échoue.'}`,
        `${text} to 1. ${passes ? 'The check passes.' : 'The check fails.'}`,
      ]);
    };
    const steps = all('.grays button');
    steps.forEach(step => step.addEventListener('click', () => {
      steps.forEach(other => other.setAttribute('aria-pressed', String(other === step)));
      measure();
    }));
    document.addEventListener('displaychange', measure);
    measure();
  }

  // ── Home: the weave and the decision it shows ──
  const weave = document.getElementById('weave');
  if (weave) {
    const { nodes, links } = window.AGTC_DECISIONS;
    const range = weave.querySelector('input');
    let shown = Number(weave.dataset.start);
    const announce = () => {
      const { number, title, date } = window.agtcWeave.describeDecision(nodes[shown], 0, 0);
      range.setAttribute('aria-valuetext', [number, title, date].map(inLang).join(', '));
    };
    const show = index => {
      shown = index;
      const near = links.filter(pair => pair.includes(index)).map(([a, b]) => a === index ? b : a);
      const text = window.agtcWeave.describeDecision(nodes[index], near.filter(j => j < index).length, near.filter(j => j > index).length);
      weave.querySelectorAll('[data-text]').forEach(element => both(element, text[element.dataset.text]));
      weave.querySelector('a[data-text]').href = `decisions/adr-${nodes[index].id}.html`;
      weave.querySelector('.when').style.setProperty('--at', index / (nodes.length - 1));
      range.value = index + 1;
      announce();
    };
    const drawn = window.agtcWeave.createWeave(weave.querySelector('canvas'), window.AGTC_DECISIONS, { box: weave.querySelector('.weave-box'), start: shown, onPick: show });
    range.addEventListener('input', () => drawn.pick(range.value - 1));
    document.addEventListener('displaychange', announce);
    show(shown);
  }

  // ── Documentation: search every page, decisions included ──
  const find = document.getElementById('find');
  if (find) {
    const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const shelves = document.getElementById('shelves'), found = document.getElementById('found');
    const text = (element, lang) => (element.querySelector(`.lang-${lang}`) || element).textContent;
    const pages = [
      ...all('.shelf li a').map(a => {
        const kind = a.closest('.shelf').querySelector('h2');
        return { url: a.getAttribute('href'), title: [text(a, 'fr'), text(a, 'en')], kind: [text(kind, 'fr'), text(kind, 'en')] };
      }),
      ...window.AGTC_DECISIONS.nodes.map(node => ({ url: `decisions/adr-${node.id}.html`, title: node.title, kind: [`Décision ${node.id}`, `Decision ${node.id}`] })),
    ].map(page => ({ ...page, words: plain([...page.title, ...page.kind].join(' ')) }));
    const search = value => {
      const words = plain(value).split(/\s+/).filter(Boolean);
      const results = words.length ? pages.filter(page => words.every(word => page.words.includes(word))) : [];
      shelves.hidden = words.length > 0;
      found.hidden = !words.length;
      const n = results.length;
      both(found.querySelector('h2'), n
        ? [`${n} page${n > 1 ? 's' : ''} trouvée${n > 1 ? 's' : ''}`, `${n} page${n > 1 ? 's' : ''} found`]
        : ['Aucune page trouvée', 'No page found']);
      found.querySelector('ul').replaceChildren(...results.slice(0, 30).map(page => {
        const item = document.createElement('li'), link = document.createElement('a'), kind = document.createElement('span');
        link.href = page.url;
        if (/^https:/.test(page.url)) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
        both(link, page.title);
        both(kind, page.kind);
        item.append(link, kind);
        return item;
      }));
    };
    find.addEventListener('agtc-input', event => search(event.detail?.value ?? find.value ?? ''));
  }
})();
