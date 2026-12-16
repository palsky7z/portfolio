/**
 * Privacy-Conscious Analytics Adapter (V2.6.0)
 * - Zero cookies, zero PII, zero external transmission by default
 * - Aggregates anonymous local event counters in localStorage for inspection
 * - Ready for opt-in external provider hook when explicitly approved
 */

const STORAGE_KEY = 'ofal_analytics_summary';

export const ANALYTICS_EVENTS = {
  WEBSITE_VISIT: 'website_visit',
  CV_DOWNLOAD: 'cv_download',
  WHATSAPP_CLICK: 'whatsapp_click',
  EMAIL_CLICK: 'email_click',
  LINKEDIN_CLICK: 'linkedin_click',
  PROJECT_VIEW: 'project_view',
  CERTIFICATE_VIEW: 'certificate_view',
  LANGUAGE_PREFERENCE: 'language_preference',
};

const ANALYTICS_CONFIG = {
  externalEnabled: false,
  providerName: 'local-only',
  externalHandler: null,
};

function readSummary() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { counts: {}, lastUpdated: null };
  } catch (e) {
    return { counts: {}, lastUpdated: null };
  }
}

function writeSummary(summary) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(summary));
  } catch (e) {}
}

export function registerAnalyticsProvider(name, handler) {
  if (typeof handler !== 'function') return;
  ANALYTICS_CONFIG.providerName = name || 'custom';
  ANALYTICS_CONFIG.externalHandler = handler;
  ANALYTICS_CONFIG.externalEnabled = true;
}

export function getAnalyticsSummary() {
  return readSummary();
}

export function trackEvent(eventName, metadata = {}) {
  if (!eventName) return;

  const summary = readSummary();
  summary.counts[eventName] = (summary.counts[eventName] || 0) + 1;
  summary.lastUpdated = new Date().toISOString();
  writeSummary(summary);

  if (ANALYTICS_CONFIG.externalEnabled && typeof ANALYTICS_CONFIG.externalHandler === 'function') {
    try {
      ANALYTICS_CONFIG.externalHandler(eventName, metadata);
    } catch (e) {}
  }
}

export function initAnalytics() {
  trackEvent(ANALYTICS_EVENTS.WEBSITE_VISIT, { path: window.location.pathname });

  document.addEventListener('click', e => {
    const anchor = e.target.closest('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';

    if (href.includes('wa.me/')) {
      trackEvent(ANALYTICS_EVENTS.WHATSAPP_CLICK);
    } else if (href.startsWith('mailto:')) {
      trackEvent(ANALYTICS_EVENTS.EMAIL_CLICK, { method: 'mailto' });
    } else if (href.includes('linkedin.com/')) {
      trackEvent(ANALYTICS_EVENTS.LINKEDIN_CLICK);
    } else if (anchor.hasAttribute('download') && href.includes('.pdf')) {
      trackEvent(ANALYTICS_EVENTS.CV_DOWNLOAD, { method: 'pdf_download' });
    } else if (anchor.closest('#tab-panel-certificates')) {
      trackEvent(ANALYTICS_EVENTS.CERTIFICATE_VIEW, { url: href });
    }
  });
}
