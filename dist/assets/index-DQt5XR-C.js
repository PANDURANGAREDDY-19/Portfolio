(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))r(t);new MutationObserver(t=>{for(const a of t)if(a.type==="childList")for(const m of a.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&r(m)}).observe(document,{childList:!0,subtree:!0});function o(t){const a={};return t.integrity&&(a.integrity=t.integrity),t.referrerPolicy&&(a.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?a.credentials="include":t.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(t){if(t.ep)return;t.ep=!0;const a=o(t);fetch(t.href,a)}})();function w(){const s=document.getElementById("particle-canvas");if(!s)return;const e=s.getContext("2d");let o,r,t=[],a={x:null,y:null,radius:140};function m(){o=s.width=window.innerWidth,r=s.height=window.innerHeight}window.addEventListener("resize",m),m(),window.addEventListener("mousemove",i=>{a.x=i.x,a.y=i.y}),window.addEventListener("mouseleave",()=>{a.x=null,a.y=null});class g{constructor(){this.x=Math.random()*o,this.y=Math.random()*r,this.size=Math.random()*2+1,this.baseX=this.x,this.baseY=this.y,this.speedX=(Math.random()-.5)*.6,this.speedY=(Math.random()-.5)*.6,this.color=Math.random()>.5?"rgba(0, 242, 254, ":"rgba(127, 0, 255, ",this.alpha=Math.random()*.5+.2}draw(){e.beginPath(),e.arc(this.x,this.y,this.size,0,Math.PI*2),e.fillStyle=this.color+this.alpha+")",e.fill()}update(){if(this.x+=this.speedX,this.y+=this.speedY,(this.x<0||this.x>o)&&(this.speedX*=-1),(this.y<0||this.y>r)&&(this.speedY*=-1),a.x!=null&&a.y!=null){let l=a.x-this.x,u=a.y-this.y,h=Math.sqrt(l*l+u*u);if(h<a.radius){const p=(a.radius-h)/a.radius,f=l/h,b=u/h;this.x-=f*p*3,this.y-=b*p*3}}}}function d(){t=[];const i=Math.floor(o*r/12e3);for(let l=0;l<i;l++)t.push(new g)}function c(){for(let i=0;i<t.length;i++)for(let l=i;l<t.length;l++){let u=t[i].x-t[l].x,h=t[i].y-t[l].y,p=Math.sqrt(u*u+h*h);if(p<110){let f=1-p/110;e.strokeStyle=`rgba(0, 242, 254, ${f*.15})`,e.lineWidth=1,e.beginPath(),e.moveTo(t[i].x,t[i].y),e.lineTo(t[l].x,t[l].y),e.stroke()}}}function n(){e.clearRect(0,0,o,r),t.forEach(i=>{i.update(),i.draw()}),c(),requestAnimationFrame(n)}d(),n()}function k(){const s=document.getElementById("theme-toggle"),e=localStorage.getItem("theme")||"dark";document.documentElement.setAttribute("data-theme",e),y(e),s&&s.addEventListener("click",()=>{const r=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",r),localStorage.setItem("theme",r),y(r)})}function y(s){const e=document.getElementById("theme-toggle");e&&(s==="light"?(e.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',e.setAttribute("title","Switch to Dark Cyber Mode")):(e.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',e.setAttribute("title","Switch to Clean Light Mode")))}const v=[{id:"pulse-predict",title:"Pulse Predict Agent",category:"ai-ml",categoryLabel:"Hackathon / Agentic AI",date:"December 2025",summary:"Agentic AI system built to help public hospitals predict patient inflow, optimize staff allocations, and automate night-shift reporting.",metrics:[{label:"Deployment",val:"Cloud Run"},{label:"Domain",val:"Healthcare AI"}],tech:["Python","Google Cloud Run","Agentic AI Framework","Predictive Modeling","REST APIs"],detailsHtml:`
      <p>Developed an agentic AI system for public hospitals to streamline patient management and resource logistics in real-time.</p>
      <h4 style="margin: 1.2rem 0 0.5rem; color: var(--accent-cyan);">Key Architecture & Accomplishments:</h4>
      <ul style="padding-left: 1.2rem; color: var(--text-muted);">
        <li>Deployed on <strong>Google Cloud Run</strong> ensuring auto-scaling and high availability during emergency peak loads.</li>
        <li>Designed multi-agent collaboration: <strong>Patient Inflow Predictor</strong> and <strong>Staff Allocation Agent</strong>.</li>
        <li>Automated shortage forecasting for essential medicine and oxygen supplies with proactive alert triggers.</li>
        <li>Built automated night-shift reporting modules reducing manual handover overhead.</li>
        <li>Combined data-driven ML forecasting algorithms with rule-based decision logic for realistic hospital simulation.</li>
      </ul>
    `},{id:"task-flash",title:"TaskFlash – Micro-Task Time Management",category:"fullstack",categoryLabel:"Full-Stack Web App",date:"Jul 2025 – Oct 2025",summary:"Full-stack Flask web application suggesting real-time 5-to-10-minute micro-tasks to optimize student productivity.",metrics:[{label:"Architecture",val:"Full-Stack Flask"},{label:"Target",val:"Micro-Tasking"}],tech:["Flask","Python","HTML5","CSS3","JavaScript","SQL","REST API"],detailsHtml:`
      <p>TaskFlash is an intelligent time-management dashboard tailored for students struggling with procrastinated short breaks.</p>
      <h4 style="margin: 1.2rem 0 0.5rem; color: var(--accent-cyan);">Key Features & Engineering Highlights:</h4>
      <ul style="padding-left: 1.2rem; color: var(--text-muted);">
        <li>Architected responsive glassmorphic frontend using vanilla HTML5, CSS3, and modern JavaScript.</li>
        <li>Engineered backend estimation algorithms delivering personalized 5-10 minute productive task suggestions.</li>
        <li>Integrated visual progress analytics, task completion heatmaps, and habit streak tracking.</li>
        <li>Optimized SQL database queries for rapid sub-second dashboard updates.</li>
      </ul>
    `},{id:"heart-failure-catboost",title:"Heart Failure Risk Prediction",category:"ai-ml",categoryLabel:"Machine Learning / Healthcare",date:"May 2025 – Jun 2025",summary:"High-accuracy classification model predicting heart failure risk from clinical parameters using CatBoost benchmarking.",metrics:[{label:"Accuracy",val:"94%"},{label:"F1-Score",val:"0.92"}],tech:["Python","CatBoost","Scikit-Learn","Pandas","EDA","SVM","Random Forest"],detailsHtml:`
      <p>Comprehensive machine learning study for early detection of heart failure risks based on patient medical parameters.</p>
      <h4 style="margin: 1.2rem 0 0.5rem; color: var(--accent-cyan);">Technical Accomplishments & Benchmark Results:</h4>
      <ul style="padding-left: 1.2rem; color: var(--text-muted);">
        <li>Engineered end-to-end data preprocessing pipeline: Exploratory Data Analysis (EDA), feature scaling, and normalization.</li>
        <li>Benchmarked multiple baseline algorithms: Logistic Regression, Support Vector Machines (SVM), and Random Forest against CatBoost.</li>
        <li>Achieved stellar performance: <strong>94% Classification Accuracy</strong> and a <strong>0.92 F1-score</strong>.</li>
        <li>Delivered a <strong>7% accuracy improvement</strong> over standard Random Forest models.</li>
      </ul>
    `},{id:"gdg-agentathon",title:"GDG Hyderabad Agentathon (Guinness World Record)",category:"hackathons",categoryLabel:"Guinness World Record Event",date:"2025 / 2026",summary:"Participated in the Guinness World Record setting event for most participants in a single hackathon, focusing on collaborative AI agent development.",metrics:[{label:"Record",val:"Guinness World Record"},{label:"Focus",val:"Multi-Agent Systems"}],tech:["AI Agents","Collaborative AI","Hackathon","Problem Solving","LLMs"],detailsHtml:`
      <p>Honored participant in the GDG Hyderabad Agentathon, officially recognized by Guinness World Records.</p>
      <h4 style="margin: 1.2rem 0 0.5rem; color: var(--accent-cyan);">Highlights:</h4>
      <ul style="padding-left: 1.2rem; color: var(--text-muted);">
        <li>Engaged in large-scale collaborative AI development alongside top engineers and researchers.</li>
        <li>Designed real-world problem-solving pipelines leveraging agentic workflows and LLM orchestration.</li>
        <li>Gained hands-on experience in rapid prototyping and high-intensity hackathon delivery.</li>
      </ul>
    `}];function E(){const s=document.getElementById("projects-grid"),e=document.querySelectorAll(".filter-btn"),o=document.getElementById("modal-backdrop"),r=document.getElementById("modal-content-area"),t=document.getElementById("modal-close");if(!s)return;function a(d="all"){const c=d==="all"?v:v.filter(n=>n.category===d);s.innerHTML=c.map(n=>`
      <div class="glass-card project-card animate-on-scroll" data-id="${n.id}">
        <div class="project-card-header">
          <span class="project-tag">${n.categoryLabel}</span>
          <span class="project-date">${n.date}</span>
        </div>
        <h3 class="project-title">${n.title}</h3>
        <p class="project-desc">${n.summary}</p>
        <div class="project-metrics">
          ${n.metrics.map(i=>`
            <div class="metric-item">
              <span class="metric-val">${i.val}</span>
              <span class="metric-label">${i.label}</span>
            </div>
          `).join("")}
        </div>
        <div class="tech-stack-pills" style="margin-bottom: 1rem;">
          ${n.tech.slice(0,4).map(i=>`<span class="tech-pill">${i}</span>`).join("")}
        </div>
        <div class="project-footer">
          <button class="btn-details" data-id="${n.id}">
            View Details 
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    `).join(""),document.querySelectorAll(".btn-details").forEach(n=>{n.addEventListener("click",i=>{const l=i.currentTarget.getAttribute("data-id");m(l)})})}function m(d){const c=v.find(n=>n.id===d);c&&(r.innerHTML=`
      <div class="project-tag" style="margin-bottom: 0.5rem;">${c.categoryLabel} • ${c.date}</div>
      <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 1rem; color: var(--text-main);">${c.title}</h2>
      <div class="tech-stack-pills" style="margin-bottom: 1.5rem;">
        ${c.tech.map(n=>`<span class="tech-pill" style="border-color: var(--accent-cyan); color: var(--accent-cyan);">${n}</span>`).join("")}
      </div>
      <div>${c.detailsHtml}</div>
    `,o.classList.add("active"))}function g(){o.classList.remove("active")}e.forEach(d=>{d.addEventListener("click",()=>{e.forEach(c=>c.classList.remove("active")),d.classList.add("active"),a(d.getAttribute("data-filter"))})}),t&&t.addEventListener("click",g),o&&o.addEventListener("click",d=>{d.target===o&&g()}),a("all")}function A(){const s=document.getElementById("typing-text"),e=["AI & Software Engineer","Data Scientist & ML Developer","Speech AI & ASR Researcher","Full-Stack Python Engineer"];let o=0,r=0,t=!1;function a(){if(!s)return;const n=e[o];t?(s.textContent=n.substring(0,r-1),r--):(s.textContent=n.substring(0,r+1),r++);let i=t?40:80;!t&&r===n.length?(i=2200,t=!0):t&&r===0&&(t=!1,o=(o+1)%e.length,i=400),setTimeout(a,i)}a();const m=document.getElementById("scroll-progress");window.addEventListener("scroll",()=>{if(!m)return;const n=document.documentElement.scrollHeight-window.innerHeight,i=window.scrollY/n*100;m.style.width=`${i}%`});const g=document.querySelectorAll(".animate-on-scroll, .skill-bar-fill"),d=new IntersectionObserver(n=>{n.forEach(i=>{if(i.isIntersecting)if(i.target.classList.contains("skill-bar-fill")){const l=i.target.getAttribute("data-level");i.target.style.width=`${l}%`}else i.target.classList.add("visible")})},{threshold:.15});g.forEach(n=>d.observe(n)),setInterval(()=>{document.querySelectorAll(".animate-on-scroll:not(.visible), .skill-bar-fill").forEach(n=>{d.observe(n)})},1e3);const c=document.getElementById("contact-form");c&&c.addEventListener("submit",n=>{n.preventDefault(),L("Message sent successfully! Panduranga Reddy will respond shortly."),c.reset()})}function L(s){let e=document.querySelector(".toast-container");e||(e=document.createElement("div"),e.className="toast-container",document.body.appendChild(e));const o=document.createElement("div");o.className="toast",o.innerHTML=`
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00e676" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    <span>${s}</span>
  `,e.appendChild(o),setTimeout(()=>{o.style.opacity="0",o.style.transition="opacity 0.5s ease",setTimeout(()=>o.remove(),500)},4e3)}document.addEventListener("DOMContentLoaded",()=>{k(),w(),E(),A();const s=document.getElementById("mobile-menu-btn"),e=document.getElementById("nav-links");s&&e&&(s.addEventListener("click",()=>{e.classList.toggle("active")}),document.querySelectorAll("#nav-links a").forEach(o=>{o.addEventListener("click",()=>{e.classList.remove("active")})}))});
