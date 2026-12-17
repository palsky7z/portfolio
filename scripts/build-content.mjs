/**
 * Single Source of Truth Static Content Builder (V3.1.0)
 * Synchronizes static HTML sections in index.html, locales/id.json,
 * locales/en.json, and data/cv-focus.json from /data/*.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8'));
}

function writeJson(relPath, data) {
  fs.writeFileSync(path.join(ROOT_DIR, relPath), `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function formatDateLabel(isoDate, lang) {
  const parts = String(isoDate || '').split('-');
  if (parts.length !== 3) return isoDate;
  const [year, monthStr, dayStr] = parts;
  const monthIdx = Number(monthStr) - 1;
  const day = Number(dayStr);

  const idMonths = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  const enMonths = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  if (monthIdx < 0 || monthIdx > 11 || Number.isNaN(day)) return isoDate;
  return lang === 'en'
    ? `${enMonths[monthIdx]} ${day}, ${year}`
    : `${day} ${idMonths[monthIdx]} ${year}`;
}

function renderExperienceCard(item, index) {
  const prefix = `exp${index}`;
  const isCurrent = Boolean(item.isCurrent);
  const bullets = [...(item.responsibilities?.id || []), ...(item.achievements?.id || [])];
  const periodId = String(item.period?.id || '').trim();
  const hasDistinctOrg = item.organization?.id && item.organization?.id !== item.organization?.en;

  const nodeCircleClass = isCurrent
    ? 'border-emerald-500 bg-emerald-500 text-slate-950 shadow'
    : 'border-slate-950 bg-slate-800 group-hover:bg-emerald-500 text-emerald-400 group-hover:text-slate-950 transition-colors shadow';

  const cardBorderClass = isCurrent
    ? 'border-emerald-500/35 hover:border-emerald-500/60'
    : 'border-slate-800 hover:border-emerald-500/40';

  const headerHtml = isCurrent
    ? `<div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span
                        data-i18n="${prefix}_status"
                        class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[11px] font-semibold border border-emerald-500/30"
                      >
                        Sedang Berlangsung
                      </span>
                      ${
                        periodId
                          ? `<span
                        data-i18n="${prefix}_badge"
                        class="text-xs font-mono text-emerald-400 font-semibold"
                      >
                        ${escapeHtml(periodId)}
                      </span>`
                          : ''
                      }
                    </div>
                    <span data-i18n="${prefix}_type" class="text-xs text-slate-400 font-medium">
                      ${escapeHtml(item.employmentType?.id || '')}
                    </span>
                  </div>`
    : `<div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      data-i18n="${prefix}_type"
                      class="px-3 py-1 rounded-full ${item.category === 'professional' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-300'} text-xs font-semibold"
                    >
                      ${escapeHtml(item.employmentType?.id || '')}
                    </span>
                    ${
                      periodId
                        ? `<span
                      data-i18n="${prefix}_badge"
                      class="text-xs text-emerald-400 font-mono font-semibold"
                    >
                      ${escapeHtml(periodId)}
                    </span>`
                        : ''
                    }
                  </div>`;

  const logoContainerClass = item.logoContainerClass || 'w-11 h-11 p-1.5';
  const logoBorderClass = isCurrent ? 'border-emerald-500/40' : 'border-slate-700/60';
  const imgRounded = item.id === 'aiesec-youthfest' ? ' rounded-lg' : '';
  const orgTextColor = item.id === 'aiesec-youthfest' ? 'text-cyan-300' : 'text-emerald-300';
  const orgAttr = hasDistinctOrg ? ` data-i18n="${prefix}_org"` : '';

  const bulletsHtml = bullets
    .map(
      (bullet, bIdx) => `                    <li class="flex items-start gap-2">
                      <i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i>
                      <span data-i18n="${prefix}_b${bIdx + 1}">
                        ${escapeHtml(bullet)}
                      </span>
                    </li>`
    )
    .join('\n');

  const showTools =
    item.category === 'professional' && Array.isArray(item.tools) && item.tools.length > 0;
  const toolsHtml = showTools
    ? `\n                  <div class="flex flex-wrap gap-1.5 mt-3.5 pt-3 border-t border-slate-800/80">
                    ${item.tools
                      .map(
                        (tool, tIdx) => `<span
                      class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] ${isCurrent && tIdx === 0 ? 'text-emerald-300' : 'text-slate-300'}"
                    >
                      ${escapeHtml(tool)}
                    </span>`
                      )
                      .join('\n                    ')}
                  </div>`
    : '';

  return `              <!-- Item ${index}: ${escapeHtml(item.organization?.id || item.id)} -->
              <div
                class="relative flex items-center justify-end md:odd:justify-end md:even:justify-start group"
              >
                <div
                  class="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-950 ${nodeCircleClass} shrink-0 z-10"
                >
                  <i data-lucide="${escapeHtml(item.icon || 'briefcase')}" class="w-4 h-4"></i>
                </div>
                <div
                  class="w-[calc(100%-3.75rem)] md:w-[calc(50%-2.75rem)] bg-slate-900 border ${cardBorderClass} p-4 sm:p-6 rounded-3xl shadow-lg transition-all min-w-0"
                >
                  ${headerHtml}
                  <div class="flex items-center gap-3.5 mt-1">
                    <div
                      class="${escapeHtml(logoContainerClass)} rounded-xl bg-white/95 border ${logoBorderClass} shadow-md shrink-0 flex items-center justify-center"
                    >
                      <img
                        src="${escapeHtml(item.logo)}"
                        alt="${escapeHtml(item.logoAlt)}"
                        width="${Number(item.logoWidth || 128)}"
                        height="${Number(item.logoHeight || 128)}"
                        class="w-full h-full object-contain${imgRounded}"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div class="min-w-0">
                      <h4 data-i18n="${prefix}_role" class="text-lg font-bold text-white leading-snug">
                        ${escapeHtml(item.role?.id || '')}
                      </h4>
                      <p${orgAttr} class="text-xs ${orgTextColor} font-semibold mt-0.5">
                        ${escapeHtml(item.organization?.id || '')}
                      </p>
                      <p data-i18n="${prefix}_loc" class="text-[11px] text-slate-400 mt-0.5">
                        ${escapeHtml(item.location?.id || '')}
                      </p>
                    </div>
                  </div>
                  <ul class="mt-3.5 space-y-2 text-xs sm:text-sm text-slate-300">
${bulletsHtml}
                  </ul>${toolsHtml}
                </div>
              </div>`;
}

function buildExperienceSection(experience) {
  const indexed = experience.map((item, index) => ({ item, index }));
  const profItems = indexed.filter(({ item }) => item.category === 'professional');
  const orgItems = indexed.filter(({ item }) => item.category !== 'professional');

  const profHtml = profItems
    .map(({ item, index }) => renderExperienceCard(item, index))
    .join('\n\n');
  const orgHtml = orgItems.map(({ item, index }) => renderExperienceCard(item, index)).join('\n\n');

  return `<!-- BUILD:EXPERIENCE_START -->
          <!-- Group 1: Professional Experience -->
          <div class="mb-12">
            <div class="flex items-center gap-2.5 mb-6">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <h3
                data-i18n="exp_prof_title"
                class="text-base sm:text-lg font-bold uppercase tracking-wider text-emerald-300"
              >
                Pengalaman Profesional
              </h3>
            </div>

            <div
              class="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-emerald-500/60 before:via-slate-800 before:to-transparent"
            >
${profHtml}
            </div>
          </div>

          <!-- Group 2: Organizational & Leadership Experience -->
          <div>
            <div class="flex items-center gap-2.5 mb-6">
              <span class="w-2.5 h-2.5 rounded-full bg-teal-400"></span>
              <h3
                data-i18n="exp_org_title"
                class="text-base sm:text-lg font-bold uppercase tracking-wider text-teal-300"
              >
                Pengalaman Organisasi &amp; Kepemimpinan
              </h3>
            </div>

            <div
              class="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-teal-500/50 before:via-slate-800 before:to-transparent"
            >
${orgHtml}
            </div>
          </div>
          <!-- BUILD:EXPERIENCE_END -->`;
}

function buildSkillDefaultBlock(skills) {
  const firstSkill = skills[0];
  const evidenceText = firstSkill?.evidence?.id || '';
  return `<!-- BUILD:SKILL_DEFAULT_START -->
            <div class="text-xs font-semibold text-slate-300" data-i18n="skills_evidence_label">
              Penerapan Kompetensi
            </div>
            <p class="text-xs sm:text-sm text-slate-300 mt-1">
              ${escapeHtml(evidenceText)}
            </p>
            <!-- BUILD:SKILL_DEFAULT_END -->`;
}

function buildInsightsBlock(insightsPayload) {
  const notes = Array.isArray(insightsPayload) ? insightsPayload : insightsPayload?.notes || [];
  const cards = notes
    .map((item, idx) => {
      const n = idx + 1;
      const color = item.color === 'teal' ? 'teal' : item.color === 'cyan' ? 'cyan' : 'emerald';
      const idLoc = item.locales?.id || {};
      return `            <article
              class="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-${color}-500/40 transition-colors space-y-2.5"
            >
              <span
                data-i18n="ins${n}_tag"
                class="inline-block px-2.5 py-0.5 rounded-full bg-${color}-500/10 border border-${color}-500/25 text-${color}-300 text-[11px] font-semibold"
              >
                ${escapeHtml(idLoc.tag || '')}
              </span>
              <h3 data-i18n="ins${n}_title" class="text-base font-bold text-white leading-snug">
                ${escapeHtml(idLoc.title || '')}
              </h3>
              <p data-i18n="ins${n}_desc" class="text-xs sm:text-sm text-slate-400 leading-relaxed">
                ${escapeHtml(idLoc.summary || '')}
              </p>
            </article>`;
    })
    .join('\n\n');

  return `<!-- BUILD:INSIGHTS_START -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
${cards}
          </div>
          <!-- BUILD:INSIGHTS_END -->`;
}

function buildResumeExperienceBlock(experience, projectsPayload) {
  const mkri = experience.find(e => e.id === 'mkri-bmn');
  const agro = experience.find(e => e.id === 'agro-muko');
  const kkn = experience.find(e => e.id === 'kkn-batu-banyak');
  const pom = experience.find(e => e.id === 'pom-fisip-unand');
  const completedProjects = (projectsPayload.projects || []).filter(p => p.status === 'completed');

  const mkriTools = (mkri?.tools || []).join(' & ');
  const mkriPeriod = mkri?.period?.id ? ` (${mkri.period.id})` : '';
  const projectNames = completedProjects.map(p => p.locales?.id?.name || p.id).join(' & ');

  return `<!-- BUILD:RESUME_EXP_START -->
            <p class="text-slate-300">
              <strong class="text-white">
                ${escapeHtml(mkri?.role?.id || '')} — ${escapeHtml(mkri?.organization?.id || '')} (${escapeHtml(mkri?.employmentType?.id || 'MagangHub')}):
              </strong>
              Pelabelan inventaris buku perpustakaan, verifikasi AppSheet, penyesuaian &amp;
              pembaruan data pada ${escapeHtml(mkriTools || 'master aset BMN')}, serta dokumentasi
              administratif inventaris${escapeHtml(mkriPeriod)}.
            </p>
            <p class="text-slate-300">
              <strong class="text-white">
                Staf Tata Usaha — ${escapeHtml(agro?.organization?.id || 'PT Agro Muko')} (Tanah Rekah Estate):
              </strong>
              Pengarsipan fisik dan digital dokumen operasional bulanan serta penyusunan formula
              rekapitulasi laporan harian Microsoft Excel secara terstruktur.
            </p>
            <p class="text-slate-300">
              <strong class="text-white">
                ${escapeHtml(kkn?.role?.id || 'Sekretaris KKN')} &amp; Ketua Pelaksana POM FISIP Unand:
              </strong>
              ${escapeHtml(kkn?.location?.id || '')} (korespondensi resmi &amp; LPJ) serta koordinasi
              kepanitiaan ${escapeHtml(pom?.location?.id || 'FISIP Unand')}.
            </p>
            <p class="text-slate-300">
              <strong class="text-white">Pengelola — ${escapeHtml(projectNames)}:</strong>
              Operasional ritel daring tanpa stok fisik, pengelolaan katalog dan pencatatan order,
              serta layanan desain identitas visual digital.
            </p>
            <!-- BUILD:RESUME_EXP_END -->`;
}

function buildCvFocusData(profile, experience, education, projectsPayload) {
  const edu = education[0] || {};
  const mkri = experience.find(e => e.id === 'mkri-bmn');
  const agro = experience.find(e => e.id === 'agro-muko');
  const pom = experience.find(e => e.id === 'pom-fisip-unand');
  const completedNames = (projectsPayload.projects || [])
    .filter(p => p.status === 'completed')
    .map(p => p.locales?.id?.name || p.id)
    .join(' & ');

  const gpaText = `${edu.gpa || profile.highlights?.gpa || '3.78'}/${edu.gpaScale || profile.highlights?.gpaScale || '4.00'} ${edu.honors || 'Cum Laude'}`;
  const wpm = profile.highlights?.typingSpeedWpm || 117;
  const acc = profile.highlights?.typingAccuracyPercent || 98;

  return {
    general: {
      id: `Ringkasan terpadu Administrasi Publik, penatausahaan BMN di ${mkri?.organization?.id || 'MKRI'} (AppSheet & Master Aset BMN), tata usaha korporat ${agro?.organization?.id || 'PT Agro Muko'}, serta operasional usaha digital ${completedNames}.`,
      en: `Unified profile across Public Administration, State Asset (BMN) administration at the ${mkri?.organization?.en || 'MKRI'} (AppSheet & BMN Asset Master), corporate office administration at ${agro?.organization?.en || 'PT Agro Muko'}, and digital operations (${completedNames}).`,
    },
    'cpns-gov': {
      id: `Fokus Instansi Pemerintah / CPNS: S.AP Universitas Andalas (IPK ${gpaText}), ${mkri?.role?.id || 'Penatausaha BMN'} ${mkri?.organization?.id || 'MKRI'} (pelabelan inventaris buku perpustakaan, verifikasi AppSheet, pembaruan master aset BMN, ${mkri?.period?.id || ''}), Sekretaris KKN Unand, serta kecepatan ketik ${wpm} WPM (akurasi ${acc}%).`,
      en: `Government / Civil Service Focus: B.A. Public Administration (GPA ${gpaText}), ${mkri?.role?.en || 'State Asset Administrator (BMN)'} at ${mkri?.organization?.en || 'MKRI'} (library inventory labeling, AppSheet verification, BMN asset master updates, ${mkri?.period?.en || ''}), KKN Secretary, and ${wpm} WPM typing (${acc}% accuracy).`,
    },
    bumn: {
      id: `Fokus BUMN & Korporat: Staf Tata Usaha ${agro?.organization?.id || 'PT Agro Muko'} (pengarsipan dokumen operasional & rekapitulasi laporan harian Microsoft Excel terstruktur), sertifikasi Microsoft 365 Fundamentals, serta ${pom?.role?.id || 'Ketua Pelaksana POM FISIP Unand'}.`,
      en: `SOE & Corporate Focus: Administration Staff at ${agro?.organization?.en || 'PT Agro Muko'} (operational archiving & structured daily Microsoft Excel report consolidation), Microsoft 365 Fundamentals certified, and ${pom?.role?.en || 'Chief Organizer of Student Sports Week (POM)'}.`,
    },
    remote: {
      id: `Fokus Remote Digital Operations: Pengelolaan ${completedNames}, alur kerja Google Workspace & AppSheet, sertifikasi Google Gemini/Hacktiv8/Dicoding/ASEAN Digital Academy, serta pengelolaan situs web statis.`,
      en: `Remote Operations Focus: Operations of ${completedNames}, Google Workspace & AppSheet workflows, Google Gemini/Hacktiv8/Dicoding/ASEAN Digital Academy credentials, and static web administration.`,
    },
  };
}

function replaceMarkerBlock(html, markerName, newContent) {
  const startMarker = `<!-- BUILD:${markerName}_START -->`;
  const endMarker = `<!-- BUILD:${markerName}_END -->`;
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error(`Missing or invalid HTML build markers for ${markerName}`);
  }

  return `${html.slice(0, startIdx)}${newContent}${html.slice(endIdx + endMarker.length)}`;
}

function syncLocales({
  profile,
  experience,
  skills,
  insights,
  projectsPayload,
  testimonials,
  idLocale,
  enLocale,
}) {
  for (const [lang, locale] of [
    ['id', idLocale],
    ['en', enLocale],
  ]) {
    const strings = locale.strings;

    // Remove previous dynamic exp* keys before regenerating cleanly from data/experience.json
    Object.keys(strings).forEach(key => {
      if (/^exp\d+_/.test(key)) {
        delete strings[key];
      }
    });

    experience.forEach((item, index) => {
      const prefix = `exp${index}`;
      strings[`${prefix}_type`] = item.employmentType?.[lang] || '';

      const periodVal = String(item.period?.[lang] || '').trim();
      if (periodVal) {
        strings[`${prefix}_badge`] = periodVal;
      }

      if (item.isCurrent) {
        strings[`${prefix}_status`] = lang === 'en' ? 'Currently Ongoing' : 'Sedang Berlangsung';
      }

      if (item.organization?.id && item.organization?.id !== item.organization?.en) {
        strings[`${prefix}_org`] = item.organization[lang];
      }

      strings[`${prefix}_role`] = item.role?.[lang] || '';
      strings[`${prefix}_loc`] = item.location?.[lang] || '';

      const bullets = [
        ...(item.responsibilities?.[lang] || []),
        ...(item.achievements?.[lang] || []),
      ];
      bullets.forEach((text, bIdx) => {
        strings[`${prefix}_b${bIdx + 1}`] = text;
      });
    });

    // Insights sync
    const notes = Array.isArray(insights) ? insights : insights?.notes || [];
    notes.forEach((item, idx) => {
      const n = idx + 1;
      const loc = item.locales?.[lang] || {};
      strings[`ins${n}_tag`] = loc.tag || '';
      strings[`ins${n}_title`] = loc.title || '';
      strings[`ins${n}_desc`] = loc.summary || '';
    });

    // Featured project (Ronswid) sync
    const ronswid = (projectsPayload.projects || []).find(p => p.id === 'ronswid');
    if (ronswid?.locales?.[lang]) {
      strings.proj1_desc = ronswid.locales[lang].description;
      strings.proj1_metric_title = ronswid.locales[lang].highlightTitle;
      strings.proj1_metric_sub = ronswid.locales[lang].highlightSub;
    }

    // Testimonials transparency notice sync
    if (testimonials?.statement?.[lang]) {
      strings.rec_desc = testimonials.statement[lang];
    }

    // Profile metadata & dynamic skill count
    if (profile.location) {
      strings.hero_meta_location = profile.location;
    }
    if (profile.lastUpdated) {
      strings.footer_updated =
        lang === 'en'
          ? `Last Updated: ${formatDateLabel(profile.lastUpdated, 'en')}`
          : `Terakhir diperbarui: ${formatDateLabel(profile.lastUpdated, 'id')}`;
    }
    strings.skills_filter_all =
      lang === 'en' ? `All (${skills.length})` : `Semua (${skills.length})`;
  }
}

function main() {
  const profile = readJson('data/profile.json');
  const experience = readJson('data/experience.json');
  const education = readJson('data/education.json');
  const skills = readJson('data/skills.json');
  const insights = readJson('data/insights.json');
  const projectsPayload = readJson('data/projects.json');
  const testimonials = readJson('data/testimonials.json');
  const idLocale = readJson('locales/id.json');
  const enLocale = readJson('locales/en.json');

  // 1. Update HTML marker blocks in index.html
  let html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  html = replaceMarkerBlock(html, 'EXPERIENCE', buildExperienceSection(experience));
  html = replaceMarkerBlock(html, 'SKILL_DEFAULT', buildSkillDefaultBlock(skills));
  html = replaceMarkerBlock(html, 'INSIGHTS', buildInsightsBlock(insights));
  html = replaceMarkerBlock(
    html,
    'RESUME_EXP',
    buildResumeExperienceBlock(experience, projectsPayload)
  );
  fs.writeFileSync(path.join(ROOT_DIR, 'index.html'), html, 'utf8');

  // 2. Sync locales/id.json and locales/en.json
  syncLocales({
    profile,
    experience,
    skills,
    insights,
    projectsPayload,
    testimonials,
    idLocale,
    enLocale,
  });
  writeJson('locales/id.json', idLocale);
  writeJson('locales/en.json', enLocale);

  // 3. Build data/cv-focus.json
  const cvFocus = buildCvFocusData(profile, experience, education, projectsPayload);
  writeJson('data/cv-focus.json', cvFocus);

  // 4. Normalize generated files with Prettier so format:check always stays green
  const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const res = spawnSync(
    npxCmd,
    [
      'prettier',
      '--write',
      'index.html',
      'locales/id.json',
      'locales/en.json',
      'data/cv-focus.json',
    ],
    { cwd: ROOT_DIR, stdio: 'inherit', shell: process.platform === 'win32' }
  );
  if (res.status !== 0) {
    throw new Error('Prettier formatting failed on generated content.');
  }

  const notesCount = Array.isArray(insights) ? insights.length : (insights?.notes || []).length;
  console.log(
    `[build-content] Synced ${experience.length} experience cards, ${skills.length} skills, ${notesCount} insights, locales/id+en, and data/cv-focus.json.`
  );
}

main();
