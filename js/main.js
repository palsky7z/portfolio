/**
 * Main Application Entry Point — Portofolio Ofal (V3.0.0)
 */
import { ANALYTICS_EVENTS, getAnalyticsSummary, initAnalytics, trackEvent } from './analytics.js';
import { exportPortfolioPrintView, getV3ArchitectureStatus } from './v3-architecture.js';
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
import {
  initPreferences,
  setCareerView,
  setExperienceMode,
  setMotionMode,
  setThemeMode,
} from './preferences.js';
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
  setCvFocus,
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
      case 'set-career-view':
        if (target) {
          setCareerView(target, true);
          setCvFocus(target);
        }
        break;
      case 'export-portfolio-pdf':
        trackEvent(ANALYTICS_EVENTS.CV_DOWNLOAD, { method: 'export_portfolio_pdf' });
        closeModal('dashboard-modal');
        openResumeModal();
        setTimeout(() => exportPortfolioPrintView(), 120);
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
        trackEvent(ANALYTICS_EVENTS.CV_DOWNLOAD, { method: 'modal_open' });
        openResumeModal();
        break;
      case 'set-cv-focus':
        if (target) setCvFocus(target);
        break;
      case 'switch-tab':
        if (target) {
          if (target === 'certificates') {
            trackEvent(ANALYTICS_EVENTS.CERTIFICATE_VIEW, { method: 'tab_switch' });
          }
          switchPortfolioTab(target);
        }
        break;
      case 'open-case-study':
        if (target) openCaseStudy(target);
        break;
      case 'close-modal':
        if (target) closeModal(target);
        break;
      case 'copy-email':
        trackEvent(ANALYTICS_EVENTS.EMAIL_CLICK, { method: 'clipboard' });
        copyEmail();
        break;
      case 'copy-portfolio-url':
        copyPortfolioUrl();
        break;
      case 'run-trace':
        runAlgorithmTrace();
        break;
      case 'print-resume':
        trackEvent(ANALYTICS_EVENTS.CV_DOWNLOAD, { method: 'print_pdf' });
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
  initAnalytics();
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
  setCareerView,
  setThemeMode,
  setMotionMode,
  toggleCommandPalette,
  openDashboardModal,
  openResumeModal,
  setCvFocus,
  switchPortfolioTab,
  openCaseStudy,
  closeModal,
  copyEmail,
  copyPortfolioUrl,
  runAlgorithmTrace,
  updateCalculator,
  getAnalyticsSummary,
  getV3ArchitectureStatus,
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
