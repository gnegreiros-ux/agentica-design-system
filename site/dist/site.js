
// VoiceOver on Safari cuts a text at each <wbr> or element. role="text" keeps it whole; it is a
// WebKit role, not a valid ARIA one, so it is added in Safari only and never written in the pages.
window.agtcWhole = element => {
  if (navigator.vendor.startsWith('Apple')) element.setAttribute('role', 'text');
  return element;
};
document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-whole]').forEach(window.agtcWhole));

document.addEventListener('DOMContentLoaded', () => {

  const root = document.documentElement;

  // Drawings and demos that read colors or words listen to this.
  const displayChanged = () => document.dispatchEvent(new Event('displaychange'));

  // ── What just changed, said once ─────────────────────────
  // VoiceOver reads the state of a button when it reaches it, and says nothing when the state changes.
  // Every page has this region from the start; its text goes away, or it would be one more stop in the header.
  const said = document.getElementById('site-status');
  let saidTimer;
  const say = window.agtcSay = ([fr, en]) => {
    clearTimeout(saidTimer);
    said.textContent = root.lang === 'fr' ? fr : en;
    saidTimer = setTimeout(() => { said.textContent = ''; }, 3000);
  };

  // ── Theme ────────────────────────────────────────────────
  // Set in <head> before the first paint; this only changes it (ADR-119).
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const setTheme = theme => {
    root.dataset.theme = theme;
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    displayChanged();
  };
  setTheme(root.dataset.theme);
  themeToggle.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    localStorage.setItem('agtc-theme', root.dataset.theme);
    say(root.dataset.theme === 'dark' ? ['Thème sombre activé', 'Dark theme on'] : ['Thème clair activé', 'Light theme on']);
    window.agtcTrack?.('theme_change');
  });
  // Without a choice, the page keeps following the device.
  window.matchMedia('(prefers-color-scheme:dark)').addEventListener('change', e => {
    if (!localStorage.getItem('agtc-theme')) setTheme(e.matches ? 'dark' : 'light');
  });

  // ── Language toggle ─────────────────────────────────────
  // A component writes its texts in its shadow DOM, where the French and English spans of the page cannot go.
  // An element that needs a translated attribute holds both: data-label-fr and data-label-en for label, and so on.
  const LIVE_TEXTS = {
    label: 'label', helper: 'helper-text', error: 'error-message', placeholder: 'placeholder', value: 'value', confirm: 'confirm-label',
    heading: 'heading', severity: 'severity-label', tab: 'new-tab-label', alt: 'alt', nav: 'nav-label',
  };
  function syncLiveLabels(lang) {
    for (const [key, attribute] of Object.entries(LIVE_TEXTS)) {
      document.querySelectorAll('[data-' + key + '-fr]').forEach(el => el.setAttribute(attribute, el.getAttribute('data-' + key + '-' + lang)));
    }
  }
  // One button, written in the language it leads to. Its name is a full sentence: VoiceOver reads the new name
  // right after the change, and "Français" alone sounded like the language the page had just taken.
  const langButton = document.querySelector('.lang-switch button');
  const titles = { en: document.title, fr: document.querySelector('meta[name="agentica:title-fr"]')?.content };
  const showLang = lang => {
    root.lang = root.dataset.lang = lang;
    document.title = titles[lang] || titles.en;
    langButton.lang = langButton.dataset.lang = lang === 'fr' ? 'en' : 'fr';
    langButton.textContent = lang === 'fr' ? 'English' : 'Français';
    langButton.setAttribute('aria-label', lang === 'fr' ? 'Read in English' : 'Lire en français');
    syncLiveLabels(lang);
    displayChanged();
  };
  showLang(root.dataset.lang);
  langButton.addEventListener('click', () => {
    showLang(langButton.dataset.lang);
    say(['La page est maintenant en français', 'The page is now in English']);
    sessionStorage.setItem('agtc-lang', root.lang);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', root.lang);
    history.replaceState({}, '', url.toString());
    window.agtcTrack?.('language_change');
  });

  // ── A choice between a few values ────────────────────────
  // data-options holds [value, label] or [value, French, English]. The choice shows the elements that go with it.
  document.querySelectorAll('[data-choice]').forEach(control => {
    const options = JSON.parse(control.dataset.options);
    const label = () => { control.options = options.map(([value, fr, en = fr]) => ({ value, label: root.lang === 'fr' ? fr : en })); };
    label();
    document.addEventListener('displaychange', label);
    control.addEventListener('change', event => {
      document.querySelectorAll('[data-for="' + control.dataset.choice + '"]').forEach(element => { element.hidden = element.dataset.when !== event.detail.value; });
    });
  });

  // ── The options of a select, in both languages ───────────
  // data-options holds [value, French, English, disabled]; English and disabled are optional.
  document.querySelectorAll('agtc-select[data-options]').forEach(control => {
    const options = JSON.parse(control.dataset.options);
    const label = () => { control.options = options.map(([value, fr, en = fr, disabled = false]) => ({ value, label: root.lang === 'fr' ? fr : en, disabled })); };
    label();
    document.addEventListener('displaychange', label);
  });

  // ── Sidebar drawer (mobile) ──────────────────────────────
  const sidebarToggle = document.querySelector('.sidebar-toggle');
  const sidebar = document.getElementById('site-sidebar');
  const sidebarOverlay = document.querySelector('.sidebar-overlay');
  if (sidebarToggle && sidebar) {
    sidebarToggle.removeAttribute('hidden');
    const openDrawer = () => {
      sidebar.classList.add('open');
      sidebarOverlay && sidebarOverlay.classList.add('active');
      sidebarToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      // The panel comes before its button in the page: without this, the next Tab goes behind it.
      (sidebar.querySelector('[aria-current]') || sidebar.querySelector('a')).focus();
    };
    const closeDrawer = () => {
      sidebar.classList.remove('open');
      sidebarOverlay && sidebarOverlay.classList.remove('active');
      sidebarToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.contains('open') ? closeDrawer() : openDrawer();
    });
    sidebarOverlay && sidebarOverlay.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) { closeDrawer(); sidebarToggle.focus(); }
    });
    sidebar.addEventListener('focusout', e => {
      if (e.relatedTarget && !sidebar.contains(e.relatedTarget)) closeDrawer();
    });
    sidebar.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeDrawer);
    });
  }

  // ── Code blocks: language label + accessible copy button (ADR-041) ──────────
  document.querySelectorAll('pre.code-block').forEach(pre => {
    const code = pre.querySelector('code');

    // Language label from the lang-xxx class (CD5)
    const langClass = [...(code?.classList || [])].find(c => c.startsWith('lang-'));
    const lang = langClass ? langClass.slice(5) : '';
    if (lang) {
      const tag = document.createElement('span');
      tag.className = 'code-lang';
      tag.setAttribute('aria-hidden', 'true');
      tag.textContent = lang;
      pre.classList.add('has-lang');
      pre.appendChild(tag);
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy';
    const label = () => {
      btn.textContent = root.lang === 'en' ? 'Copy' : 'Copier';
      btn.setAttribute('aria-label', (root.lang === 'en' ? 'Copy code' : 'Copier le code') + (lang ? ' (' + lang + ')' : ''));
    };
    label();
    document.addEventListener('displaychange', label);
    pre.appendChild(btn);
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText((code?.textContent || '').replace(/^\n+|\n+$/g, '')); }
      catch { return; }
      // Own event name for the install command: GA4 marks key events by name.
      window.agtcTrack?.((code?.textContent || '').includes('npm install @agentica-ds') ? 'install_copy' : 'code_copy', { code_language: lang || 'none' });
      btn.textContent = root.lang === 'en' ? 'Copied!' : 'Copié !';
      say(['Copié !', 'Copied!']);
      setTimeout(label, 1600);
    });
  });

  // ── Back to top ──────────────────────────────────────────
  const backToTop = document.querySelector('[data-back-to-top]');
  if (backToTop) {
    const setBackToTopState = () => {
      const visible = window.scrollY > window.innerHeight;
      backToTop.classList.toggle('is-visible', visible);
    };
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', setBackToTopState, { passive: true });
    setBackToTopState();
  }

  // ── Menu on a small screen ────────────────────────────────────────────────
  // Full page below the header: what it covers is inert, so the focus stays in sight.
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mainNav = document.querySelector('[data-main-nav]');
  const setMenu = open => {
    menuToggle.setAttribute('aria-expanded', String(open));
    mainNav.classList.toggle('is-open', open);
    for (let el = document.querySelector('.site-header').nextElementSibling; el; el = el.nextElementSibling) el.inert = open;
  };
  menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true') return;
    setMenu(false);
    menuToggle.focus();
  });
  window.matchMedia('(min-width:1024px)').addEventListener('change', () => setMenu(false));

});

// ── Audience measurement, opt-in ────────────────────────────────────────────
(() => {
  const KEY = 'agtc-consent-analytics'; // 'granted' | 'denied' | absent = not asked yet
  const RESOURCES = [["storybook","https://agentica.design/storybook"],["github","https://github.com/gnegreiros-ux"],["figma","https://www.figma.com/community/"],["context_md","https://agentica.design/context.md"],["linkedin","https://www.linkedin.com/in/gnegreiros"],["contact","mailto:"]];
  const root = document.documentElement;
  const onMeasuredHost = window.location.hostname === 'agentica.design';
  let loaded = false;
  let bar = null;
  let barSize = null;

  function gtag() { window.dataLayer.push(arguments); }

  const stored = () => localStorage.getItem(KEY);
  // Global Privacy Control is an answer already: don't ask, don't measure.
  const choice = () => stored() || (navigator.globalPrivacyControl ? 'denied' : null);

  // Canonical URL: '/' and '/index.html' count as one page, and the query string is
  // dropped (?lang= is not a page) except utm_*, which GA4 reads for campaigns.
  function page() {
    const url = new URL(document.querySelector('link[rel="canonical"]')?.href || window.location.origin + window.location.pathname);
    const section = url.pathname.split('/').filter(Boolean)[0] || 'home';
    new URLSearchParams(window.location.search).forEach((value, key) => {
      if (key.startsWith('utm_')) url.searchParams.set(key, value);
    });
    // The previous page of this site gets the same treatment; other sites only send their origin.
    const { referrer } = document;
    const previous = referrer.startsWith(window.location.origin + '/') ? referrer.split('?')[0] : referrer;
    return { url: url.href, previous, section: section.replace('.html', '') };
  }
  const display = () => ({ user_properties: { site_language: root.dataset.lang, site_theme: root.dataset.theme } });

  function load() {
    if (loaded || !onMeasuredHost) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    // Only audience measurement was accepted: advertising stays denied.
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    });
    const { url, previous, section } = page();
    window.dataLayer.push({ page_section: section });
    // Before 'js': Google's tag sends the page view as soon as it starts, with the raw URLs
    // if these are not set yet, and ignores the settings of the GTM tag that loads it.
    gtag('set', { page_location: url, page_referrer: previous, ...display() });
    gtag('js', new Date());
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-T2RJBQQ8';
    document.head.append(script);
  }

  window.agtcTrack = (event, params = {}) => {
    if (!loaded) return;
    // The data layer merges objects: clear the previous event's parameters first.
    window.dataLayer.push({ event_params: null });
    gtag('set', display());
    window.dataLayer.push({ event, event_params: params });
  };

  function forgetCookies() {
    document.cookie.split('; ').map(c => c.split('=')[0]).filter(name => name.startsWith('_ga')).forEach(name => {
      ['', '; domain=' + window.location.hostname, '; domain=.' + window.location.hostname].forEach(domain => {
        document.cookie = name + '=; Max-Age=0; path=/' + domain;
      });
    });
  }

  function choose(value) {
    localStorage.setItem(KEY, value);
    closeBar();
    showStatus();
    if (value === 'granted') { load(); return; }
    // A loaded container cannot be unloaded: stop it, then start over without it.
    // Google's own off switch goes first: denying consent alone still sends a last signal.
    if (loaded) {
      window['ga-disable-G-0XMYHLFKJL'] = true;
      gtag('consent', 'update', { analytics_storage: 'denied' });
    }
    forgetCookies();
    if (loaded) window.location.reload();
  }

  // ── Consent bar ──
  // Non-modal, early in the DOM so keyboard users meet it right after the skip link.
  // Same variant for both answers: neither one is pushed.
  function openBar() {
    bar = document.createElement('section');
    bar.className = 'consent-bar';
    bar.setAttribute('aria-labelledby', 'consent-bar-title');
    bar.innerHTML = '<p><strong id="consent-bar-title"><span class="lang-fr">Mesure d’audience</span><span class="lang-en">Audience measurement</span></strong> '
      + '<span class="lang-fr">Acceptez-vous les témoins de Google Analytics ?</span>'
      + '<span class="lang-en">Do you accept Google Analytics cookies?</span> '
      + '<a href="/privacy.html"><span class="lang-fr">Confidentialité</span><span class="lang-en">Privacy</span></a></p>'
      + '<div class="consent-actions">'
      + '<agtc-button variant="secondary" data-consent="denied"><span class="lang-fr">Refuser</span><span class="lang-en">Decline</span></agtc-button>'
      + '<agtc-button variant="secondary" data-consent="granted"><span class="lang-fr">Accepter</span><span class="lang-en">Accept</span></agtc-button>'
      + '</div>';
    document.querySelector('.skip-link').after(bar);
    // Its real height keeps the end of the page and the focused element clear of it.
    barSize = new ResizeObserver(() => root.style.setProperty('--consent-bar-height', bar.offsetHeight + 'px'));
    barSize.observe(bar);
  }
  function closeBar() {
    if (!bar) return;
    barSize.disconnect();
    bar.remove();
    bar = null;
    root.style.removeProperty('--consent-bar-height');
  }

  // ── Choice on privacy.html ──
  function showStatus() {
    document.querySelectorAll('[data-consent-status]').forEach(el => { el.hidden = el.dataset.consentStatus !== (choice() || 'none'); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', e => {
      const button = e.target.closest('agtc-button[data-consent]');
      if (button) choose(button.dataset.consent);
    });

    // composedPath(): links rendered inside a component's shadow DOM count too.
    const onLink = e => {
      if (e.type === 'auxclick' && e.button !== 1) return;
      const path = e.composedPath();
      const link = path.find(node => node.tagName === 'A' && node.href);
      const resource = link && RESOURCES.find(([, prefix]) => link.href.startsWith(prefix));
      if (!resource) return;
      const zone = path.find(node => node.matches?.('.site-header, .site-footer'));
      window.agtcTrack('resource_open', {
        resource: resource[0],
        link_location: !zone ? 'content' : zone.matches('.site-header') ? 'header' : 'footer',
      });
    };
    document.addEventListener('click', onLink);
    document.addEventListener('auxclick', onLink);

    document.querySelectorAll('[data-consent-control]').forEach(el => { el.hidden = false; });
    showStatus();

    if (choice() === 'granted') load();
    else {
      forgetCookies();
      if (!choice() && onMeasuredHost) openBar();
    }
  });
})();
