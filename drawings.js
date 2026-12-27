(() => {
const createDrawings = (module => {
// The site's illustrations, drawn in code (ADR-118): a small isometric engine writes SVG.
// Colors are the variables declared in marketing.css, so a drawing follows the theme.
// No DOM here: build.js runs this file to read the size of each drawing, the browser to draw it.
// icons: the inner SVG of each Lucide icon, by name. Each drawing takes (phone, counts).
module.exports = function createDrawings(icons) {
const K = Math.cos(Math.PI / 6), f = n => +n.toFixed(1);
// Repeatable randomness: the same drawing on every visit.
const random = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };

function scene(w, h, ox, oy, seed) {
  const rnd = random(seed), g = () => (rnd() + rnd() + rnd() - 1.5) / 1.5, under = [], objects = [];
  // From the world (x to the right, y to the left, z up) to the screen, and back.
  const P = (x, y, z = 0) => [ox + (x - y) * K, oy + (x + y) / 2 - z], at = (sx, sy) => { const a = (sx - ox) / K / 2, b = sy - oy; return [b + a, b - a] };
  const d = pts => 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L'), face = (pts, c, style = '') => `<path class="${c}" d="${d(pts)}Z"${style && ` style="${style}"`}/>`;
  const put = (x, y, s, up = 0) => objects.push([x + y + up, s]);
  // A solid: an outline on the ground and a height. Each visible side is tinted by its direction.
  function prism(pts, z, h, m) {
    const n = pts.length; let s = '', low = [];
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n], nx = b[1] - a[1], ny = a[0] - b[0]; if (nx + ny <= 1e-6) continue;
      const t = Math.max(0, Math.min(1, .5 + (nx - ny) / Math.hypot(nx, ny) / 2)), q = [P(...a, z), P(...b, z), P(...b, z + h), P(...a, z + h)];
      s += `<path d="${d(q)}Z" style="fill:color-mix(in srgb,var(--${m}3) ${Math.round(t * 100)}%,var(--${m}2));stroke:none"/>`; low.push(q[0], q[1]);
      const sharp = n <= 12; if (sharp) s += `<path class="${m}e" d="${d([q[0], q[1]])}M${f(q[1][0])} ${f(q[1][1])}L${f(q[2][0])} ${f(q[2][1])}M${f(q[0][0])} ${f(q[0][1])}L${f(q[3][0])} ${f(q[3][1])}"/>`;
    }
    if (n > 12) { const L = low.reduce((a, b) => a[0] < b[0] ? a : b), R = low.reduce((a, b) => a[0] > b[0] ? a : b); low.sort((a, b) => a[0] - b[0]); s += `<path class="${m}e" d="${d([[L[0], L[1] - h], ...low, [R[0], R[1] - h]])}"/>` }
    return s + face(pts.map(p => P(...p, z + h)), m + '1');
  }
  const rect = (x, y, w, l) => [[x, y], [x + w, y], [x + w, y + l], [x, y + l]];
  // Centered plate with cut corners.
  const plate = (x, y, w, l, c = 14) => { const a = x - w / 2, b = x + w / 2, e = y - l / 2, h = y + l / 2; return [[a + c, e], [b - c, e], [b, e + c], [b, h - c], [b - c, h], [a + c, h], [a, h - c], [a, e + c]] };
  const disc = (x, y, r, n = 60) => Array.from({length: n}, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI)]);
  const box = (x, y, z, w, l, h, m) => prism(rect(x, y, w, l), z, h, m);
  // Draw on a face: 'x' looks right, 'y' looks left, 'z' lies flat.
  const M = {x: [K, -.5, 0, 1], y: [K, .5, 0, 1], z: [K, .5, -K, .5]};
  const on = (side, x, y, z, s, k = 1) => { const [a, b] = P(x, y, z); return `<g transform="matrix(${M[side].map(v => +(v * k).toFixed(4)).join()},${f(a)},${f(b)})">${s}</g>` };
  const icon = (n, c = 'i') => `<g class="${c}">${icons[n]}</g>`;
  // A sheet standing on a plate: text, code, checklist, layout, bars or icon.
  function sheet(x, y, z, side, w, h, what, m = 'p', name) {
    const t = 7, s = side === 'y' ? box(x - w / 2, y - t / 2, z, w, t, h, m) : box(x - t / 2, y - w / 2, z, t, w, h, m); let r = '', u = w / 100;
    const line = (a, b, v, c) => `<path class="${c}" d="M${f(a)} ${f(v)}H${f(b)}"/>`;
    if (what === 'text') for (let i = 0; i < 6; i++) r += line(w * .14, w * (i % 3 === 2 ? .56 : .86), h * (.2 + i * .12), i ? 'l' : 'm');
    if (what === 'code') { const A = [[0, 26, 40], [1, 20, 46], [2, 16, 22], [2, 30, 18], [1, 34, 0], [2, 24, 26], [0, 12, 0]]; A.forEach(([i, a, b], k) => { const v = h * (.17 + k * .11), o = w * (.13 + i * .09); r += line(o, o + a * u, v, k === 3 ? 'k' : 'm'); if (b) r += line(o + (a + 7) * u, o + (a + 7 + b * .8) * u, v, 'l') }) }
    if (what === 'list') for (let i = 0; i < 4; i++) { const v = h * (.2 + i * .2), q = h * .1; r += `<path class="l" d="M${f(w * .13)} ${f(v - q / 2)}h${f(q)}v${f(q)}h${f(-q)}z"/><path class="m" d="M${f(w * .13 + q * .22)} ${f(v)}l${f(q * .22)} ${f(q * .22)}l${f(q * .4)} ${f(-q * .46)}"/>` + line(w * .13 + q * 1.7, w * (i % 2 ? .7 : .86), v, 'l') }
    if (what === 'page') r += `<rect class="b" x="${f(w * .12)}" y="${f(h * .13)}" width="${f(w * .34)}" height="${f(h * .36)}"/><rect class="b2" x="${f(w * .54)}" y="${f(h * .13)}" width="${f(w * .34)}" height="${f(h * .16)}"/><rect class="k2" x="${f(w * .54)}" y="${f(h * .35)}" width="${f(w * .34)}" height="${f(h * .14)}"/>` + line(w * .12, w * .88, h * .62, 'l') + line(w * .12, w * .74, h * .73, 'l') + line(w * .12, w * .82, h * .84, 'l');
    if (what === 'bars') [.34, .56, .44, .72].forEach((v, i) => { r += `<rect class="${i === 3 ? 'k2' : 'b'}" x="${f(w * (.14 + i * .19))}" y="${f(h * (.86 - v * .9))}" width="${f(w * .13)}" height="${f(h * v * .9)}"/>` });
    if (what === 'icon') { const k = Math.min(w, h) * .74 / 24; r = `<g transform="translate(${f((w - 24 * k) / 2)},${f((h - 24 * k) / 2)}) scale(${k.toFixed(3)})">${icon(name)}</g>` }
    return s + (side === 'y' ? on('y', x - w / 2, y + t / 2, z + h, r) : on('x', x + t / 2, y + w / 2, z + h, r));
  }
  // A standing disc with an icon.
  function badge(x, y, z, side, r, name, m = 'p') {
    const e = Math.max(6, r * .22), c = k => side === 'y' ? on('y', x, y + k, z, `<circle r="${r}"/>`) : on('x', x + k, y, z, `<circle r="${r}"/>`); let s = '';
    for (let i = 0; i <= e; i += 1.5) s += c(i); const k = r * 1.28 / 24;
    return `<g class="${m}s">${s}</g><g class="${m}f">${c(e)}</g>` + on(side, side === 'y' ? x : x + e, side === 'y' ? y + e : y, z, `<g transform="translate(${f(-12 * k)},${f(-12 * k)}) scale(${k.toFixed(3)})">${icon(name, m === 's' ? 'i on' : 'i')}</g>`);
  }
  // The outline of a standing person, as x, y pairs.
  const BODY = [0,-100,-1.122,-99.87,-2.244,-99.51,-3.2,-99,-3.922,-98.35,-4.478,-97.54,-4.9,-96.6,-5.193,-95.47,-5.352,-94.2,-5.4,-93,-5.341,-91.93,-5.17,-90.93,-4.9,-90,-4.481,-89.13,-3.963,-88.32,-3.5,-87.6,-3.122,-87.06,-2.8,-86.61,-2.6,-86,-2.474,-85.07,-2.47,-83.98,-2.8,-83,-3.6,-82.24,-4.733,-81.6,-6,-81,-7.441,-80.53,-9.015,-80.1,-10.4,-79.4,-11.49,-78.39,-12.38,-77.11,-13.1,-75.4,-13.6,-73.11,-13.93,-70.4,-14.2,-67.5,-14.44,-64.43,-14.63,-61.19,-14.8,-58,-14.97,-54.89,-15.12,-51.83,-15.2,-49,-15.2,-46.39,-15.14,-44.01,-15,-42,-14.77,-40.4,-14.46,-39.18,-14.1,-38.4,-13.66,-38.12,-13.16,-38.28,-12.7,-38.8,-12.32,-39.76,-11.97,-41.08,-11.6,-42.4,-11.09,-43.87,-10.55,-45.33,-10.3,-46,-10.27,-45.04,-10.2,-42.74,-10.1,-40,-10.01,-37,-9.9,-33.56,-9.7,-30,-9.348,-26.37,-8.907,-22.63,-8.5,-19,-8.159,-15.42,-7.852,-11.96,-7.6,-9,-7.348,-6.733,-7.152,-4.978,-7.2,-3.6,-7.681,-2.667,-8.407,-2.111,-9,-1.6,-9.333,-0.9185,-9.533,-0.2815,-9.6,0,-3,0,-2.974,-0.8519,-2.904,-3.037,-2.8,-6,-2.67,-9.889,-2.507,-14.56,-2.3,-19,-2.03,-22.91,-1.715,-26.59,-1.4,-30,-1.033,-33.65,-0.6667,-37.02,-0.5,-38.5,0.5,-38.5,0.6593,-37.02,1.019,-33.65,1.4,-30,1.767,-26.59,2.156,-22.91,2.5,-19,2.781,-14.56,3.019,-9.889,3.2,-6,3.319,-3.037,3.381,-0.8519,3.4,0,9.8,0,9.726,-0.2815,9.519,-0.9185,9.2,-1.6,8.67,-2.111,8.03,-2.667,7.6,-3.6,7.541,-4.978,7.693,-6.733,7.9,-9,8.119,-11.96,8.393,-15.42,8.7,-19,9.074,-22.63,9.481,-26.37,9.8,-30,9.959,-33.56,10.03,-37,10.1,-40,10.22,-42.74,10.34,-45.04,10.4,-46,10.57,-45.35,10.95,-43.94,11.3,-42.6,11.52,-41.53,11.72,-40.53,12,-39.8,12.43,-39.34,12.94,-39.15,13.4,-39.4,13.79,-40.18,14.13,-41.4,14.4,-43,14.57,-45.01,14.66,-47.39,14.7,-50,14.69,-52.85,14.61,-55.93,14.5,-59,14.35,-62.06,14.15,-65.12,13.9,-68,13.63,-70.72,13.31,-73.26,12.8,-75.4,12.04,-77.01,11.09,-78.21,10,-79.2,8.726,-79.94,7.319,-80.46,6,-81,4.763,-81.61,3.615,-82.25,2.8,-83,2.47,-83.98,2.474,-85.07,2.6,-86,2.8,-86.61,3.122,-87.06,3.5,-87.6,3.963,-88.32,4.481,-89.13,4.9,-90,5.17,-90.93,5.341,-91.93,5.4,-93,5.352,-94.2,5.193,-95.47,4.9,-96.6,4.478,-97.54,3.922,-98.35,3.2,-99,2.244,-99.51,1.122,-99.87];
  // A person, h high. Same material as the cubes: a face, an edge on the right, a light edge on top.
  function person(x, y, z, h, e = Math.max(5, h * .055), m = 's') {
    const k = h / 100, Q = []; for (let i = 0; i < BODY.length; i += 2) Q.push([BODY[i] * k, -BODY[i + 1] * k]);
    const q = Array(9).fill(''), S = (p, w) => P(x + p[0], y + w, z + p[1]);
    Q.forEach((p, i) => { const r = Q[(i + 1) % Q.length], u = p[1] - r[1], v = r[0] - p[0], l = Math.hypot(u, v), a = Math.max(0, -u / l), b = Math.max(0, -v / l); if (a + b < .02) return; q[Math.round(b / (a + b) * 8)] += d([S(p, e / 2), S(r, e / 2), S(r, -e / 2), S(p, -e / 2)]) + 'Z' });
    return `<path class="${m}e ar" d="${q.join('')}"/>` + q.map((p, i) => p && `<path class="tr" d="${p}" style="--c:color-mix(in srgb,var(--${m}1) ${i * 12.5}%,var(--${m}3))"/>`).join('') + `<path class="${m}e" d="${d(Q.map(p => S(p, e / 2)))}Z" style="fill:var(--${m}2)"/>`;
  }
  // A bundle: parallel threads, and dots that follow them.
  function threads(a, b, {bend = 0, n = 7, w0 = 16, w1 = 16, c = 't', scatter = 60, wide = 26, dot = 'o'} = {}) {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(dx, dy), [nx, ny] = [-dy / L, dx / L], q = [a, [a[0] + dx * .36 + nx * bend, a[1] + dy * .36 + ny * bend], [a[0] + dx * .66 - nx * bend, a[1] + dy * .66 - ny * bend], b]; let s = '', D = ['', '', ''];
    for (let i = 0; i < n; i++) { const o = n > 1 ? i / (n - 1) - .5 : 0, W = [w0, wide * .8, wide * .7, w1]; s += 'M' + q.map((p, j) => (j === 1 ? 'C' : '') + f(p[0] + nx * o * W[j]) + ' ' + f(p[1] + ny * o * W[j])).join(' ') }
    for (let i = 0; i < scatter; i++) { const t = rnd(), u = 1 - t, z = g() * wide * (.5 + Math.sin(t * Math.PI)), X = j => u * u * u * q[0][j] + 3 * u * u * t * q[1][j] + 3 * u * t * t * q[2][j] + t * t * t * q[3][j]; D[i % 5 === 0 ? 2 : i % 2] += `M${f(X(0) + nx * z)} ${f(X(1) + ny * z)}h0` }
    under.push(`<path class="${c}" d="${s}"/>` + D.map((p, i) => `<path class="${dot} o${i}" d="${p}"/>`).join(''));
  }
  const cubes = (n, r0, r1, m, clear = () => false) => { for (let i = 0, k = 0; i < n && k < n * 8; k++) { const a = rnd() * 6.283, r = r0 + (r1 - r0) * Math.sqrt(rnd()), sx = ox + Math.cos(a) * r, sy = oy + Math.sin(a) * r * h / w; if (sx < 12 || sx > w - 12 || sy < 16 || sy > h - 8 || clear(sx, sy)) continue; const [x, y] = at(sx, sy), c = 6 + rnd() * 9; under.push(box(x, y, 0, c, c, c, m)); i++ } };
  // A few cubes at the foot of a shape, on its own grid: the ground, then [x, y, side].
  const around = (sol, ...L) => L.forEach(([x, y, c]) => put(x, y, box(x - c / 2, y - c / 2, sol, c, c, c, 'p')));
  const svg = (extra, top = 0) => `<svg viewBox="0 ${-top} ${w} ${h + top}" aria-hidden="true" focusable="false"><g class="back">${under.join('')}</g>${extra || ''}${objects.sort((a, b) => a[0] - b[0]).map(o => o[1]).join('')}</svg>`;
  return {rnd, g, P, at, d, face, put, prism, rect, plate, disc, box, on, icon, sheet, badge, person, threads, cubes, around, under, objects, svg, w, h, ox, oy};
}

const D = {};
// Scattered decisions: a person in the center, their sources all around.
D.context = m => {
  const s = m ? scene(760, 900, 380, 470, 5) : scene(1536, 940, 768, 500, 5), {P, at, put, prism, plate, box, sheet, badge, person, disc, on} = s, H = 12;
  const base = (sx, sy, z = 118) => { const [x, y] = at(sx, sy); return [x, y, prism(plate(x, y, z, z), 0, H, 'p')] };
  const O = {
    papers: (x, y) => [[-24, -20, 12], [22, 16, 7], [-14, 34, 4]].map(([a, b, n]) => { let r = ''; for (let i = 0; i < n; i++) r += box(x + a - 24 + s.g() * 5, y + b - 18 + s.g() * 5, H + i * 5, 46, 36, 4, 'w'); return r }).join(''),
    bars: (x, y) => [[-36, 62, 's'], [-12, 40, 's'], [12, 54, 's'], [36, 88, 'c']].map(([a, h, c]) => box(x + a - 9, y - 10, H, 18, 20, h, c)).join(''),
    network: (x, y) => { const q = [[-40, -8, 34], [34, -38, 26], [36, 22, 62], [-22, 40, 8], [-2, -4, 84]], c = q.map(a => P(x + a[0], y + a[1], H + a[2] + 8)); return `<path class="t" d="${[[0, 3], [1, 2], [2, 3], [4, 0], [4, 2], [4, 1], [0, 2]].map(([a, b]) => s.d([c[a], c[b]])).join('')}"/>` + q.map((a, i) => box(x + a[0] - 8, y + a[1] - 8, H + a[2], 16, 16, 16, i === 2 ? 'c' : 's')).join('') },
    chat: (x, y) => sheet(x, y, H, 'y', 92, 78, 'icon', 'p', 'messages-square'),
    time: (x, y) => badge(x, y, H + 46, 'y', 44, 'clock'),
    code: (x, y) => sheet(x, y, H, 'y', 104, 84, 'code'),
    page: (x, y) => sheet(x - 14, y - 20, H, 'y', 72, 74, 'page') + sheet(x + 18, y + 22, H, 'y', 66, 58, 'text'),
    settings_: (x, y) => [[-26, -26, 30], [26, -26, 18], [-26, 26, 12], [26, 26, 24]].map(([a, b, h], i) => box(x + a - 21, y + b - 21, H, 42, 42, h, i === 3 ? 's' : 'p') + on('z', x + a - 13, y + b - 13, H + h, `<g transform="scale(1.083)">${s.icon('settings', i === 3 ? 'i on' : 'i')}</g>`)).join(''),
    approval: (x, y) => badge(x, y, H + 44, 'x', 42, 'shield-check', 's'),
    book: (x, y) => { let r = ''; for (const k of [0, 5, 10]) r += s.face([P(x - 46, y - 30, H + 12 + k), P(x, y - 30, H + k), P(x, y + 34, H + k), P(x - 46, y + 34, H + 12 + k)], 'w1') + s.face([P(x, y - 30, H + k), P(x + 46, y - 30, H + 12 + k), P(x + 46, y + 34, H + 12 + k), P(x, y + 34, H + k)], 'w1'); const l = []; for (let i = 0; i < 6; i++) { const v = y - 20 + i * 9; l.push(s.d([P(x - 38, v, H + 20), P(x - 8, v, H + 12)]), s.d([P(x + 8, v, H + 12), P(x + (i % 3 ? 38 : 26), v, H + 20)])) } return r + `<path class="wl" d="${l.join('')}"/>` },
    blocks_: (x, y) => [[-40, -40, 34, 40], [2, -38, 30, 24], [-38, 2, 32, 56], [6, 4, 34, 34], [40, 34, 16, 14], [-8, 42, 18, 16]].map(([a, b, c, h], i) => box(x + a, y + b, H, c, c, h, i === 1 ? 'p' : 's')).join(''),
    folders: (x, y) => [-32, -8, 16, 40].map((b, i) => sheet(x - 4, y + b, H, 'y', 78, 54 - (i % 2) * 8, 'blank', i % 2 ? 's' : 'p')).join(''),
    team: (x, y) => [[-30, -30], [6, -34], [-34, 8], [4, 2], [38, -6], [-4, 38], [36, 32]].map(([a, b]) => person(x + a, y + b, H, 62)).join('')
  };
  const T = m ? [['papers', 122, 210, 1], ['network', 372, 150], ['time', 632, 206], ['code', 652, 440], ['page', 634, 690], ['approval', 402, 812], ['blocks_', 134, 728], ['team', 104, 468, 1]]
    : [['papers', 150, 238, 1], ['bars', 446, 172], ['network', 748, 142], ['chat', 1046, 158], ['time', 1296, 236], ['code', 1420, 432], ['page', 1386, 652], ['settings_', 1160, 826], ['approval', 900, 866], ['book', 634, 866], ['blocks_', 342, 806], ['folders', 136, 640, 1], ['team', 118, 440, 1]];
  const C = [s.ox, s.oy], N = m ? 118 : 190;
  T.forEach(([n, sx, sy, red], i) => { const a = Math.atan2(sy - C[1], sx - C[0]), k = m ? 78 : 124; s.threads([sx - Math.cos(a) * 40, sy - Math.sin(a) * 26], [C[0] + Math.cos(a) * k, C[1] + Math.sin(a) * k * .62], {bend: (i % 2 ? 1 : -1) * (m ? 16 : 34), c: red ? 'tc' : 't', dot: red ? 'oc' : 'o', scatter: m ? 50 : 170, wide: m ? 22 : 40, w0: 26, w1: 12});
    const [x, y, p] = base(sx, sy, m ? 118 : 124); put(x, y, p + O[n](x, y)) });
  s.cubes(m ? 16 : 54, m ? 180 : 260, m ? 400 : 800, 'p', (x, y) => T.some(t => Math.hypot(x - t[1], (y - t[2] + 30) * 1.2) < 112));
  put(0, 0, prism(plate(0, 0, N + 40, N + 40, 34), -16, 14, 'p') + prism(plate(0, 0, N, N, 30), -2, 14, 'p') + [.40, .31, .2].map((r, i) => `<path class="r r${i}" d="${s.d(disc(0, 0, N * r).map(q => P(...q, 12)))}Z"/>`).join('') + person(0, 0, 12, m ? 170 : 232));
  return s.svg();
};

// Agents propose, a person decides: four stations, a loop, a person in the center.
D.human = m => {
  const s = scene(1200, 980, 600, 560, 9), {P, at, put, prism, plate, disc, sheet, badge, person, box} = s, H = 14;
  const S = [[170, 372], [1030, 372], [1030, 740], [170, 740]];
  // The loop: the usual bundle. At its end the threads spread, then meet: they draw the arrow themselves.
  const R = [470, 362], q = Math.PI, ring = (t, o) => [600 + Math.cos(t) * (R[0] + o), 560 + Math.sin(t) * (R[1] + o)];
  const nf = m ? 5 : 7, arc = (a, b) => { const L = Math.abs(b - a) * 418, head = 44 / 418, w = 13, W = 27, neck = b - head; let p = '';
    for (let i = 0; i < nf; i++) { const o = i / (nf - 1) * 2 - 1, r = []; for (let j = 0; j <= 30; j++) r.push(ring(a + (neck - a) * j / 30, o * w)); if (o) r.push(ring(neck, o * W)); p += s.d([...r, ...[.33, .66, 1].map(v => ring(neck + head * v, o * W * (1 - v)))]) }
    const D = ['', '', '']; for (let i = 0; i < L * (m ? .14 : .42); i++) { const t = a + (neck - a) * s.rnd(), p = ring(t, s.g() * 34); D[i % 5 === 0 ? 2 : i % 2] += `M${f(p[0])} ${f(p[1])}h0` }
    s.under.push(`<path class="t" d="${p}"/>` + D.map((p, i) => `<path class="o o${i}" d="${p}"/>`).join('')) };
  arc(-q * .462, -q * .235); arc(-q * .13, q * .016); arc(q * .235, q * .425); arc(q * .555, q * .765); arc(q * .9, q * 1.1); arc(q * 1.235, q * 1.43);
  // Each station talks to the person.
  for (const [x, y] of S) { const a = Math.atan2(y - 560, x - 600); s.threads([x + (600 - x) * .22, y + (560 - y) * .22], [600 + Math.cos(a) * 224, 560 + Math.sin(a) * 170], {n: m ? 3 : 5, bend: 12 * Math.sign(x - 600) * Math.sign(y - 560), scatter: m ? 14 : 40, wide: 24, w0: 18, w1: 18}) }
  s.threads([600, 190], [600, 452], {n: m ? 5 : 7, bend: 0, scatter: m ? 24 : 70, wide: 30, w0: 24, w1: 24});
  s.cubes(26, 380, 760, 'p', (x, y) => S.some(t => Math.hypot(x - t[0], y - t[1] + 50) < 150) || Math.abs(x - 600) < 330 && y > 160 && y < 890 || Math.abs(x - 600) < 150 || Math.abs(Math.hypot((x - 600) / R[0], (y - 560) / R[1]) - 1) < .14);
  const st = (sx, sy, w, r) => { const [x, y] = at(sx, sy); put(x, y, prism(plate(x, y, w, w, 20), 0, H, 'p') + r(x, y)) };
  st(170, 372, 184, (x, y) => [[-34, -30, 15], [34, 14, 9], [-28, 46, 5]].map(([a, b, n]) => { let r = ''; for (let i = 0; i < n; i++) r += box(x + a - 34 + s.g() * 6, y + b - 25 + s.g() * 6, H + i * 6, 66, 50, 5, 'w'); return r }).join(''));
  st(1030, 372, 184, (x, y) => sheet(x, y, H, 'y', 150, 118, 'code')); st(1030, 740, 184, (x, y) => sheet(x, y, H, 'x', 150, 118, 'list')); st(170, 740, 184, (x, y) => sheet(x, y, H, 'y', 150, 118, 'page'));
  // The agent proposes, at the top. The person stands in the center.
  { const [x, y] = at(600, 150); put(x, y, prism(disc(x, y, 84), 0, H, 'p') + prism(disc(x, y, 62), H, 10, 'p') + badge(x, y, H + 62, 'y', 50, 'bot')) }
  put(0, 0, prism(disc(0, 0, 178), -18, 16, 'p') + prism(disc(0, 0, 146), -2, 16, 'p') + [116, 88, 58].map((r, i) => `<path class="r r${i}" d="${s.d(disc(0, 0, r).map(p => P(...p, 14)))}Z"/>`).join('') + person(0, 0, 14, 206));
  { const [x, y] = at(600, 898); put(x, y, prism(disc(x, y, 66), 0, H, 's') + s.on('z', x, y, H, `<g transform="rotate(-45) scale(3) translate(-12,-12)">${s.icon('check', 'i on')}</g>`)) }
  return s.svg();
};

// Frameworks come and go, decisions stay: one thread per decision, from the roots to the leaves.
D.tree = (m, [decisions]) => {
  const s = m ? scene(860, 1072, 430, 800, 11) : scene(1536, 1120, 768, 800, 11), {rnd, g, P, at, put, prism, plate, disc, box, under} = s, X = s.ox, k = m ? .74 : 1;
  const N = decisions, tone = ['', '', ''], under_ = ['', '', ''], leaf = ['', '', ''], dots = ['', ''];
  // Smooths a list of points.
  const curve = q => { let r = `M${f(q[0][0])} ${f(q[0][1])}`; for (let i = 0; i < q.length - 1; i++) { const a = q[i - 1] || q[i], b = q[i], c = q[i + 1], e = q[i + 2] || c; r += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}` } return r };
  const pt = (sp, t) => { const u = Math.min(.9999, Math.max(0, t)) * (sp.length - 1), i = Math.floor(u), v = u - i, a = sp[i - 1] || sp[i], b = sp[i], c = sp[i + 1], e = sp[i + 2] || c, h = j => .5 * (2 * b[j] + (c[j] - a[j]) * v + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * v * v + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * v * v * v); return [h(0), h(1)] };
  const Y = y => m ? 800 - (800 - y) * .86 : y, XX = x => X + (x - 768) * (m ? .62 : 1);
  // The main branches, from the trunk to the sky.
  const S = [[[712, 414], [654, 306], [590, 212], [540, 122]], [[728, 402], [676, 286], [640, 176], [622, 70]], [[746, 398], [718, 274], [704, 160], [690, 44]], [[766, 396], [772, 270], [784, 156], [784, 36]], [[792, 400], [832, 280], [858, 170], [890, 58]], [[812, 410], [900, 310], [990, 210], [1090, 150]], [[824, 424], [930, 366], [1060, 316], [1176, 300]], [[826, 446], [950, 424], [1090, 430], [1216, 452]], [[820, 470], [940, 486], [1070, 540], [1180, 590]]].map(q => q.map(([a, b]) => [XX(a), Y(b)]));
  const ends = [[1146, 150, 'code-xml', 124], [1246, 300, 'globe', 118], [1290, 456, 'puzzle', 112], [1240, 610, 'user', 106]];
  for (let i = 0; i < N; i++) {
    const b = Math.floor(i / N * S.length), sp = S[b], o = (i + .5) / N * 2 - 1, j = (i * 37 % N) / N, back = i % 3;
    // Root: the thread follows a large root, then leaves it for its own tip.
    const G = 13, gr = Math.floor(i / N * G), in_ = (i / N * G) % 1 - .5, A0 = Math.PI * (1.42 - (gr + .5) / G * 1.84), wav = (gr % 2 ? 1 : -1) * .075, rr = (230 + rnd() * 128) * k, R = (r, an) => [X + Math.cos(an) * r * 1.22, 800 + Math.sin(an) * r * .7];
    const root = [R(rr, A0 + in_ * .5 + wav * .4 + g() * .03), R(rr * .82, A0 + in_ * .36 - wav), R(rr * .62, A0 + in_ * .16 + wav), R(rr * .42, A0 + in_ * .07 - wav * .5), [X, 790]];
    const ph = o * Math.PI * .5, fr0 = i % 2 ? 1 : -.55, trunk = [[X + Math.sin(ph) * 104 * k, 768 + Math.cos(ph) * 27 * fr0 * k], [X + Math.sin(ph) * 74 * k + g() * 3, 716 + Math.cos(ph) * 6 * fr0], [X + o * 56 * k + g() * 4, 640], [X + o * 50 * k + g() * 5, Y(560)], [X + o * 62 * k + g() * 5, Y(480)]];
    const fr = .5 + .5 * ((i % 13) / 12), mid = [.12, .3, .5, .7, .86].filter(t => t < fr - .08).map(t => { const p = pt(sp, t); return [p[0] + g() * 9 * (1 - t), p[1] + g() * 9 * (1 - t)] }), q = pt(sp, fr), q0 = pt(sp, fr - .06), a = Math.atan2(q[1] - q0[1], q[0] - q0[0]) + (i % 2 ? 1 : -1) * (.35 + rnd() * .55), L = (44 + rnd() * 74) * (m ? .72 : 1), tip = [q[0] + Math.cos(a) * L, q[1] + Math.sin(a) * L], half = [q[0] + Math.cos(a * .9) * L * .5, q[1] + Math.sin(a * .9) * L * .5];
    tone[back] += curve([...trunk, ...mid, q, half, tip]); under_[back] += curve(root);
    // Leaves, along the twig.
    for (let v = 0; v < 6; v++) { const t = v / 5, c = [q[0] + (tip[0] - q[0]) * t, q[1] + (tip[1] - q[1]) * t], A = v === 5 ? a : a + (v % 2 ? 1 : -1) * (.6 + rnd() * .4), l = (11 + rnd() * 9) * (m ? .8 : 1), n = [c[0] + Math.cos(A) * l, c[1] + Math.sin(A) * l], x = [-Math.sin(A) * l * .3, Math.cos(A) * l * .3], h = [(c[0] + n[0]) / 2, (c[1] + n[1]) / 2]; leaf[(v + i) % 3] += `M${f(c[0])} ${f(c[1])}Q${f(h[0] + x[0])} ${f(h[1] + x[1])} ${f(n[0])} ${f(n[1])}Q${f(h[0] - x[0])} ${f(h[1] - x[1])} ${f(c[0])} ${f(c[1])}Z` }
    for (let v = 0; v < 5; v++) { const t = rnd(), c = pt(root, t * .8); dots[v % 2] += `M${f(c[0] + g() * 7)} ${f(c[1] + g() * 5)}h0` }
  }
  // The ground, the roots, then the base and the tree.
  under.push(prism(disc(0, 0, m ? 312 : 384, 90), -40, 32, 'z'));
  let grain = ''; for (let i = 0; i < 520; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * (m ? 304 : 374), p = P(Math.cos(a) * r, Math.sin(a) * r, -8); grain += `M${f(p[0])} ${f(p[1])}h0` } under.push(`<path class="oz" d="${grain}"/>`);
  const wood = w => w.map((t, i) => `<path class="t t${i}" d="${t}"/>`).join('');
  under.push(wood(under_) + `<path class="o o0" d="${dots[0]}"/><path class="o o1" d="${dots[1]}"/>`);
  // Three old frameworks: cubes coming apart. The face turned to the tree stays whole and carries the icon.
  const old = ([sx, sy, n, c, name, seed]) => { const [x, y] = at(sx, sy), S = n * c, r = [], q = random(seed), have = {}; let fly = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let l = 0; l < n; l++) { const t = ((n - 1 - i) * .4 + j * .8 + l / 3) / (n * 1.45); have[[i, j, l]] = i === n - 1 && j < n - 1 || q() > t * t * 1.3 }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let l = 0; l < n; l++) if (have[[i, j, l]]) { if (have[[i + 1, j, l]] && have[[i, j + 1, l]] && have[[i, j, l + 1]]) continue; r.push([i + j + l, box(x + i * c, y + j * c, l * c, c, c, c, 'g')]) } else if (q() < .42) { const e = c * (.25 + q() * .4), v = 20 + q() * 90, p = at(...P(x + i * c, y + j * c, l * c)); fly += box(p[0] - v * .5, p[1] + v * .8, 0, e, e, e, 'g') }
    const h = S * .6 / 24;
    return fly + r.sort((a, b) => a[0] - b[0]).map(o => o[1]).join('') + box(x + S, y + S * .06, S * .06, 5, S * .88, S * .88, 'q') + s.on('x', x + S + 5, y + S * .5 + 12 * h, S * .5 + 12 * h, `<g transform="scale(${h.toFixed(3)})">${s.icon(name, 'i red')}</g>`) };
  const cube = (sx, sy, c, name) => { const [x, y] = at(sx, sy), h = c * .6 / 24; return box(x - c / 2, y - c / 2, 0, c, c, c, 's') + box(x - c * .44, y + c / 2, c * .06, c * .88, 5, c * .88, 'q') + s.on('y', x - 12 * h, y + c / 2 + 5, c / 2 + 12 * h, `<g transform="scale(${h.toFixed(3)})">${s.icon(name, 'i net')}</g>`) };
  const Z = m ? [[132, 200, 4, 23, 'server', 3], [102, 372, 4, 22, 'database', 8], [126, 548, 4, 21, 'code-xml', 21]] : [[318, 164, 5, 22, 'server', 3], [190, 352, 5, 21, 'database', 8], [262, 566, 5, 20, 'code-xml', 21]];
  // Their branches grow from the same trunk: the threads rise from the roots, turn crimson and lose their leaves.
  const dead = ['', '', ''], fade = ['', ''], F = 12;
  Z.forEach(([zx, zy, n, c], b) => { const A = [zx + n * c * K + 4, zy - n * c * .08], s0 = [X - [54, 60, 62][b] * k, Y([436, 462, 492][b])], dx = A[0] - s0[0], dy = A[1] - s0[1], sp = [s0, [s0[0] + dx * .32, s0[1] + dy * [.26, .3, .1][b]], [s0[0] + dx * .68, s0[1] + dy * [.66, .74, .56][b]], A];
    for (let i = 0; i < F; i++) { const o = -.98 + (b * F + i) / (3 * F) * .62, ph = o * Math.PI * .5, front = i % 2 ? 1 : -.55, plug = i % 3 === 0;
      const trunk = [[X + Math.sin(ph) * 104 * k, 768 + Math.cos(ph) * 27 * front * k], [X + Math.sin(ph) * 74 * k + g() * 3, 716 + Math.cos(ph) * 6 * front], [X + o * 56 * k + g() * 4, 640], [X + o * 51 * k + g() * 4, Y(560)]];
      const fr = plug ? 1 : .42 + .5 * (i / F), mid = [0, .14, .3, .5, .7, .86].filter(t => t < fr - .08).map(t => { const p = pt(sp, t); return [p[0] + g() * 8 * (1.1 - t), p[1] + g() * 9 * (1.1 - t)] });
      if (plug) { dead[(i + b) % 3] += curve([...trunk, ...mid, [A[0] - 8, A[1] + (i / 3 - 1.5) * n * c * .16]]); continue }
      const q = pt(sp, fr), q0 = pt(sp, fr - .06), a = Math.atan2(q[1] - q0[1], q[0] - q0[0]) + (i % 2 ? 1 : -1) * (.4 + rnd() * .45), L = (40 + rnd() * 62) * (m ? .72 : 1), tip = [q[0] + Math.cos(a) * L, q[1] + Math.sin(a) * L], half = [q[0] + Math.cos(a * .97) * L * .5, q[1] + Math.sin(a * .97) * L * .5];
      dead[(i + b) % 3] += curve([...trunk, ...mid, q, half, tip]);
      for (let v = 0; v < 5; v++) { const t = .2 + v / 5, off = v % 2 && rnd() < .75, w = off ? 16 + rnd() * 74 : 0, c = [q[0] + (tip[0] - q[0]) * t - w * .5 + g() * 8 * (off ? 1 : 0), q[1] + (tip[1] - q[1]) * t + w], B = off ? rnd() * 6.283 : a + (v % 2 ? 1 : -1) * (.6 + rnd() * .4), l = (10 + rnd() * 8) * (m ? .8 : 1), n = [c[0] + Math.cos(B) * l, c[1] + Math.sin(B) * l], x = [-Math.sin(B) * l * .3, Math.cos(B) * l * .3], h = [(c[0] + n[0]) / 2, (c[1] + n[1]) / 2]; fade[off ? 1 : 0] += `M${f(c[0])} ${f(c[1])}Q${f(h[0] + x[0])} ${f(h[1] + x[1])} ${f(n[0])} ${f(n[1])}Q${f(h[0] - x[0])} ${f(h[1] - x[1])} ${f(c[0])} ${f(c[1])}Z` }
    } });
  const turn = ['thread', 'ic', 'l'].map((c, i) => `<linearGradient id="turn${i}" gradientUnits="userSpaceOnUse" x1="${f(X - [60, 84, 112][i] * k)}" y1="0" x2="${f(X - [112, 146, 182][i] * k)}" y2="0"><stop style="stop-color:var(--${c})"/><stop offset="1" style="stop-color:var(--${['thread-accent', 'c3', 'thread-accent'][i]})"/></linearGradient>`).join('');
  const red = `<defs>${turn}</defs>` + dead.map((p, i) => `<path style="stroke:url(#turn${i})" d="${p}"/>`).join('') + `<path class="fk" d="${fade[0]}"/><path class="fk fk2" d="${fade[1]}"/>`;
  const ENDS = m ? [[706, 226, 'code-xml', 100], [764, 370, 'globe', 96], [776, 516, 'puzzle', 92], [738, 656, 'user', 88]] : ends;
  const sky = `<g class="back">${red}${wood(tone)}${leaf.map((p, i) => `<path class="f f${i}" d="${p}"/>`).join('')}</g>`;
  const base_ = prism(plate(0, 0, m ? 210 : 270, m ? 210 : 270, 30), -8, 18, 'p') + prism(plate(0, 0, m ? 160 : 206, m ? 160 : 206, 24), 10, 18, 'p');
  return s.svg(base_ + sky + Z.map(old).join('') + ENDS.map(c => cube(...[c[0], c[1] + c[3] / 2, c[3] * .72, c[2]])).join(''), m ? 10 : 64);
};

// One source, read by everyone: a block in the center, each role reads it.
D.source = m => {
  const s = m ? scene(760, 920, 380, 490, 21) : scene(1536, 960, 768, 520, 21), {P, at, put, prism, plate, box, sheet, badge, person, on, disc} = s, H = 13;
  const A = {
    rules: (x, y) => badge(x, y, H + 62, 'y', 54, 'shield-check', 's'),
    metrics: (x, y) => sheet(x - 20, y - 24, H, 'x', 116, 100, 'bars') + person(x + 58, y + 22, H, 74),
    profiles: (x, y) => sheet(x + 10, y - 30, H, 'y', 132, 104, 'page') + person(x - 14, y + 40, H, 74),
    verify: (x, y) => sheet(x - 30, y, H, 'x', 128, 108, 'list') + person(x + 40, y + 20, H, 74),
    code: (x, y) => sheet(x + 6, y - 30, H, 'y', 134, 108, 'code') + person(x - 24, y + 38, H, 74),
    tools: (x, y) => sheet(x - 24, y - 12, H, 'x', 122, 100, 'icon', 'p', 'accessibility') + person(x + 46, y + 18, H, 74),
    team: (x, y) => sheet(x, y - 44, H, 'y', 118, 84, 'text') + [[-46, 14], [-8, 22], [30, 30]].map(([a, b]) => person(x + a, y + b, H, 66)).join(''),
    components: (x, y) => [[-54, -54, 'type', 30, 'p'], [2, -56, 'palette', 16, 'p'], [-56, 2, 'component', 12, 's'], [0, 0, 'blocks', 22, 'p']].map(([a, b, n, h, c]) => box(x + a, y + b, H, 48, 48, h, c) + on('z', x + a + 10, y + b + 10, H + h, `<g transform="scale(1.167)">${s.icon(n, c === 's' ? 'i on' : 'i')}</g>`)).join('') + person(x + 64, y + 38, H, 74)
  };
  const T = m ? [['rules', 380, 150], ['metrics', 130, 300], ['profiles', 630, 300], ['verify', 126, 640], ['components', 636, 650], ['team', 380, 830]]
    : [['rules', 768, 166], ['metrics', 400, 232], ['profiles', 1136, 232], ['verify', 176, 480], ['code', 1360, 480], ['tools', 380, 742], ['team', 768, 872], ['components', 1160, 742]];
  T.forEach(([n, sx, sy], i) => { const a = Math.atan2(sy - s.oy, sx - s.ox), k = m ? 88 : 156; s.threads([s.ox + Math.cos(a) * k, s.oy + Math.sin(a) * k * .6], [sx - Math.cos(a) * 58, sy - Math.sin(a) * 36], {n: 9, bend: (i % 2 ? 1 : -1) * (Math.abs(Math.cos(a)) < .1 ? 0 : m ? 14 : 30), w0: 22, w1: 34, wide: m ? 26 : 46, scatter: m ? 60 : 180});
    const [x, y] = at(sx, sy), w = m ? 150 : 168; put(x, y, prism(plate(x, y, w, w, 18), 0, H, 'p') + A[n](x, y)) });
  s.cubes(m ? 14 : 40, m ? 190 : 280, m ? 400 : 800, 'p', (x, y) => T.some(t => Math.hypot(x - t[1], y - t[2] + 40) < 142));
  // The source: sixteen columns, none as high as its neighbor.
  let c = ''; const h = [96, 132, 84, 60, 120, 150, 110, 72, 78, 104, 126, 48, 52, 66, 44, 34], u = m ? 24 : 34, z = m ? .72 : 1;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) c += box((j - 2) * u + 1.5, (i - 2) * u + 1.5, 26, u - 3, u - 3, h[i * 4 + j] * z, 's');
  const W = m ? 190 : 280; put(0, 0, prism(plate(0, 0, W, W, 40), -14, 18, 'p') + prism(plate(0, 0, W * .78, W * .78, 32), 4, 22, 'p') + `<path class="r r0" d="${s.d(plate(0, 0, W * .66, W * .66, 26).map(q => P(...q, 26)))}Z"/>` + c);
  return s.svg();
};

// Parallel threads laid on a path. q: world points. side: the direction in which they spread.
const track = (s, q, side, offs, {c = 't', dot = 'o', dots = .1, wide = 7} = {}) => {
  const O = (p, o) => side === 'x' ? s.P(p[0] + o, p[1], p[2]) : s.P(p[0], p[1] + o, p[2]); let D = ['', '', ''], n = 0;
  const L = offs.map(o => s.d(q.map(p => O(p, o)))).join('');
  for (let i = 0; i + 1 < q.length; i++) { const a = q[i], b = q[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); for (let j = 0; j < l * offs.length * dots * .16; j++) { const t = s.rnd(), o = offs[Math.floor(s.rnd() * offs.length)] + s.g() * wide, p = O([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], o); D[n++ % 5 === 0 ? 2 : n % 2] += `M${f(p[0])} ${f(p[1])}h0` } }
  return `<path class="${c}" d="${L}"/>` + D.map((p, i) => p && `<path class="${dot} o${i}" d="${p}"/>`).join('');
};
const spread = (n, gap) => Array.from({length: n}, (_, i) => (i - (n - 1) / 2) * gap);
// Components as volumes: screen, input, checkbox, buttons, toggle, radio button.
const parts = (s, x, y, z, m, c, page = 'page') => {
  const {prism, plate, disc, on, sheet, icon, rect} = s, R = [], add = (a, b, r) => R.push([a + b, r]), filled = m === 's';
  const stroke = (a, b, h, d, on_, k = 'm') => on('z', x + a, y + b, z + h, on_ ? `<g class="on"><path d="${d}"/></g>` : `<path class="${k}" d="${d}"/>`);
  const pill = (a, w, r) => { const q = []; for (let i = 0; i <= 16; i++) { const t = -Math.PI / 2 + i / 16 * Math.PI; q.push([a[0] + w - r + Math.cos(t) * r, a[1] + r + Math.sin(t) * r]) } for (let i = 0; i <= 16; i++) { const t = Math.PI / 2 + i / 16 * Math.PI; q.push([a[0] + r + Math.cos(t) * r, a[1] + r + Math.sin(t) * r]) } return q };
  add(-190, -92, sheet(x - 4, y - 96, z, 'y', 176, 112, page));
  add(-100, -46, prism(plate(x - 30, y - 34, 148, 36, 5), z, 8, 'p') + stroke(-92, -34, 8, 'M0 0H64', 0, 'l'));
  add(60, -46, prism(plate(x + 84, y - 34, 36, 36, 5), z, 12, m) + on('z', x + 72, y - 46, z + 12, icon('check', filled ? 'i on' : 'i')));
  add(-100, 6, prism(plate(x - 48, y + 22, 112, 40, 6), z, 16, m) + stroke(-78, 22, 16, 'M0 0H60', filled));
  add(30, 10, prism(pill([x + 38, y + 4], 72, 18), z, 10, 'p') + prism(disc(x + 92, y + 22, 13, 30), z + 10, 8, m));
  add(-100, 62, prism(plate(x - 48, y + 78, 112, 40, 6), z, 16, c) + stroke(-78, 78, 16, 'M0 0H60', filled, 'k'));
  add(50, 66, prism(disc(x + 74, y + 78, 19, 36), z, 10, 'p') + prism(disc(x + 74, y + 78, 9, 24), z + 10, 6, m));
  return R.sort((a, b) => a[0] - b[0]).map(r => r[1]).join('');
};

// Three levels: a staircase. Values at the bottom, intentions in the middle, components at the top.
D.levels = m => {
  const s = m ? scene(1180, 1010, 566, 628, 31) : scene(1536, 1010, 768, 628, 31), {P, put, prism, rect, box, on, icon, person, under} = s;
  const L = 344, H = [34, 134, 234], X0 = -165, W = 330, Y = [L / 2, -L / 2, -L * 1.5], n = m ? 12 : 23, offs = spread(n, m ? 24 : 12.6), hot = offs[n >> 1], cold = offs.filter(o => o !== hot);
  const block = i => prism(rect(X0, Y[i], W, L), 0, H[i], 'p');
  const bundle = (q, o = {}) => track(s, q, 'x', cold, o) + track(s, q, 'x', [hot], {c: 'tc', dot: 'oc', dots: .6, wide: 3});
  // From the farthest to the nearest.
  let r = block(2) + bundle([[0, Y[1], H[1]], [0, Y[1], H[2]], [0, Y[1] - 96, H[2]]], {dots: .07}) + parts(s, 40, Y[2] + 150, H[2], 's', 'c') + person(-112, Y[1] - 62, H[2], 108);
  const I = ['type', 'mouse-pointer-click', 'palette', 'bell', 'ruler', 'accessibility'];
  r += block(1) + bundle([[0, Y[0], H[0]], [0, Y[0], H[1]], [0, Y[1], H[1]]], {dots: .1}) + I.map((k, i) => { const a = -148 + (i % 3) * 104, b = Y[1] + 72 + Math.floor(i / 3) * 118, h = [34, 26, 20, 18, 30, 40][i], c = i === 1 ? 'c' : i === 2 || i === 3 ? 'p' : 's'; return box(a, b, H[1], 86, 86, h, c) + on('z', a + 17, b + 17, H[1] + h, `<g transform="scale(2.16)">${icon(k, c === 'p' ? 'i' : 'i on')}</g>`) }).join('');
  // The values: five hues, twelve steps, higher and higher.
  let v = ''; for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) { const a = -150 + i * 25.2, b = Y[0] + 118 + j * 34, on_ = Math.abs(a + 11 - hot) < 13 && j === 0; v += box(a, b, H[0], 22, 28, 6 + (i + 1) * (4.4 - j * .3), on_ ? 'c' : j % 2 ? 'p' : 's') }
  r += block(0) + bundle([[0, Y[0] + 118, H[0]], [0, Y[0], H[0]]], {dots: .1}) + v;
  s.around(0, [204, 392, 26], [204, 430, 18], [236, 404, 14], [200, 262, 16], [-40, 548, 22], [-76, 546, 14]);
  put(0, 0, r);
  return s.svg('', m ? 20 : 30);
};

// Nothing gets in unchecked: a path, four gates, a person at the end.
D.checks = m => {
  const s = m ? scene(1240, 940, 604, 452, 17) : scene(1536, 960, 752, 462, 17), {P, put, prism, plate, rect, box, disc, on, icon, sheet, person, under, d} = s;
  const G = [[-420, 'code-xml'], [-190, 'accessibility'], [40, 'eye'], [270, 'book-open']], n = m ? 9 : 13, gap = m ? 14 : 9.6, offs = spread(n, gap), failing = m ? [4, 2, 0, 3] : [6, 3, 0, 4], gaps = [130, 66, 84, 54];
  under.push(prism(rect(-690, -92, 1270, 184), -14, 14, 'p'));
  // The threads: those that fail stop in front of their gate.
  under.push(track(s, [[-620, 0, 0], [440, 0, 0]], 'y', offs.filter((_, i) => !failing.includes(i)), {dots: .16}) + failing.map((i, k) => track(s, [[-620, 0, 0], [G[k][0] - gaps[k], 0, 0]], 'y', [offs[i]], {c: 'tc', dot: 'oc', dots: .5, wide: 3})).join(''));
  put(-640, 0, [[-26, -40, 14], [22, -12, 8], [-20, 34, 5]].map(([a, b, k]) => { let r = ''; for (let i = 0; i < k; i++) r += box(-640 + a - 30 + s.g() * 5, b - 24 + s.g() * 5, i * 5, 60, 46, 4, 'w'); return r }).join(''));
  G.forEach(([x, name], k) => { const e = 15, h = 138, w = 84;
    put(x - gaps[k], offs[failing[k]], box(x - gaps[k] - 6, offs[failing[k]] - 12, 0, 24, 24, 24, 'c'));
    put(x, -w, box(x - e / 2, -w - e / 2, 0, e, e, h, 's')); put(x, w, box(x - e / 2, w - e / 2, 0, e, e, h, 's'));
    put(x, w, box(x - e / 2, -w - e / 2, h, e, w * 2 + e, e, 's') + sheet(x, 0, h + e, 'x', 96, 82, 'icon', 'p', name), 1) });
  // The person approves, then the change joins the system.
  put(478, 0, prism(disc(478, 0, 80), 0, 12, 'p') + `<path class="r r0" d="${d(disc(478, 0, 62).map(q => P(...q, 12)))}Z"/>` + person(478, 0, 12, 176));
  under.push(track(s, [[556, 0, 0], [580, 0, 0]], 'y', offs.filter((_, i) => !failing.includes(i)), {dots: 0}));
  { const x = 668; put(x, 0, prism(plate(x, 0, 176, 184, 22), -14, 26, 'p') + [[-48, -52, 44], [2, -52, 74], [-48, -2, 30], [2, -2, 58], [-48, 48, 22], [2, 48, 40]].map(([a, b, h]) => box(x + a - 2, b - 22, 12, 46, 46, h, 's')).join('')) }
  s.around(-14, [612, 136, 20], [646, 132, 28], [636, 168, 14], [-560, 126, 16], [-590, 122, 24]);
  return s.svg('', m ? 0 : 10);
};

// Agents propose from below, a person decides from the top.
D.summit = m => {
  const s = m ? scene(1180, 850, 590, 452, 13) : scene(1536, 850, 768, 452, 13), {P, put, prism, plate, box, disc, sheet, badge, person, under, d} = s;
  const T = [[336, 42], [246, 90], [156, 138]], R = 94, lane = m ? spread(4, 14) : spread(6, 9.4), A = [-62, 62], refused = (side, a) => side === 'x' && a < 0;
  const line = (side, a, q, o) => track(s, q.map(([t, z]) => side === 'x' ? [t, a, z] : [a, t, z]), side === 'x' ? 'y' : 'x', o || lane, refused(side, a) ? {c: 'tc', dot: 'oc', dots: .2} : {dots: .2});
  const sides = r => ['x', 'y'].map(k => A.map(a => r(k, a)).join('')).join('');
  under.push(sides((k, a) => line(k, a, [[500, 0], [T[0][0], 0]])));
  let r = ''; T.forEach(([w, h], i) => { const z = i ? T[i - 1][1] : 0; r += prism(plate(0, 0, w * 2, w * 2, 26 - i * 6), z, h - z, 'p') + sides((k, a) => i && refused(k, a) ? '' : i < 2 ? line(k, a, [[w, z], [w, h], [refused(k, a) ? 296 : T[i + 1][0], h]]) : lane.map(o => track(s, (k === 'x' ? t => [t[0], a, t[1]] : t => [a, t[0], t[1]]) && [[w, z], [w, h], [Math.sqrt(Math.max(0, R * R - (a + o) ** 2)), h]].map(([t, u]) => k === 'x' ? [t, a, u] : [a, t, u]), k === 'x' ? 'y' : 'x', [o], {dots: .2})).join('')) });
  r += prism(disc(0, 0, R), 138, 12, 'p') + `<path class="r r0" d="${d(disc(0, 0, 74).map(q => P(...q, 150)))}Z"/><path class="r r2" d="${d(disc(0, 0, 54).map(q => P(...q, 150)))}Z"/>` + person(0, 0, 150, 208);
  put(0, 0, r, -600);
  // Proposals wait on the first step.
  const leafSheet = (side, a, what) => { const [x, y] = side === 'x' ? [290, a] : [a, 290]; put(x, y, sheet(x, y, 42, side, 84, 66, what)) };
  leafSheet('x', -62, 'code'); leafSheet('x', 62, 'list'); leafSheet('y', -62, 'page'); leafSheet('y', 62, 'text');
  for (const a of A) { put(536, a, prism(plate(536, a, 116, 112, 16), -6, 14, 'p') + badge(536, a, 58, 'x', 44, 'bot', 's')); put(a, 536, prism(plate(a, 536, 112, 116, 16), -6, 14, 'p') + badge(a, 536, 58, 'y', 44, 'bot', 's')) }
  s.around(0, [382, 236, 26], [384, 272, 16], [412, 248, 14], [236, 382, 18], [270, 384, 26], [250, 412, 14]);
  return s.svg('', m ? 0 : 20);
};

// One sheet per page: the height of a stack is the real count. Decisions take four stacks.
// counts: decisions, components, checks, foundations, guides.
D.stacks = (m, C) => {
  const s = m ? scene(1100, 840, 550, 470, 7) : scene(1536, 840, 950, 470, 7), {P, put, prism, plate, disc, box, on, icon, person, under, d, g} = s, E = 5, X = -16, Y = -8;
  const n = m ? 4 : 7, gap = m ? 13 : 8;
  under.push(prism(plate(0, 0, 660, 600, 44), -18, 18, 'p'));
  // Paths between the stacks. They cross where the person stands.
  under.push(track(s, [[-316, Y, 0], [316, Y, 0]], 'y', spread(n, gap), {dots: .12}) + track(s, [[X, -286, 0], [X, 286, 0]], 'x', spread(n, gap), {dots: .12}));
  const stack = (x, y, n, name, w = 126, l = 104) => { let r = ''; for (let i = 0; i < n; i++) r += box(x - w / 2 + g() * 2.4, y - l / 2 + g() * 2.4, i * E, w, l, E, 'w'); const z = n * E, k = 2.5; put(x, y, r + box(x - w / 2, y - l / 2, z, w, l, 8, 's') + on('z', x - 12 * k, y - 12 * k, z + 8, `<g transform="scale(${k})">${icon(name, 'i on')}</g>`)) };
  [[-254, -224], [-134, -224], [-254, -114], [-134, -114]].forEach(([x, y], i) => stack(x, y, Math.floor((C[0] + 3 - i) / 4), 'shield-check', 106, 96));
  stack(142, -158, C[1], 'component'); stack(-186, 148, C[2], 'settings'); stack(98, 186, C[3], 'palette'); stack(250, 84, C[4], 'book-open', 104, 88);
  put(X, Y, prism(disc(X, Y, 72), 0, 10, 'p') + `<path class="r r0" d="${d(disc(X, Y, 56).map(q => P(...q, 10)))}Z"/>` + person(X, Y, 10, 190));
  s.around(-18, [366, 60, 24], [368, 96, 16], [394, 74, 14], [-120, 336, 18], [-84, 334, 26]);
  return s.svg('', m ? 0 : 20);
};

// The same component on both sides: drawn in Figma, written in code. The tokens are in the middle.
D.mirror = m => {
  const s = m ? scene(1240, 960, 604, 440, 23) : scene(1536, 960, 768, 440, 23), {P, put, prism, plate, rect, box, on, icon, sheet, under} = s, n = m ? 9 : 17, offs = spread(n, m ? 25 : 13.2);
  under.push(prism(rect(-430, -122, 860, 244), -16, 16, 'p')); under.push(track(s, [[-330, 0, 0], [330, 0, 0]], 'y', offs, {dots: .14}));
  const side_ = (x, c, k, name) => { put(x, 0, prism(plate(x, 0, 300, 300, 26), -16, 30, 'p') + parts(s, x, 0, 14, c, k, name)); };
  side_(-430, 'p', 'p', 'page'); side_(430, 's', 'c', 'code');
  ['palette', 'type', 'ruler'].forEach((k, i) => { const x = -43, y = -112 + i * 92 - 21, h = [52, 34, 44][i]; put(x, y, box(x, y, 0, 86, 74, h, 's') + on('z', x + 19, y + 13, h, `<g transform="scale(2)">${icon(k, 'i on')}</g>`)) });
  s.around(-16, [-476, 170, 26], [-440, 166, 16], [-458, 196, 14], [598, 38, 18], [602, 74, 26]);
  return s.svg('', m ? 0 : 20);
};

return D;
};

return module.exports;
})({});
const drawings = createDrawings({"messages-square":"<path d=\"M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z\"/><path d=\"M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>","settings":"<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","bot":"<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","server":"<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\"/><rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\"/><line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"/><line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"/>","database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"/><path d=\"M3 12A9 3 0 0 0 21 12\"/>","code-xml":"<path d=\"m18 16 4-4-4-4\"/><path d=\"m6 8-4 4 4 4\"/><path d=\"m14.5 4-5 16\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>","puzzle":"<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\"/>","user":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>","accessibility":"<circle cx=\"16\" cy=\"4\" r=\"1\"/><path d=\"m18 19 1-7-6 1\"/><path d=\"m5 8 3-3 5.5 3-2.36 3.5\"/><path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\"/><path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\"/>","type":"<path d=\"M12 4v16\"/><path d=\"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2\"/><path d=\"M9 20h6\"/>","palette":"<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","component":"<path d=\"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z\"/><path d=\"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z\"/><path d=\"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z\"/><path d=\"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z\"/>","blocks":"<rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><path d=\"M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3\"/>","mouse-pointer-click":"<path d=\"M14 4.1 12 6\"/><path d=\"m5.1 8-2.9-.8\"/><path d=\"m6 12-1.9 2\"/><path d=\"M7.2 2.2 8 5.1\"/><path d=\"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z\"/>","bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>","ruler":"<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\"/><path d=\"m14.5 12.5 2-2\"/><path d=\"m11.5 9.5 2-2\"/><path d=\"m8.5 6.5 2-2\"/><path d=\"m17.5 15.5 2-2\"/>","eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","book-open":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>"});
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
})();
