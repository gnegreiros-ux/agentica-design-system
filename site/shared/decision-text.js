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
