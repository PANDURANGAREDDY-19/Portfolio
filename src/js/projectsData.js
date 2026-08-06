export const projects = [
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
    title: "GDG Hyderabad Agentathon (Guinness World Record)",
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

export function initProjects() {
  const grid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalContainer = document.getElementById('modal-content-area');
  const modalClose = document.getElementById('modal-close');

  if (!grid) return;

  function renderProjects(filter = 'all') {
    const filtered = filter === 'all' 
      ? projects 
      : projects.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(p => `
      <div class="glass-card project-card animate-on-scroll" data-id="${p.id}">
        <div class="project-card-header">
          <span class="project-tag">${p.categoryLabel}</span>
          <span class="project-date">${p.date}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.summary}</p>
        <div class="project-metrics">
          ${p.metrics.map(m => `
            <div class="metric-item">
              <span class="metric-val">${m.val}</span>
              <span class="metric-label">${m.label}</span>
            </div>
          `).join('')}
        </div>
        <div class="tech-stack-pills" style="margin-bottom: 1rem;">
          ${p.tech.slice(0, 4).map(t => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <button class="btn-details" data-id="${p.id}">
            View Details 
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    `).join('');

    // Attach details click
    document.querySelectorAll('.btn-details').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        openModal(id);
      });
    });
  }

  function openModal(id) {
    const p = projects.find(item => item.id === id);
    if (!p) return;

    modalContainer.innerHTML = `
      <div class="project-tag" style="margin-bottom: 0.5rem;">${p.categoryLabel} • ${p.date}</div>
      <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 1rem; color: var(--text-main);">${p.title}</h2>
      <div class="tech-stack-pills" style="margin-bottom: 1.5rem;">
        ${p.tech.map(t => `<span class="tech-pill" style="border-color: var(--accent-cyan); color: var(--accent-cyan);">${t}</span>`).join('')}
      </div>
      <div>${p.detailsHtml}</div>
    `;

    modalBackdrop.classList.add('active');
  }

  function closeModal() {
    modalBackdrop.classList.remove('active');
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.getAttribute('data-filter'));
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  renderProjects('all');
}
