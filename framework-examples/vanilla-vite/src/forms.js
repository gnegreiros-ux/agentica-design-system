import './shell.js';

// The controls are form-associated (components 1.2.0, ADR-111): the native form submits and
// resets them, and FormData holds their values. A checked box or switch submits "on".
const form = document.getElementById('account');
const out = document.querySelector('[data-testid="submitted-values"]');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = Object.fromEntries(
    [...new FormData(form)].map(([name, value]) => [name, value === 'on' ? true : value]),
  );
  out.textContent = JSON.stringify(values, null, 2);
});

form.addEventListener('reset', () => {
  out.textContent = '{}';
});
