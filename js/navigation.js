/**
 * Navigation, Smooth Scroll, Accessible Modals (Focus Trap), Command Palette & Control Center
 */
import { showToast } from './animations.js';
import { openCaseStudy, switchPortfolioTab } from './portfolio.js';
import {
  getPreferences,
  setCareerView,
  setExperienceMode,
  setMotionMode,
  setThemeMode,
} from './preferences.js';
import { getCurrentLang, setLanguage } from './translation.js';

const MODAL_IDS = ['case-study-modal', 'resume-modal', 'command-palette-modal', 'dashboard-modal'];
let lastFocusedElement = null;
let activeModalId = null;

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter(el => el.offsetParent !== null);
}

export function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;

  if (!activeModalId) {
    lastFocusedElement = document.activeElement;
  }
  activeModalId = id;

  el.classList.remove('hidden');
  el.classList.add('flex');
  if (window.lucide) {
    window.lucide.createIcons({ root: el });
  }

  const focusables = getFocusableElements(el);
  if (focusables.length > 0 && id !== 'command-palette-modal') {
    setTimeout(() => focusables[0].focus(), 30);
  }
}

export function closeModal(id) {
  const el = document.getElementById(id);
  if (!el || el.classList.contains('hidden')) return;

  el.classList.add('hidden');
  el.classList.remove('flex');

  if (activeModalId === id) {
    activeModalId = null;
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }
}

export function updateCalculator() {
  const volInput = document.getElementById('calc-volume');
  const volDisplay = document.getElementById('calc-volume-display');
  const hoursSavedEl = document.getElementById('calc-hours-saved');
  if (!volInput || !volDisplay || !hoursSavedEl) return;

  const vol = volInput.value;
  volDisplay.textContent = vol;
  const hoursSaved = (vol * 0.25).toFixed(1);
  hoursSavedEl.textContent = hoursSaved;
}

const CV_FOCUS_SUMMARIES = {
  general: {
    id: 'Ringkasan terpadu Administrasi Publik, tata kelola BMN di Mahkamah Konstitusi RI, administrasi korporat PT Agro Muko, dan operasional digital.',
    en: 'Unified profile across Public Administration, State Asset (BMN) administration at MKRI, corporate administration at PT Agro Muko, and digital operations.',
  },
  'cpns-gov': {
    id: 'Fokus Instansi Pemerintah / CPNS: S.AP Universitas Andalas (IPK 3.78/4.00 Cum Laude), Penatausaha BMN Mahkamah Konstitusi Republik Indonesia (AppSheet & Sistem Manajemen Aset, Desember 2026 – Sekarang), Sekretaris KKN 45+ surat resmi, serta kecepatan ketik 117 WPM (akurasi 98%).',
    en: 'Government / Civil Service Focus: B.A. Public Administration (GPA 3.78/4.00 Cum Laude), BMN State Asset Administrator at the Constitutional Court of RI (AppSheet & Asset System, Dec 2026 – Present), 45+ KKN official letters, and 117 WPM typing (98% accuracy).',
  },
  bumn: {
    id: 'Fokus BUMN & Korporat: Staf Tata Usaha PT Agro Muko (lebih dari 200 dokumen/bulan, percepatan rekap Excel sekitar 30%), sertifikasi Microsoft 365 Fundamentals, serta Ketua Pelaksana POM FISIP (>60 panitia, >300 mahasiswa).',
    en: 'SOE & Corporate Focus: Administration Staff at PT Agro Muko (over 200 monthly documents, ~30% faster Excel consolidation), Microsoft 365 Fundamentals certified, and POM FISIP Chief Organizer (60+ committee, 300+ students).',
  },
  remote: {
    id: 'Fokus Remote Digital Operations: Pengelolaan Ronswid Shop & Giovedi Store, alur kerja Google Workspace & AppSheet, sertifikasi Google Gemini/Hacktiv8/Dicoding/ASEAN Digital Academy, serta pengembangan web statis.',
    en: 'Remote Operations Focus: Operations of Ronswid Shop & Giovedi Store, Google Workspace & AppSheet workflows, Google Gemini/Hacktiv8/Dicoding/ASEAN Digital Academy credentials, and static web development.',
  },
};

let activeCvFocus = 'general';

export function setCvFocus(focusKey = 'general') {
  if (!CV_FOCUS_SUMMARIES[focusKey]) return;
  activeCvFocus = focusKey;
  const lang = getCurrentLang() === 'en' ? 'en' : 'id';
  const summaryEl = document.getElementById('resume-focus-summary');
  if (summaryEl) {
    summaryEl.textContent = CV_FOCUS_SUMMARIES[focusKey][lang];
  }

  document.querySelectorAll('.cv-focus-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-target') === focusKey;
    btn.setAttribute('aria-pressed', String(isActive));
    btn.className = isActive
      ? 'cv-focus-btn px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-500 text-slate-950 transition-all'
      : 'cv-focus-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:border-emerald-500/40 transition-all';
  });
}

export function openResumeModal() {
  setCvFocus(activeCvFocus);
  openModal('resume-modal');
}

export function openDashboardModal() {
  openModal('dashboard-modal');
  updateCalculator();
}

export function copyEmail() {
  const email = 'giovediofal@gmail.com';
  const msg =
    getCurrentLang() === 'en'
      ? 'Email giovediofal@gmail.com copied!'
      : 'Email giovediofal@gmail.com berhasil disalin!';

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => showToast(msg));
  } else {
    const temp = document.createElement('textarea');
    temp.value = email;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showToast(msg);
  }
}

export function copyPortfolioUrl() {
  const url = 'https://ofaldigital.tech/';
  const msg =
    getCurrentLang() === 'en'
      ? 'Portfolio URL copied: ofaldigital.tech'
      : 'Tautan portofolio disalin: ofaldigital.tech';

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => showToast(msg));
  }
}

function getCommandItems() {
  const isEn = getCurrentLang() === 'en';
  const prefs = getPreferences();

  return [
    {
      label: isEn ? 'Executive CV Summary & Print PDF' : 'Ringkasan CV & Cetak PDF',
      category: isEn ? 'Document' : 'Dokumen',
      action: () => openResumeModal(),
    },
    {
      label:
        prefs.mode === 'recruiter'
          ? isEn
            ? 'Switch to Creative Mode (Dark Luxury)'
            : 'Pindah ke Creative Mode (Tema Gelap)'
          : isEn
            ? 'Switch to Recruiter Mode (Clean Light & Prioritized)'
            : 'Pindah ke Recruiter Mode (Ringkas & Terang)',
      category: 'Mode',
      action: () => setExperienceMode(prefs.mode === 'recruiter' ? 'creative' : 'recruiter', true),
    },
    {
      label: isEn ? 'Career View: Government / CPNS' : 'Jalur Karier: Instansi / CPNS',
      category: 'Career',
      action: () => {
        setCareerView('cpns-gov', true);
        setCvFocus('cpns-gov');
      },
    },
    {
      label: isEn ? 'Career View: BUMN / Corporate' : 'Jalur Karier: BUMN & Korporat',
      category: 'Career',
      action: () => {
        setCareerView('bumn', true);
        setCvFocus('bumn');
      },
    },
    {
      label: isEn ? 'Career View: Remote Operations' : 'Jalur Karier: Remote Operations',
      category: 'Career',
      action: () => {
        setCareerView('remote', true);
        setCvFocus('remote');
      },
    },
    {
      label: isEn ? 'Theme: Light Mode' : 'Tema: Mode Terang (Light)',
      category: 'Tema',
      action: () => setThemeMode('light', true),
    },
    {
      label: isEn ? 'Theme: Dark Mode' : 'Tema: Mode Gelap (Dark)',
      category: 'Tema',
      action: () => setThemeMode('dark', true),
    },
    {
      label: isEn ? 'Theme: System Default' : 'Tema: Ikuti Sistem',
      category: 'Tema',
      action: () => setThemeMode('system', true),
    },
    {
      label: prefs.resolvedReducedMotion
        ? isEn
          ? 'Enable Full Motion Animations'
          : 'Aktifkan Animasi Penuh'
        : isEn
          ? 'Enable Reduced Motion Mode'
          : 'Aktifkan Mode Kurangi Gerakan (Reduced Motion)',
      category: 'Aksesibilitas',
      action: () => setMotionMode(prefs.resolvedReducedMotion ? 'off' : 'on', true),
    },
    {
      label: isEn ? 'Switch Language to Indonesia (ID)' : 'Ubah Bahasa ke Inggris (EN)',
      category: isEn ? 'Language' : 'Bahasa',
      action: () => setLanguage(isEn ? 'id' : 'en'),
    },
    {
      label: isEn ? 'Open Control Center & QR Code' : 'Buka Pusat Kendali & QR Code',
      category: 'Dashboard',
      action: () => openDashboardModal(),
    },
    {
      label: isEn ? 'Jump to: About Me' : 'Lompat ke: Tentang Saya',
      category: isEn ? 'Section' : 'Navigasi',
      action: () => document.getElementById('tentang')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: isEn ? 'Jump to: Experience' : 'Lompat ke: Pengalaman',
      category: isEn ? 'Section' : 'Navigasi',
      action: () => document.getElementById('pengalaman')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: isEn ? 'Jump to: Skills & Competencies' : 'Lompat ke: Keahlian',
      category: isEn ? 'Section' : 'Navigasi',
      action: () => document.getElementById('keahlian')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: isEn ? 'Jump to: Education (Universitas Andalas)' : 'Lompat ke: Pendidikan',
      category: isEn ? 'Section' : 'Navigasi',
      action: () => document.getElementById('pendidikan')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      label: isEn ? 'Discuss via Official WhatsApp' : 'Diskusi via WhatsApp Resmi',
      category: isEn ? 'Contact' : 'Kontak',
      action: () => window.open('https://wa.me/6281374441960', '_blank'),
    },
    {
      label: isEn ? 'Copy Email Address' : 'Salin Alamat Email',
      category: isEn ? 'Action' : 'Aksi',
      action: () => copyEmail(),
    },
    {
      label: 'Proyek: Ronswid Shop (Dropshipping)',
      category: 'Portofolio',
      action: () => {
        switchPortfolioTab('projects');
        openCaseStudy('ronswid');
      },
    },
    {
      label: 'Proyek: Giovedi Store (Layanan Digital)',
      category: 'Portofolio',
      action: () => {
        switchPortfolioTab('projects');
        openCaseStudy('giovedi');
      },
    },
    {
      label: 'Sertifikat: Google Gemini Student',
      category: 'Sertifikasi',
      action: () => {
        switchPortfolioTab('certificates');
        document.getElementById('portofolio')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      label: 'Sertifikat: Microsoft 365 Fundamentals',
      category: 'Sertifikasi',
      action: () => {
        switchPortfolioTab('certificates');
        document.getElementById('portofolio')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      label: isEn
        ? 'Achievements: 2nd Place Speed Typing (117 WPM)'
        : 'Pencapaian: Juara 2 Mengetik Cepat (117 WPM)',
      category: isEn ? 'Award' : 'Prestasi',
      action: () => {
        switchPortfolioTab('achievements');
        document.getElementById('portofolio')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
  ];
}

let currentFilteredCommands = [];
let selectedCommandIdx = 0;

function renderCommandList(items) {
  const listEl = document.getElementById('command-list');
  if (!listEl) return;

  if (items.length === 0) {
    const emptyMsg =
      getCurrentLang() === 'en' ? 'No matching commands found.' : 'Tidak ada perintah yang cocok.';
    listEl.innerHTML = `<div class="p-3 text-slate-500 text-center">${emptyMsg}</div>`;
    return;
  }

  if (selectedCommandIdx >= items.length) selectedCommandIdx = 0;
  if (selectedCommandIdx < 0) selectedCommandIdx = items.length - 1;

  listEl.innerHTML = items
    .map((item, idx) => {
      const isSelected = idx === selectedCommandIdx;
      const activeCls = isSelected
        ? 'bg-slate-800 ring-1 ring-emerald-500/50 text-emerald-300'
        : 'hover:bg-slate-800 text-slate-200';
      return `
      <button
        type="button"
        role="option"
        aria-selected="${isSelected}"
        data-command-index="${idx}"
        class="command-item w-full text-left flex items-center justify-between p-2.5 rounded-xl ${activeCls} cursor-pointer transition-colors group"
      >
        <div class="flex items-center gap-2.5 min-w-0">
          <i data-lucide="corner-down-right" class="w-4 h-4 text-emerald-400 shrink-0"></i>
          <span class="font-medium truncate group-hover:text-emerald-300">${item.label}</span>
        </div>
        <span class="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800 shrink-0 ml-2">${item.category}</span>
      </button>
    `;
    })
    .join('');

  if (window.lucide) {
    window.lucide.createIcons({ root: listEl });
  }
}

function executeCommandAt(idx) {
  const item = currentFilteredCommands[idx];
  if (item && item.action) {
    closeModal('command-palette-modal');
    item.action();
  }
}

export function toggleCommandPalette(forceOpen = false) {
  const modal = document.getElementById('command-palette-modal');
  const input = document.getElementById('command-input');
  if (!modal || !input) return;

  const isHidden = modal.classList.contains('hidden');

  if (forceOpen || isHidden) {
    lastFocusedElement = document.activeElement;
    activeModalId = 'command-palette-modal';
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    input.value = '';
    selectedCommandIdx = 0;
    currentFilteredCommands = getCommandItems();
    renderCommandList(currentFilteredCommands);
    setTimeout(() => input.focus(), 50);
  } else {
    closeModal('command-palette-modal');
  }
}

export function initCommandPalette() {
  const input = document.getElementById('command-input');
  const listEl = document.getElementById('command-list');

  if (input) {
    input.addEventListener('input', e => {
      const q = e.target.value.toLowerCase().trim();
      selectedCommandIdx = 0;
      currentFilteredCommands = getCommandItems().filter(
        item => item.label.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
      );
      renderCommandList(currentFilteredCommands);
    });

    input.addEventListener('keydown', e => {
      if (currentFilteredCommands.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedCommandIdx = (selectedCommandIdx + 1) % currentFilteredCommands.length;
        renderCommandList(currentFilteredCommands);
        listEl
          ?.querySelector(`[data-command-index="${selectedCommandIdx}"]`)
          ?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedCommandIdx =
          (selectedCommandIdx - 1 + currentFilteredCommands.length) %
          currentFilteredCommands.length;
        renderCommandList(currentFilteredCommands);
        listEl
          ?.querySelector(`[data-command-index="${selectedCommandIdx}"]`)
          ?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeCommandAt(selectedCommandIdx);
      }
    });
  }

  if (listEl) {
    listEl.addEventListener('click', e => {
      const itemEl = e.target.closest('[data-command-index]');
      if (!itemEl) return;
      const idx = parseInt(itemEl.getAttribute('data-command-index'), 10);
      executeCommandAt(idx);
    });
  }
}

export function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!mobileMenuBtn || !mobileMenu) return;

  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

export function initModalBindings() {
  MODAL_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', e => {
        if (e.target.id === id) closeModal(id);
      });
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      MODAL_IDS.forEach(closeModal);
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      toggleCommandPalette();
    }

    // Focus trap inside active modal
    if (e.key === 'Tab' && activeModalId) {
      const modalEl = document.getElementById(activeModalId);
      const focusables = getFocusableElements(modalEl);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

export function initSmoothScroll() {
  if (window.location.hash) {
    const targetId = window.location.hash.slice(1);
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (targetEl) {
      setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth' }), 60);
    }
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      e.preventDefault();
      if (href === '#' || href === '') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const target = document.getElementById(href.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });
  });

  // Back-to-top visibility + active section navigation indicator
  const backToTopBtn = document.getElementById('back-to-top-btn');
  const navLinks = Array.from(document.querySelectorAll('header nav a[href^="#"]'));
  const trackedIds = ['tentang', 'pengalaman', 'keahlian', 'pendidikan', 'portofolio'];

  const updateScrollState = () => {
    if (backToTopBtn) {
      if (window.scrollY > 420) {
        backToTopBtn.classList.remove('hidden');
      } else {
        backToTopBtn.classList.add('hidden');
      }
    }

    if (navLinks.length > 0 && 'IntersectionObserver' in window === false) return;
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  if ('IntersectionObserver' in window && navLinks.length > 0) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const active = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('text-emerald-400', active);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    trackedIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }
}
