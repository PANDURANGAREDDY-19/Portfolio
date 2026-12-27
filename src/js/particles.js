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
  const surfaces = [navbar, ...navbar.querySelectorAll('a, button')].map(element => ({
    element, rect: null, banks: [], cooldown: 0, hovered: false, focused: false
  }));
  const homeSurface = surfaces.find(surface => surface.element === home);
  let enabled = true, frame, last = 0, width, height, flakes = [], debris = [];
  let lastMeasure = 0;
  try { enabled = localStorage.getItem('winter-snow') !== 'off'; } catch {}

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
  function scatter(surface, i, removed, velocity) {
    if (removed < .12 || !surface.rect) return;
    const rect = surface.rect;
    const x = rect.left + i * rect.width / (surface.banks.length - 1);
    // Small powder grains slow down faster than the heavier clumps.
    for (let j = 0; j < Math.min(4, Math.ceil(removed)); j++) {
      const powder = Math.random() < .65;
      debris.push({ x, y: rect.top - surface.banks[i] - Math.random() * removed,
        vx: velocity * (.2 + Math.random() * .35) + (Math.random() - .5) * 22,
        vy: -8 - Math.random() * (15 + Math.abs(velocity) * .07),
        r: powder ? .5 + Math.random() : 1.1 + Math.random() * 1.7,
        gravity: powder ? 110 : 340, drag: powder ? 2.8 : .7,
        life: 1 + Math.random() * .9, angle: Math.random() * Math.PI,
        spin: (Math.random() - .5) * 5 });
    }
    debris = debris.slice(-700);
  }
  function clearBanks(targets = surfaces) {
    if (!enabled || motion.matches) return;
    measure();
    for (const surface of targets) {
      surface.banks.forEach((depth, i) => { scatter(surface, i, depth, (Math.random() - .5) * 60); });
      surface.banks.fill(0);
      surface.cooldown = 2;
    }
  }
  function draw(time) {
    const dt = Math.min((time - (last || time)) / 1000, .05);
    last = time;
    if (time - lastMeasure > 250) { measure(); lastMeasure = time; }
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
      surface.cooldown = Math.max(0, surface.cooldown - dt);
      const rect = surface.rect;
      if (!rect) continue;
      if (!surface.cooldown && !surface.hovered && !surface.focused && !homeSurface.hovered && !homeSurface.focused) {
        surface.banks = surface.banks.map((depth, i) => Math.min(8 + 1.3 * Math.sin(i * .33) + .6 * Math.sin(i * .91), depth + dt * (.55 + .1 * Math.sin(i * .3))));
      }
      if (!surface.banks.some(depth => depth > .15)) continue;
      // A scalloped bank stays above the controls, leaving labels and hit targets clear.
      snow.beginPath();
      snow.moveTo(rect.left + 3, rect.top + 1);
      for (let i = 0; i < surface.banks.length; i++) {
        const x = 3 + i * (rect.width - 6) / (surface.banks.length - 1);
        const edge = Math.min(1, x / 12, (rect.width - x) / 12);
        const wave = .9 + .1 * Math.sin(x * .17);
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
      snow.ellipse(0, 0, chunk.r, chunk.r * .7, 0, 0, Math.PI * 2);
      snow.fill();
      snow.restore();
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
  for (const surface of surfaces) {
    if (surface.element === navbar) continue;
    const clear = () => clearBanks(surface.element === home ? surfaces : [surface]);
    surface.element.addEventListener('pointerenter', () => { surface.hovered = true; clear(); });
    surface.element.addEventListener('pointerleave', () => { surface.hovered = false; });
    surface.element.addEventListener('focus', () => { surface.focused = true; if (surface.element.matches(':focus-visible')) clear(); });
    surface.element.addEventListener('blur', () => { surface.focused = false; });
    surface.element.addEventListener('click', clear);
  }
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
