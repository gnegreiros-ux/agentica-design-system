(() => {
const describeDecision = (module => {
// How a decision is described, in French and in English: [fr, en].
// Used twice: by pages.js, which writes the first decision in the page, and by the browser.
// before, after: how many linked decisions came before it, and after it.
module.exports = function describeDecision(node, before, after) {
  const day = locale => new Date(`${node.date}T12:00`).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  const states = { proposed: ['proposée', 'proposed'], deprecated: ['abandonnée', 'abandoned'], superseded: ['remplacée', 'superseded'] };
  const state = states[node.state] || ['', ''];
  const count = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;
  // The words carry the meaning, the color repeats it.
  const older = text => `<b class="before">${text}</b>`, newer = text => `<b class="after">${text}</b>`;
  const links = before && after ? [
    `Reliée à ${older(`${count(before, 'décision')} avant elle`)} et ${newer(`${after} après`)}`,
    `Linked to ${older(`${count(before, 'decision')} before it`)} and ${newer(`${after} after`)}`,
  ] : before ? [
    `Reliée à ${older(`${count(before, 'décision')} avant elle`)}`,
    `Linked to ${older(`${count(before, 'decision')} before it`)}`,
  ] : after ? [
    `Reliée à ${newer(`${count(after, 'décision')} après elle`)}`,
    `Linked to ${newer(`${count(after, 'decision')} after it`)}`,
  ] : ['Sans lien avec une autre décision', 'Not linked to any other decision'];
  const proposed = node.state === 'proposed';
  return {
    number: [`Décision ${node.id}${state[0] && `, ${state[0]}`}`, `Decision ${node.id}${state[1] && `, ${state[1]}`}`],
    title: node.title,
    date: [day('fr-CA'), day('en-CA')],
    author: node.by
      ? [`${proposed ? 'Proposée' : 'Décidée'} par ${node.by}`, `${proposed ? 'Proposed' : 'Decided'} by ${node.by}`]
      : ['Auteur non indiqué', 'Author not given'],
    links,
  };
};

return module.exports;
})({});
// The weave: every tick around the circle is a decision, every bundle of threads a real link.
// decisions.js holds the data: one more ADR in the repository, one more tick here.
// box: the element that gives the size and the place of the circle. onPick(index) runs on every choice.
// group: a few decisions shown together, with the threads between them (a component page).
// around: the page of one decision. Its linked decisions keep their number, a click opens one with onOpen(index),
// and the weave comes back to the decision of the page when the pointer leaves.
function createWeave(canvas, { nodes, links }, { box, start, group, around = false, onPick, onOpen }) {
  const N = nodes.length, TAU = Math.PI * 2, THREADS = 4;
  const ctx = canvas.getContext('2d'), host = canvas.parentElement;
  const still = window.matchMedia('(prefers-reduced-motion:reduce)');

  // Teal: the chosen decision and those before it. Crimson: those that came after.
  let color, font;
  const readColors = () => {
    const css = getComputedStyle(document.documentElement);
    const token = name => css.getPropertyValue(`--agtc-semantic-${name}`).trim();
    color = {
      dark: document.documentElement.dataset.theme === 'dark',
      ink: token('color-text-primary'), before: token('color-action-primary'), after: token('color-brand-accent-text'),
    };
    font = getComputedStyle(host).fontFamily;
  };
  const hue = i => i > chosen ? color.after : color.before;

  const near = nodes.map(() => new Set());
  for (const [a, b] of links) { near[a].add(b); near[b].add(a); }
  const grouped = new Set(group);
  let W, H, density, radius, centerX, centerY, wide = false;
  let chosen = start, mix = 1, grown = still.matches ? 1 : 0;
  let targetX = 0, targetY = 0, tiltX = 0, tiltY = 0;
  let frame = 0, last = 0, visible = true, pinned = false;

  // u: a place on the ring, counted in decisions. A slight bend gives depth and follows the pointer.
  function place(u) {
    const angle = -Math.PI / 2 + u / N * TAU;
    const c = Math.cos(tiltX * .42), s = Math.sin(tiltX * .42), d = Math.cos(tiltY * .34), e = Math.sin(tiltY * .34);
    const x0 = Math.cos(angle), y0 = Math.sin(angle), z0 = .1 * Math.cos(2 * angle + .5);
    const x = x0 * c + z0 * s, z1 = -x0 * s + z0 * c;
    const y = y0 * d - z1 * e, z = y0 * e + z1 * d;
    const k = 3.6 / (3.6 + z);
    return [centerX + x * radius * k, centerY + y * radius * k];
  }
  const outward = (p, px) => {
    const dx = p[0] - centerX, dy = p[1] - centerY, l = Math.hypot(dx, dy) || 1;
    return [p[0] + dx / l * px, p[1] + dy / l * px];
  };
  function line(a, b) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  function bundle(i, j, share, stroke, alpha, width) {
    ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.globalAlpha = alpha;
    for (let k = 0; k < THREADS; k++) {
      const s = (k / (THREADS - 1) - .5) * .86, a = place(i + s), b = place(j + s);
      line(a, [a[0] + (b[0] - a[0]) * share, a[1] + (b[1] - a[1]) * share]);
    }
  }
  function writeNumber(p, text, fill, size, weight, distance) {
    const o = outward(p, distance), a = Math.atan2(o[1] - centerY, o[0] - centerX), flip = Math.abs(a) > Math.PI / 2;
    ctx.save(); ctx.translate(o[0], o[1]); ctx.rotate(flip ? a + Math.PI : a);
    ctx.textAlign = flip ? 'right' : 'left'; ctx.textBaseline = 'middle';
    ctx.font = `${weight} ${size}px ${font}`; ctx.fillStyle = fill; ctx.globalAlpha = 1; ctx.fillText(text, 0, 1); ctx.restore();
  }
  const touches = (a, b) => a === chosen || b === chosen;

  function draw() {
    // Set on every drawing: an iPhone short of memory empties the canvas, and its scale with it.
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const now = grown * (N + 14), share = i => Math.min(1, Math.max(0, (now - i) / 14));
    if (color.dark) ctx.globalCompositeOperation = 'lighter';
    const web = !color.dark ? .13 : W < 700 ? .15 : .3;
    for (const [a, b] of links) if (share(b) && !touches(a, b)) bundle(b, a, share(b), color.ink, web, .6);
    ctx.globalCompositeOperation = 'source-over';
    for (const [a, b] of links) if (share(b) && !touches(a, b) && grouped.has(a) && grouped.has(b)) bundle(b, a, share(b), color.ink, .8, .8);
    for (const [a, b] of links) {
      if (!share(b) || !touches(a, b)) continue;
      const other = a === chosen ? b : a;
      bundle(chosen, other, share(b) * mix, hue(other), 1, other > chosen ? .8 : 1.1);
    }
    const numbers = wide || around || (group && radius > 90);
    let previous = -9, far = false;
    for (let i = 0; i < N && i <= now; i++) {
      const me = i === chosen, linked = me || near[chosen].has(i), p = place(i);
      ctx.globalAlpha = nodes[i].state === 'active' || linked ? 1 : .45;
      ctx.strokeStyle = linked ? hue(i) : color.ink; ctx.lineWidth = me ? 3 : grouped.has(i) ? 2.4 : 1.4;
      line(p, outward(p, 5 + Math.min(18, near[i].size * 1.3) + (me ? 7 : 0)));
      if (numbers && (me || grouped.has(i) || (linked && !group && mix > .6))) {
        // Two neighbors: the second number steps outward.
        far = around && previous === i - 1 && !far; previous = i;
        writeNumber(p, nodes[i].id, linked ? hue(i) : color.ink, me ? 15 : radius < 200 ? 11 : 12, me ? 700 : 500, far ? 62 : 34);
      }
    }
    ctx.globalAlpha = 1;
  }
  function tick(time) {
    frame = 0;
    const dt = Math.min(.05, (time - last) / 1e3 || .016); last = time;
    let more = false;
    if (grown < 1) { grown = Math.min(1, grown + dt / 2.6); more = true; }
    if (mix < 1) { mix = Math.min(1, mix + dt / .35); more = true; }
    const k = 1 - Math.exp(-dt * 5);
    tiltX += (targetX - tiltX) * k; tiltY += (targetY - tiltY) * k;
    if (Math.abs(targetX - tiltX) + Math.abs(targetY - tiltY) > .002) more = true;
    draw();
    if (more) redraw();
  }
  function redraw() { if (!frame && W && visible && !document.hidden) frame = requestAnimationFrame(tick); }
  function resize() {
    density = Math.min(devicePixelRatio || 1, 2);
    const r = host.getBoundingClientRect(), b = box.getBoundingClientRect();
    W = r.width; H = r.height; canvas.width = W * density; canvas.height = H * density;
    centerX = b.left - r.left + b.width / 2; centerY = b.top - r.top + b.height / 2;
    const half = Math.min(b.width, b.height) / 2;
    wide = !group && !around && half >= 260; radius = half - (wide ? 72 : around ? 88 : group ? 62 : 30);
    redraw();
  }
  function pick(i) {
    if (i < 0 || i >= N || i === chosen) return;
    chosen = i; mix = still.matches ? 1 : 0; onPick(i); redraw();
  }
  // The decision under the pointer: the nearest tick, extended outward to its number.
  function under(e, reach) {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best = -1, least = reach;
    for (let i = 0; i < N; i++) {
      const p = place(i), q = outward(p, 44), dx = q[0] - p[0], dy = q[1] - p[1];
      const t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / 1936));
      const d = Math.hypot(p[0] + dx * t - x, p[1] + dy * t - y);
      if (d < least) { least = d; best = i; }
    }
    return best;
  }
  host.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    if (!still.matches) { targetX = (e.clientX / innerWidth - .5) * 2; targetY = (e.clientY / innerHeight - .5) * 2; }
    const i = under(e, 12);
    canvas.style.cursor = i < 0 ? '' : 'pointer';
    if (i >= 0 && !pinned) pick(i);
    redraw();
  });
  // A click keeps the decision, a click beside it lets go.
  canvas.addEventListener('click', e => {
    const i = under(e, e.pointerType === 'touch' ? 28 : 16);
    if (onOpen && i >= 0 && e.pointerType !== 'touch') { onOpen(i); return; }
    pinned = i >= 0;
    if (pinned) pick(i);
  });
  if (around) host.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') { pinned = false; pick(start); } });
  readColors();
  document.addEventListener('displaychange', () => { readColors(); redraw(); });
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; redraw(); }).observe(canvas);
  document.addEventListener('visibilitychange', redraw);
  canvas.addEventListener('contextrestored', redraw);
  document.fonts.ready.then(redraw);
  return { pick: i => { pinned = true; pick(i); } };
}

window.agtcWeave = { createWeave, describeDecision };
})();
