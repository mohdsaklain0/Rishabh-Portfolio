(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H;
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Drifting nebula orbs
  const orbs = [
    { x: 0.15, y: 0.25, r: 380, color: '60,100,220', speed: { x: 0.07, y: 0.05 } },
    { x: 0.82, y: 0.65, r: 300, color: '100,40,180', speed: { x: -0.05, y: -0.04 } },
    { x: 0.48, y: 0.88, r: 260, color: '0,140,120', speed: { x: 0.04, y: -0.06 } },
    { x: 0.7, y: 0.1, r: 220, color: '180,60,80', speed: { x: -0.03, y: 0.05 } },
  ].map(o => ({ ...o, px: o.x, py: o.y }));

  // Stars / particles
  const NUM = 130;
  const stars = Array.from({ length: NUM }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00018,
    vy: (Math.random() - 0.5) * 0.00018,
    size: Math.random() * 1.6 + 0.2,
    baseAlpha: Math.random() * 0.55 + 0.08,
    phase: Math.random() * Math.PI * 2,
  }));

  // Occasional shooting star
  let shooters = [];
  function spawnShooter() {
    shooters.push({
      x: Math.random() * 0.6,
      y: Math.random() * 0.4,
      len: Math.random() * 120 + 60,
      speed: Math.random() * 0.003 + 0.002,
      alpha: 1,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
    });
    setTimeout(spawnShooter, Math.random() * 6000 + 4000);
  }
  setTimeout(spawnShooter, 2000);

  const MAX_LINK = 110;

  function drawOrbs() {
    orbs.forEach(o => {
      o.px += o.speed.x;
      o.py += o.speed.y;
      if (o.px < -o.r / W || o.px > 1 + o.r / W) o.speed.x *= -1;
      if (o.py < -o.r / H || o.py > 1 + o.r / H) o.speed.y *= -1;
      const cx = o.px * W, cy = o.py * H;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, o.r);
      g.addColorStop(0, `rgba(${o.color},0.07)`);
      g.addColorStop(0.5, `rgba(${o.color},0.025)`);
      g.addColorStop(1, `rgba(${o.color},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, o.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawLines(pts) {
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = (pts[i].x - pts[j].x) * W;
        const dy = (pts[i].y - pts[j].y) * H;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX_LINK) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x * W, pts[i].y * H);
          ctx.lineTo(pts[j].x * W, pts[j].y * H);
          ctx.strokeStyle = `rgba(100,160,255,${(1 - d / MAX_LINK) * 0.13})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function drawStars(t) {
    stars.forEach(s => {
      s.x += s.vx;
      s.y += s.vy;
      if (s.x < 0) s.x = 1;
      if (s.x > 1) s.x = 0;
      if (s.y < 0) s.y = 1;
      if (s.y > 1) s.y = 0;
      s.phase += 0.012;
      const alpha = s.baseAlpha * (0.65 + 0.35 * Math.sin(s.phase));
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    });
  }

  function drawShooters() {
    shooters = shooters.filter(s => s.alpha > 0.01);
    shooters.forEach(s => {
      const sx = s.x * W, sy = s.y * H;
      const ex = sx + Math.cos(s.angle) * s.len;
      const ey = sy + Math.sin(s.angle) * s.len;
      const g = ctx.createLinearGradient(sx, sy, ex, ey);
      g.addColorStop(0, `rgba(255,255,255,0)`);
      g.addColorStop(0.4, `rgba(255,255,255,${s.alpha * 0.7})`);
      g.addColorStop(1, `rgba(255,255,255,${s.alpha})`);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      s.x += Math.cos(s.angle) * s.speed;
      s.y += Math.sin(s.angle) * s.speed;
      s.alpha *= 0.96;
    });
  }

  function animate(t) {
    ctx.clearRect(0, 0, W, H);
    drawOrbs();
    drawLines(stars);
    drawStars(t);
    drawShooters();
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
