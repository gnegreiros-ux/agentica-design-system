// Color page: choose a step, read the intentions that use it. Runs after site.js, which fills the choice of theme.
document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement, picked = document.getElementById('picked');
  const control = document.querySelector('[data-choice="scheme"]');
  let scheme = 'light', chosen = 'teal-11';
  const element = (tag, className, ...content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...content);
    return node;
  };
  const show = () => {
    // A step may serve in one theme only: the page then goes back to the main action.
    if (!COLOR_USES[scheme][chosen]) chosen = 'teal-11';
    const { name, value, users } = COLOR_USES[scheme][chosen];
    document.querySelectorAll('[data-step]').forEach(step => step.setAttribute('aria-pressed', step.dataset.step === chosen));
    const swatch = element('i', 'swatch');
    swatch.style.background = value;
    const list = element('ul', '', ...users.map(([token, fr, en]) => element('li', '', element('code', '', token), ' ', element('span', '', root.lang === 'fr' ? fr : en))));
    list.setAttribute('role', 'list');
    picked.replaceChildren(swatch, element('p', '', element('b', '', name), ' ', element('code', '', value)), list);
  };
  const follow = () => {
    if (control.value !== root.dataset.theme) {
      control.value = root.dataset.theme;
      control.dispatchEvent(new CustomEvent('change', { detail: { value: root.dataset.theme } }));
    } else show();
  };
  document.querySelectorAll('[data-step]').forEach(step => step.addEventListener('click', () => {
    chosen = step.dataset.step;
    show();
    const { name, users: { length } } = COLOR_USES[scheme][chosen];
    window.agtcSay([`${name}\u00a0: ${length} intention${length > 1 ? 's affichées' : ' affichée'}`, `${name}: ${length} intention${length === 1 ? '' : 's'} shown`]);
  }));
  control.addEventListener('change', event => { scheme = event.detail.value; show(); });
  let theme;
  document.addEventListener('displaychange', () => {
    if (root.dataset.theme !== theme) { theme = root.dataset.theme; follow(); } else show();
  });
  theme = root.dataset.theme;
  follow();
});
