(function () {
  function chartForAngle(theta) {
    const a = ((theta % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    if (a < Math.PI * 0.25 || a >= Math.PI * 1.75) return 'U1';
    if (a < Math.PI * 0.75) return 'U2';
    if (a < Math.PI * 1.25) return 'V1';
    return 'V2';
  }

  function createInfinityController({ canvas, ctx, getField, toCanvas, tooltipEl, getViewTransform, getLang }) {
    let infinityPoints = [];

    function compute() {
      infinityPoints = [];
      const fieldFn = typeof getField === 'function' ? getField() : null;
      if (typeof fieldFn !== 'function') return infinityPoints;

      const N = 720;
      const rProbe = 25;
      const rProbeFar = 100;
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
          let f1 = null, f2 = null;
          try {
            f1 = fieldFn(rProbe * Math.cos(th1), rProbe * Math.sin(th1));
            f2 = fieldFn(rProbe * Math.cos(th2), rProbe * Math.sin(th2));
          } catch (_) { f1 = null; f2 = null; }
          if (!f1 || !f2 || !Number.isFinite(f1.dx) || !Number.isFinite(f1.dy) || !Number.isFinite(f2.dx) || !Number.isFinite(f2.dy)) continue;
          const t1 = (-f1.dx * Math.sin(th1) + f1.dy * Math.cos(th1)) / rProbe;
          const t2 = (-f2.dx * Math.sin(th2) + f2.dy * Math.cos(th2)) / rProbe;
          const lamT = (t2 - t1) / (2 * eps);
          let driftOk = true;
          try {
            const fFar = fieldFn(rProbeFar * Math.cos(curr.theta), rProbeFar * Math.sin(curr.theta));
            if (fFar && Number.isFinite(fFar.dx) && Number.isFinite(fFar.dy)) {
              const tx0 = -Math.sin(curr.theta), ty0 = Math.cos(curr.theta);
              const projFar = Math.abs(fFar.dx * tx0 + fFar.dy * ty0) / rProbeFar;
              const ratio = projFar / Math.max(1e-6, curr.projT);
              if (ratio > 120) driftOk = false;
            }
          } catch (_) {}
          if (!driftOk) continue;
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
        const sx = rect.width ? (canvas.width / rect.width) : 1;
        const sy = rect.height ? (canvas.height / rect.height) : 1;
        const cxv = (ev.clientX - rect.left) * sx;
        const cyv = (ev.clientY - rect.top) * sy;
        const vt = (typeof getViewTransform === 'function')
          ? getViewTransform()
          : { zoom: 1, panX: 0, panY: 0 };
        const zoom = vt.zoom || 1;
        const panX = vt.panX || 0;
        const panY = vt.panY || 0;
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const mx = (cxv - cx - panX) / zoom + cx;
        const my = (cyv - cy - panY) / zoom + cy;
        let hit = null;
        let best = 14 / zoom;
        for (const pt of infinityPoints) {
          const d = Math.hypot(mx - pt.px, my - pt.py);
          if (d < best) { best = d; hit = pt; }
        }
        if (!hit) {
          tooltipEl.style.display = 'none';
          return;
        }
        const lang = (typeof getLang === 'function') ? getLang() : (document.documentElement.lang || 'pt-br');
        const labels = {
          'pt-br':   ['possível degenerada / linha', 'atrativa na borda', 'repulsora na borda'],
          'en':      ['possible degenerate / line', 'attracting on boundary', 'repelling on boundary'],
          'es':      ['posible degenerada / línea', 'atractiva en el borde', 'repulsora en el borde'],
          'ca':      ['possible degenerada / línia', 'atractiva a la vora', 'repulsora a la vora'],
          'fr':      ['possible dégénérée / ligne', 'attractrice au bord', 'répulsive au bord'],
          'de':      ['möglicherweise entartet / Linie', 'anziehend am Rand', 'abstoßend am Rand'],
          'it':      ['possibile degenere / retta', 'attrattiva sul bordo', 'repulsiva sul bordo'],
          'ru':      ['возможна вырожденность / линия', 'притягивающая на границе', 'отталкивающая на границе'],
          'bg':      ['възможно израждане / линия', 'привличаща на границата', 'отблъскваща на границата'],
          'uk':      ['можливе виродження / лінія', 'притягувальна на межі', 'відштовхувальна на межі'],
          'ja':      ['退化・直線の可能性', '境界で吸引', '境界で反発'],
          'zh-Hans': ['可能退化/直线', '边界吸引', '边界排斥']
        };
        const tri = labels[lang] || labels['en'];
        const deg = ((hit.theta * 180 / Math.PI) % 360).toFixed(1);
        const kind = Math.abs(hit.lamT) < 0.05 ? tri[0] : (hit.lamT < 0 ? tri[1] : tri[2]);
        tooltipEl.innerHTML =
          `<strong>∞ (${hit.chart})</strong> · θ = ${deg}°<br>` +
          `λ_borda ≈ ${hit.lamT.toFixed(3)} (${kind})`;
        tooltipEl.style.visibility = 'hidden'; tooltipEl.style.display = 'block';
      tooltipEl.style.left = `${ev.clientX + 12}px`;
        tooltipEl.style.top = `${ev.clientY + 12}px`;
      const tr = tooltipEl.getBoundingClientRect();
      let lx = parseFloat(tooltipEl.style.left) || 0, ty = parseFloat(tooltipEl.style.top) || 0;
      if (lx + tr.width > window.innerWidth - 8) lx = Math.max(8, window.innerWidth - tr.width - 8);
      if (ty + tr.height > window.innerHeight - 8) ty = Math.max(8, window.innerHeight - tr.height - 8);
      tooltipEl.style.left = `${lx}px`; tooltipEl.style.top = `${ty}px`; tooltipEl.style.visibility = 'visible';
        tooltipEl.style.display = 'block';
      });

      canvas.addEventListener('mouseleave', () => {
        tooltipEl.style.display = 'none';
      });
    }

    bindTooltip();
    function clear() { infinityPoints = []; if (tooltipEl) tooltipEl.style.display = "none"; }

    return { clear,
      compute, draw };
  }

  window.RetratInfinity = { createInfinityController, chartForAngle };
})();
