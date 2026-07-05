/* =============================================
   PLANET DAWAH — script.js
   Earth Horizon Space Scene + Interactions
   ============================================= */

(function () {
  'use strict';

  /* ─── CURSOR ─────────────────────────────── */
  const cur = document.getElementById('cursor');
  const curR = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function animCursor() {
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    if (cur) { cur.style.left = mx + 'px'; cur.style.top = my + 'px'; }
    if (curR) { curR.style.left = rx + 'px'; curR.style.top = ry + 'px'; }
    requestAnimationFrame(animCursor);
  })();

  /* ─── MOBILE MENU ────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  }
  window.closeMenu = function () {
    if (mobileMenu) mobileMenu.classList.remove('open');
  };

  /* ─── NAVBAR SCROLL SHADOW ───────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  /* ─── MAIN BACKGROUND CANVAS ─────────────── */
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  /* Stars — drift slowly upward (ISS perspective) */
  const STARS = Array.from({ length: 340 }, () => ({
    x: Math.random(), y: Math.random(),
    r: Math.random() * 1.3 + 0.2,
    tw: Math.random() * Math.PI * 2,
    twsp: Math.random() * 0.007 + 0.003,
    dx: (Math.random() - 0.5) * 0.00003,
    dy: -(Math.random() * 0.00007 + 0.00002)
  }));

  /* Nebula colour wisps */
  const WISPS = Array.from({ length: 7 }, () => ({
    x: Math.random(), y: Math.random() * 0.55,
    r: Math.random() * 200 + 90,
    hue: Math.random() < 0.5 ? 140 : 190,
    sat: Math.random() * 20 + 55,
    alpha: Math.random() * 0.035 + 0.01,
    dx: (Math.random() - 0.5) * 0.00006
  }));

  /* Shooting stars */
  const SHOOTS = [];
  setInterval(() => {
    SHOOTS.push({
      x: Math.random() * 0.85 + 0.05,
      y: Math.random() * 0.35,
      len: Math.random() * 0.09 + 0.04,
      spd: Math.random() * 0.005 + 0.003,
      alpha: 1,
      ang: Math.PI / 4 + (Math.random() - 0.5) * 0.35
    });
  }, 3000 + Math.random() * 1500);

  /* ISS-style orbiting satellite */
  let satAng = 0;

  function drawBackground() {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0,    '#010805');
    bg.addColorStop(0.38, '#020e07');
    bg.addColorStop(0.65, '#03150a');
    bg.addColorStop(0.82, '#051e0e');
    bg.addColorStop(0.92, '#082c14');
    bg.addColorStop(1,    '#103d1c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
  }

  function drawNebula() {
    WISPS.forEach(w => {
      w.x += w.dx;
      if (w.x < -0.3) w.x = 1.2;
      if (w.x > 1.2)  w.x = -0.3;
      const g = ctx.createRadialGradient(w.x * W, w.y * H, 0, w.x * W, w.y * H, w.r);
      g.addColorStop(0, `hsla(${w.hue},${w.sat}%,38%,${w.alpha})`);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    });
  }

  function drawStars() {
    STARS.forEach(s => {
      s.tw += s.twsp;
      s.x  += s.dx;
      s.y  += s.dy;
      if (s.y < -0.02) s.y = 1.02;
      if (s.x < -0.02) s.x = 1.02;
      if (s.x >  1.02) s.x = -0.02;
      if (s.y > 0.88) return;
      const fade  = s.y > 0.76 ? Math.max(0, 1 - (s.y - 0.76) / 0.12) : 1;
      const alpha = (0.4 + Math.sin(s.tw) * 0.45) * fade;
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(210,245,220,${alpha})`;
      ctx.fill();
    });
  }

  function drawShoots() {
    for (let i = SHOOTS.length - 1; i >= 0; i--) {
      const s = SHOOTS[i];
      s.x     += Math.cos(s.ang) * s.spd;
      s.y     += Math.sin(s.ang) * s.spd;
      s.alpha -= 0.016;
      if (s.alpha <= 0) { SHOOTS.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = s.alpha;
      const tx = s.x * W, ty = s.y * H;
      const ex = tx - Math.cos(s.ang) * s.len * W;
      const ey = ty - Math.sin(s.ang) * s.len * W;
      const lg = ctx.createLinearGradient(ex, ey, tx, ty);
      lg.addColorStop(0, 'transparent');
      lg.addColorStop(1, 'rgba(180,255,200,0.9)');
      ctx.strokeStyle = lg;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.restore();
    }
  }

  function drawEarthHorizon() {
    const t   = Date.now() * 0.0001;
    const eCY = H * 1.3;
    const eR  = H * 1.15;

    /* Outer atmosphere corona */
    const corona = ctx.createRadialGradient(W / 2, eCY, eR * 0.86, W / 2, eCY, eR * 1.16);
    corona.addColorStop(0,    'rgba(46,204,113,0)');
    corona.addColorStop(0.45, 'rgba(46,180,100,0.07)');
    corona.addColorStop(0.70, 'rgba(80,220,130,0.15)');
    corona.addColorStop(0.85, 'rgba(120,240,160,0.22)');
    corona.addColorStop(0.93, 'rgba(160,255,190,0.14)');
    corona.addColorStop(1,    'rgba(0,0,0,0)');
    ctx.beginPath(); ctx.arc(W / 2, eCY, eR * 1.16, 0, Math.PI * 2);
    ctx.fillStyle = corona; ctx.fill();

    /* Thin electric atmosphere band (iconic ISS rim) */
    const atmBand = ctx.createRadialGradient(W / 2, eCY, eR * 0.96, W / 2, eCY, eR * 1.04);
    atmBand.addColorStop(0,   'rgba(80,220,130,0)');
    atmBand.addColorStop(0.3, 'rgba(100,230,140,0.3)');
    atmBand.addColorStop(0.6, 'rgba(140,255,170,0.55)');
    atmBand.addColorStop(0.8, 'rgba(80,210,120,0.3)');
    atmBand.addColorStop(1,   'rgba(0,0,0,0)');
    ctx.beginPath(); ctx.arc(W / 2, eCY, eR * 1.04, 0, Math.PI * 2);
    ctx.fillStyle = atmBand; ctx.fill();

    /* Sunrise / golden warmth on the right */
    const sunrise = ctx.createRadialGradient(W * 0.8, eCY, eR * 0.9, W * 0.75, eCY, eR * 1.1);
    sunrise.addColorStop(0,   'rgba(0,0,0,0)');
    sunrise.addColorStop(0.5, 'rgba(245,200,66,0.06)');
    sunrise.addColorStop(0.8, 'rgba(255,150,30,0.16)');
    sunrise.addColorStop(1,   'rgba(0,0,0,0)');
    ctx.beginPath(); ctx.arc(W / 2, eCY, eR * 1.1, 0, Math.PI * 2);
    ctx.fillStyle = sunrise; ctx.fill();

    /* Earth body — lush living green */
    const earth = ctx.createRadialGradient(W / 2 - eR * 0.18, eCY - eR * 0.14, eR * 0.04, W / 2, eCY, eR);
    earth.addColorStop(0,    '#2ecc71');
    earth.addColorStop(0.12, '#27ae60');
    earth.addColorStop(0.28, '#1a7a45');
    earth.addColorStop(0.48, '#0f5430');
    earth.addColorStop(0.68, '#083d22');
    earth.addColorStop(0.86, '#042814');
    earth.addColorStop(1,    '#01100a');
    ctx.beginPath(); ctx.arc(W / 2, eCY, eR, 0, Math.PI * 2);
    ctx.fillStyle = earth; ctx.fill();

    /* Ocean patches */
    ctx.save();
    ctx.beginPath(); ctx.arc(W / 2, eCY, eR, 0, Math.PI * 2); ctx.clip();
    [[0.38, 0.55, 0.22, 0.12], [0.60, 0.48, 0.18, 0.09], [0.25, 0.62, 0.14, 0.08], [0.70, 0.38, 0.16, 0.07]].forEach(([fx, fy, fw, fh], i) => {
      const ox = W / 2 + (fx - 0.5) * eR * 1.6;
      const oy = eCY + (fy - 0.5) * eR * 0.5;
      const rw = eR * fw, rh = eR * fh;
      const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, rw);
      g.addColorStop(0, 'rgba(30,110,200,0.28)');
      g.addColorStop(0.6, 'rgba(20,80,160,0.14)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(ox + Math.cos(t + i) * eR * 0.02, oy, rw, rh, t * 0.05 + i, 0, Math.PI * 2);
      ctx.fill();
    });

    /* Animated cloud wisps */
    [[0.42, 0.34], [0.62, 0.45], [0.28, 0.52], [0.55, 0.28], [0.72, 0.55]].forEach(([fx, fy], i) => {
      const cx = W / 2 + (fx - 0.5) * eR * 1.4;
      const cy = eCY + (fy - 0.5) * eR * 0.45;
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, eR * 0.13);
      cg.addColorStop(0, 'rgba(220,250,235,0.09)');
      cg.addColorStop(1, 'transparent');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(
        cx + Math.cos(t * (0.8 + i * 0.1) + i) * eR * 0.03,
        cy + Math.sin(t * 0.6 + i) * eR * 0.02,
        eR * 0.13, eR * 0.04,
        t * 0.08 + i * 0.5, 0, Math.PI * 2
      );
      ctx.fill();
    });
    ctx.restore();

    /* Atmospheric rim glow (multi-layer) */
    const rim = ctx.createRadialGradient(W / 2, eCY, eR * 0.88, W / 2, eCY, eR * 1.02);
    rim.addColorStop(0,    'rgba(0,0,0,0)');
    rim.addColorStop(0.40, 'rgba(60,200,110,0.12)');
    rim.addColorStop(0.70, 'rgba(80,220,130,0.32)');
    rim.addColorStop(0.88, 'rgba(120,250,160,0.45)');
    rim.addColorStop(1,    'rgba(200,255,220,0)');
    ctx.beginPath(); ctx.arc(W / 2, eCY, eR * 1.02, 0, Math.PI * 2);
    ctx.fillStyle = rim; ctx.fill();

    /* Sunlit highlight on surface */
    const sunHl = ctx.createRadialGradient(W / 2 - eR * 0.2, eCY - eR * 0.18, 0, W / 2 - eR * 0.1, eCY - eR * 0.1, eR * 0.7);
    sunHl.addColorStop(0, 'rgba(255,255,230,0.07)');
    sunHl.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.beginPath(); ctx.arc(W / 2, eCY, eR, 0, Math.PI * 2);
    ctx.fillStyle = sunHl; ctx.fill();

    /* Fade at very bottom */
    const btmFade = ctx.createLinearGradient(0, 0, 0, H);
    btmFade.addColorStop(0,    'rgba(1,8,4,0)');
    btmFade.addColorStop(0.70, 'rgba(1,8,4,0)');
    btmFade.addColorStop(0.90, 'rgba(1,8,4,0.25)');
    btmFade.addColorStop(1,    'rgba(1,8,4,0.7)');
    ctx.fillStyle = btmFade;
    ctx.fillRect(0, 0, W, H);
  }

  function drawSatellite() {
    satAng += 0.0038;
    const eCY = H * 1.3, eR = H * 1.15;
    const sOrb = eR * 1.055;
    const sx = W / 2 + Math.cos(satAng) * sOrb * 0.88;
    const sy = eCY + Math.sin(satAng) * sOrb * 0.26;
    if (sy >= H * 0.98) return;

    ctx.save();
    ctx.globalAlpha = 0.8;

    /* Trail */
    const tg = ctx.createLinearGradient(sx - Math.cos(satAng) * 28, sy - Math.sin(satAng) * 10, sx, sy);
    tg.addColorStop(0, 'transparent');
    tg.addColorStop(1, 'rgba(180,255,210,0.45)');
    ctx.strokeStyle = tg; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sx - Math.cos(satAng) * 28, sy - Math.sin(satAng) * 10);
    ctx.lineTo(sx, sy); ctx.stroke();

    /* Body */
    ctx.fillStyle = 'rgba(220,240,225,0.9)';
    ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2); ctx.fill();

    /* Solar panels */
    ctx.strokeStyle = 'rgba(245,200,66,0.7)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(sx - 8, sy); ctx.lineTo(sx + 8, sy); ctx.stroke();
    ctx.fillStyle = 'rgba(245,200,66,0.45)';
    ctx.fillRect(sx - 8, sy - 1.5, 3.5, 3);
    ctx.fillRect(sx + 4.5, sy - 1.5, 3.5, 3);

    ctx.restore();
  }

  function animateMain() {
    ctx.clearRect(0, 0, W, H);
    drawBackground();
    drawNebula();
    drawStars();
    drawShoots();
    drawEarthHorizon();
    drawSatellite();
    requestAnimationFrame(animateMain);
  }
  animateMain();

  /* ─── MINI EARTH (About section) ─────────── */
  const mc   = document.getElementById('earth-mini');
  if (mc) {
    const mctx = mc.getContext('2d');
    let mang = 0;
    (function animEarth() {
      mctx.clearRect(0, 0, 300, 300);
      const cx = 150, cy = 150, r = 118;

      /* Glow */
      const glow = mctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.45);
      glow.addColorStop(0,   'rgba(46,204,113,0.1)');
      glow.addColorStop(0.5, 'rgba(46,204,113,0.05)');
      glow.addColorStop(1,   'transparent');
      mctx.beginPath(); mctx.arc(cx, cy, r * 1.45, 0, Math.PI * 2);
      mctx.fillStyle = glow; mctx.fill();

      /* Body */
      const eg = mctx.createRadialGradient(cx - 30, cy - 30, 8, cx, cy, r);
      eg.addColorStop(0,    '#2ecc71');
      eg.addColorStop(0.20, '#27ae60');
      eg.addColorStop(0.45, '#1a7a45');
      eg.addColorStop(0.70, '#0d4a28');
      eg.addColorStop(1,    '#041a0e');
      mctx.beginPath(); mctx.arc(cx, cy, r, 0, Math.PI * 2);
      mctx.fillStyle = eg; mctx.fill();

      /* Ocean + clouds */
      mctx.save(); mctx.beginPath(); mctx.arc(cx, cy, r, 0, Math.PI * 2); mctx.clip();
      [[cx - 18, cy - 8, 42, 22, mang * 0.08], [cx + 28, cy + 22, 36, 18, -0.05], [cx - 38, cy + 30, 28, 16, 0.06]].forEach(([ox, oy, ow, oh, a]) => {
        const g = mctx.createRadialGradient(ox, oy, 0, ox, oy, ow);
        g.addColorStop(0, 'rgba(30,100,200,0.3)'); g.addColorStop(1, 'transparent');
        mctx.fillStyle = g;
        mctx.beginPath(); mctx.ellipse(ox, oy, ow, oh, a, 0, Math.PI * 2); mctx.fill();
      });
      [[cx - 8, cy - 42, 46, 9], [cx + 18, cy + 12, 34, 7], [cx - 32, cy + 36, 28, 7]].forEach(([ox, oy, ow, oh]) => {
        mctx.fillStyle = 'rgba(220,250,235,0.1)';
        mctx.beginPath(); mctx.ellipse(ox + Math.cos(mang) * 4, oy, ow, oh, 0, 0, Math.PI * 2); mctx.fill();
      });
      mctx.restore();

      /* Atmospheric rim */
      const rim = mctx.createRadialGradient(cx, cy, r * 0.9, cx, cy, r * 1.08);
      rim.addColorStop(0,   'rgba(0,0,0,0)');
      rim.addColorStop(0.5, 'rgba(80,210,130,0.22)');
      rim.addColorStop(0.8, 'rgba(140,255,170,0.38)');
      rim.addColorStop(1,   'rgba(0,0,0,0)');
      mctx.beginPath(); mctx.arc(cx, cy, r * 1.08, 0, Math.PI * 2);
      mctx.fillStyle = rim; mctx.fill();

      /* Highlight */
      const hl = mctx.createRadialGradient(cx - 34, cy - 34, 0, cx - 28, cy - 28, r * 0.58);
      hl.addColorStop(0, 'rgba(255,255,255,0.12)'); hl.addColorStop(1, 'rgba(0,0,0,0)');
      mctx.beginPath(); mctx.arc(cx, cy, r, 0, Math.PI * 2);
      mctx.fillStyle = hl; mctx.fill();

      mang += 0.004;
      requestAnimationFrame(animEarth);
    })();
  }

  /* ─── COUNT UP STATS ─────────────────────── */
  function countUp(el, target, dur) {
    dur = dur || 2000;
    const start  = performance.now();
    const suffix = target >= 1e6 ? 'M+' : target >= 1000 ? 'K+' : '+';
    const disp   = target >= 1e6 ? target / 1e6 : target >= 1000 ? target / 1000 : target;
    function step(ts) {
      const p = Math.min((ts - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = (disp * e).toFixed(0) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = disp + suffix;
    }
    requestAnimationFrame(step);
  }

  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const c = e.target.dataset.count;
        if (c) countUp(e.target, +c);
        cio.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

  /* ─── SCROLL REVEAL ──────────────────────── */
  const robs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => robs.observe(el));

})();
