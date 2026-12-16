/**
 * Navigation, Smooth Scroll, Modals, Command Palette & Command Center Controls
 */
import { runAlgorithmTrace, showToast } from './animations.js';
import { openCaseStudy, switchPortfolioTab } from './portfolio.js';

const MODAL_IDS = ['case-study-modal', 'resume-modal', 'command-palette-modal', 'dashboard-modal'];

export function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('flex');
  if (window.lucide) {
    window.lucide.createIcons({ root: el });
  }
}

export function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');
  el.classList.remove('flex');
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

export function openResumeModal() {
  openModal('resume-modal');
}

export function openDashboardModal() {
  openModal('dashboard-modal');
  updateCalculator();
}

export function copyEmail() {
  const email = 'giovediofal@gmail.com';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      showToast('Email giovediofal@gmail.com berhasil disalin!');
    });
  } else {
    const temp = document.createElement('textarea');
    temp.value = email;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showToast('Email giovediofal@gmail.com berhasil disalin!');
  }
}

const commandItems = [
  { label: 'Ringkasan CV & Cetak PDF', category: 'Dokumen', action: () => openResumeModal() },
  {
    label: 'Buka Live Command Center',
    category: 'Dashboard',
    action: () => openDashboardModal(),
  },
  {
    label: 'Diskusi via WhatsApp Resmi',
    category: 'Kontak',
    action: () => window.open('https://wa.me/6281374441960', '_blank'),
  },
  { label: 'Salin Alamat Email', category: 'Aksi', action: () => copyEmail() },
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
    action: () => switchPortfolioTab('certificates'),
  },
  {
    label: 'Sertifikat: Microsoft 365 Fundamentals',
    category: 'Sertifikasi',
    action: () => switchPortfolioTab('certificates'),
  },
  {
    label: 'Pencapaian: Juara 2 Mengetik Cepat (117 WPM)',
    category: 'Prestasi',
    action: () => switchPortfolioTab('achievements'),
  },
  {
    label: 'Pencapaian: Lulusan Cum Laude IPK 3.78',
    category: 'Prestasi',
    action: () => switchPortfolioTab('achievements'),
  },
  {
    label: 'Jalankan Simulasi Algoritma Otomasi',
    category: 'Demo',
    action: () => {
      openDashboardModal();
      runAlgorithmTrace();
    },
  },
];

let currentFilteredCommands = commandItems;

function renderCommandList(items) {
  const listEl = document.getElementById('command-list');
  if (!listEl) return;

  if (items.length === 0) {
    listEl.innerHTML =
      '<div class="p-3 text-slate-500 text-center">Tidak ada perintah yang cocok.</div>';
    return;
  }

  listEl.innerHTML = items
    .map(
      (item, idx) => `
      <div data-command-index="${idx}" class="command-item flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-800 text-slate-200 cursor-pointer transition-colors group">
        <div class="flex items-center gap-2.5">
          <i data-lucide="corner-down-right" class="w-4 h-4 text-emerald-400 shrink-0"></i>
          <span class="font-medium group-hover:text-emerald-300">${item.label}</span>
        </div>
        <span class="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">${item.category}</span>
      </div>
    `
    )
    .join('');

  if (window.lucide) {
    window.lucide.createIcons({ root: listEl });
  }
}

export function toggleCommandPalette(forceOpen = false) {
  const modal = document.getElementById('command-palette-modal');
  const input = document.getElementById('command-input');
  if (!modal || !input) return;

  const isHidden = modal.classList.contains('hidden');

  if (forceOpen || isHidden) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    input.value = '';
    currentFilteredCommands = commandItems;
    renderCommandList(commandItems);
    setTimeout(() => input.focus(), 50);
  } else {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

export function initCommandPalette() {
  const input = document.getElementById('command-input');
  const listEl = document.getElementById('command-list');

  if (input) {
    input.addEventListener('input', e => {
      const q = e.target.value.toLowerCase().trim();
      currentFilteredCommands = commandItems.filter(
        item => item.label.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
      );
      renderCommandList(currentFilteredCommands);
    });
  }

  if (listEl) {
    listEl.addEventListener('click', e => {
      const itemEl = e.target.closest('[data-command-index]');
      if (!itemEl) return;
      const idx = parseInt(itemEl.getAttribute('data-command-index'), 10);
      const item = currentFilteredCommands[idx];
      if (item && item.action) {
        closeModal('command-palette-modal');
        item.action();
      }
    });
  }
}

export function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!mobileMenuBtn || !mobileMenu) return;

  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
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
}
