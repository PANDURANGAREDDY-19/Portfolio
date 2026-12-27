// Snowfall and navigation snowbanks share one clock; no animation runs while paused.
export function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const button = document.getElementById('snow-toggle');
  const navbar = document.querySelector('.navbar');
  const home = document.querySelector('.nav-brand');
  const ctx = canvas?.getContext('2d');
  if (!ctx || !button || !navbar || !home) return;

  const overlay = document.createElement('canvas');
  overlay.className = 'navigation-snow';
  overlay.setAttribute('aria-hidden', 'true');
  document.body.appendChild(overlay);
  const snow = overlay.getContext('2d');
  if (!snow) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const surfaces = [navbar, ...navbar.querySelectorAll('a, button')].map(element => ({ element, rect: null, depth: 0 }));
  let enabled = true, frame, last = 0, width, height, flakes = [], debris = [];
  let lastMeasure = 0, cooldown = 0, hoveringHome = false;
  try { enabled = localStorage.getItem('winter-snow') !== 'off'; } catch {}

  function measure() {
    for (const surface of surfaces) {
      const rect = surface.element.getBoundingClientRect();
      surface.rect = rect.width && rect.height ? rect : null;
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
      x: Math.random() * width, y: Math.random() * height,
      r: .8 + Math.random() * 2.5, speed: 25 + Math.random() * 48,
      phase: Math.random() * Math.PI * 2, alpha: .25 + Math.random() * .55
    }));
    measure();
  }
  function circle(context, x, y, radius) {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }
  function clearBanks() {
    if (!enabled || motion.matches) return;
    measure();
    for (const surface of surfaces) {
      const rect = surface.rect;
      if (rect && surface.depth > .4) {
        const count = Math.min(100, Math.ceil(rect.width / 7));
        for (let i = 0; i < count; i++) {
          debris.push({ x: rect.left + Math.random() * rect.width,
            y: rect.top - Math.random() * surface.depth,
            vx: (Math.random() - .5) * 100, vy: -25 - Math.random() * 55,
            r: 1.5 + Math.random() * Math.min(surface.depth, 5), life: 1.6 + Math.random() * .6 });
        }
      }
      surface.depth = 0;
    }
    debris = debris.slice(-500);
    cooldown = 2;
  }
  function draw(time) {
    const dt = Math.min((time - (last || time)) / 1000, .05);
    last = time;
    if (time - lastMeasure > 250) { measure(); lastMeasure = time; }
    cooldown = Math.max(0, cooldown - dt);
    ctx.clearRect(0, 0, width, height);
    snow.clearRect(0, 0, width, height);
    const light = document.documentElement.dataset.theme === 'light';
    for (const flake of flakes) {
      flake.y += flake.speed * dt;
      flake.x += Math.sin(time / 2200 + flake.phase) * 16 * dt;
      if (flake.y > height + 5) { flake.y = -5; flake.x = Math.random() * width; }
      if (flake.x < -5) flake.x = width + 5;
      if (flake.x > width + 5) flake.x = -5;
      ctx.fillStyle = light ? `rgba(104,138,145,${flake.alpha})` : `rgba(240,249,255,${flake.alpha})`;
      circle(ctx, flake.x, flake.y, flake.r);
    }
    snow.fillStyle = '#f1f8ff';
    snow.shadowColor = '#6b8c9955';
    snow.shadowBlur = 2;
    for (const surface of surfaces) {
      const rect = surface.rect;
      if (!rect) continue;
      if (!cooldown && !hoveringHome) surface.depth = Math.min(9, surface.depth + dt * .65);
      if (surface.depth < .3) continue;
      // A scalloped bank stays above the controls, leaving labels and hit targets clear.
      snow.beginPath();
      snow.moveTo(rect.left + 3, rect.top + 1);
      for (let x = 3; x <= rect.width - 3; x += 2) {
        const edge = Math.min(1, x / 12, (rect.width - x) / 12);
        const wave = .72 + .18 * Math.sin(x * .17) + .1 * Math.sin(x * .43);
        snow.lineTo(rect.left + x, rect.top - surface.depth * edge * wave);
      }
      snow.lineTo(rect.right - 3, rect.top + 1);
      snow.closePath();
      snow.fill();
    }
    snow.shadowBlur = 0;
    for (const chunk of debris) {
      chunk.life -= dt;
      chunk.vy += 380 * dt;
      chunk.x += chunk.vx * dt;
      chunk.y += chunk.vy * dt;
      snow.globalAlpha = Math.min(1, Math.max(0, chunk.life));
      circle(snow, chunk.x, chunk.y, chunk.r);
    }
    snow.globalAlpha = 1;
    debris = debris.filter(chunk => chunk.life > 0 && chunk.y < height + 10);
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    ctx.clearRect(0, 0, width, height);
    snow.clearRect(0, 0, width, height);
    const active = enabled && !motion.matches;
    button.disabled = motion.matches;
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', motion.matches ? 'Snowfall disabled by reduced-motion preference' : active ? 'Pause snowfall' : 'Enable snowfall');
    button.title = button.getAttribute('aria-label');
    if (active && !document.hidden) frame = requestAnimationFrame(draw);
  }
  home.addEventListener('pointerenter', () => { hoveringHome = true; clearBanks(); });
  home.addEventListener('pointerleave', () => { hoveringHome = false; });
  home.addEventListener('focus', clearBanks);
  home.addEventListener('click', clearBanks);
  button.addEventListener('click', () => {
    enabled = !enabled;
    try { localStorage.setItem('winter-snow', enabled ? 'on' : 'off'); } catch {}
    sync();
  });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  resize();
  sync();
}
