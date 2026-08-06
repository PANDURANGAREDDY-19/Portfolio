import { initParticles } from './particles.js';
import { initTheme } from './theme.js';
import { initProjects } from './projectsData.js';
import { initAnimations } from './animations.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initParticles();
  initProjects();
  initAnimations();

  // Mobile menu navigation toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    document.querySelectorAll('#nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
});
