function initParticles() {
  const canvas = document.getElementById("particle-canvas");
  const button = document.getElementById("snow-toggle");
  const navbar = document.querySelector(".navbar");
  const home = document.querySelector(".nav-brand");
  const ctx = canvas == null ? void 0 : canvas.getContext("2d");
  if (!ctx || !button || !navbar || !home) return;
  const overlay = document.createElement("canvas");
  overlay.className = "navigation-snow";
  overlay.setAttribute("aria-hidden", "true");
  document.body.appendChild(overlay);
  const snow = overlay.getContext("2d");
  if (!snow) return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const surfaces = [navbar, ...navbar.querySelectorAll("a, button")].map((element) => ({
    element,
    rect: null,
    banks: [],
    cooldown: 0,
    hovered: false,
    focused: false
  }));
  const homeSurface = surfaces.find((surface) => surface.element === home);
  let enabled = true, frame, last = 0, width, height, flakes = [], debris = [];
  let lastMeasure = 0;
  try {
    enabled = localStorage.getItem("winter-snow") !== "off";
  } catch {
  }
  function measure() {
    for (const surface of surfaces) {
      const rect = surface.element.getBoundingClientRect();
      surface.rect = rect.width && rect.height ? rect : null;
      const count = Math.max(2, Math.ceil(rect.width / 3));
      if (surface.rect && surface.banks.length !== count) {
        const previous = surface.banks;
        surface.banks = Array.from({ length: count }, (_, i) => previous[Math.min(previous.length - 1, Math.floor(i * previous.length / count))] || 0);
      }
    }
  }
  function resize() {
    width = innerWidth;
    height = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    for (const [layer, context] of [[canvas, ctx], [overlay, snow]]) {
      layer.width = width * dpr;
      layer.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    flakes = Array.from({ length: Math.min(240, Math.max(90, Math.round(width / 6))) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 2.5,
      speed: 25 + Math.random() * 48,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.55
    }));
    measure();
  }
  function circle(context, x, y, radius) {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }
  function scatter(surface, i, removed, velocity) {
    if (removed < 0.12 || !surface.rect) return;
    const rect = surface.rect;
    const x = rect.left + i * rect.width / (surface.banks.length - 1);
    for (let j = 0; j < Math.min(4, Math.ceil(removed)); j++) {
      const powder = Math.random() < 0.65;
      debris.push({
        x,
        y: rect.top - surface.banks[i] - Math.random() * removed,
        vx: velocity * (0.2 + Math.random() * 0.35) + (Math.random() - 0.5) * 22,
        vy: -8 - Math.random() * (15 + Math.abs(velocity) * 0.07),
        r: powder ? 0.5 + Math.random() : 1.1 + Math.random() * 1.7,
        gravity: powder ? 110 : 340,
        drag: powder ? 2.8 : 0.7,
        life: 1 + Math.random() * 0.9,
        angle: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 5
      });
    }
    debris = debris.slice(-700);
  }
  function clearBanks(targets = surfaces) {
    if (!enabled || motion.matches) return;
    measure();
    for (const surface of targets) {
      surface.banks.forEach((depth, i) => {
        scatter(surface, i, depth, (Math.random() - 0.5) * 60);
      });
      surface.banks.fill(0);
      surface.cooldown = 2;
    }
  }
  function draw(time) {
    const dt = Math.min((time - (last || time)) / 1e3, 0.05);
    last = time;
    if (time - lastMeasure > 250) {
      measure();
      lastMeasure = time;
    }
    ctx.clearRect(0, 0, width, height);
    snow.clearRect(0, 0, width, height);
    const light = document.documentElement.dataset.theme === "light";
    for (const flake of flakes) {
      flake.y += flake.speed * dt;
      flake.x += Math.sin(time / 2200 + flake.phase) * 16 * dt;
      if (flake.y > height + 5) {
        flake.y = -5;
        flake.x = Math.random() * width;
      }
      if (flake.x < -5) flake.x = width + 5;
      if (flake.x > width + 5) flake.x = -5;
      ctx.fillStyle = light ? `rgba(104,138,145,${flake.alpha})` : `rgba(240,249,255,${flake.alpha})`;
      circle(ctx, flake.x, flake.y, flake.r);
    }
    snow.fillStyle = "#f1f8ff";
    snow.shadowColor = "#6b8c9955";
    snow.shadowBlur = 2;
    for (const surface of surfaces) {
      surface.cooldown = Math.max(0, surface.cooldown - dt);
      const rect = surface.rect;
      if (!rect) continue;
      if (!surface.cooldown && !surface.hovered && !surface.focused && !homeSurface.hovered && !homeSurface.focused) {
        surface.banks = surface.banks.map((depth, i) => Math.min(8 + 1.3 * Math.sin(i * 0.33) + 0.6 * Math.sin(i * 0.91), depth + dt * (0.55 + 0.1 * Math.sin(i * 0.3))));
      }
      if (!surface.banks.some((depth) => depth > 0.15)) continue;
      snow.beginPath();
      snow.moveTo(rect.left + 3, rect.top + 1);
      for (let i = 0; i < surface.banks.length; i++) {
        const x = 3 + i * (rect.width - 6) / (surface.banks.length - 1);
        const edge = Math.min(1, x / 12, (rect.width - x) / 12);
        const wave = 0.9 + 0.1 * Math.sin(x * 0.17);
        snow.lineTo(rect.left + x, rect.top - surface.banks[i] * edge * wave);
      }
      snow.lineTo(rect.right - 3, rect.top + 1);
      snow.closePath();
      snow.fill();
    }
    snow.shadowBlur = 0;
    for (const chunk of debris) {
      chunk.life -= dt;
      chunk.vy += chunk.gravity * dt;
      chunk.vx *= Math.exp(-chunk.drag * dt);
      chunk.angle += chunk.spin * dt;
      chunk.x += chunk.vx * dt;
      chunk.y += chunk.vy * dt;
      snow.globalAlpha = Math.min(1, Math.max(0, chunk.life));
      snow.save();
      snow.translate(chunk.x, chunk.y);
      snow.rotate(chunk.angle);
      snow.beginPath();
      snow.ellipse(0, 0, chunk.r, chunk.r * 0.7, 0, 0, Math.PI * 2);
      snow.fill();
      snow.restore();
    }
    snow.globalAlpha = 1;
    debris = debris.filter((chunk) => chunk.life > 0 && chunk.y < height + 10);
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    ctx.clearRect(0, 0, width, height);
    snow.clearRect(0, 0, width, height);
    const active = enabled && !motion.matches;
    button.disabled = motion.matches;
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-label", motion.matches ? "Snowfall disabled by reduced-motion preference" : active ? "Pause snowfall" : "Enable snowfall");
    button.title = button.getAttribute("aria-label");
    if (active && !document.hidden) frame = requestAnimationFrame(draw);
  }
  for (const surface of surfaces) {
    if (surface.element === navbar) continue;
    const clear = () => clearBanks(surface.element === home ? surfaces : [surface]);
    surface.element.addEventListener("pointerenter", () => {
      surface.hovered = true;
      clear();
    });
    surface.element.addEventListener("pointerleave", () => {
      surface.hovered = false;
    });
    surface.element.addEventListener("focus", () => {
      surface.focused = true;
      if (surface.element.matches(":focus-visible")) clear();
    });
    surface.element.addEventListener("blur", () => {
      surface.focused = false;
    });
    surface.element.addEventListener("click", clear);
  }
  button.addEventListener("click", () => {
    enabled = !enabled;
    try {
      localStorage.setItem("winter-snow", enabled ? "on" : "off");
    } catch {
    }
    sync();
  });
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  resize();
  sync();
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
    toggleBtn.setAttribute("title", "Switch to Winter Night Mode");
  } else {
    toggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
    toggleBtn.setAttribute("title", "Switch to Snowy Day Mode");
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
        <li>Designed multi-agent collaboration: <strong>Patient Inflow Predictor</strong> and <strong>Staff Allocation Agent</strong>.</li>
        <li>Built automated night-shift reporting modules reducing manual handover overhead.</li>
      </ul>
    `
  },
  {
    id: "task-flash",
    title: "TaskFlash – Student Time Management App",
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
        <li>Engineered backend estimation algorithms delivering personalized 5-10 minute productive task suggestions.</li>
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
    date: "Hackathon participation",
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
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(typeEffect, 80);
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
      mobileBtn.setAttribute("aria-expanded", String(navLinks.classList.contains("active")));
    });
    document.querySelectorAll("#nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !mobileBtn.contains(e.target)) {
        navLinks.classList.remove("active");
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
//# sourceMappingURL=index-iZ-GXqoE.js.map
