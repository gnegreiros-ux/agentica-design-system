import './shell.js';

// Logs the component events this page cares about, one line each:
// "<event name> <tag> <detail as JSON>".
document.querySelector('agtc-tabs').tabs = [
  { value: 'overview', label: 'Overview' },
  { value: 'tokens', label: 'Tokens' },
];

const log = document.querySelector('[data-testid="event-log"]');
const EVENTS = ['agtc-input', 'agtc-change', 'agtc-click', 'change', 'dismiss'];

for (const name of EVENTS) {
  document.querySelector('main').addEventListener(name, (event) => {
    const tag = event.target.localName;
    if (!tag.startsWith('agtc-')) return;
    log.textContent += `${name} ${tag} ${JSON.stringify(event.detail ?? {})}\n`;
  });
}
