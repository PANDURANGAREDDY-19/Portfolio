export function initAnimations() {
  // 1. Typing effect
  const typingTextEl = document.getElementById('typing-text');
  const roles = [
    "AI & Software Engineer",
    "Data Scientist & ML Developer",
    "Speech AI & ASR Researcher",
    "Full-Stack Python Engineer"
  ];
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = true;

  function typeEffect() {
    if (!typingTextEl) {
      console.error('typing-text element not found');
      return;
    }
    const currentRole = roles[roleIdx];

    typingTextEl.textContent = isDeleting
      ? currentRole.substring(0, charIdx - 1)
      : currentRole.substring(0, charIdx + 1);

    if (isDeleting) charIdx--; else charIdx++;

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === currentRole.length) {
      speed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  // Set initial text immediately so it's visible before first tick
  if (typingTextEl) typingTextEl.textContent = roles[0];
  setTimeout(typeEffect, 80);

  // 2. Scroll Progress Bar
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    if (!progressBar) return;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${(window.scrollY / totalHeight) * 100}%`;
  }, { passive: true });

  // 3. Skill bar animations
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = `${entry.target.getAttribute('data-level')}%`;
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  skillBars.forEach(el => skillObserver.observe(el));

  // 4. Active nav link scroll spy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });

  // 7. Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Message sent! Panduranga Reddy will respond shortly.');
      contactForm.reset();
    });
  }
}

export function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('role', 'status');
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '20'); svg.setAttribute('height', '20');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', '#00e676'); svg.setAttribute('stroke-width', '2');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>';

  const span = document.createElement('span');
  span.textContent = message;

  toast.appendChild(svg);
  toast.appendChild(span);
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.5s ease';
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}
