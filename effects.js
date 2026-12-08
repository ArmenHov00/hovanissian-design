const canvas = document.querySelector('#lines');
const ctx = canvas.getContext('2d');
let particleColor = '#ffffff';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = { x: -1000, y: -1000, active: false };
let width = 0, height = 0, lastFrame = 0, frame;
const nodes = Array.from({ length: 88 }, (_, index) => ({
  x: Math.random(), y: Math.random(),
  offsetX: 0, offsetY: 0,
  drift: .025 + Math.random() * .11,
  sway: (Math.random() - .5) * .035,
  radius: .85 + Math.random() * 1.4,
  hub: index % 13 === 0,
  phase: Math.random() * Math.PI * 2
}));

function resizeCanvas() {
  width = innerWidth;
  height = innerHeight;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function syncParticleColor() {
  particleColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--particle-ink').trim() || '#ffffff';
}
new MutationObserver(syncParticleColor).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['class']
});
syncParticleColor();

function draw(time) {
  const dt = Math.min((time - lastFrame) / 1000 || 0, .04);
  lastFrame = time;
  ctx.clearRect(0, 0, width, height);
  const ease = 1 - Math.exp(-7 * dt);
  const pts = nodes.map(n => {
    n.y -= n.drift * dt;
    n.x += n.sway * dt;
    n.phase += dt * .8;
    if (n.y < -.03) { n.y = 1.03; n.x = Math.random(); }
    if (n.x < -.03) n.x = 1.03;
    if (n.x > 1.03) n.x = -.03;
    const x = n.x * width, y = n.y * height;
    const dx = x - pointer.x, dy = y - pointer.y;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const force = pointer.active ? Math.max(0, 1 - distance / 210) * 78 : 0;
    n.offsetX += ((dx - dy * .65) / distance * force - n.offsetX) * ease;
    n.offsetY += ((dy + dx * .65) / distance * force - n.offsetY) * ease;
    return { x: x + n.offsetX, y: y + n.offsetY, r: n.radius, hub: n.hub, pulse: .5 + Math.sin(n.phase) * .15 };
  });

  // Give a few particles a ring and stronger links to nearby points.
  ctx.strokeStyle = ctx.fillStyle = ctx.shadowColor = particleColor;
  ctx.shadowBlur = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    for (let j = i + 1; j < pts.length; j++) {
      const b = pts[j];
      const hub = a.hub || b.hub;
      const range = hub ? 150 : 105;
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance >= range) continue;
      const nearPointer = pointer.active ? Math.max(0, 1 - Math.hypot(
        (a.x + b.x) / 2 - pointer.x, (a.y + b.y) / 2 - pointer.y
      ) / 250) : 0;
      ctx.globalAlpha = (1 - distance / range) * (hub ? .43 : .17) + nearPointer * .34;
      ctx.lineWidth = hub ? 1.05 : .7;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }

  for (const p of pts) {
    const distance = pointer.active ? Math.hypot(p.x - pointer.x, p.y - pointer.y) : Infinity;
    const glow = Math.max(0, 1 - distance / 285);
    const radius = p.r + glow * 2.1 + (p.hub ? .8 : 0);
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    ctx.globalAlpha = Math.min(1, (p.hub ? .62 : .31) + p.pulse * .20 + glow * .40);
    ctx.shadowBlur = (p.hub ? 6 : 0) + glow * 8;
    ctx.fill();
    if (p.hub) {
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius + 2.7, 0, Math.PI * 2);
      ctx.globalAlpha = .30 + glow * .25;
      ctx.lineWidth = .85;
      ctx.stroke();
    }
  }
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
  frame = requestAnimationFrame(draw);
}

function start() {
  cancelAnimationFrame(frame);
  if (!reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(draw);
}
addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') return;
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  pointer.active = true;
  const card = event.target.closest('.branch');
  if (card) {
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
  }
});
document.addEventListener('pointerleave', () => { pointer.active = false; });
document.addEventListener('visibilitychange', start);
reducedMotion.addEventListener('change', start);
addEventListener('resize', resizeCanvas);
resizeCanvas();
start();

// Stagger the paths so the outlines cross, then settle into the original mark.
function playCardAnimation(card) {
  if (!card || reducedMotion.matches) return Promise.resolve();
  const lines = [...card.querySelectorAll('.art g > *')];
  const animations = lines.map((line, i) => {
    line.getAnimations().forEach(animation => animation.cancel());
    const direction = i % 2 ? 1 : -1;
    return line.animate([
      { rotate: '0deg', scale: 1 },
      { rotate: `${direction * (30 + i * 2)}deg`, scale: .72 + (i % 5) * .12, offset: .48 },
      { rotate: '0deg', scale: 1 }
    ], { duration: 900, delay: i * 14, easing: 'ease-in-out' });
  });
  const cardMotion = card.animate([
    { borderColor: 'var(--line)', boxShadow: '0 0 0 transparent', transform: 'scale(1)' },
    { borderColor: 'var(--color, var(--accent))', boxShadow: '0 0 34px color-mix(in srgb, var(--color, var(--accent)) 24%, transparent)', transform: 'scale(1.012)', offset: .35 },
    { borderColor: 'var(--line)', boxShadow: '0 0 0 transparent', transform: 'scale(1)' }
  ], { duration: 900, easing: 'ease-in-out' });
  return Promise.all([...animations, cardMotion].map(animation => animation.finished.catch(() => {})));
}
window.playPortfolioCardAnimation = playCardAnimation;

document.addEventListener('pointerover', event => {
  const card = event.target.closest('.branch:is(.gaming,.industrial,.visual), body[data-category]:not([data-category=""]) .branch:has(>.art)');
  if (!card || card.contains(event.relatedTarget) || reducedMotion.matches || event.pointerType === 'touch') return;
  playCardAnimation(card);
});

const touchNavigation = matchMedia('(hover: none), (pointer: coarse)');
document.addEventListener('click', event => {
  const card = event.target.closest('a.branch[href^="#"]');
  if (!card || (!touchNavigation.matches && navigator.maxTouchPoints < 1) || reducedMotion.matches) return;
  if (card.dataset.animating === 'true') {
    event.preventDefault();
    return;
  }
  event.preventDefault();
  card.dataset.animating = 'true';
  playCardAnimation(card).finally(() => { window.location.href = card.href; });
}, true);
