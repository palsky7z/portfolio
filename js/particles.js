/**
 * Optimized 2D Floating Glowing Emerald Orbs Canvas Engine
 * - Pre-rendered radial glow sprites (eliminates per-frame shadowBlur overhead)
 * - Dynamic particle counts by viewport & hardware concurrency
 * - Pauses RAF loop completely when tab is hidden
 * - Respects prefers-reduced-motion
 */
export function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const colors = ['#10b981', '#34d399', '#059669', '#6ee7b7', '#14b8a6', '#047857'];

  // Pre-render offscreen glow sprites per color to avoid expensive ctx.shadowBlur per frame
  const spriteCache = new Map();
  function getGlowSprite(color, hasHalo) {
    const key = `${color}-${hasHalo ? 'h' : 's'}`;
    if (spriteCache.has(key)) return spriteCache.get(key);

    const size = hasHalo ? 32 : 20;
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext('2d');
    const center = size / 2;

    const grad = octx.createRadialGradient(center, center, 0, center, center, center);
    grad.addColorStop(0, color);
    grad.addColorStop(0.35, color);
    grad.addColorStop(1, 'rgba(16, 185, 129, 0)');

    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(center, center, center, 0, Math.PI * 2);
    octx.fill();

    spriteCache.set(key, offscreen);
    return offscreen;
  }

  let width = window.innerWidth || document.documentElement.clientWidth || 1280;
  let height = window.innerHeight || document.documentElement.clientHeight || 800;
  canvas.width = width;
  canvas.height = height;

  const mouse = { x: -1000, y: -1000, radius: 140 };
  let particles = [];
  let rafId = null;
  let resizeTimer = null;
  let lastDrawTime = 0;

  function computeParticleCount(viewWidth) {
    let count;
    if (viewWidth < 480) count = 18;
    else if (viewWidth < 768) count = 28;
    else if (viewWidth < 1280) count = 45;
    else count = 60;

    const cores = navigator.hardwareConcurrency || 4;
    if (cores <= 2) count = Math.max(12, Math.floor(count * 0.6));
    return count;
  }

  function createParticles(count) {
    const next = [];
    for (let i = 0; i < count; i++) {
      const rand = Math.random();
      let radius;
      if (rand < 0.65) {
        radius = Math.random() * 1.1 + 0.9;
      } else if (rand < 0.92) {
        radius = Math.random() * 1.0 + 2.0;
      } else {
        radius = Math.random() * 0.8 + 3.0;
      }

      next.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.35 - 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.25 + 0.14,
        alphaSpeed: (Math.random() * 0.008 + 0.003) * (Math.random() < 0.5 ? 1 : -1),
        swayAngle: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.018 + 0.006,
        glow: radius > 2.2,
      });
    }
    return next;
  }

  function drawFrame(animate) {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (animate) {
        p.swayAngle += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayAngle) * 0.3;
        p.y += p.vy;

        p.alpha += p.alphaSpeed;
        if (p.alpha >= 0.44) {
          p.alpha = 0.44;
          p.alphaSpeed = -Math.abs(p.alphaSpeed);
        } else if (p.alpha <= 0.12) {
          p.alpha = 0.12;
          p.alphaSpeed = Math.abs(p.alphaSpeed);
        }

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < mouse.radius * mouse.radius && distSq > 0) {
          const dist = Math.sqrt(distSq);
          const force = (mouse.radius - dist) / mouse.radius;
          p.x += (dx / dist) * force * 2.2;
          p.y += (dy / dist) * force * 2.2;
        }

        if (p.y < -15) {
          p.y = height + 15;
          p.x = Math.random() * width;
        } else if (p.y > height + 15) {
          p.y = -15;
          p.x = Math.random() * width;
        }
        if (p.x < -15) p.x = width + 15;
        if (p.x > width + 15) p.x = -15;
      }

      const hasHalo = p.radius > 2.8;
      const sprite = getGlowSprite(p.color, hasHalo);
      const drawSize = p.radius * (hasHalo ? 4.4 : 3.2);

      ctx.globalAlpha = p.alpha;
      ctx.drawImage(sprite, p.x - drawSize / 2, p.y - drawSize / 2, drawSize, drawSize);
    }

    ctx.globalAlpha = 1;
  }

  function isMotionReduced() {
    return (
      reducedMotionQuery.matches ||
      document.documentElement.getAttribute('data-reduced-motion') === 'true' ||
      document.documentElement.getAttribute('data-mode') === 'recruiter'
    );
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick(now) {
    if (document.hidden || isMotionReduced()) {
      rafId = null;
      return;
    }
    const minInterval = width < 768 ? 32 : 0;
    if (!minInterval || now - lastDrawTime >= minInterval) {
      lastDrawTime = now;
      drawFrame(true);
    }
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    stopLoop();
    if (isMotionReduced()) {
      drawFrame(false);
      return;
    }
    if (!document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function handleResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nextWidth = window.innerWidth || document.documentElement.clientWidth || 1280;
      const nextHeight = window.innerHeight || document.documentElement.clientHeight || 800;
      width = canvas.width = nextWidth;
      height = canvas.height = nextHeight;

      const targetCount = computeParticleCount(nextWidth);
      if (Math.abs(particles.length - targetCount) >= 8) {
        particles = createParticles(targetCount);
      }
      if (reducedMotionQuery.matches) {
        drawFrame(false);
      }
    }, 150);
  }

  particles = createParticles(computeParticleCount(width));

  window.addEventListener('resize', handleResize, { passive: true });
  window.addEventListener('orientationchange', handleResize, { passive: true });
  window.addEventListener(
    'mousemove',
    e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    },
    { passive: true }
  );
  window.addEventListener(
    'touchmove',
    e => {
      if (e.touches && e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    },
    { passive: true }
  );
  window.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else {
      startLoop();
    }
  });

  reducedMotionQuery.addEventListener('change', () => {
    startLoop();
  });

  document.addEventListener('ofal:preferenceschange', () => {
    startLoop();
  });

  startLoop();
}
