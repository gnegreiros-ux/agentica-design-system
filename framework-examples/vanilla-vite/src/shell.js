// Shared bootstrap: tokens (light + dark), every component, header and theme toggle.
import '@agentica-ds/tokens/css';
import '@agentica-ds/tokens/css/dark';
import '@agentica-ds/components';
import './style.css';

const LINKS = [
  ['/', 'Home'],
  ['/kitchen-sink', 'Kitchen sink'],
  ['/forms', 'Forms'],
  ['/events', 'Events'],
];

function applyTheme(theme, toggle) {
  document.documentElement.setAttribute('data-theme', theme);
  toggle.textContent = theme === 'dark' ? 'Switch to light' : 'Switch to dark';
  localStorage.setItem('agentica-theme', theme);
}

function renderHeader() {
  const header = document.getElementById('app-header');
  const here = location.pathname.replace(/\/$/, '') || '/';
  header.innerHTML = `
    <img src="/assets/logo-color.svg" alt="" aria-hidden="true" class="logo logo-light" height="28" width="28">
    <img src="/assets/logo-color-white.svg" alt="" aria-hidden="true" class="logo logo-dark" height="28" width="28">
    <nav aria-label="Examples">
      <ul>
        ${LINKS.map(([href, label]) =>
          `<li><a href="${href}"${here === href ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}
      </ul>
    </nav>
    <agtc-button id="theme-toggle" variant="secondary">Switch to dark</agtc-button>`;
  const toggle = document.getElementById('theme-toggle');
  toggle.addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(dark ? 'light' : 'dark', toggle);
  });
  applyTheme(localStorage.getItem('agentica-theme') || 'light', toggle);
}

renderHeader();
