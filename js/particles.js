/* ===================================================
   particles.js — Lightweight canvas particle system
   =================================================== */
(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [], animId;
  const CONFIG = {
    count: 55,
    maxDist: 130,
    speed: 0.35,
    radius: { min: 1, max: 2.5 },
    colors: ['rgba(99,102,241,.6)', 'rgba(168,85,247,.5)', 'rgba(6,182,212,.45)', 'rgba(255,255,255,.18)'],
    connectOpacity: 0.18,
  };

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function createParticle() {
    return {
      x: rand(0, W),
      y: rand(0, H),
      vx: rand(-CONFIG.speed, CONFIG.speed),
      vy: rand(-CONFIG.speed, CONFIG.speed),
      r: rand(CONFIG.radius.min, CONFIG.radius.max),
      color: pick(CONFIG.colors),
      alpha: rand(0.3, 0.85),
    };
  }

  function init() {
    particles = Array.from({ length: CONFIG.count }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      /* Connect nearby particles */
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONFIG.maxDist) {
          ctx.save();
          ctx.globalAlpha = CONFIG.connectOpacity * (1 - dist / CONFIG.maxDist);
          ctx.strokeStyle = 'rgba(99,102,241,1)';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
          ctx.restore();
        }
      }

      /* Draw dot */
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      /* Move */
      p.x += p.vx;
      p.y += p.vy;

      /* Bounce */
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    }

    animId = requestAnimationFrame(draw);
  }

  function start() {
    resize();
    init();
    draw();
  }

  window.addEventListener('resize', () => {
    cancelAnimationFrame(animId);
    resize();
    init();
    draw();
  });

  /* Reduce particle density on mobile for perf */
  if (window.innerWidth < 768) CONFIG.count = 28;

  /* Start after DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
