window.fireConfetti = function (originEl, colors = ['#0A0A0A', '#FFE600', '#0057FF', '#D9381E']) {
  const c = Object.assign(document.createElement('canvas'), {
    style: 'position:fixed;inset:0;pointer-events:none;z-index:9999'
  });
  c.width = innerWidth;
  c.height = innerHeight;
  document.body.appendChild(c);

  const rect = originEl ? originEl.getBoundingClientRect() : null;
  const startX = rect ? rect.left + rect.width / 2 : c.width / 2;
  const startY = rect ? rect.top + rect.height / 2 : c.height * 0.6;

  const ctx = c.getContext('2d');
  const particles = Array.from({ length: 65 }, () => ({
    x: startX,
    y: startY,
    vx: (Math.random() - 0.5) * 14,
    vy: Math.random() * -13 - 4,
    w: Math.random() * 7 + 4,
    h: Math.random() * 4 + 3,
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 14,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  (function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    let active = false;
    for (const p of particles) {
      p.vy += 0.45;
      p.vx *= 0.98;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.y < c.height + 20) active = true;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    active ? requestAnimationFrame(tick) : c.remove();
  })();
};
