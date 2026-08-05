// ==========================================================================
// THEME TOGGLE (light/dark, persisted via localStorage)
// ==========================================================================
(function initTheme() {
  const root = document.documentElement;
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = stored || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);
})();

document.getElementById('theme-toggle').addEventListener('click', () => {
  const root = document.documentElement;
  const current = root.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ==========================================================================
// MOBILE NAV TOGGLE
// ==========================================================================
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile nav when a link is clicked
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ==========================================================================
// SCROLL-REVEAL ANIMATIONS
// ==========================================================================
const revealTargets = document.querySelectorAll('[data-reveal], .section, .project-card');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  // Unsupported browser: skip the animation, show everything immediately
  revealTargets.forEach(el => el.classList.add('is-visible'));
}

// Hero content should reveal immediately on load, not wait for scroll
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hero [data-reveal]').forEach((el, i) => {
    setTimeout(() => el.classList.add('is-visible'), i * 80);
  });
});

// ==========================================================================
// ACTIVE NAV LINK ON SCROLL
// ==========================================================================
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.main-nav a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute('id');
    const link = document.querySelector(`.main-nav a[href="#${id}"]`);
    if (!link) return;
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(s => navObserver.observe(s));

// ==========================================================================
// STICKY HEADER SHADOW ON SCROLL
// ==========================================================================
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 8) {
    header.style.boxShadow = '0 1px 0 rgba(0,0,0,0.04)';
  } else {
    header.style.boxShadow = 'none';
  }
}, { passive: true });

// ==========================================================================
// FOOTER YEAR
// ==========================================================================
document.getElementById('year').textContent = new Date().getFullYear();
