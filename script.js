/* ============================================
   BIRTHDAY WEBSITE — SCRIPT.JS
   Elegant Canvas Animations & Interactions
   ============================================ */

// ─── PAGE TRANSITION ───────────────────────────
let currentPage = 1;

function goToPage(num) {
  const cur = document.getElementById('page' + currentPage);
  const next = document.getElementById('page' + num);
  if (!next || cur === next) return;

  cur.classList.remove('active');
  next.classList.add('active');
  currentPage = num;

  // Trigger page-specific effects
  if (num === 2) launchConfetti();
  if (num === 3) startCountdown();
  if (num === 4) startFireworks();
}

// ─── PAGE 1: ELEGANT FLOATING PARTICLES (STARS/DUST)
(function initParticles() {
  const c = document.getElementById('particleCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  let w, h;

  function resize() {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const count = 100;
  const particles = [];
  
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: Math.random() * -0.5 - 0.1, // Float slightly upwards
      alpha: Math.random() * 0.5 + 0.2,
      pulse: Math.random() * Math.PI * 2,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.015;
      const a = p.alpha + Math.sin(p.pulse) * 0.2;

      // Wrap around bounds
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${a.toFixed(2)})`; // Gold color
      ctx.fill();

      // Soft glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${(a * 0.1).toFixed(2)})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

// ─── PAGE 2: CONFETTI (ELEGANT GOLD & WHITE SPARKS)
function launchConfetti() {
  const c = document.getElementById('confettiCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  let w = c.width = window.innerWidth;
  let h = c.height = window.innerHeight;

  const pieces = [];
  const colors = ['#d4af37', '#f9e596', '#ffffff', '#a3a3a3'];
  const total = 100;

  for (let i = 0; i < total; i++) {
    pieces.push({
      x: w / 2,
      y: h / 2 + 50,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.5) * 14 - 6,
      size: Math.random() * 4 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      rotV: (Math.random() - 0.5) * 5,
      alpha: 1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    let alive = false;

    pieces.forEach(p => {
      if (p.alpha <= 0) return;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15; // Gravity
      p.rot += p.rotV;
      p.alpha -= 0.006;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;

      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    });

    if (alive) requestAnimationFrame(draw);
  }
  draw();
}

// ─── PAGE 3: COUNTDOWN ────────────────────────
let countdownInterval = null;
function startCountdown() {
  if (countdownInterval) return;

  function update() {
    const now = new Date();
    let target = new Date(now.getFullYear(), 3, 23); // April 23
    if (now > target) target.setFullYear(target.getFullYear() + 1);

    // If today is April 23
    if (now.getMonth() === 3 && now.getDate() === 23) {
      document.getElementById('countdown').style.display = 'none';
      document.getElementById('todayMsg').style.display = 'block';
      return;
    }

    const diff = target - now;
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hr = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const min = Math.floor((diff / (1000 * 60)) % 60);
    const sec = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent = String(d).padStart(2, '0');
    document.getElementById('hours').textContent = String(hr).padStart(2, '0');
    document.getElementById('minutes').textContent = String(min).padStart(2, '0');
    document.getElementById('seconds').textContent = String(sec).padStart(2, '0');
  }

  update();
  countdownInterval = setInterval(update, 1000);
}

// ─── PAGE 4: FIREWORKS ─────────────────────────
let fireworksRunning = false;
function startFireworks() {
  if (fireworksRunning) return;
  fireworksRunning = true;

  const c = document.getElementById('fireworksCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  let w = c.width = window.innerWidth;
  let h = c.height = window.innerHeight;

  window.addEventListener('resize', () => {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
  });

  const rockets = [];
  const sparks = [];
  const palette = ['#d4af37', '#f9e596', '#ffffff', '#cfb53b']; // Elegant golds & whites

  function spawnRocket() {
    rockets.push({
      x: Math.random() * w,
      y: h,
      vx: (Math.random() - 0.5) * 2,
      vy: -(Math.random() * 4 + 7),
      targetY: Math.random() * h * 0.4 + h * 0.1,
      color: palette[Math.floor(Math.random() * palette.length)],
      trail: [],
    });
  }

  function explode(r) {
    const count = 50 + Math.floor(Math.random() * 30);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = Math.random() * 4 + 1.5;
      sparks.push({
        x: r.x,
        y: r.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: r.color,
        decay: 0.01 + Math.random() * 0.015,
        size: Math.random() * 2 + 1.5,
      });
    }
  }

  let lastSpawn = 0;
  function draw(time) {
    if (!fireworksRunning) return;
    
    // Smooth trails
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';

    if (time - lastSpawn > 600 + Math.random() * 800) {
      spawnRocket();
      lastSpawn = time;
    }

    // rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.x += r.vx;
      r.y += r.vy;
      r.trail.push({ x: r.x, y: r.y, alpha: 1 });
      if (r.trail.length > 6) r.trail.shift();

      r.trail.forEach((t, idx) => {
        ctx.beginPath();
        ctx.arc(t.x, t.y, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${(idx / r.trail.length) * 0.5})`;
        ctx.fill();
      });

      if (r.y <= r.targetY || r.vy >= 0) {
        explode(r);
        rockets.splice(i, 1);
      }
    }

    // sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.04;
      s.vx *= 0.98;
      s.vy *= 0.98;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.globalAlpha = Math.max(0, s.alpha);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

// ─── CURSOR GLOW TRAIL (GOLD) ─────────────────
(function initCursorTrail() {
  const c = document.getElementById('cursorCanvas');
  if (!c) return;
  if ('ontouchstart' in window) return;

  const ctx = c.getContext('2d');
  let w, h;

  function resize() {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const trail = [];
  const maxTrail = 20;

  document.addEventListener('mousemove', e => {
    trail.push({ x: e.clientX, y: e.clientY, alpha: 1 });
    if (trail.length > maxTrail) trail.shift();
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    trail.forEach((p, i) => {
      p.alpha -= 0.04;
      if (p.alpha <= 0) return;
      const size = (i / maxTrail) * 6 + 2;
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size);
      gradient.addColorStop(0, `rgba(212, 175, 55, ${p.alpha * 0.4})`);
      gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
    });

    while (trail.length && trail[0].alpha <= 0) trail.shift();
    requestAnimationFrame(draw);
  }
  draw();
})();
