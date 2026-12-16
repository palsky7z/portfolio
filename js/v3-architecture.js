/**
 * V3.0.0 Future Professional Development — Extension Registry & Adapter Contracts
 *
 * Strictly prepares modular interfaces for future static/opt-in capabilities:
 * - Personalized Career Views (/data/v3/career-views.json)
 * - Portfolio Print/PDF Export hook (builds on @media print CSS)
 * - Optional Read-Only Content Adapter (disabled by default; no DB/admin/auth)
 * - Optional AI Portfolio Assistant Adapter (disabled by default; no external API calls)
 */

export const V3_CAPABILITY_MANIFEST = Object.freeze({
  version: '3.0.0',
  architectureMode: 'static-first',
  schemas: {
    testimonials: './data/v3/testimonials.schema.json',
    certificateVerification: './data/v3/certificate-verification.schema.json',
    learningJourney: './data/v3/learning-journey.schema.json',
    insights: './data/v3/insights.schema.json',
    careerViews: './data/v3/career-views.json',
    recommendations: './data/v3/recommendations.schema.json',
    cvProfiles: './data/v3/cv-profiles.schema.json',
  },
  datasets: {
    certificateVerification: './data/certificate-verification.json',
    learningJourney: './data/learning-journey.json',
    testimonials: './data/testimonials.json',
    insights: './data/insights.json',
  },
  adapters: {
    cms: { enabled: false, mode: 'static-json', provider: null },
    aiAssistant: { enabled: false, mode: 'disabled', provider: null },
  },
});

let careerViewsCache = null;

export async function loadCareerViewsConfig() {
  if (careerViewsCache) return careerViewsCache;
  const response = await fetch(V3_CAPABILITY_MANIFEST.schemas.careerViews);
  if (!response.ok) {
    throw new Error('Failed to load V3 career-views configuration');
  }
  careerViewsCache = await response.json();
  return careerViewsCache;
}

/**
 * Contract hook for exporting a clean print-to-PDF portfolio snapshot
 * using the existing print stylesheet and optional experience mode.
 */
export function exportPortfolioPrintView() {
  if (typeof window.print === 'function') {
    window.print();
    return true;
  }
  return false;
}

/**
 * Extension point for future static-compatible CMS fetchers or opt-in AI assistant widgets.
 * Remains inert unless explicitly configured in a separate feature release.
 */
export function registerV3Adapter(slot, adapter) {
  if (!slot || !['cms', 'aiAssistant'].includes(slot)) return false;
  if (!adapter || typeof adapter !== 'object') return false;
  V3_CAPABILITY_MANIFEST.adapters[slot].provider = adapter.name || 'custom';
  V3_CAPABILITY_MANIFEST.adapters[slot].enabled = Boolean(adapter.enabled);
  return true;
}

export function getV3ArchitectureStatus() {
  return {
    version: V3_CAPABILITY_MANIFEST.version,
    architectureMode: V3_CAPABILITY_MANIFEST.architectureMode,
    registeredSchemas: Object.keys(V3_CAPABILITY_MANIFEST.schemas),
    adapters: {
      cms: { ...V3_CAPABILITY_MANIFEST.adapters.cms },
      aiAssistant: { ...V3_CAPABILITY_MANIFEST.adapters.aiAssistant },
    },
  };
}
