import { initParticles } from './particles.js';
import { initTheme } from './theme.js';
import { initProjects } from './projectsData.js';
import { initAnimations } from './animations.js';

function initApp() {
  initTheme();
  initParticles();
  initProjects();
  initAnimations();

  // Mobile menu navigation toggle with click-outside dismiss
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('active');
      mobileBtn.setAttribute('aria-expanded', String(navLinks.classList.contains('active')));
    });

    document.querySelectorAll('#nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !mobileBtn.contains(e.target)) {
        navLinks.classList.remove('active');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
