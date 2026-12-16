/**
 * Persistent UX Preferences Manager:
 * - Experience Mode: 'creative' | 'recruiter'
 * - Theme: 'dark' | 'light' | 'system'
 * - Reduced Motion: 'auto' | 'on' | 'off'
 */
import { showToast } from './animations.js';
import { getCurrentLang } from './translation.js';

const STORAGE_KEYS = {
  mode: 'ofal_mode',
  theme: 'ofal_theme',
  motion: 'ofal_reduced_motion',
};

const systemThemeQuery =
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : { matches: true, addEventListener: () => {} };

const systemMotionQuery =
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false, addEventListener: () => {} };

let state = {
  mode: 'creative',
  theme: 'dark',
  motion: 'auto',
};

function readStorage(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (e) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {}
}

export function getPreferences() {
  const resolvedTheme =
    state.theme === 'system' ? (systemThemeQuery.matches ? 'dark' : 'light') : state.theme;
  const resolvedReducedMotion =
    state.motion === 'on' ||
    (state.motion === 'auto' && (systemMotionQuery.matches || state.mode === 'recruiter'));

  return {
    ...state,
    resolvedTheme,
    resolvedReducedMotion,
  };
}

function updatePreferenceButtons() {
  const setActiveStyle = (btn, active) => {
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(active));
    if (active) {
      btn.className =
        'px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 shadow transition-all';
    } else {
      btn.className =
        'px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:border-emerald-500/40 transition-all';
    }
  };

  setActiveStyle(document.getElementById('pref-mode-creative'), state.mode === 'creative');
  setActiveStyle(document.getElementById('pref-mode-recruiter'), state.mode === 'recruiter');

  setActiveStyle(document.getElementById('pref-theme-dark'), state.theme === 'dark');
  setActiveStyle(document.getElementById('pref-theme-light'), state.theme === 'light');
  setActiveStyle(document.getElementById('pref-theme-system'), state.theme === 'system');

  setActiveStyle(document.getElementById('pref-motion-auto'), state.motion === 'auto');
  setActiveStyle(document.getElementById('pref-motion-on'), state.motion === 'on');
  setActiveStyle(document.getElementById('pref-motion-off'), state.motion === 'off');
}

export function applyPreferences(notify = false) {
  const resolved = getPreferences();
  const root = document.documentElement;

  root.setAttribute('data-mode', resolved.mode);
  root.setAttribute('data-theme', resolved.resolvedTheme);
  root.setAttribute('data-reduced-motion', String(resolved.resolvedReducedMotion));

  updatePreferenceButtons();

  document.dispatchEvent(new CustomEvent('ofal:preferenceschange', { detail: resolved }));

  if (notify) {
    const lang = getCurrentLang();
    const modeLabel =
      resolved.mode === 'recruiter'
        ? lang === 'en'
          ? 'Recruiter Mode active'
          : 'Recruiter Mode aktif'
        : lang === 'en'
          ? 'Creative Mode active'
          : 'Creative Mode aktif';
    showToast(modeLabel, 'info');
  }
}

export function setExperienceMode(mode, notify = true) {
  if (mode !== 'creative' && mode !== 'recruiter') return;
  state.mode = mode;
  writeStorage(STORAGE_KEYS.mode, mode);

  // Recruiter Mode defaults cleanly to Light theme unless explicitly kept
  if (mode === 'recruiter' && state.theme === 'dark') {
    state.theme = 'light';
    writeStorage(STORAGE_KEYS.theme, 'light');
  } else if (mode === 'creative' && state.theme === 'light') {
    state.theme = 'dark';
    writeStorage(STORAGE_KEYS.theme, 'dark');
  }

  applyPreferences(notify);
}

export function setThemeMode(theme, notify = true) {
  if (!['dark', 'light', 'system'].includes(theme)) return;
  state.theme = theme;
  writeStorage(STORAGE_KEYS.theme, theme);
  applyPreferences(notify);
}

export function setMotionMode(motion, notify = true) {
  if (!['auto', 'on', 'off'].includes(motion)) return;
  state.motion = motion;
  writeStorage(STORAGE_KEYS.motion, motion);
  applyPreferences(notify);
}

export function initPreferences() {
  const savedMode = readStorage(STORAGE_KEYS.mode, 'creative');
  const savedTheme = readStorage(STORAGE_KEYS.theme, 'dark');
  const savedMotion = readStorage(STORAGE_KEYS.motion, 'auto');

  if (['creative', 'recruiter'].includes(savedMode)) state.mode = savedMode;
  if (['dark', 'light', 'system'].includes(savedTheme)) state.theme = savedTheme;
  if (['auto', 'on', 'off'].includes(savedMotion)) state.motion = savedMotion;

  systemThemeQuery.addEventListener?.('change', () => {
    if (state.theme === 'system') applyPreferences(false);
  });

  systemMotionQuery.addEventListener?.('change', () => {
    if (state.motion === 'auto') applyPreferences(false);
  });

  applyPreferences(false);
}
