/* ============================================================
   main.js — Aryan Raj Portfolio
   Handles: Loading, Cursor, Navbar, Typing, Scroll, Counter,
            Skill Bars, Theme Toggle, Contact Form, Ripple
   ============================================================ */

(function () {
  'use strict';

  /* ---- Helpers ---- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const qs = $;

  /* ============================================================
     1. LOADER
  ============================================================ */
  const loader = $('#loader');

  function hideLoader() {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initScrollAnimations(); // start reveal after load
  }

  document.body.style.overflow = 'hidden';
  window.addEventListener('load', () => {
    setTimeout(hideLoader, 2000);
  });
  // Fallback
  setTimeout(hideLoader, 3500);

  /* ============================================================
     2. SCROLL PROGRESS BAR
  ============================================================ */
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${(scrolled / maxScroll) * 100}%`;
  }, { passive: true });

  /* ============================================================
     3. CUSTOM CURSOR
  ============================================================ */
  const cursor = $('#cursor');
  const follower = $('#cursor-follower');
  let mx = 0, my = 0, fx = 0, fy = 0;

  if (cursor && follower && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    });

    // Follower lags behind smoothly
    (function followAnim() {
      fx += (mx - fx) * 0.1;
      fy += (my - fy) * 0.1;
      follower.style.left = fx + 'px';
      follower.style.top = fy + 'px';
      requestAnimationFrame(followAnim);
    })();

    // Hover interactions
    $$('a, button, .project-card, .skill-card, .contact-channel').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        follower.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        follower.classList.remove('hover');
      });
    });
  }

  /* ============================================================
     4. NAVBAR
  ============================================================ */
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');
  const navLinks = $('#nav-links');
  const navLinkEls = $$('.nav-link');
  const sections = $$('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    highlightNav();
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinkEls.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  function highlightNav() {
    const scrollMid = window.scrollY + window.innerHeight * 0.45;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const bot = top + sec.offsetHeight;
      const link = $(`.nav-link[href="#${sec.id}"]`);
      if (link) link.classList.toggle('active', scrollMid >= top && scrollMid < bot);
    });
  }

  /* ============================================================
     5. TYPING ANIMATION
  ============================================================ */
  const typingEl = $('#typing-text');
  const phrases = [
    'Backend Developer',
    'System Architect',
    'Problem Solver',
    'Cloud Engineer',
    'API Craftsman',
  ];
  let phraseIdx = 0, charIdx = 0, isDeleting = false;
  const TYPING_SPEED = 75;
  const DELETE_SPEED = 40;
  const PAUSE_AFTER = 2200;
  const PAUSE_BEFORE = 400;

  function type() {
    if (!typingEl) return;
    const phrase = phrases[phraseIdx];

    if (isDeleting) {
      typingEl.textContent = phrase.slice(0, --charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(type, PAUSE_BEFORE);
        return;
      }
      setTimeout(type, DELETE_SPEED);
    } else {
      typingEl.textContent = phrase.slice(0, ++charIdx);
      if (charIdx === phrase.length) {
        isDeleting = true;
        setTimeout(type, PAUSE_AFTER);
        return;
      }
      setTimeout(type, TYPING_SPEED);
    }
  }
  setTimeout(type, 1400); // start after loader

  /* ============================================================
     6. SCROLL REVEAL (Intersection Observer)
  ============================================================ */
  function initScrollAnimations() {
    const reveals = $$('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => obs.observe(el));
  }

  /* ============================================================
     7. ANIMATED STAT COUNTERS
  ============================================================ */
  const statNums = $$('.stat-num[data-target]');
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      const start = performance.now();
      const dur = 1600;

      (function update(now) {
        const progress = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
        el.textContent = Math.floor(ease * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
      })(start);

      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => counterObs.observe(el));

  /* ============================================================
     8. SKILL BAR ANIMATION
  ============================================================ */
  const skillBars = $$('.skill-bar[data-width]');
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const bar = e.target;
      bar.style.width = bar.dataset.width + '%';
      bar.classList.add('animated');
      barObs.unobserve(bar);
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -20px 0px' });
  skillBars.forEach(bar => barObs.observe(bar));

  /* ============================================================
     9. THEME TOGGLE
  ============================================================ */
  const themeBtn = $('#theme-toggle');
  const savedTheme = localStorage.getItem('ar-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.body.setAttribute('data-theme', savedTheme);

  themeBtn?.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('ar-theme', next);
  });

  /* ============================================================
     10. BUTTON RIPPLE EFFECT
  ============================================================ */
  $$('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.classList.add('btn-ripple');
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top:  ${e.clientY - rect.top - size / 2}px;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* ============================================================
     11. CONTACT FORM
  ============================================================ */
  const form = $('#contact-form');
  const submitBtn = $('#form-submit');
  const formSuccess = $('#form-success');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('#form-name').value.trim();
    const email = $('#form-email').value.trim();
    const message = $('#form-message').value.trim();

    if (!name || !email || !message) {
      showToast('⚠️ Please fill in all required fields.', 'warning');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('⚠️ Invalid email address.', 'warning');
      return;
    }

    // Simulate async send
    submitBtn.querySelector('.btn-text').style.display = 'none';
    submitBtn.querySelector('.btn-loading').style.display = 'inline';
    submitBtn.disabled = true;

    await new Promise(r => setTimeout(r, 1400));

    submitBtn.querySelector('.btn-text').style.display = 'inline';
    submitBtn.querySelector('.btn-loading').style.display = 'none';
    submitBtn.disabled = false;
    formSuccess.style.display = 'block';
    form.reset();
    showToast('✅ Message sent successfully!', 'success');

    setTimeout(() => { formSuccess.style.display = 'none'; }, 6000);
  });

  /* ============================================================
     12. TOAST NOTIFICATION
  ============================================================ */
  function showToast(msg, type = 'info') {
    const existing = $('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderColor = type === 'success'
      ? 'rgba(16,185,129,0.4)'
      : type === 'warning'
        ? 'rgba(245,158,11,0.4)'
        : 'rgba(99,102,241,0.4)';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 400);
    }, 3600);
  }

  /* ============================================================
     13. PARALLAX HERO (subtle, smooth)
  ============================================================ */
  const heroBg = $('.hero-bg-gradient');
  const heroContent = $('.hero-content');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      if (heroBg) heroBg.style.transform = `translateY(${y * 0.25}px)`;
      if (heroContent) heroContent.style.transform = `translateY(${y * 0.12}px)`;
    }
  }, { passive: true });

  /* ============================================================
     14. SMOOTH ANCHOR SCROLL (fallback for older browsers)
  ============================================================ */
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = $(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ============================================================
     15. LAZY LOAD images (IntersectionObserver)
  ============================================================ */
  $$('img[loading="lazy"]').forEach(img => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { img.src = img.dataset.src; obs.unobserve(img); } });
    });
    obs.observe(img);
  });

  console.log('%c⚡ Aryan Raj Portfolio Loaded', 'color:#6366f1;font-size:1.1rem;font-weight:700;');
  console.log('%c  Backend Developer | System Designer', 'color:#94a3b8;font-size:0.85rem;');
})();
