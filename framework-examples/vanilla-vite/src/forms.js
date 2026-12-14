import './shell.js';

// The components are not form-associated yet: their values are read from the
// `agtc-change` events (detail: { name, value } or { name, checked }).
const values = {};
const out = document.querySelector('[data-testid="submitted-values"]');

document.querySelector('main').addEventListener('agtc-change', (event) => {
  const { name, value, checked } = event.detail;
  if (!name) return;
  values[name] = checked !== undefined ? checked : value;
});

document.getElementById('submit').addEventListener('agtc-click', () => {
  out.textContent = JSON.stringify(values, null, 2);
});

document.getElementById('reset').addEventListener('agtc-click', () => {
  for (const key of Object.keys(values)) delete values[key];
  for (const el of document.querySelectorAll('main agtc-input')) el.value = '';
  for (const el of document.querySelectorAll('main agtc-checkbox, main agtc-toggle')) el.checked = false;
  for (const el of document.querySelectorAll('main agtc-radio-group')) el.value = '';
  out.textContent = '{}';
});
