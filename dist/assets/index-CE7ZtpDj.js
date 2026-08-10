function initParticles() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };
  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 1.6 + 0.8;
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.speedY = (Math.random() - 0.5) * 0.35;
      this.alpha = Math.random() * 0.4 + 0.2;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(230, 194, 128, ${this.alpha})`;
      ctx.fill();
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > width) this.speedX *= -1;
      if (this.y < 0 || this.y > height) this.speedY *= -1;
      if (mouse.x != null && mouse.y != null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const directionX = dx / distance;
          const directionY = dy / distance;
          this.x -= directionX * force * 2;
          this.y -= directionY * force * 2;
        }
      }
    }
  }
  function init() {
    particles = [];
    const isMobile = width < 768;
    const density = isMobile ? 24e3 : 16e3;
    const count = Math.min(60, Math.floor(width * height / density));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    init();
  }
  function connect() {
    const isMobile = width < 768;
    const maxDistance = isMobile ? 75 : 95;
    for (let a = 0; a < particles.length; a++) {
      for (let b = a; b < particles.length; b++) {
        let dx = particles[a].x - particles[b].x;
        let dy = particles[a].y - particles[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < maxDistance) {
          let opacity = (1 - distance / maxDistance) * 0.15;
          ctx.strokeStyle = `rgba(230, 194, 128, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }
  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      particle.update();
      particle.draw();
    });
    connect();
    requestAnimationFrame(animate);
  }
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });
  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });
  window.addEventListener("touchmove", (e) => {
    if (e.touches.length > 0) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
    }
  }, { passive: true });
  window.addEventListener("touchend", () => {
    mouse.x = null;
    mouse.y = null;
  });
  resize();
  animate();
}
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const storedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", storedTheme);
  updateToggleIcon(storedTheme);
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);
      updateToggleIcon(newTheme);
    });
  }
}
function updateToggleIcon(theme) {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;
  if (theme === "light") {
    toggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    toggleBtn.setAttribute("title", "Switch to Dark Cyber Mode");
  } else {
    toggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
    toggleBtn.setAttribute("title", "Switch to Clean Light Mode");
  }
}
const projects = [
  {
    id: "pulse-predict",
    title: "Pulse Predict Agent",
    category: "ai-ml",
    categoryLabel: "Hackathon / Agentic AI",
    date: "December 2025",
    summary: "Agentic AI system built to help public hospitals predict patient inflow, optimize staff allocations, and automate night-shift reporting.",
    metrics: [
      { label: "Deployment", val: "Cloud Run" },
      { label: "Domain", val: "Healthcare AI" }
    ],
    tech: ["Python", "Google Cloud Run", "Agentic AI Framework", "Predictive Modeling", "REST APIs"],
    detailsHtml: `
      <p>Developed an agentic AI system for public hospitals to streamline patient management and resource logistics in real-time.</p>
      <h4 style="margin: 1.2rem 0 0.5rem; color: var(--accent-cyan);">Key Architecture & Accomplishments:</h4>
      <ul style="padding-left: 1.2rem; color: var(--text-muted);">
        <li>Deployed on <strong>Google Cloud Run</strong> ensuring auto-scaling and high availability during emergency peak loads.</li>
        <li>Designed multi-agent collaboration: <strong>Patient Inflow Predictor</strong> and <strong>Staff Allocation Agent</strong>.</li>
        <li>Automated shortage forecasting for essential medicine and oxygen supplies with proactive alert triggers.</li>
        <li>Built automated night-shift reporting modules reducing manual handover overhead.</li>
        <li>Combined data-driven ML forecasting algorithms with rule-based decision logic for realistic hospital simulation.</li>
      </ul>
    `
  },
  {
    id: "task-flash",
    title: "TaskFlash – Micro-Task Time Management",
    category: "fullstack",
    categoryLabel: "Full-Stack Web App",
    date: "Jul 2025 – Oct 2025",
    summary: "Full-stack Flask web application suggesting real-time 5-to-10-minute micro-tasks to optimize student productivity.",
    metrics: [
      { label: "Architecture", val: "Full-Stack Flask" },
      { label: "Target", val: "Micro-Tasking" }
    ],
    tech: ["Flask", "Python", "HTML5", "CSS3", "JavaScript", "SQL", "REST API"],
    detailsHtml: `
      <p>TaskFlash is an intelligent time-management dashboard tailored for students struggling with procrastinated short breaks.</p>
      <h4 style="margin: 1.2rem 0 0.5rem; color: var(--accent-cyan);">Key Features & Engineering Highlights:</h4>
      <ul style="padding-left: 1.2rem; color: var(--text-muted);">
        <li>Architected responsive glassmorphic frontend using vanilla HTML5, CSS3, and modern JavaScript.</li>
        <li>Engineered backend estimation algorithms delivering personalized 5-10 minute productive task suggestions.</li>
        <li>Integrated visual progress analytics, task completion heatmaps, and habit streak tracking.</li>
        <li>Optimized SQL database queries for rapid sub-second dashboard updates.</li>
      </ul>
    `
  },
  {
    id: "heart-failure-catboost",
    title: "Heart Failure Risk Prediction",
    category: "ai-ml",
    categoryLabel: "Machine Learning / Healthcare",
    date: "May 2025 – Jun 2025",
    summary: "High-accuracy classification model predicting heart failure risk from clinical parameters using CatBoost benchmarking.",
    metrics: [
      { label: "Accuracy", val: "94%" },
      { label: "F1-Score", val: "0.92" }
    ],
    tech: ["Python", "CatBoost", "Scikit-Learn", "Pandas", "EDA", "SVM", "Random Forest"],
    detailsHtml: `
      <p>Comprehensive machine learning study for early detection of heart failure risks based on patient medical parameters.</p>
      <h4 style="margin: 1.2rem 0 0.5rem; color: var(--accent-cyan);">Technical Accomplishments & Benchmark Results:</h4>
      <ul style="padding-left: 1.2rem; color: var(--text-muted);">
        <li>Engineered end-to-end data preprocessing pipeline: Exploratory Data Analysis (EDA), feature scaling, and normalization.</li>
        <li>Benchmarked multiple baseline algorithms: Logistic Regression, Support Vector Machines (SVM), and Random Forest against CatBoost.</li>
        <li>Achieved stellar performance: <strong>94% Classification Accuracy</strong> and a <strong>0.92 F1-score</strong>.</li>
        <li>Delivered a <strong>7% accuracy improvement</strong> over standard Random Forest models.</li>
      </ul>
    `
  },
  {
    id: "gdg-agentathon",
    title: "GDG Hyderabad Agentathon",
    category: "hackathons",
    categoryLabel: "Guinness World Record Event",
    date: "2025 / 2026",
    summary: "Participated in the Guinness World Record setting event for most participants in a single hackathon, focusing on collaborative AI agent development.",
    metrics: [
      { label: "Record", val: "Guinness World Record" },
      { label: "Focus", val: "Multi-Agent Systems" }
    ],
    tech: ["AI Agents", "Collaborative AI", "Hackathon", "Problem Solving", "LLMs"],
    detailsHtml: `
      <p>Honored participant in the GDG Hyderabad Agentathon, officially recognized by Guinness World Records.</p>
      <h4 style="margin: 1.2rem 0 0.5rem; color: var(--accent-cyan);">Highlights:</h4>
      <ul style="padding-left: 1.2rem; color: var(--text-muted);">
        <li>Engaged in large-scale collaborative AI development alongside top engineers and researchers.</li>
        <li>Designed real-world problem-solving pipelines leveraging agentic workflows and LLM orchestration.</li>
        <li>Gained hands-on experience in rapid prototyping and high-intensity hackathon delivery.</li>
      </ul>
    `
  }
];
function initProjects() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalContainer = document.getElementById("modal-content-area");
  const modalClose = document.getElementById("modal-close");
  function applyFilter(category = "all") {
    const cards = document.querySelectorAll(".project-card");
    cards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      if (category === "all" || cardCategory === category) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  }
  function openModal(id) {
    const p = projects.find((item) => item.id === id);
    if (!p) return;
    modalContainer.innerHTML = `
      <div class="project-tag" style="margin-bottom: 0.5rem;">${p.categoryLabel} • ${p.date}</div>
      <h2 style="font-size: 1.6rem; font-weight: 800; margin-bottom: 1rem; color: var(--text-main);">${p.title}</h2>
      <div class="tech-stack-pills" style="margin-bottom: 1.5rem;">
        ${p.tech.map((t) => `<span class="tech-pill" style="border-color: var(--accent-cyan); color: var(--accent-cyan);">${t}</span>`).join("")}
      </div>
      <div>${p.detailsHtml}</div>
    `;
    modalBackdrop.classList.add("active");
  }
  function closeModal() {
    modalBackdrop.classList.remove("active");
  }
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filterCategory = btn.getAttribute("data-filter");
      applyFilter(filterCategory);
    });
  });
  document.querySelectorAll(".btn-details").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = e.currentTarget.getAttribute("data-id");
      openModal(id);
    });
  });
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  applyFilter("all");
}
function initAnimations() {
  const typingTextEl = document.getElementById("typing-text");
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
      console.error("typing-text element not found");
      return;
    }
    const currentRole = roles[roleIdx];
    typingTextEl.textContent = isDeleting ? currentRole.substring(0, charIdx - 1) : currentRole.substring(0, charIdx + 1);
    if (isDeleting) charIdx--;
    else charIdx++;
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
  if (typingTextEl) typingTextEl.textContent = roles[0];
  setTimeout(typeEffect, 80);
  const progressBar = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    if (!progressBar) return;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${window.scrollY / totalHeight * 100}%`;
  }, { passive: true });
  const skillBars = document.querySelectorAll(".skill-bar-fill");
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = `${entry.target.getAttribute("data-level")}%`;
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  skillBars.forEach((el) => skillObserver.observe(el));
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  }, { passive: true });
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Message sent! Panduranga Reddy will respond shortly.");
      contactForm.reset();
    });
  }
}
function showToast(message) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    container.setAttribute("role", "status");
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "20");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "#00e676");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>';
  const span = document.createElement("span");
  span.textContent = message;
  toast.appendChild(svg);
  toast.appendChild(span);
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.5s ease";
    setTimeout(() => toast.remove(), 500);
  }, 4e3);
}
function initApp() {
  initTheme();
  initParticles();
  initProjects();
  initAnimations();
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      navLinks.classList.toggle("active");
    });
    document.querySelectorAll("#nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !mobileBtn.contains(e.target)) {
        navLinks.classList.remove("active");
      }
    });
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
//# sourceMappingURL=index-CE7ZtpDj.js.map
