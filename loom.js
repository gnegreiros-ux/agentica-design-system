// Tokens page. The loom: three rows of tokens and the threads of the chosen one. Below, the search and the list.
// token-data.js holds the data. l: level (c component, s semantic, p primitive), n: name, f: family,
// v and d: light and dark value, r and k: the tokens it reads, light and dark, t: what it is for, q: its decision.
(() => {
  const { tokens, families } = window.AGTC_TOKENS;
  const root = document.documentElement, $ = id => document.getElementById(id);
  const LEVEL = { c: 'component.', s: 'semantic.', p: 'primitive.' };
  const variable = token => `--agtc-${(LEVEL[token.l] + token.n).replace(/\./g, '-')}`;
  const isColor = value => /^(#|rgba?\()/.test(value);
  const reads = token => [...new Set([...(token.r || []), ...(token.k || [])])];
  tokens.forEach((token, i) => { token.i = i; token.readBy = []; });
  tokens.forEach(token => reads(token).forEach(i => tokens[i].readBy.push(token.i)));

  const element = (tag, attributes = {}, ...content) => {
    const node = document.createElement(tag);
    Object.entries(attributes).forEach(([key, value]) => key in node && key !== 'style' ? node[key] = value : node.setAttribute(key, value));
    node.append(...content);
    return node;
  };
  // Both languages are written, as in the rest of the site: site.css shows one of them.
  const both = (fr, en) => {
    const text = document.createDocumentFragment();
    if (fr === en) text.append(fr); else text.append(element('span', { className: 'lang-fr' }, fr), element('span', { className: 'lang-en' }, en));
    return text;
  };
  // A long name may break after a dot or a hyphen, a color after a comma. The copied text stays the same,
  // and agtcWhole() keeps it whole for VoiceOver.
  const code = (text, after, className = '') => window.agtcWhole(element('code', { className, 'data-whole': '' }, ...text.split(after).flatMap((part, i) => i ? [document.createElement('wbr'), part] : [part])));
  const name = (text, className) => code(text, /(?<=[.-])(?=\w)/, className);
  const value = text => element('span', { className: 'value' }, ...(isColor(text) ? [element('i', { className: 'swatch', style: `background:${text}` })] : []), code(text, /(?<=,)(?=\S)/));

  // ── The loom ──
  const canvas = $('loom'), ctx = canvas.getContext('2d'), host = canvas.parentElement;
  const still = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  const rows = Object.fromEntries(['c', 's', 'p'].map(level => [level, tokens.filter(token => token.l === level)]));
  const top = {}, place = new Map();
  let color, density = 1, width = 0, height = 0, grown = still ? 1 : 0, frame = 0, last = 0, pinned = false;
  let chosen = tokens.find(token => token.l === 's' && token.n === 'color.action.primary');
  const readColors = () => {
    const css = getComputedStyle(root), read = token => css.getPropertyValue(`--agtc-semantic-color-${token}`).trim();
    color = { ink: read('text-primary'), thread: read('action-primary'), quiet: read('border-control') };
  };
  // A gap between two families: the groups are seen without a legend.
  const layOut = () => {
    for (const [level, row] of Object.entries(rows)) {
      const gap = level === 'p' ? 1.2 : 2.2;
      let shift = 0, family = row[0].f;
      const at = row.map((token, i) => { if (token.f !== family) { family = token.f; shift += gap; } return i + shift; });
      row.forEach((token, i) => place.set(token.i, 8 + at[i] / at[at.length - 1] * (width - 16)));
    }
    top.c = 20; top.p = height - 32; top.s = Math.round((top.c + top.p) / 2);
  };
  // The whole path of a token: up, the ones that read it; down, its value.
  const pathOf = token => {
    const names = new Set([token.i]), threads = [];
    const up = i => tokens[i].readBy.forEach(j => { threads.push([j, i]); names.add(j); up(j); });
    const down = i => reads(tokens[i]).forEach(j => { threads.push([i, j]); names.add(j); down(j); });
    up(token.i); down(token.i);
    return { names, threads };
  };
  let path = pathOf(chosen);
  const line = (x0, y0, x1, y1) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); };
  const draw = () => {
    // Set on every drawing: an iPhone short of memory empties the canvas, and its scale with it.
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const small = width < 600, bar = Math.max(1, (width - 16) / rows.p.length - .1);
    for (const token of rows.p) {
      const x = place.get(token.i);
      if (isColor(token.v)) { ctx.fillStyle = token.v; ctx.fillRect(x - bar / 2, top.p, bar + .4, 24); }
      else { ctx.fillStyle = token.readBy.length ? color.ink : color.quiet; ctx.fillRect(x - .4, top.p, .8, token.readBy.length ? 16 : 8); }
    }
    ctx.strokeStyle = color.ink; ctx.lineWidth = small ? .6 : 1.2;
    for (const level of ['c', 's']) for (const token of rows[level]) line(place.get(token.i), top[level] - 5, place.get(token.i), top[level] + 5);
    ctx.strokeStyle = color.thread; ctx.lineWidth = 1.7;
    for (const [a, b] of path.threads) {
      const from = tokens[a], to = tokens[b], share = Math.min(1, Math.max(0, grown * 2 - (from.l === 's' ? 1 : 0)));
      const x0 = place.get(a), y0 = top[from.l] + 7, x1 = place.get(b), y1 = top[to.l] - (to.l === 'p' ? 4 : 7);
      line(x0, y0, x0 + (x1 - x0) * share, y0 + (y1 - y0) * share);
    }
    for (const i of path.names) {
      const token = tokens[i], x = place.get(i), me = token === chosen, reach = me ? 13 : 9;
      ctx.lineWidth = (me ? 4 : 2.6) * (small ? .7 : 1);
      token.l === 'p' ? line(x, top.p - 6, x, top.p + 30) : line(x, top[token.l] - reach, x, top[token.l] + reach);
    }
  };
  const tick = time => {
    frame = 0;
    grown = Math.min(1, grown + Math.min(.05, (time - last) / 1e3 || .016) / 1.5); last = time;
    draw();
    if (grown < 1) redraw();
  };
  const redraw = () => { if (!frame && width) frame = requestAnimationFrame(tick); };
  new ResizeObserver(() => {
    density = Math.min(devicePixelRatio || 1, 2);
    ({ width, height } = host.getBoundingClientRect());
    canvas.width = width * density; canvas.height = height * density;
    layOut(); redraw();
  }).observe(host);
  canvas.addEventListener('contextrestored', redraw);
  const under = event => {
    const box = canvas.getBoundingClientRect(), x = event.clientX - box.left, y = event.clientY - box.top;
    const level = Object.keys(top).find(key => Math.abs(y - top[key] - (key === 'p' ? 12 : 0)) < 28);
    let best, least = 14;
    for (const token of rows[level] || []) {
      // Side by side, a token that is used wins.
      const distance = Math.abs(place.get(token.i) - x) - (token.readBy.length || token.l !== 'p' ? 1 : 0);
      if (distance < least) { least = distance; best = token; }
    }
    return best;
  };
  host.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const token = under(event);
    canvas.style.cursor = token ? 'pointer' : '';
    if (token && !pinned) pick(token);
  });
  canvas.addEventListener('click', event => {
    const token = under(event);
    pinned = !!token;
    if (token) pick(token);
  });

  // ── The path, in words ──
  const TITLES = { c: [['Composant', 'Component'], ['Composants', 'Components']], s: [['Intention', 'Intention'], ['Intentions', 'Intentions']], p: [['Valeur', 'Value'], ['Valeurs', 'Values']] };
  const NONE = { c: ['Aucun composant', 'No component'], s: ['Aucune intention', 'No intention'] };
  function pick(token) {
    chosen = token; path = pathOf(token); redraw();
    $('path').replaceChildren(...['c', 's', 'p'].map(level => {
      const list = [...path.names].map(i => tokens[i]).filter(other => other.l === level), shown = list.slice(0, list.length > 3 ? 2 : 3);
      const column = element('div', {}, element('p', {}, both(...TITLES[level][list.length > 1 ? 1 : 0])));
      if (!list.length) column.append(level === 'p' ? value(token.v) : element('span', {}, both(...NONE[level])));
      shown.forEach(other => {
        column.append(name(other.n, list.includes(token) ? 'chosen' : ''));
        if (level === 'p' && list.length < 4) column.append(value(other.v));
      });
      if (list.length > shown.length) column.append(element('span', {}, both(`et ${list.length - shown.length} autres`, `and ${list.length - shown.length} more`)));
      return column;
    }));
  }

  // ── The list ──
  const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();
  const list = $('token-list'), field = $('token-search'), levels = $('token-level');
  let level = 's', words = [], sayLater, trackLater, tracked = '';
  tokens.forEach(token => { token.words = plain([LEVEL[token.l] + token.n, variable(token), token.v, token.d || '', ...(token.t || []), ...families[token.f].slice(1)].join(' ')); });
  const matches = token => words.every(word => token.words.includes(word));

  const details = token => {
    const box = element('dl', { className: 'token-details' }), add = (title, ...content) => box.append(element('div', {}, element('dt', {}, both(...title)), element('dd', {}, ...content)));
    if (token.l === 'p') add(['À la place', 'Instead'], token.readBy.length ? both('Utilisez une intention qui pointe vers cette valeur.', 'Use an intention that points to this value.') : both('Aucune intention ne l’utilise encore.', 'No intention uses it yet.'));
    else {
      const copy = element('agtc-button', { variant: 'ghost', icon: 'copy' }, both('Copier', 'Copy'));
      copy.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(`var(${variable(token)})`); } catch { return; }
        copy.replaceChildren(both('Copié', 'Copied'));
        $('token-status').replaceChildren(both('Copié', 'Copied'));
        setTimeout(() => { copy.replaceChildren(both('Copier', 'Copy')); $('token-status').textContent = ''; }, 1600);
      });
      add(['Variable CSS', 'CSS variable'], name(variable(token)), copy);
    }
    if (reads(token).length) add(['Vient de', 'Comes from'], ...reads(token).map(i => name(tokens[i].n)));
    if (token.readBy.length) add(token.l === 'p' ? ['Intentions', 'Intentions'] : ['Utilisé par', 'Used by'], ...token.readBy.map(i => name(tokens[i].n)));
    if (token.q) add(['Raison', 'Reason'], element('a', { href: `../decisions/adr-${token.q}.html` }, both(`Décision ${token.q}`, `Decision ${token.q}`)));
    return box;
  };
  const size = text => { const parts = /^(-?[\d.]+)(px|rem)$/.exec(text); return parts ? parts[1] * (parts[2] === 'rem' ? 16 : 1) : 0; };
  // A closed family shows its values: colors, or heights.
  const preview = own => {
    const strip = element('span', { className: 'strip', 'aria-hidden': 'true' });
    const colors = [...new Set(own.filter(token => isColor(token.v)).map(token => token.v))];
    const sizes = [...new Set(own.map(token => size(token.v)).filter(n => n > 0 && n < 9999))].sort((a, b) => a - b);
    if (colors.length) strip.append(...colors.map(color => element('i', { style: `background:${color}` })));
    else if (sizes.length > 1) strip.append(...sizes.map(n => element('b', { style: `height:${Math.max(2, n / sizes[sizes.length - 1] * 22)}px` })));
    return strip;
  };
  const row = token => {
    const night = token.d ? element('span', { className: 'night' }, element('span', { className: 'visually-hidden' }, both(', en sombre : ', ', in dark: ')), value(token.d)) : element('span');
    const button = element('button', { type: 'button', className: 'token', 'aria-expanded': 'false' },
      element('span', {}, name(token.n), ...(token.t ? [element('small', {}, both(...token.t))] : [])), value(token.v), night, element('span', { className: 'sign', 'aria-hidden': 'true' }));
    const item = element('li', {}, button);
    let box;
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      if (open && !box) item.append(box = details(token));
      button.setAttribute('aria-expanded', open);
      box.hidden = !open;
      if (open) { pinned = false; pick(token); }
    });
    return item;
  };
  // A family is written when it opens: the page stays light.
  const groups = families.map(([ownLevel, fr, en], f) => {
    const own = tokens.filter(token => token.f === f), counter = element('span', { className: 'count' }), unit = element('span', { className: 'visually-hidden' });
    const box = element('details', {}, element('summary', {}, element('span', {}, both(fr, en)), preview(own), counter, unit));
    const group = { level: ownLevel, own, box, counter, unit, items: null };
    group.show = () => {
      if (!group.items) {
        group.items = own.map(row);
        const ul = element('ul', { role: 'list' });
        if (own.some(token => token.d)) ul.append(element('li', { className: 'columns-names', 'aria-hidden': 'true' }, element('span'), element('span', {}, both('Clair', 'Light')), element('span', {}, both('Sombre', 'Dark')), element('span')));
        ul.append(...group.items);
        box.append(ul);
      }
      own.forEach((token, i) => { group.items[i].hidden = !matches(token); });
    };
    box.addEventListener('toggle', () => box.open && group.show());
    return group;
  });
  const NAMES = [['s', 'Intentions', 'Intentions'], ['c', 'Composants', 'Components'], ['p', 'Valeurs', 'Values']];
  const found = key => tokens.filter(token => token.l === key && matches(token)).length;
  const label = () => { levels.options = NAMES.map(([key, fr, en]) => ({ value: key, label: `${root.lang === 'fr' ? fr : en} ${found(key)}` })); };
  // start: the list goes back to its first family.
  const render = start => {
    const shown = groups.filter(group => group.level === level), n = found(level);
    if (start) list.replaceChildren(...shown.map(group => group.box));
    shown.forEach((group, i) => {
      const own = group.own.filter(matches).length;
      group.box.hidden = !own;
      group.counter.textContent = own;
      group.unit.textContent = own === 1 ? ' token' : ' tokens';
      if (words.length || start) group.box.open = words.length ? own > 0 && n <= 80 : i === 0;
      if (group.box.open) group.show();
    });
    list.hidden = !n; $('token-none').hidden = n > 0;
    label();
    clearTimeout(sayLater);
    if (words.length) sayLater = setTimeout(() => $('token-status').replaceChildren(both(`${n} token${n > 1 ? 's' : ''} trouvé${n > 1 ? 's' : ''}`, `${n} token${n === 1 ? '' : 's'} found`)), 1000);
  };
  field.addEventListener('agtc-input', event => {
    const text = event.detail.value.trim(), before = words.length;
    words = plain(text).split(/\s+/).filter(Boolean);
    render(before && !words.length);
    // Measured once typing has settled, and only when it reads like a token search:
    // anything else (an email, a pasted sentence) never leaves the page.
    clearTimeout(trackLater);
    const term = text.toLowerCase();
    if (/^[\p{L}\d .\/_-]{2,40}$/u.test(term) && term !== tracked) {
      trackLater = setTimeout(() => {
        tracked = term;
        window.agtcTrack?.('token_search', { search_term: term, results_count: ['c', 's', 'p'].reduce((sum, key) => sum + found(key), 0) });
      }, 1500);
    }
  });
  levels.addEventListener('change', event => { level = event.detail.value; render(true); });
  document.addEventListener('displaychange', () => { readColors(); label(); redraw(); });
  readColors(); render(true); pick(chosen);
})();
