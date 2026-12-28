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
      const { singularities = [], mode } = getState();
      const isRaw = mode === 'raw';
      for (const s of singularities) {
        if (!Number.isFinite(s.x) || !Number.isFinite(s.y)) continue;
        const { px, py } = isRaw
          ? toRawCanvas(s.x, s.y)
          : (() => { const p = toPoincare(s.x, s.y); return toCanvas(p.X, p.Y); })();
        const fill = colors[s.type] || '#e2e8f0';
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#0f172a';
        ctx.stroke();
        ctx.restore();
      }
    }

    function toRawCanvas(x, y) {
      const scale = Math.min(canvas.width, canvas.height) / 10;
      return {
        px: canvas.width / 2 + x * scale,
        py: canvas.height / 2 - y * scale
      };
    }

    function drawOrbit(x0, y0, dir, color) {
      const { field, mode, stepSize } = getState();
      if (!field) return;
      const isRaw = mode === 'raw';
      let x = x0, y = y0;
      const baseH = dir * (Number.isFinite(stepSize) && stepSize > 0 ? stepSize : 0.02);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      let started = false;
      let prevPx = null, prevPy = null;
      const maxJumpPx = Math.max(canvas.width, canvas.height) * 0.35;

      for (let i = 0; i < 900; i++) {
        if (!Number.isFinite(x) || !Number.isFinite(y)) break;
        let px, py;
        if (isRaw) {
          if (Math.hypot(x, y) > 25) break;
          ({ px, py } = toRawCanvas(x, y));
        } else {
          const { X, Y } = toPoincare(x, y);
          if (!Number.isFinite(X) || !Number.isFinite(Y) || Math.hypot(X, Y) > 0.992) break;
          ({ px, py } = toCanvas(X, Y));
        }
        if (!Number.isFinite(px) || !Number.isFinite(py)) break;

        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else if (prevPx !== null && Math.hypot(px - prevPx, py - prevPy) > maxJumpPx) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
        prevPx = px; prevPy = py;

        let subSteps = 1;
        let h = baseH;
        if (!isRaw) {
          const r2 = x * x + y * y;
          const factor = 1 + r2;
          const maxEff = 0.05;
          const eff = Math.abs(baseH) * factor;
          if (eff > maxEff) {
            subSteps = Math.min(128, Math.ceil(eff / maxEff));
            h = baseH / subSteps;
          }
        }

        let exploded = false;
        for (let s = 0; s < subSteps; s++) {
          const r2Now = x * x + y * y;
          const stepH = (!isRaw && Math.abs(h) * (1 + r2Now) > 0.08)
            ? Math.sign(h) * (0.08 / (1 + r2Now))
            : h;
          const nxt = rk4Step(field, x, y, stepH, mode);
          if (!Number.isFinite(nxt.x) || !Number.isFinite(nxt.y) || Math.hypot(nxt.x, nxt.y) > 1e4) {
            exploded = true;
            break;
          }
          x = nxt.x;
          y = nxt.y;
          if (!isRaw) {
            const { X, Y } = toPoincare(x, y);
            if (!Number.isFinite(X) || !Number.isFinite(Y) || Math.hypot(X, Y) > 0.992) {
              exploded = true;
              break;
            }
          }
        }
        if (exploded) break;
      }
      ctx.stroke();
    }

    function render() {
      const { orbits = [], mode } = getState();
      const isRaw = mode === 'raw';
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isRaw) {
        const t = ctx.getTransform();
        const inv = t.invertSelf();
        const corners = [
          new DOMPoint(0, 0).matrixTransform(inv),
          new DOMPoint(canvas.width, 0).matrixTransform(inv),
          new DOMPoint(0, canvas.height).matrixTransform(inv),
          new DOMPoint(canvas.width, canvas.height).matrixTransform(inv)
        ];
        const minPx = Math.min(...corners.map(pt => pt.x));
        const maxPx = Math.max(...corners.map(pt => pt.x));
        const minPy = Math.min(...corners.map(pt => pt.y));
        const maxPy = Math.max(...corners.map(pt => pt.y));

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const scale = Math.min(canvas.width, canvas.height) / 10;
        const zoomScale = Math.hypot(t.a, t.b) || 1;
        const invZoom = 1 / zoomScale;

        const xMin = Math.floor((minPx - cx) / scale) - 1;
        const xMax = Math.ceil((maxPx - cx) / scale) + 1;
        const yMin = Math.floor((cy - maxPy) / scale) - 1;
        const yMax = Math.ceil((cy - minPy) / scale) + 1;

        ctx.strokeStyle = 'rgba(148,163,184,0.18)';
        ctx.lineWidth = invZoom;
        for (let g = xMin; g <= xMax; g++) {
          const x = cx + g * scale;
          ctx.beginPath();
          ctx.moveTo(x, minPy);
          ctx.lineTo(x, maxPy);
          ctx.stroke();
        }
        for (let g = yMin; g <= yMax; g++) {
          const y = cy - g * scale;
          ctx.beginPath();
          ctx.moveTo(minPx, y);
          ctx.lineTo(maxPx, y);
          ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(148,163,184,0.55)';
        ctx.lineWidth = 1.4 * invZoom;
        ctx.beginPath();
        ctx.moveTo(minPx, cy);
        ctx.lineTo(maxPx, cy);
        ctx.moveTo(cx, minPy);
        ctx.lineTo(cx, maxPy);
        ctx.stroke();
      } else {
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
      }

      for (const orb of orbits) {
        drawOrbit(orb.x, orb.y, +1, '#38bdf8');
        drawOrbit(orb.x, orb.y, -1, '#f472b6');
      
        const pt = isRaw ? toRawCanvas(orb.x, orb.y) : (() => {
          const { X, Y } = toPoincare(orb.x, orb.y);
          return toCanvas(X, Y);
        })();
        if (pt && Number.isFinite(pt.px) && Number.isFinite(pt.py)) {
          ctx.fillStyle = '#f8fafc';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(pt.px, pt.py, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      drawSingularities();
      if (!isRaw) infinityCtrl?.draw?.();
      else infinityCtrl?.clear?.();
    }

    return { drawSingularities, drawOrbit, render };
  }

  window.RetratRenderer = { createRenderer };
})();
