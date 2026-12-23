(function () {
  function createRenderer({
    canvas,
    ctx,
    getState,
    toPoincare,
    toCanvas,
    rk4Step,
    infinityCtrl
  }) {
    const colors = {
      saddle: '#ef4444',
      node: '#22c55e',
      focus: '#3b82f6',
      center: '#a855f7',
      degenerate: '#f59e0b'
    };

    function drawSingularities() {
      const { singularities = [] } = getState();
      for (const s of singularities) {
        const { X, Y } = toPoincare(s.x, s.y);
        const { px, py } = toCanvas(X, Y);
        ctx.fillStyle = colors[s.type] || '#e2e8f0';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    function drawOrbit(x0, y0, dir, color) {
      const { field, mode, stepSize } = getState();
      if (!field) return;
      let x = x0, y = y0;
      const h = dir * stepSize;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < 900; i++) {
        const { X, Y } = toPoincare(x, y);
        if (Math.hypot(X, Y) > 0.992) break;
        const { px, py } = toCanvas(X, Y);
        if (!started) { ctx.moveTo(px, py); started = true; }
        else ctx.lineTo(px, py);
        const nxt = rk4Step(field, x, y, h, mode);
        if (!Number.isFinite(nxt.x) || !Number.isFinite(nxt.y)) break;
        if (Math.hypot(nxt.x, nxt.y) > 1e4) break;
        x = nxt.x; y = nxt.y;
      }
      ctx.stroke();
    }

    function render() {
      const { orbits = [] } = getState();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { cx, cy, radius } = toCanvas(0, 0);

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(148,163,184,0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy); ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius); ctx.lineTo(cx, cy + radius);
      ctx.stroke();

      for (const orb of orbits) {
        drawOrbit(orb.x, orb.y, +1, '#38bdf8');
        drawOrbit(orb.x, orb.y, -1, '#f472b6');
      }

      drawSingularities();
      infinityCtrl?.draw();
    }

    return { drawSingularities, drawOrbit, render };
  }

  window.RetratRenderer = { createRenderer };
})();
