const LANG_KEY = 'portfolio-lang';
const THEME_KEY = 'portfolio-theme';

function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors (private browsing, restricted frames).
  }
}

export function getInitialLang(defaultLang = 'en') {
  const saved = safeGet(LANG_KEY);
  return saved === 'de' || saved === 'en' ? saved : defaultLang;
}

export function getInitialTheme() {
  const saved = safeGet(THEME_KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark';
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export function applyLang(lang) {
  document.documentElement.lang = lang;
}

const SUN_SVG = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>`;

const MOON_SVG = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path>
  </svg>`;

/**
 * Mounts compact DE | EN selector and accessible sun/moon theme toggle into target container.
 * Keeps visitors on the current page and persists preferences across all pages.
 */
export function initPreferences({ defaultLang = 'en', onChange }) {
  let lang = getInitialLang(defaultLang);
  let theme = getInitialTheme();

  applyLang(lang);
  applyTheme(theme);

  const host = document.getElementById('pref-controls');
  if (!host) {
    onChange?.({ lang, theme });
    return { getLang: () => lang, getTheme: () => theme };
  }

  host.classList.add('pref-controls');
  host.innerHTML = `
    <div class="lang-switch" role="group" aria-label="Language / Sprache">
      <button type="button" class="lang-btn" data-lang="de" aria-pressed="false">DE</button>
      <span class="lang-sep" aria-hidden="true">|</span>
      <button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>
    </div>
    <button type="button" class="theme-btn" id="theme-toggle-btn" aria-label="Toggle theme"></button>
  `;

  const langBtns = Array.from(host.querySelectorAll('.lang-btn'));
  const themeBtn = host.querySelector('#theme-toggle-btn');

  function syncControls() {
    langBtns.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const isDark = theme === 'dark';
    themeBtn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
    const label =
      lang === 'de'
        ? isDark
          ? 'Zum hellen Design wechseln'
          : 'Zum dunklen Design wechseln'
        : isDark
          ? 'Switch to light theme'
          : 'Switch to dark theme';
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('title', label);
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (next === lang) return;
      lang = next;
      safeSet(LANG_KEY, lang);
      applyLang(lang);
      syncControls();
      onChange?.({ lang, theme });
    });
  });

  themeBtn.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    safeSet(THEME_KEY, theme);
    applyTheme(theme);
    syncControls();
    onChange?.({ lang, theme });
  });

  // Follow system theme changes only if the visitor has not saved a manual choice.
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const handleSystemChange = (e) => {
      if (!safeGet(THEME_KEY)) {
        theme = e.matches ? 'light' : 'dark';
        applyTheme(theme);
        syncControls();
        onChange?.({ lang, theme });
      }
    };
    mq.addEventListener?.('change', handleSystemChange);
  }

  syncControls();
  onChange?.({ lang, theme });

  return {
    getLang: () => lang,
    getTheme: () => theme,
  };
}

/**
 * Helper to translate elements marked with data-i18n / data-i18n-html / data-i18n-aria.
 */
export function applyTranslations(dict, lang) {
  const strings = dict[lang] || dict.en;
  if (!strings) return;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(strings, key)) {
      el.textContent = strings[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (Object.prototype.hasOwnProperty.call(strings, key)) {
      el.innerHTML = strings[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (Object.prototype.hasOwnProperty.call(strings, key)) {
      el.setAttribute('aria-label', strings[key]);
    }
  });

  if (strings.pageTitle) {
    document.title = strings.pageTitle;
  }
}
