(function () {
  function chartForAngle(theta) {
    const a = ((theta % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    if (a < Math.PI * 0.25 || a >= Math.PI * 1.75) return 'U1';
    if (a < Math.PI * 0.75) return 'U2';
    if (a < Math.PI * 1.25) return 'V1';
    return 'V2';
  }

  function createInfinityController({ canvas, ctx, getField, toCanvas, tooltipEl }) {
    let infinityPoints = [];

    function compute() {
      infinityPoints = [];
      const fieldFn = typeof getField === 'function' ? getField() : null;
      if (typeof fieldFn !== 'function') return infinityPoints;

      const N = 720;
      const rProbe = 25;
      const vals = [];

      for (let i = 0; i < N; i++) {
        const theta = (i / N) * Math.PI * 2;
        const x = rProbe * Math.cos(theta);
        const y = rProbe * Math.sin(theta);
        let d;
        try { d = fieldFn(x, y); } catch (_) { d = null; }
        const ok = d && Number.isFinite(d.dx) && Number.isFinite(d.dy);
        const tx = -Math.sin(theta), ty = Math.cos(theta);
        const projT = ok ? Math.abs(d.dx * tx + d.dy * ty) / rProbe : NaN;
        vals.push({ theta, ok, projT });
      }

      for (let i = 0; i < N; i++) {
        const prev = vals[(i - 1 + N) % N];
        const curr = vals[i];
        const next = vals[(i + 1) % N];
        if (!curr.ok || !prev.ok || !next.ok) continue;
        if (curr.projT <= prev.projT && curr.projT <= next.projT && curr.projT < 0.35) {
          const chart = chartForAngle(curr.theta);
          const eps = 1e-2;
          const th1 = curr.theta - eps, th2 = curr.theta + eps;
          const f1 = fieldFn(rProbe * Math.cos(th1), rProbe * Math.sin(th1));
          const f2 = fieldFn(rProbe * Math.cos(th2), rProbe * Math.sin(th2));
          const t1 = (-f1.dx * Math.sin(th1) + f1.dy * Math.cos(th1)) / rProbe;
          const t2 = (-f2.dx * Math.sin(th2) + f2.dy * Math.cos(th2)) / rProbe;
          const lamT = (t2 - t1) / (2 * eps);
          const p0 = toCanvas(Math.cos(curr.theta), Math.sin(curr.theta));
          infinityPoints.push({
            theta: curr.theta,
            chart,
            px: p0.px,
            py: p0.py,
            lamT,
            projT: curr.projT
          });
        }
      }
      return infinityPoints;
    }

    function draw() {
      compute();
      for (const pt of infinityPoints) {
        ctx.fillStyle = '#2563eb';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    function bindTooltip() {
      if (!canvas || !tooltipEl) return;

      canvas.addEventListener('mousemove', (ev) => {
        if (infinityPoints.length === 0) return;
        const rect = canvas.getBoundingClientRect();
        const mx = ev.clientX - rect.left;
        const my = ev.clientY - rect.top;
        let hit = null;
        let best = 12;
        for (const pt of infinityPoints) {
          const d = Math.hypot(mx - pt.px, my - pt.py);
          if (d < best) { best = d; hit = pt; }
        }
        if (!hit) {
          tooltipEl.style.display = 'none';
          return;
        }
        const deg = ((hit.theta * 180 / Math.PI) % 360).toFixed(1);
        const kind = Math.abs(hit.lamT) < 0.05
          ? 'possível degenerada / linha'
          : (hit.lamT < 0 ? 'atrativa na borda' : 'repulsora na borda');
        tooltipEl.innerHTML =
          `<strong>∞ (${hit.chart})</strong> · θ = ${deg}°<br>` +
          `λ_borda ≈ ${hit.lamT.toFixed(3)} (${kind})`;
        tooltipEl.style.left = `${ev.clientX + 12}px`;
        tooltipEl.style.top = `${ev.clientY + 12}px`;
        tooltipEl.style.display = 'block';
      });

      canvas.addEventListener('mouseleave', () => {
        tooltipEl.style.display = 'none';
      });
    }

    bindTooltip();
    return { compute, draw };
  }

  window.RetratInfinity = { createInfinityController, chartForAngle };
})();
