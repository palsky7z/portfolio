/**
 * Interactive Skills & Competencies Module backed by /data/skills.json
 * - Category filtering (All, Core, Supporting, Additional)
 * - Interactive demonstrated competency & evidence panel (no arbitrary percentage bars)
 * - Direct links to related experience sections, tabs, case studies, and Command Center
 */
import { getCurrentLang } from './translation.js';
import { openCaseStudy, switchPortfolioTab } from './portfolio.js';
import { openDashboardModal } from './navigation.js';

let skillsCache = null;
let activeCategory = 'all';
let activeSkillId = 'public-admin';

async function loadSkills() {
  if (skillsCache) return skillsCache;
  const response = await fetch('./data/skills.json');
  if (!response.ok) throw new Error('Failed to load skills.json');
  skillsCache = await response.json();
  return skillsCache;
}

function getCategoryLabel(category, lang) {
  const labels = {
    core: { id: 'Kompetensi Inti', en: 'Core Competency' },
    supporting: { id: 'Pendukung & Operasional', en: 'Supporting & Operations' },
    additional: { id: 'Teknologi, AI & Kreatif', en: 'Tech, AI & Creative' },
  };
  return labels[category]?.[lang] || category;
}

function renderSkillDetail(skill, lang) {
  const panel = document.getElementById('skill-detail-panel');
  if (!panel || !skill) return;

  const name = skill.name?.[lang] || skill.name?.id || '';
  const subtitle = skill.subtitle?.[lang] || skill.subtitle?.id || '';
  const evidence = skill.evidence?.[lang] || skill.evidence?.id || '';
  const categoryLabel = getCategoryLabel(skill.category, lang);

  const evidenceHeading =
    lang === 'en' ? 'Demonstrated Competency & Evidence' : 'Bukti Penerapan & Kompetensi Teruji';
  const relatedHeading =
    lang === 'en' ? 'Related Experience & Projects:' : 'Terkait Pengalaman & Proyek:';

  const relatedButtons = (skill.related || [])
    .map(
      (item, idx) => `
      <button
        type="button"
        data-skill-related="${idx}"
        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-emerald-500/15 border border-slate-700 hover:border-emerald-500/50 text-xs font-medium text-emerald-300 transition-colors"
      >
        <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
        <span>${item.label}</span>
      </button>
    `
    )
    .join('');

  panel.innerHTML = `
    <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
      <div class="flex items-start gap-3.5">
        <div class="w-11 h-11 rounded-xl ${skill.colorClass} flex items-center justify-center shrink-0">
          <i data-lucide="${skill.icon}" class="w-6 h-6"></i>
        </div>
        <div>
          <span class="text-[11px] font-mono uppercase tracking-wider text-emerald-400">${categoryLabel}</span>
          <h3 class="text-lg font-bold text-white leading-snug mt-0.5">${name}</h3>
          <p class="text-xs text-slate-400">${subtitle}</p>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-xs text-slate-400 mr-1">${relatedHeading}</span>
        ${relatedButtons}
      </div>
    </div>
    <div class="mt-4 pt-4 border-t border-slate-800/80">
      <div class="text-xs font-semibold text-slate-300 mb-1">${evidenceHeading}</div>
      <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${evidence}</p>
    </div>
  `;

  panel.querySelectorAll('[data-skill-related]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-skill-related'), 10);
      const rel = skill.related?.[idx];
      if (!rel) return;

      if (rel.type === 'caseStudy') {
        switchPortfolioTab('projects');
        openCaseStudy(rel.target);
      } else if (rel.type === 'tab') {
        switchPortfolioTab(rel.target);
        document.getElementById('portofolio')?.scrollIntoView({ behavior: 'smooth' });
      } else if (rel.type === 'dashboard') {
        openDashboardModal();
      } else if (rel.type === 'section') {
        document.querySelector(rel.target)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  if (window.lucide) {
    window.lucide.createIcons({ root: panel });
  }
}

function updateSkillsView() {
  if (!skillsCache) return;
  const lang = getCurrentLang() === 'en' ? 'en' : 'id';

  document.querySelectorAll('[data-skill-filter]').forEach(btn => {
    const cat = btn.getAttribute('data-skill-filter');
    if (cat === activeCategory) {
      btn.className =
        'skill-filter-btn px-3.5 py-2 rounded-xl text-xs font-semibold transition-all bg-emerald-500 text-slate-950 shadow';
    } else {
      btn.className =
        'skill-filter-btn px-3.5 py-2 rounded-xl text-xs font-semibold transition-all bg-slate-900 border border-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-white';
    }
  });

  const visibleSkills = [];
  document.querySelectorAll('[data-skill-id]').forEach(card => {
    const id = card.getAttribute('data-skill-id');
    const skill = skillsCache.find(s => s.id === id);
    if (!skill) return;

    const show = activeCategory === 'all' || skill.category === activeCategory;
    card.classList.toggle('hidden', !show);
    if (show) visibleSkills.push(skill);

    const nameEl = card.querySelector('.skill-card-name');
    const subEl = card.querySelector('.skill-card-sub');
    if (nameEl) nameEl.textContent = skill.name?.[lang] || skill.name?.id || '';
    if (subEl) subEl.textContent = skill.subtitle?.[lang] || skill.subtitle?.id || '';

    const isSelected = id === activeSkillId;
    card.setAttribute('aria-pressed', String(isSelected));
    card.classList.toggle('border-emerald-500', isSelected);
    card.classList.toggle('ring-1', isSelected);
    card.classList.toggle('ring-emerald-500/40', isSelected);
    card.classList.toggle('border-slate-800', !isSelected);
  });

  let selectedSkill = visibleSkills.find(s => s.id === activeSkillId) || visibleSkills[0];
  if (selectedSkill) {
    activeSkillId = selectedSkill.id;
    renderSkillDetail(selectedSkill, lang);
  }
}

export async function initSkills() {
  try {
    await loadSkills();
  } catch (err) {
    console.error(err);
    return;
  }

  document.querySelectorAll('[data-skill-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-skill-filter') || 'all';
      updateSkillsView();
    });
  });

  document.querySelectorAll('[data-skill-id]').forEach(card => {
    card.addEventListener('click', () => {
      activeSkillId = card.getAttribute('data-skill-id');
      updateSkillsView();
    });
  });

  document.addEventListener('ofal:languagechange', () => {
    updateSkillsView();
  });

  updateSkillsView();
}
