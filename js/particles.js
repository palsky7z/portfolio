/**
 * Dedicated 2D Floating Glowing Emerald Orbs Canvas Engine
 */
export function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth || document.documentElement.clientWidth || 1920);
  let height = (canvas.height =
    window.innerHeight || document.documentElement.clientHeight || 1080);

  const isMobile = width < 768;
  const particleCount = isMobile ? 40 : 65;
  const mouse = { x: -1000, y: -1000, radius: 140 };
  const colors = ['#10b981', '#34d399', '#059669', '#6ee7b7', '#14b8a6', '#047857'];
  const particles = [];

  function resize() {
    width = canvas.width = window.innerWidth || document.documentElement.clientWidth || 1920;
    height = canvas.height = window.innerHeight || document.documentElement.clientHeight || 1080;
  }

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', resize);
  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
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

  for (let i = 0; i < particleCount; i++) {
    const rand = Math.random();
    let radius;
    if (rand < 0.65) {
      radius = Math.random() * 1.1 + 0.9;
    } else if (rand < 0.92) {
      radius = Math.random() * 1.0 + 2.0;
    } else {
      radius = Math.random() * 0.8 + 3.0;
    }

    particles.push({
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

  function render() {
    if (document.hidden) {
      requestAnimationFrame(render);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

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
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius && dist > 0) {
        const force = (mouse.radius - dist) / mouse.radius;
        const angle = Math.atan2(dy, dx);
        p.x += Math.cos(angle) * force * 2.2;
        p.y += Math.sin(angle) * force * 2.2;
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

      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = p.glow ? 6 : 3;
      ctx.fill();

      if (p.radius > 2.8) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 1.9, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * 0.08;
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  render();
}
