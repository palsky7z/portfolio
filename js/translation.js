/**
 * Bilingual Translation Engine (Indonesian / English) backed by /locales/*.json
 */
import { ANALYTICS_EVENTS, trackEvent } from './analytics.js';
import { setTypewriterPhrases, showToast } from './animations.js';

const localeCache = {};
let currentLang = 'id';

async function loadLocale(lang) {
  if (localeCache[lang]) return localeCache[lang];
  const response = await fetch(`./locales/${lang}.json`);
  if (!response.ok) {
    throw new Error(`Failed to load locale: ${lang}`);
  }
  const data = await response.json();
  localeCache[lang] = data;
  return data;
}

export function getCurrentLang() {
  return currentLang;
}

export async function setLanguage(lang, options = {}) {
  const { silent = false } = options;
  if (lang !== 'id' && lang !== 'en') return;

  let localeData;
  try {
    localeData = await loadLocale(lang);
  } catch (err) {
    console.error(err);
    return;
  }

  const dict = localeData.strings || {};
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  if (Array.isArray(localeData.typewriterPhrases)) {
    setTypewriterPhrases(localeData.typewriterPhrases);
  }

  const idBtn = document.getElementById('lang-btn-id');
  const enBtn = document.getElementById('lang-btn-en');
  const mobBtn = document.getElementById('lang-btn-mobile');

  if (idBtn && enBtn) {
    if (lang === 'id') {
      idBtn.className = 'px-2 py-1.5 rounded-lg bg-emerald-500 text-slate-950 transition-colors';
      enBtn.className = 'px-2 py-1.5 rounded-lg text-slate-400 hover:text-white transition-colors';
    } else {
      enBtn.className = 'px-2 py-1.5 rounded-lg bg-emerald-500 text-slate-950 transition-colors';
      idBtn.className = 'px-2 py-1.5 rounded-lg text-slate-400 hover:text-white transition-colors';
    }
  }

  if (mobBtn) {
    mobBtn.textContent = lang.toUpperCase();
  }

  const projectSearchEl = document.getElementById('project-search-input');
  if (projectSearchEl) {
    projectSearchEl.placeholder =
      lang === 'en'
        ? 'Search projects, categories, or tools...'
        : 'Cari proyek, kategori, atau perangkat...';
  }

  const commandInputEl = document.getElementById('command-input');
  if (commandInputEl) {
    commandInputEl.placeholder =
      lang === 'en'
        ? 'Type a command or search (e.g., recruiter, light, cv, projects, qr)...'
        : 'Ketik perintah atau cari (contoh: recruiter, light, cv, proyek, qr)...';
  }

  try {
    localStorage.setItem('ofal_lang', lang);
  } catch (e) {}

  document.dispatchEvent(new CustomEvent('ofal:languagechange', { detail: { lang } }));

  if (!silent) {
    trackEvent(ANALYTICS_EVENTS.LANGUAGE_PREFERENCE, { lang });
    showToast(
      lang === 'en' ? 'Language switched to English' : 'Bahasa diubah ke Indonesia',
      'info'
    );
  }
}

export async function initTranslation() {
  // Preload default Indonesian locale silently and restore English preference if saved
  await loadLocale('id').catch(() => null);
  try {
    const savedLang = localStorage.getItem('ofal_lang');
    if (savedLang === 'en') {
      await setLanguage('en');
    }
  } catch (e) {}
}
