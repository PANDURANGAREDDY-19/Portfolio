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
  let charIdx = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typingTextEl) return;
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      typingTextEl.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typingTextEl.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === currentRole.length) {
      speed = 2200; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();

  // 2. Scroll Progress Bar
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    if (!progressBar) return;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${progress}%`;
  });

  // 3. Scroll Animations & Skill Bar Observer
  const animatedElements = document.querySelectorAll('.animate-on-scroll, .skill-bar-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('skill-bar-fill')) {
          const level = entry.target.getAttribute('data-level');
          entry.target.style.width = `${level}%`;
        } else {
          entry.target.classList.add('visible');
        }
      }
    });
  }, { threshold: 0.15 });

  animatedElements.forEach(el => observer.observe(el));

  // Re-observe dynamically added items if any
  setInterval(() => {
    document.querySelectorAll('.animate-on-scroll:not(.visible), .skill-bar-fill').forEach(el => {
      observer.observe(el);
    });
  }, 1000);

  // 4. Contact Form Submission Toast Simulation
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast("Message sent successfully! Panduranga Reddy will respond shortly.");
      contactForm.reset();
    });
  }
}

export function showToast(message) {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00e676" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.5s ease';
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}
