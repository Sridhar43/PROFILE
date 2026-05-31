

/* ── CUSTOM CURSOR ── */
const outer = document.getElementById('cursor-outer');
const inner = document.getElementById('cursor-inner');
const trail = document.getElementById('cursor-trail');
let mx = 0, my = 0, ox = 0, oy = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  inner.style.transform = `translate(${mx - 4}px,${my - 4}px)`;
});

function animCursor() {
  ox += (mx - ox) * 0.18; oy += (my - oy) * 0.18;
  tx += (mx - tx) * 0.08; ty += (my - ty) * 0.08;
  outer.style.transform = `translate(${ox - 18}px,${oy - 18}px)`;
  trail.style.transform = `translate(${tx - 30}px,${ty - 30}px)`;
  requestAnimationFrame(animCursor);
}
animCursor();

document.querySelectorAll('a,button,.project-card,.stat-card,.contact-card,.skill-tag,.btn-primary,.btn-secondary,.feature-pill').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

/* ── CURSOR CLICK RIPPLE ── */
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes rippleOut{0%{transform:scale(0);opacity:1}100%{transform:scale(4);opacity:0}}`;
document.head.appendChild(rippleStyle);

document.addEventListener('click', e => {
  const ripple = document.createElement('div');
  ripple.style.cssText = `position:fixed;left:${e.clientX - 20}px;top:${e.clientY - 20}px;width:40px;height:40px;border-radius:50%;border:2px solid var(--accent);pointer-events:none;z-index:9997;animation:rippleOut 0.6s forwards;`;
  document.body.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

/* ── FLOATING PARTICLES ── */
(function () {
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (6 + Math.random() * 12) + 's';
    p.style.animationDelay = (-Math.random() * 18) + 's';
    p.style.setProperty('--n', Math.random() * 6.28 + 'rad');
    p.style.opacity = 0.2 + Math.random() * 0.5;
    p.style.width = p.style.height = (1 + Math.random() * 2) + 'px';
    if (Math.random() > 0.5) p.style.background = 'var(--accent2)';
    document.body.appendChild(p);
  }
})();

/* ── CANVAS — NEBULA + GRID + STARS ── */
(function () {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * 1920,
    y: Math.random() * 1080,
    r: 0.3 + Math.random() * 1.2,
    a: Math.random(),
    s: 0.003 + Math.random() * 0.005
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);

    /* nebula glow blobs */
    const g1 = ctx.createRadialGradient(W * 0.2, H * 0.3, 0, W * 0.2, H * 0.3, W * 0.5);
    g1.addColorStop(0, 'rgba(0,245,212,0.04)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(W * 0.8, H * 0.7, 0, W * 0.8, H * 0.7, W * 0.4);
    g2.addColorStop(0, 'rgba(123,47,247,0.05)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);

    /* grid */
    ctx.strokeStyle = 'rgba(0,245,212,0.03)';
    ctx.lineWidth = 1;
    const gs = 80;
    for (let x = 0; x < W; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    /* twinkling stars */
    stars.forEach(s => {
      s.a += s.s;
      if (s.a > 1 || s.a < 0) s.s = -s.s;
      ctx.save();
      ctx.globalAlpha = s.a * 0.7;
      ctx.fillStyle = 'rgba(200,230,255,0.9)';
      ctx.beginPath();
      ctx.arc(s.x % W, s.y % H, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── TYPING EFFECT ── */
(function () {
  const texts = ['MERN Stack Developer', 'Full Stack Engineer', 'EdTech Builder', 'React Specialist', 'API Architect'];
  let ti = 0, ci = 0, del = false;
  const el = document.getElementById('typed');

  function type() {
    const txt = texts[ti];
    if (!del) {
      el.textContent = txt.slice(0, ++ci);
      if (ci === txt.length) { del = true; setTimeout(type, 1800); return; }
    } else {
      el.textContent = txt.slice(0, --ci);
      if (ci === 0) { del = false; ti = (ti + 1) % texts.length; }
    }
    setTimeout(type, del ? 50 : 90);
  }
  type();
})();

/* ── SCROLL REVEAL ── */
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 80);
  });
}, { threshold: 0.12 });
reveals.forEach(r => revealObs.observe(r));

/* ── SKILL BAR ANIMATION ── */
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-bar-fill').forEach(b => {
        b.style.width = b.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-category').forEach(c => barObs.observe(c));

/* ── COUNT-UP STATS ── */
const statObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-count]').forEach(el => {
        const target = +el.dataset.count;
        let cur = 0;
        const step = () => {
          cur = Math.min(cur + 1, target);
          el.textContent = cur + '+';
          if (cur < target) setTimeout(step, 80);
        };
        step();
      });
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('#about').forEach(s => statObs.observe(s));

/* ── NAV ACTIVE HIGHLIGHT ── */
window.addEventListener('scroll', () => {
  const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (!link) return;
    if (rect.top <= 100 && rect.bottom >= 100) {
      link.style.color = 'var(--accent)';
      link.style.textShadow = 'var(--glow)';
    } else {
      link.style.color = '';
      link.style.textShadow = '';
    }
  });
});
