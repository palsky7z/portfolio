/**
 * Portfolio Gallery, Category Filters, Project Search, Tabs & 11-Field Case Study Modal
 * Backed by /data/projects.json
 */
import { ANALYTICS_EVENTS, trackEvent } from './analytics.js';
import { getCurrentLang } from './translation.js';
import { openModal } from './navigation.js';

let projectsPayload = null;
let activeCategory = 'all';
let searchQuery = '';
let featuredOnly = false;

async function loadProjectsData() {
  if (projectsPayload) return projectsPayload;
  const response = await fetch('./data/projects.json');
  if (!response.ok) {
    throw new Error('Failed to load projects.json');
  }
  projectsPayload = await response.json();
  return projectsPayload;
}

function getCompletedProjects() {
  if (!projectsPayload?.projects) return [];
  return projectsPayload.projects.filter(p => p.status === 'completed');
}

function findProjectById(key) {
  if (!projectsPayload?.projects) return null;
  return projectsPayload.projects.find(p => p.id === key && p.status === 'completed') || null;
}

function renderCategoryFilters(lang) {
  const container = document.getElementById('project-category-filters');
  if (!container || !projectsPayload?.categories) return;

  container.innerHTML = projectsPayload.categories
    .map(cat => {
      const label = cat.label?.[lang] || cat.label?.id || cat.id;
      const isActive = activeCategory === cat.id;
      const cls = isActive
        ? 'px-3 py-1.5 rounded-xl text-xs font-semibold transition-all bg-emerald-500 text-slate-950 shadow'
        : 'px-3 py-1.5 rounded-xl text-xs font-semibold transition-all bg-slate-900 border border-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-white';
      return `<button type="button" data-project-category="${cat.id}" class="${cls}">${label}</button>`;
    })
    .join('');

  container.querySelectorAll('[data-project-category]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-project-category') || 'all';
      renderProjectGallery();
    });
  });
}

function buildActionButtons(project, lang) {
  const detailLabel = lang === 'en' ? 'Case Study' : 'Studi Kasus';
  const liveLabel =
    project.links?.liveLabel?.[lang] ||
    project.links?.liveLabel?.id ||
    (lang === 'en' ? 'Live Demo' : 'Demo');

  const buttons = [
    `<button
      type="button"
      data-action="open-case-study"
      data-target="${project.id}"
      class="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
    >
      <i data-lucide="layers" class="w-3.5 h-3.5 shrink-0"></i>
      <span>${detailLabel}</span>
    </button>`,
  ];

  if (project.links?.liveDemo) {
    buttons.push(
      `<a
        href="${project.links.liveDemo}"
        target="_blank"
        rel="noopener noreferrer"
        class="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
      >
        <span>${liveLabel}</span>
        <i data-lucide="arrow-up-right" class="w-3.5 h-3.5 shrink-0"></i>
      </a>`
    );
  }

  if (project.links?.github) {
    buttons.push(
      `<a
        href="${project.links.github}"
        target="_blank"
        rel="noopener noreferrer"
        class="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-emerald-500 text-slate-100 hover:text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
      >
        <i data-lucide="folder-git-2" class="w-3.5 h-3.5 shrink-0"></i>
        <span>GitHub</span>
      </a>`
    );
  }

  if (project.links?.instagram) {
    buttons.push(
      `<a
        href="${project.links.instagram}"
        target="_blank"
        rel="noopener noreferrer"
        class="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-emerald-500 text-slate-100 hover:text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
      >
        <span>IG</span>
        <i data-lucide="arrow-up-right" class="w-3.5 h-3.5 shrink-0"></i>
      </a>`
    );
  }

  if (project.links?.tiktok) {
    buttons.push(
      `<a
        href="${project.links.tiktok}"
        target="_blank"
        rel="noopener noreferrer"
        class="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-emerald-500 text-slate-100 hover:text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
      >
        <i data-lucide="music-2" class="w-3.5 h-3.5 shrink-0"></i>
        <span>TikTok</span>
      </a>`
    );
  }

  if (Array.isArray(project.sampleFiles) && project.sampleFiles.length > 0) {
    const sample = project.sampleFiles[0];
    const sampleLabel = sample.label?.[lang] || sample.label?.id || 'Sample';
    buttons.push(
      `<a
        href="${sample.url}"
        download
        class="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-emerald-500 text-slate-100 hover:text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
      >
        <i data-lucide="file-down" class="w-3.5 h-3.5 shrink-0"></i>
        <span>${sampleLabel}</span>
      </a>`
    );
  }

  const gridCols = buttons.length >= 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2';
  return `<div class="grid ${gridCols} gap-2">${buttons.join('')}</div>`;
}

function renderProjectGallery() {
  if (!projectsPayload) return;
  const lang = getCurrentLang() === 'en' ? 'en' : 'id';

  renderCategoryFilters(lang);

  const featuredBtn = document.getElementById('project-featured-btn');
  if (featuredBtn) {
    featuredBtn.className = featuredOnly
      ? 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all bg-amber-500/20 border border-amber-400/60 text-amber-300'
      : 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all bg-slate-900 border border-slate-800 text-slate-300 hover:border-amber-400/40';
  }

  const grid = document.getElementById('project-gallery-grid');
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = getCompletedProjects().filter(project => {
    const loc = project.locales?.[lang] || project.locales?.id;
    if (!loc) return false;

    if (featuredOnly && !project.featured) return false;
    if (activeCategory !== 'all' && !(project.categories || []).includes(activeCategory)) {
      return false;
    }

    if (q) {
      const searchable = [
        loc.name,
        loc.title,
        loc.description,
        loc.badge,
        ...(loc.tools || []),
        ...(loc.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(q)) return false;
    }

    return true;
  });

  if (filtered.length === 0) {
    const emptyTitle =
      lang === 'en' ? 'No published project matches yet' : 'Belum ada proyek publik yang cocok';
    const emptySub =
      lang === 'en'
        ? 'Only verified completed work is published here. Additional case studies using simulated datasets are structured in the project roadmap.'
        : 'Hanya proyek terverifikasi yang sudah tuntas yang ditampilkan di sini. Studi kasus tambahan berbasis dataset simulasi disiapkan dalam peta jalan proyek.';
    const resetLabel = lang === 'en' ? 'Show All Projects' : 'Tampilkan Semua Proyek';

    grid.innerHTML = `
      <div class="col-span-full bg-slate-900/80 border border-slate-800 rounded-3xl p-8 text-center space-y-3">
        <div class="w-11 h-11 rounded-2xl bg-slate-800 text-emerald-400 flex items-center justify-center mx-auto">
          <i data-lucide="search" class="w-5 h-5"></i>
        </div>
        <h3 class="text-base sm:text-lg font-bold text-white">${emptyTitle}</h3>
        <p class="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">${emptySub}</p>
        <button
          type="button"
          id="project-reset-filters-btn"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all"
        >
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
          <span>${resetLabel}</span>
        </button>
      </div>
    `;

    document.getElementById('project-reset-filters-btn')?.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      featuredOnly = false;
      const searchInput = document.getElementById('project-search-input');
      if (searchInput) searchInput.value = '';
      renderProjectGallery();
    });

    if (window.lucide) window.lucide.createIcons({ root: grid });
    return;
  }

  const featuredLabel = lang === 'en' ? 'Featured' : 'Unggulan';

  grid.innerHTML = filtered
    .map(project => {
      const loc = project.locales?.[lang] || project.locales?.id;
      const catBadge = project.primaryCategory?.[lang] || project.primaryCategory?.id || '';
      const previewMarkup = project.previewImg
        ? `
          <div class="mb-4 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 aspect-[20/9]">
            <picture class="block w-full h-full">
              ${project.previewAvif ? `<source srcset="${project.previewAvif}" type="image/avif" />` : ''}
              ${project.previewWebp ? `<source srcset="${project.previewWebp}" type="image/webp" />` : ''}
              <img
                src="${project.previewImg}"
                alt="${loc.name}"
                width="800"
                height="360"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
              />
            </picture>
          </div>
        `
        : '';

      const tagsMarkup = (loc.tags || [])
        .map(
          tag =>
            `<span class="px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-300 text-xs">${tag}</span>`
        )
        .join('');

      return `
        <article
          data-project-card="${project.id}"
          class="group bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl"
        >
          <div>
            ${previewMarkup}
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div class="flex items-center gap-2">
                <div class="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <i data-lucide="${project.icon || 'briefcase'}" class="w-4 h-4"></i>
                </div>
                ${
                  project.featured
                    ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[11px] font-semibold"><i data-lucide="star" class="w-3 h-3"></i>${featuredLabel}</span>`
                    : ''
                }
              </div>
              <span class="px-3 py-1 rounded-full bg-slate-800 text-emerald-300 text-xs font-medium">${catBadge}</span>
            </div>

            <h3 class="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
              ${loc.name}
            </h3>
            <p class="text-slate-400 text-sm leading-relaxed mt-2">${loc.description}</p>

            <div class="mt-4 p-3 rounded-2xl bg-slate-950/80 border border-slate-800/90 flex items-center gap-3">
              <i data-lucide="bar-chart-3" class="w-5 h-5 text-emerald-400 shrink-0"></i>
              <div class="text-xs">
                <span class="text-slate-200 font-semibold">${loc.highlightTitle}</span>
                <span class="block text-slate-400">${loc.highlightSub}</span>
              </div>
            </div>
          </div>

          <div class="pt-5 mt-5 border-t border-slate-800/80">
            <div class="flex flex-wrap gap-1.5 mb-4">${tagsMarkup}</div>
            ${buildActionButtons(project, lang)}
          </div>
        </article>
      `;
    })
    .join('');

  if (window.lucide) {
    window.lucide.createIcons({ root: grid });
  }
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
  try {
    await loadProjectsData();
  } catch (err) {
    console.error(err);
    return;
  }

  const project = findProjectById(key);
  if (!project) return;

  const lang = getCurrentLang() === 'en' ? 'en' : 'id';
  const data = project.locales?.[lang] || project.locales?.id;
  if (!data) return;

  trackEvent(ANALYTICS_EVENTS.PROJECT_VIEW, { projectId: key });

  const contentEl = document.getElementById('case-study-content');
  if (!contentEl) return;

  const labels =
    lang === 'en'
      ? {
          problem: '1. Problem Statement',
          objective: '2. Objective',
          responsibilities: '3. Personal Responsibilities',
          process: '4. Implementation Process',
          outcome: '5. Measurable Outcomes',
          lessons: '6. Lessons Learned',
          tools: 'Tools & Technologies',
          live: project.links?.liveLabel?.en || 'Live Demo',
          github: 'GitHub Repository',
          docs: 'Supporting Docs',
        }
      : {
          problem: '1. Tantangan (Problem Statement)',
          objective: '2. Tujuan (Objective)',
          responsibilities: '3. Peran & Tanggung Jawab',
          process: '4. Proses Implementasi',
          outcome: '5. Hasil Terukur (Outcomes)',
          lessons: '6. Pembelajaran Utama (Lessons Learned)',
          tools: 'Perangkat & Teknologi',
          live: project.links?.liveLabel?.id || 'Live Demo',
          github: 'Repositori GitHub',
          docs: 'Dokumentasi Pendukung',
        };

  const responsibilitiesHtml = Array.isArray(data.responsibilities)
    ? `<ul class="space-y-1.5 text-slate-300 list-disc list-inside">${data.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul>`
    : '';

  const resourceLinks = [];
  if (project.links?.liveDemo) {
    resourceLinks.push(
      `<a href="${project.links.liveDemo}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors"><i data-lucide="external-link" class="w-3.5 h-3.5"></i><span>${labels.live}</span></a>`
    );
  }
  if (project.links?.github) {
    resourceLinks.push(
      `<a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors"><i data-lucide="folder-git-2" class="w-3.5 h-3.5"></i><span>${labels.github}</span></a>`
    );
  }
  if (project.links?.documentation) {
    resourceLinks.push(
      `<a href="${project.links.documentation}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors"><i data-lucide="book-text" class="w-3.5 h-3.5"></i><span>${labels.docs}</span></a>`
    );
  }
  if (Array.isArray(project.sampleFiles)) {
    project.sampleFiles.forEach(file => {
      const fLabel = file.label?.[lang] || file.label?.id || 'Sample File';
      resourceLinks.push(
        `<a href="${file.url}" download class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-semibold text-xs transition-colors"><i data-lucide="file-down" class="w-3.5 h-3.5"></i><span>${fLabel}</span></a>`
      );
    });
  }

  contentEl.innerHTML = `
    <div class="space-y-5">
      <div class="pr-8">
        <span class="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">${data.badge}</span>
        <h3 class="text-xl sm:text-2xl font-extrabold text-white mt-2.5">${data.title}</h3>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">${data.description}</p>
      </div>

      ${
        project.previewImg
          ? `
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
            class="w-full aspect-[20/9] object-contain bg-slate-950 rounded-2xl border border-slate-800"
          />
        </picture>
      `
          : ''
      }

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        ${(data.metrics || [])
          .map(
            m => `
          <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
            <span class="text-xs sm:text-sm font-bold text-emerald-400 font-mono">${m}</span>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="space-y-3.5 text-xs sm:text-sm">
        <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/90">
          <h4 class="font-bold text-rose-400 text-xs uppercase tracking-wider mb-1">${labels.problem}</h4>
          <p class="text-slate-300 leading-relaxed">${data.problem}</p>
        </div>

        <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/90">
          <h4 class="font-bold text-cyan-400 text-xs uppercase tracking-wider mb-1">${labels.objective}</h4>
          <p class="text-slate-300 leading-relaxed">${data.objective}</p>
        </div>

        <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/90">
          <h4 class="font-bold text-teal-300 text-xs uppercase tracking-wider mb-1.5">${labels.responsibilities}</h4>
          ${responsibilitiesHtml}
        </div>

        <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/90">
          <h4 class="font-bold text-amber-400 text-xs uppercase tracking-wider mb-1">${labels.process}</h4>
          <p class="text-slate-300 leading-relaxed">${data.process}</p>
        </div>

        <div class="p-4 rounded-2xl bg-slate-950/70 border border-emerald-500/30">
          <h4 class="font-bold text-emerald-400 text-xs uppercase tracking-wider mb-1">${labels.outcome}</h4>
          <p class="text-slate-200 leading-relaxed">${data.outcome}</p>
        </div>

        <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/90">
          <h4 class="font-bold text-indigo-300 text-xs uppercase tracking-wider mb-1">${labels.lessons}</h4>
          <p class="text-slate-300 leading-relaxed">${data.lessonsLearned}</p>
        </div>
      </div>

      <div>
        <div class="text-xs font-semibold text-slate-400 mb-2">${labels.tools}</div>
        <div class="flex flex-wrap gap-2">
          ${(data.tools || []).map(t => `<span class="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium">${t}</span>`).join('')}
        </div>
      </div>

      ${
        resourceLinks.length > 0
          ? `<div class="flex flex-wrap gap-2 pt-2 border-t border-slate-800">${resourceLinks.join('')}</div>`
          : ''
      }
    </div>
  `;

  openModal('case-study-modal');
}

export async function initPortfolio() {
  restorePortfolioTab();

  try {
    await loadProjectsData();
  } catch (err) {
    console.error(err);
    return;
  }

  const searchInput = document.getElementById('project-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value || '';
      renderProjectGallery();
    });
  }

  const featuredBtn = document.getElementById('project-featured-btn');
  if (featuredBtn) {
    featuredBtn.addEventListener('click', () => {
      featuredOnly = !featuredOnly;
      renderProjectGallery();
    });
  }

  const roadmapToggleBtn = document.getElementById('toggle-planned-roadmap-btn');
  const plannedGrid = document.getElementById('planned-projects-grid');
  if (roadmapToggleBtn && plannedGrid) {
    roadmapToggleBtn.addEventListener('click', () => {
      const isHidden = plannedGrid.classList.toggle('hidden');
      roadmapToggleBtn.setAttribute('aria-expanded', String(!isHidden));
      if (!isHidden && plannedGrid.childElementCount === 0) {
        renderPlannedProjectsRoadmap();
      }
    });
  }

  document.addEventListener('ofal:languagechange', () => {
    renderProjectGallery();
    if (plannedGrid && !plannedGrid.classList.contains('hidden')) {
      renderPlannedProjectsRoadmap();
    }
  });

  renderProjectGallery();
}

function renderPlannedProjectsRoadmap() {
  const grid = document.getElementById('planned-projects-grid');
  if (!grid || !projectsPayload?.projects) return;

  const lang = getCurrentLang() === 'en' ? 'en' : 'id';
  const planned = projectsPayload.projects.filter(p => p.status === 'planned');
  const statusBadge = lang === 'en' ? 'Planned • Simulated Dataset' : 'Rencana • Dataset Simulasi';

  grid.innerHTML = planned
    .map(item => {
      const loc = item.locales?.[lang] || item.locales?.id || {};
      const tools = (loc.tools || [])
        .map(
          t =>
            `<span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300">${t}</span>`
        )
        .join('');
      return `
        <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <h4 class="text-xs sm:text-sm font-bold text-white leading-snug">${loc.name || item.id}</h4>
            <span class="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-400/25 text-amber-300 text-[10px] font-semibold shrink-0">
              ${statusBadge}
            </span>
          </div>
          <p class="text-[11px] sm:text-xs text-slate-400 leading-relaxed">${loc.description || ''}</p>
          <div class="flex flex-wrap gap-1">${tools}</div>
        </div>
      `;
    })
    .join('');
}
