
document.addEventListener('DOMContentLoaded', () => {

  // ── Theme toggle ─────────────────────────────────────────
  const prefersDark = window.matchMedia('(prefers-color-scheme:dark)').matches;
  const savedTheme = localStorage.getItem('agtc-theme') || (prefersDark ? 'dark' : 'light');
  // Home page — always dark mode (toggle hidden)
  const isHome = document.documentElement.dataset.page === 'home';
  document.documentElement.setAttribute('data-theme', isHome ? 'dark' : savedTheme);

  document.querySelectorAll('[data-theme-toggle], .theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('agtc-theme', next);
      window.agtcTrack?.('theme_change');
      btn.setAttribute('aria-label', next === 'dark' ? 'Basculer en thème clair / Switch to light theme' : 'Basculer en thème sombre / Switch to dark theme');
      if (btn.classList.contains('theme-btn')) btn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
    });
  });

  // ── Animated counters — stat-band only (functional, not decorative) ──
  const reduceMotion = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  const statBand = document.querySelector('.stat-band');
  if (statBand && 'IntersectionObserver' in window) {
    const animateCounter = (el, target, duration) => {
      const suffix = el.dataset.suffix || '';
      if (reduceMotion) { el.textContent = target + suffix; return; }
      const start = performance.now();
      const update = now => {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(ease * target) + suffix;
        if (t < 1) requestAnimationFrame(update);
      };
      update(performance.now());
    };
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        statBand.querySelectorAll('[data-count]').forEach(el =>
          animateCounter(el, parseInt(el.dataset.count, 10), 1200));
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(statBand);
  }

  // ── Language toggle ─────────────────────────────────────
  // Live agtc-* instances on guideline pages (#268): unlike the rest of the // audit-ignore: issue number, not a color
  // page, their label/helper-text/error-message attributes aren't duplicated
  // in lang-fr/lang-en spans — the component renders its own text in its
  // shadow DOM, so CSS display:none can't pick a variant. Elements that
  // need a translated attribute carry data-label-fr/-en (and
  // data-helper-fr/-en, data-error-fr/-en) alongside a default (English)
  // attribute value; this syncs them whenever the language changes.
  function syncLiveLabels(lang) {
    document.querySelectorAll('[data-label-fr]').forEach(el => {
      el.setAttribute('label', lang === 'fr' ? el.dataset.labelFr : el.dataset.labelEn);
    });
    document.querySelectorAll('[data-helper-fr]').forEach(el => {
      el.setAttribute('helper-text', lang === 'fr' ? el.dataset.helperFr : el.dataset.helperEn);
    });
    document.querySelectorAll('[data-error-fr]').forEach(el => {
      el.setAttribute('error-message', lang === 'fr' ? el.dataset.errorFr : el.dataset.errorEn);
    });
    document.querySelectorAll('[data-placeholder-fr]').forEach(el => {
      el.setAttribute('placeholder', lang === 'fr' ? el.dataset.placeholderFr : el.dataset.placeholderEn);
    });
  }
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const savedLang = urlLang || sessionStorage.getItem('agtc-lang') || 'en';
  document.documentElement.setAttribute('data-lang', savedLang);
  syncLiveLabels(savedLang);
  // Language toggle — consumes the .agtc-segmented control (ADR-044).
  // .lang-switch button selector: targets the header switcher (not <html data-lang>
  // nor the segmented demos on the component page).
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.setAttribute('aria-current', btn.dataset.lang === savedLang ? 'true' : 'false');
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      document.documentElement.setAttribute('data-lang', lang);
      sessionStorage.setItem('agtc-lang', lang);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      history.replaceState({}, '', url.toString());
      window.agtcTrack?.('language_change');
      document.querySelectorAll('.lang-switch button').forEach(b => b.setAttribute('aria-current', b.dataset.lang === lang ? 'true' : 'false'));
      // Update copy button labels when language switches
      document.querySelectorAll('.code-copy').forEach(b => { if (!b.textContent.includes('!')) b.textContent = lang === 'en' ? 'Copy' : 'Copier'; });
      syncLiveLabels(lang);
      buildToc();
    });
  });

  // ── Language toggle .lang-btn (Redesign/site.css) ───────────────────────
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const on = btn.dataset.lang === savedLang;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      document.documentElement.setAttribute('data-lang', lang);
      sessionStorage.setItem('agtc-lang', lang);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      history.replaceState({}, '', url.toString());
      window.agtcTrack?.('language_change');
      document.querySelectorAll('.lang-btn').forEach(b => {
        const a = b.dataset.lang === lang;
        b.classList.toggle('active', a);
        b.setAttribute('aria-pressed', a ? 'true' : 'false');
      });
      document.querySelectorAll('.code-copy').forEach(b => { if (!b.textContent.includes('!')) b.textContent = lang === 'en' ? 'Copy' : 'Copier'; });
      syncLiveLabels(lang);
      buildToc();
    });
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
      if (e.key === 'Escape' && sidebar.classList.contains('open')) closeDrawer();
    });
    sidebar.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeDrawer);
    });
  }

  // ── Active sidebar links ──────────────────────────────────
  // Note: agtc-top-nav handles aria-current="page" internally (ADR-060).
  const p = window.location.pathname;
  document.querySelectorAll('.sidebar a').forEach(a => {
    if (p.endsWith(a.getAttribute('href')?.split('/').pop() || '')) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });

  // ── TOC auto-generation ──────────────────────────────────
  // A named, re-callable function: bilingual ADR pages (ADR-071) wrap each language's
  // full body — headings included — in a block-level .lang-en/.lang-fr div (unlike the
  // rest of the site's inline per-heading spans), so switching language changes which
  // <h2> elements are actually visible. offsetParent filters to only the ones currently
  // rendered, and re-running this on every language toggle (not just once at load) keeps
  // the TOC in sync instead of going stale — see ADR-071.
  const tocEl = document.getElementById('page-toc');
  let tocObserver = null;
  function buildToc() {
    if (!tocEl) return;
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
    tocEl.innerHTML = '';
    const headings = Array.from(document.querySelectorAll('.content h2')).filter(h => h.offsetParent !== null);
    if (headings.length <= 1) return;
    function slugify(t) {
      return t.toLowerCase()
        .replace(/[àâä]/g,'a').replace(/[éèêë]/g,'e').replace(/[ïî]/g,'i')
        .replace(/[ôö]/g,'o').replace(/[ùûü]/g,'u')
        .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    }
    const title = document.createElement('span');
    title.className = 'toc-title';
    title.innerHTML = '<span class="lang-fr">Sur cette page</span><span class="lang-en">On this page</span>';
    tocEl.appendChild(title);
    headings.forEach(h => {
      const frSpan = h.querySelector('.lang-fr');
      const enSpan = h.querySelector('.lang-en');
      const frText = frSpan ? frSpan.textContent : h.textContent;
      if (!h.id) h.id = slugify(frText);
      const a = document.createElement('a');
      a.href = '#' + h.id;
      if (frSpan && enSpan) {
        a.innerHTML = '<span class="lang-fr">' + frSpan.textContent + '</span><span class="lang-en">' + enSpan.textContent + '</span>';
      } else {
        a.textContent = h.textContent;
      }
      tocEl.appendChild(a);
    });
    // Active tracking
    const tocLinks = tocEl.querySelectorAll('a');
    tocObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          tocLinks.forEach(l => l.classList.remove('active'));
          const active = tocEl.querySelector('a[href="#' + e.target.id + '"]');
          if (active) active.classList.add('active');
        }
      });
    }, { rootMargin: '-10px 0px -80% 0px' });
    headings.forEach(h => tocObserver.observe(h));
  }
  buildToc();

  // ── Token search ─────────────────────────────────────────
  const search = document.getElementById('token-search');
  const searchStatus = document.getElementById('token-search-status');
  if (search) {
    let debounceTimer;
    let trackTimer;
    let lastTracked = '';
    const runFilter = () => {
      const q = search.value.trim().toLowerCase();
      let totalVisible = 0;
      document.querySelectorAll('.token-section').forEach(section => {
        let sectionVisible = 0;
        section.querySelectorAll('.token-row').forEach(row => {
          const match = !q || row.textContent.toLowerCase().includes(q);
          row.style.display = match ? '' : 'none';
          if (match) sectionVisible++;
        });
        totalVisible += sectionVisible;
        section.style.display = sectionVisible === 0 && q ? 'none' : '';
      });
      if (searchStatus) {
        if (!q) {
          searchStatus.textContent = '';
        } else {
          const lang = document.documentElement.getAttribute('data-lang') || 'en';
          searchStatus.textContent = lang === 'fr'
            ? totalVisible + ' token' + (totalVisible !== 1 ? 's' : '') + ' trouvé' + (totalVisible !== 1 ? 's' : '')
            : totalVisible + ' token' + (totalVisible !== 1 ? 's' : '') + ' found';
        }
      }
      // Measured once typing has settled, and only when it reads like a token
      // search: anything else (an email, a pasted sentence) never leaves the page.
      clearTimeout(trackTimer);
      if (/^[\p{L}\d .\/_-]{2,40}$/u.test(q) && q !== lastTracked) {
        trackTimer = setTimeout(() => {
          lastTracked = q;
          window.agtcTrack?.('token_search', { search_term: q, results_count: totalVisible });
        }, 1500);
      }
    };
    search.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(runFilter, 120);
    });
    search.addEventListener('search', runFilter);
  }

  // ── Code blocks: language label + accessible copy button (ADR-041) ──────────
  // Single shared live region to announce "Copied!" to screen readers.
  let copyLive = document.getElementById('agtc-copy-live');
  if (!copyLive) {
    copyLive = document.createElement('span');
    copyLive.id = 'agtc-copy-live';
    copyLive.setAttribute('role', 'status');
    copyLive.setAttribute('aria-live', 'polite');
    Object.assign(copyLive.style, {position:'absolute',width:'1px',height:'1px',padding:'0',margin:'-1px',overflow:'hidden',clip:'rect(0 0 0 0)',whiteSpace:'nowrap',border:'0'});
    document.body.appendChild(copyLive);
  }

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

    // Bouton copier accessible (CD2/CD3/CD4)
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy';
    const copyLabel = () => document.documentElement.getAttribute('data-lang') === 'en' ? 'Copy' : 'Copier';
    btn.textContent = copyLabel();
    btn.setAttribute('aria-label', (document.documentElement.getAttribute('data-lang') === 'en' ? 'Copy code' : 'Copier le code') + (lang ? ' (' + lang + ')' : ''));
    pre.appendChild(btn);
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText((code?.textContent || '').replace(/^\n+|\n+$/g, '')); }
      catch { return; }
      // Own event name for the install command: GA4 marks key events by name.
      window.agtcTrack?.((code?.textContent || '').includes('npm install @agentica-ds') ? 'install_copy' : 'code_copy', { code_language: lang || 'none' });
      const copiedLabel = document.documentElement.getAttribute('data-lang') === 'en' ? 'Copied!' : 'Copié !';
      btn.textContent = copiedLabel;
      copyLive.textContent = copiedLabel;
      setTimeout(() => { btn.textContent = copyLabel(); copyLive.textContent = ''; }, 1600);
    });
  });

  // ── Reveal on scroll ──────────────────────────────────────
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window && !reduceMotion) {
      const revealObs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } });
      }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
      reveals.forEach(el => revealObs.observe(el));
    } else {
      reveals.forEach(el => el.classList.add('in'));
    }
  }

  // ── Bouton retour en haut (V2 — threshold 600px, classe is-visible) ─────────
  const backToTop = document.querySelector('[data-back-to-top]');
  if (backToTop) {
    const setBackToTopState = () => {
      const visible = window.scrollY > window.innerHeight;
      backToTop.classList.toggle('is-visible', visible);
      backToTop.setAttribute('tabindex', visible ? '0' : '-1');
    };
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', setBackToTopState, { passive: true });
    setBackToTopState();
  }

  // ── Megapanel Documentation (V2) ─────────────────────────────────────────
  const docsTrigger = document.querySelector('[data-docs-trigger]');
  const docsPanel   = document.querySelector('[data-docs-panel]');
  if (docsTrigger && docsPanel) {
    const closeDocs = () => {
      docsTrigger.setAttribute('aria-expanded', 'false');
      docsPanel.classList.remove('is-open');
      docsPanel.hidden = true;
    };
    const openDocs = () => {
      docsTrigger.setAttribute('aria-expanded', 'true');
      docsPanel.hidden = false;
      requestAnimationFrame(() => docsPanel.classList.add('is-open'));
    };
    docsTrigger.addEventListener('click', () => {
      closeDocs(); // ferme le panel et laisse le href naviguer vers documentation.html
    });
    docsTrigger.addEventListener('mouseenter', openDocs);
    docsPanel.addEventListener('mouseenter', openDocs);
    document.addEventListener('pointerdown', e => {
      if (!docsPanel.contains(e.target) && !docsTrigger.contains(e.target)) closeDocs();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeDocs(); docsTrigger.focus(); }
    });
  }

  // ── Mobile menu ───────────────────────────────────────────────────────────
  const v2MenuToggle = document.querySelector('[data-menu-toggle]');
  const v2MainNav    = document.querySelector('[data-main-nav]');
  if (v2MenuToggle && v2MainNav) {
    v2MenuToggle.addEventListener('click', () => {
      const isOpen = v2MenuToggle.getAttribute('aria-expanded') === 'true';
      v2MenuToggle.setAttribute('aria-expanded', String(!isOpen));
      v2MainNav.classList.toggle('is-open', !isOpen);
    });
    v2MainNav.addEventListener('click', e => {
      if (e.target.closest('a')) {
        v2MenuToggle.setAttribute('aria-expanded', 'false');
        v2MainNav.classList.remove('is-open');
      }
    });
  }

  // ── Scroll reveal V2 ([data-reveal] → .is-visible) ───────────────────────
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  if (revealItems.length) {
    if ('IntersectionObserver' in window && !reduceMotion) {
      const revealObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('is-visible'); revealObs.unobserve(e.target); }
        });
      }, { threshold: 0.16 });
      revealItems.forEach(el => revealObs.observe(el));
    } else {
      revealItems.forEach(el => el.classList.add('is-visible'));
    }
  }

  // ── Lazy-load of SVG illustrations (P1 perf — outside the initial HTML) ──
  // SVGs are loaded and injected inline → CSS custom properties (dark mode) preserved.
  const lazyIllusEls = document.querySelectorAll('.illus-lazy[data-svg]');
  if (lazyIllusEls.length && 'IntersectionObserver' in window) {
    const illusObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        fetch(el.dataset.svg)
          .then(r => r.ok ? r.text() : '')
          .then(svg => { if (svg) { el.innerHTML = svg; el.removeAttribute('data-svg'); } })
          .catch(() => {});
        illusObs.unobserve(el);
      });
    }, { rootMargin: '400px' });
    lazyIllusEls.forEach(el => illusObs.observe(el));
  }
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
