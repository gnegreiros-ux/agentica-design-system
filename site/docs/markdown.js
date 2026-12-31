// A small Markdown reader for the decisions and the guides, with no dependency.
// The decisions are never edited to suit it: it has to follow them (tests/governance/site-decision-pages.spec.js).
const path = require('path');

const ITEM = /^(\s*)([-*]|\d+[.)])\s+(.*)/;
const words = lines => lines.join(' ').split(/\s+/).filter(Boolean).length;
const indent = line => line.length - line.trimStart().length;
// A | inside a code span or after a backslash does not cut a cell.
const cells = line => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|(?=(?:[^`]*`[^`]*`)*[^`]*$)/).map(cell => cell.replaceAll('\\|', '|').trim());

// decision(number, text): the link to a decision, or nothing when it does not exist. repository: where the other files are.
// folder: the folder of the file being read, for its relative links.
function createMarkdown({ esc, decision, repository, folder, french = false }) {
  const swatch = text => /^#[0-9a-f]{6}$/i.test(text) ? `<i class="chip" style="background:${text}"></i>${text}` : text;

  // The name of a token or of a file may break after a dot or a slash. data-whole: VoiceOver reads it in one piece (see site.js).
  const breakable = code => /^[\w{}.\/-]{20,}$/.test(code) ? code.replace(/(?<=\w[.\/])(?=\w)/g, '<wbr>') : code;
  const whole = html => `<code${html.includes('<wbr>') ? ' data-whole' : ''}>${html}</code>`;

  // Inline text. kept: what is already HTML (code, links) waits aside, so that nothing rewrites it.
  function inline(text, kept = null) {
    const top = !kept;
    kept ??= [];
    const keep = html => `\0${kept.push(html) - 1}\0`;
    let out = text.replace(/(`+)([\s\S]+?)\1/g, (_, ticks, code) => keep(whole(breakable(swatch(esc(code.trim()))))));
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s"[^"]*")?\)/g, (_, label, url) => {
      const number = url.match(/ADR-(\d{3})/)?.[1];
      const toDecision = number && decision(number, inline(label, kept));
      if (toDecision) return keep(toDecision);
      if (url.startsWith('#')) return inline(label, kept);
      const address = /^https?:/.test(url) ? url : `${repository}/${path.posix.join(folder, url).replace(/^(\.\.\/)+/, '')}`;
      return keep(`<a href="${esc(address)}" target="_blank" rel="noopener noreferrer">${inline(label, kept)}</a>`);
    });
    out = out.replace(/<(https?:\/\/[^>]+)>|(?<![\w"])(https?:\/\/[^\s<>)*]+[^\s<>).,;:*])/g, (_, a, b) => keep(`<a href="${esc(a || b)}" target="_blank" rel="noopener noreferrer">${esc(a || b)}</a>`));
    out = esc(out.replaceAll('\\|', '|'));
    if (top) out = out.replace(/\bADR-(\d{3})\b/g, (name, number) => { const link = decision(number, name); return link ? keep(link) : name; });
    out = out.replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(?<![\w*])\*(?!\s)([\s\S]+?)(?<!\s)\*(?![\w*])/g, '<em>$1</em>')
      .replace(/(?<!\w)_(?!\s)([^_]+?)_(?!\w)/g, '<em>$1</em>');
    if (!top) return out;
    if (french) out = out.replace(/ ([:;?!»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;');
    while (out.includes('\0')) out = out.replace(/\0(\d+)\0/g, (_, i) => kept[i]);
    return out;
  }
  const plain = text => inline(text).replace(/<\/?a\b[^>]*>/g, '');

  // ruledOut: the table of the alternatives, where the first sentence of a cell stands out.
  function table(lines, ruledOut) {
    const head = cells(lines[0]), n = head.length;
    const rows = lines.slice(2).map(cells).map(row => Array.from({ length: n }, (_, i) => row[i] ?? ''));
    const widths = { 2: [34, 66], 3: [28, 36, 36], 4: [22, 26, 26, 26] }[n] ?? Array(n).fill(+(100 / n).toFixed(1));
    const first = text => ruledOut ? `<h3>${inline(text.replace(/^\*\*(.+)\*\*$/, '$1'))}</h3>` : inline(text);
    const cell = text => {
      if (!ruledOut) return inline(text);
      const [, start, rest] = text.match(/^(.*?[.!?])\s+(?=[A-ZÀ-Ý«`*])([\s\S]*)$/) ?? [, text, '']; // lang-audit-ignore: a range of capital letters
      return `<p class="one">${inline(start)}</p>${rest && `<p>${inline(rest)}</p>`}`;
    };
    return `<div class="table-wrap" data-grid><table class="grid"><colgroup>${widths.map(w => `<col style="width:${w}%">`).join('')}</colgroup>`
      + `<thead><tr>${head.map(c => c ? `<th scope="col">${inline(c)}</th>` : '<td></td>').join('')}</tr></thead><tbody>`
      + rows.map(([start, ...rest]) => `<tr><th scope="row">${first(start)}</th>${rest.map((c, i) => `<td>${head[i + 1] && `<span class="cell-name">${plain(head[i + 1])}</span>`}<div>${cell(c)}</div></td>`).join('')}</tr>`).join('')
      + '</tbody></table></div>';
  }

  function list(lines) {
    const base = ITEM.exec(lines[0])[1].length, tag = /^\d/.test(ITEM.exec(lines[0])[2]) ? 'ol' : 'ul', items = [];
    for (const line of lines) {
      const item = ITEM.exec(line);
      if (item && item[1].length <= base) items.push([item[3]]); else items.at(-1).push(line);
    }
    return `<${tag}>${items.map(item => {
      // The wrapped lines of an item belong to its text.
      let i = 1;
      while (i < item.length && item[i].trim() && !ITEM.test(item[i]) && !/^\s*(```|\|)/.test(item[i])) i++;
      const rest = item.slice(i), pad = Math.min(...rest.filter(line => line.trim()).map(indent), 99);
      return `<li>${inline(item.slice(0, i).map(line => line.trim()).join(' '))}${join(blocks(rest.map(line => line.slice(pad))))}</li>`;
    }).join('')}</${tag}>`;
  }

  // Blocks: [HTML, number of words].
  function blocks(lines, { ruledOut = false } = {}) {
    const out = [];
    for (let i = 0; i < lines.length;) {
      const line = lines[i], text = line.trim();
      let j = i + 1;
      const add = html => { out.push([html, words(lines.slice(i, j))]); i = j; };
      if (!text || /^(-{3,}|\*{3,})$/.test(text) || text.startsWith('<!--')) { i++; continue; }
      if (text.startsWith('```')) {
        while (j < lines.length && !lines[j].trim().startsWith('```')) j++;
        const pad = indent(line), code = lines.slice(i + 1, j).map(l => l.slice(Math.min(pad, indent(l)))).join('\n'), language = text.slice(3).trim();
        j++;
        add(`<pre class="code-block"><code${language && ` class="lang-${esc(language.split(/\s/)[0])}"`}>${esc(code)}</code></pre>`);
      } else if (/^#{3,6}\s/.test(text)) {
        const [, marks, title] = text.match(/^(#+)\s+(.*)/), level = Math.min(marks.length, 4);
        add(`<h${level}>${inline(title)}</h${level}>`);
      } else if (text.startsWith('>')) {
        while (j < lines.length && lines[j].trim().startsWith('>')) j++;
        add(`<blockquote>${join(blocks(lines.slice(i, j).map(l => l.replace(/^\s*>\s?/, ''))))}</blockquote>`);
      } else if (text.startsWith('|') && /^\s*\|[\s:|-]+\|?\s*$/.test(lines[j] ?? '')) {
        while (j < lines.length && lines[j].trim().startsWith('|')) j++;
        add(table(lines.slice(i, j), ruledOut));
      } else if (ITEM.test(line)) {
        const base = ITEM.exec(line)[1].length;
        while (j < lines.length) {
          if (!lines[j].trim()) {
            // A blank line stays in the list only when the list goes on after it.
            let k = j + 1;
            while (k < lines.length && !lines[k].trim()) k++;
            if (k < lines.length && (indent(lines[k]) > base || ITEM.exec(lines[k])?.[1].length === base)) { j = k; continue; }
            break;
          }
          if (!indent(lines[j]) && !ITEM.test(lines[j]) && /^(#{1,6}\s|```|\||>)/.test(lines[j])) break;
          j++;
        }
        add(list(lines.slice(i, j)));
      } else {
        while (j < lines.length && lines[j].trim() && !/^\s*(#{1,6}\s|```|\||>|[-*]\s|\d+[.)]\s)/.test(lines[j])) j++;
        add(`<p>${inline(lines.slice(i, j).map(l => l.trim()).join(' '))}</p>`);
      }
    }
    return out;
  }
  const join = parts => parts.map(([html]) => html).join('');

  return { inline, plain, blocks, join, words, french };
}

// The sections of a file, cut at its second-level titles: [title, lines].
function sections(text, level = 2) {
  const out = [], mark = new RegExp(`^#{${level}}\\s+(.*)`), head = [];
  let fenced = false;
  for (const line of text.replace(/<!--[\s\S]*?-->/g, '').split('\n')) {
    if (line.trim().startsWith('```')) fenced = !fenced;
    const title = !fenced && line.match(mark)?.[1];
    if (title) out.push([title.trim(), []]); else (out.at(-1)?.[1] ?? head).push(line);
  }
  return { head, sections: out.filter(([, lines]) => words(lines)) };
}

module.exports = { createMarkdown, sections, words };
