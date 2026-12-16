/**
 * Portfolio Tabs Manager & Case Study Modal Renderer backed by /data/projects.json
 */
import { getCurrentLang } from './translation.js';
import { openModal } from './navigation.js';

let projectsCache = null;

async function loadProjectsData() {
  if (projectsCache) return projectsCache;
  const response = await fetch('./data/projects.json');
  if (!response.ok) {
    throw new Error('Failed to load projects.json');
  }
  projectsCache = await response.json();
  return projectsCache;
}

export function switchPortfolioTab(tabName) {
  document.querySelectorAll('.portfolio-tab-panel').forEach(panel => {
    panel.classList.add('hidden');
  });

  document.querySelectorAll('.portfolio-tab-btn').forEach(btn => {
    btn.classList.remove('bg-emerald-500', 'text-slate-950', 'shadow');
    btn.classList.add('text-slate-400', 'hover:text-white');
  });

  const activePanel = document.getElementById(`tab-panel-${tabName}`);
  if (activePanel) activePanel.classList.remove('hidden');

  const activeBtn = document.getElementById(`tab-btn-${tabName}`);
  if (activeBtn) {
    activeBtn.classList.remove('text-slate-400', 'hover:text-white');
    activeBtn.classList.add('bg-emerald-500', 'text-slate-950', 'shadow');
  }

  try {
    localStorage.setItem('ofal_active_tab', tabName);
  } catch (e) {}

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

export function restorePortfolioTab() {
  try {
    const savedTab = localStorage.getItem('ofal_active_tab');
    if (savedTab && ['projects', 'certificates', 'achievements'].includes(savedTab)) {
      switchPortfolioTab(savedTab);
    }
  } catch (e) {}
}

export async function openCaseStudy(key) {
  let projects;
  try {
    projects = await loadProjectsData();
  } catch (err) {
    console.error(err);
    return;
  }

  const project = projects[key];
  if (!project) return;

  const lang = getCurrentLang() === 'en' ? 'en' : 'id';
  const data = project.locales?.[lang] || project.locales?.id;
  if (!data) return;

  const contentEl = document.getElementById('case-study-content');
  if (!contentEl) return;

  contentEl.innerHTML = `
    <div class="space-y-5">
      <div class="pr-8">
        <span class="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">${data.badge}</span>
        <h3 class="text-xl sm:text-2xl font-extrabold text-white mt-2.5">${data.title}</h3>
      </div>

      <picture>
        ${project.previewAvif ? `<source srcset="${project.previewAvif}" type="image/avif" />` : ''}
        ${project.previewWebp ? `<source srcset="${project.previewWebp}" type="image/webp" />` : ''}
        <img
          src="${project.previewImg}"
          alt="${data.title}"
          width="800"
          height="360"
          loading="lazy"
          decoding="async"
          class="w-full h-44 sm:h-52 object-cover rounded-2xl border border-slate-800"
        />
      </picture>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        ${data.metrics
          .map(
            m => `
          <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
            <span class="text-xs sm:text-sm font-bold text-emerald-400 font-mono">${m}</span>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="space-y-4 text-xs sm:text-sm">
        <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/90">
          <h4 class="font-bold text-rose-400 text-xs uppercase tracking-wider mb-1">1. Tantangan (Problem)</h4>
          <p class="text-slate-300 leading-relaxed">${data.problem}</p>
        </div>
        <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/90">
          <h4 class="font-bold text-amber-400 text-xs uppercase tracking-wider mb-1">2. Solusi & Alur Kerja (Process)</h4>
          <p class="text-slate-300 leading-relaxed">${data.process}</p>
        </div>
        <div class="p-4 rounded-2xl bg-slate-950/70 border border-emerald-500/30">
          <h4 class="font-bold text-emerald-400 text-xs uppercase tracking-wider mb-1">3. Hasil Akhir (Outcome)</h4>
          <p class="text-slate-200 leading-relaxed">${data.outcome}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-2 pt-2">
        ${data.tools.map(t => `<span class="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium">${t}</span>`).join('')}
      </div>
    </div>
  `;

  openModal('case-study-modal');
}

export function initPortfolio() {
  loadProjectsData().catch(() => null);
  restorePortfolioTab();
}
