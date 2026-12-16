/**
 * Main Application Entry Point — Portofolio Ofal (V2.5.0)
 */
import { renderLucideIcons } from './lucide-icons.js';
import { initParticles } from './particles.js';
import {
  initCounterObserver,
  initRippleEffect,
  initTypewriter,
  runAlgorithmTrace,
} from './animations.js';
import { getCurrentLang, initTranslation, setLanguage } from './translation.js';
import { initPortfolio, openCaseStudy, switchPortfolioTab } from './portfolio.js';
import { initSkills } from './skills.js';
import { initPreferences, setExperienceMode, setMotionMode, setThemeMode } from './preferences.js';
import {
  closeModal,
  copyEmail,
  copyPortfolioUrl,
  initCommandPalette,
  initMobileMenu,
  initModalBindings,
  initSmoothScroll,
  openDashboardModal,
  openResumeModal,
  toggleCommandPalette,
  updateCalculator,
} from './navigation.js';

function bindUIActions() {
  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-action]');
    if (!trigger) return;

    const action = trigger.getAttribute('data-action');
    const target = trigger.getAttribute('data-target');

    switch (action) {
      case 'set-language':
        setLanguage(target);
        break;
      case 'toggle-language':
        setLanguage(getCurrentLang() === 'id' ? 'en' : 'id');
        break;
      case 'set-mode':
        setExperienceMode(target, true);
        break;
      case 'set-theme':
        setThemeMode(target, true);
        break;
      case 'set-motion':
        setMotionMode(target, true);
        break;
      case 'open-command-palette':
        toggleCommandPalette(true);
        break;
      case 'open-dashboard':
        openDashboardModal();
        if (trigger.hasAttribute('data-close-mobile-menu')) {
          document.getElementById('mobile-menu')?.classList.add('hidden');
        }
        break;
      case 'open-resume':
        openResumeModal();
        break;
      case 'switch-tab':
        if (target) switchPortfolioTab(target);
        break;
      case 'open-case-study':
        if (target) openCaseStudy(target);
        break;
      case 'close-modal':
        if (target) closeModal(target);
        break;
      case 'copy-email':
        copyEmail();
        break;
      case 'copy-portfolio-url':
        copyPortfolioUrl();
        break;
      case 'run-trace':
        runAlgorithmTrace();
        break;
      case 'print-resume':
        window.print();
        break;
      default:
        break;
    }
  });

  const calcInput = document.getElementById('calc-volume');
  if (calcInput) {
    calcInput.addEventListener('input', updateCalculator);
  }
}

async function initApp() {
  initPreferences();
  renderLucideIcons();

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(() => initParticles(), { timeout: 1200 });
  } else {
    setTimeout(() => initParticles(), 300);
  }

  initMobileMenu();
  initModalBindings();
  initCommandPalette();
  initSmoothScroll();
  initCounterObserver();
  initTypewriter();
  initRippleEffect();
  bindUIActions();

  await initTranslation();
  await initSkills();
  await initPortfolio();
}

// Expose global helpers for backward compatibility
Object.assign(window, {
  setLanguage,
  setExperienceMode,
  setThemeMode,
  setMotionMode,
  toggleCommandPalette,
  openDashboardModal,
  openResumeModal,
  switchPortfolioTab,
  openCaseStudy,
  closeModal,
  copyEmail,
  copyPortfolioUrl,
  runAlgorithmTrace,
  updateCalculator,
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
