/**
 * UI Animation Utilities: Toasts, Ripple Buttons, Counters, Typewriter & Trace Simulator
 */

const reducedMotionQuery =
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

let phrases = [
  'Administrasi Publik',
  'Operasional Bisnis & Digital',
  'Otomatisasi Alur Kerja & AI',
  'Manajemen Administrasi',
  'Pengembangan Web',
  'Produktivitas Microsoft 365',
  'Transformasi Digital',
];
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typewriterEl = null;
let typewriterTimer = null;
let traceRunning = false;

export function showToast(message, type = 'success') {
  const container = document.getElementById('toast-stack');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className =
    'pointer-events-auto flex items-center gap-3 bg-slate-900 border border-emerald-500/40 text-slate-100 px-4 py-3 rounded-2xl shadow-2xl transition-all duration-300 transform translate-y-3 opacity-0';

  const icon = type === 'success' ? 'check-circle-2' : 'info';
  toast.innerHTML = `
    <i data-lucide="${icon}" class="w-5 h-5 text-emerald-400 shrink-0"></i>
    <span class="text-xs sm:text-sm font-medium leading-tight">${message}</span>
  `;
  container.appendChild(toast);
  if (window.lucide) {
    window.lucide.createIcons({ root: toast });
  }

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-3', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('translate-y-3', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

export function initCounterObserver() {
  const keyMetricsSection =
    document.querySelector('#hero-metrics') ||
    document.querySelector('#hero') ||
    document.querySelector('#tentang');
  if (!keyMetricsSection) return;

  const counters = keyMetricsSection.querySelectorAll('.counter-val');
  if (counters.length === 0) return;

  if (reducedMotionQuery.matches || typeof IntersectionObserver === 'undefined') {
    counters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);
      counter.textContent = target.toFixed(decimals);
    });
    return;
  }

  const counterObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('.counter-val').forEach(counter => {
          const target = parseFloat(counter.getAttribute('data-target'));
          const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);
          const duration = 1200;
          const start = performance.now();

          function updateCounter(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = (target * eased).toFixed(decimals);

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = target.toFixed(decimals);
            }
          }
          requestAnimationFrame(updateCounter);
        });
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  counterObserver.observe(keyMetricsSection);
}

function isReducedMotionActive() {
  return (
    Boolean(reducedMotionQuery.matches) ||
    document.documentElement.getAttribute('data-reduced-motion') === 'true' ||
    document.documentElement.getAttribute('data-mode') === 'recruiter'
  );
}

export function setTypewriterPhrases(newPhrases) {
  if (!Array.isArray(newPhrases) || newPhrases.length === 0) return;
  phrases = [...newPhrases];
  phraseIdx = 0;
  charIdx = 0;
  isDeleting = false;
  if (typewriterEl) {
    typewriterEl.textContent = isReducedMotionActive() ? phrases[0] : '';
  }
}

export function initTypewriter() {
  typewriterEl = document.getElementById('typewriter-text');
  if (!typewriterEl) return;

  function scheduleTypewriter() {
    clearTimeout(typewriterTimer);
    if (isReducedMotionActive()) {
      typewriterEl.textContent = phrases[0] || '';
      return;
    }
    typeLoop();
  }

  function typeLoop() {
    if (!typewriterEl || isReducedMotionActive()) {
      if (typewriterEl) typewriterEl.textContent = phrases[0] || '';
      return;
    }
    if (document.hidden) {
      typewriterTimer = setTimeout(typeLoop, 500);
      return;
    }

    const current = phrases[phraseIdx] || '';
    if (isDeleting) {
      charIdx = Math.max(0, charIdx - 1);
      typewriterEl.textContent = current.substring(0, charIdx);
    } else {
      charIdx = Math.min(current.length, charIdx + 1);
      typewriterEl.textContent = current.substring(0, charIdx);
    }

    let speed = isDeleting ? 25 : 45;
    if (!isDeleting && charIdx === current.length) {
      speed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      speed = 400;
    }
    typewriterTimer = setTimeout(typeLoop, speed);
  }

  document.addEventListener('ofal:preferenceschange', scheduleTypewriter);
  scheduleTypewriter();
}

export function initRippleEffect() {
  if (reducedMotionQuery.matches) return;

  document.querySelectorAll('.ripple-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.classList.add('ripple-wave');

      const existing = this.querySelector('.ripple-wave');
      if (existing) existing.remove();

      this.appendChild(ripple);
    });
  });
}

export function runAlgorithmTrace() {
  if (traceRunning) return;
  traceRunning = true;

  const log = document.getElementById('trace-log');
  const steps = [
    {
      id: 'trace-step-1',
      text: '1/4 [Input]: Dokumen operasional terdeteksi & diverifikasi hash integritas.',
    },
    {
      id: 'trace-step-2',
      text: '2/4 [AI Processing]: Google Gemini AI mengekstrak data tabel & ringkasan otomatis.',
    },
    {
      id: 'trace-step-3',
      text: '3/4 [Sync]: Formula Excel & Google Sheets memperbarui database transaksi.',
    },
    {
      id: 'trace-step-4',
      text: '4/4 [Webhook]: Status SUCCESS diteruskan ke Telegram Bot & dashboard.',
    },
  ];

  steps.forEach(s => {
    const el = document.getElementById(s.id);
    if (el) {
      el.className =
        'p-3 rounded-xl border border-slate-800 bg-slate-900 transition-all duration-300';
    }
  });

  const stepDelay = reducedMotionQuery.matches ? 150 : 700;
  let current = 0;

  function nextStep() {
    if (current < steps.length) {
      const step = steps[current];
      const el = document.getElementById(step.id);
      if (el) {
        el.className =
          'p-3 rounded-xl border border-emerald-500 bg-emerald-500/10 text-emerald-300 shadow-lg shadow-emerald-500/20 transition-all duration-300';
      }
      if (log) log.textContent = step.text;
      current++;
      setTimeout(nextStep, stepDelay);
    } else {
      if (log) {
        log.textContent =
          'Eksekusi Sukses: Seluruh alur otomatisasi tuntas dalam 2.8s (Zero Error).';
      }
      showToast('Simulasi otomatisasi sistem selesai 100%!');
      traceRunning = false;
    }
  }

  nextStep();
}
