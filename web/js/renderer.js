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
      let lastX = null, lastY = null;
      let points = 0;
      const maxIter = isRaw ? 900 : 2400;
      const maxPoints = isRaw ? 4000 : 8000;
      const maxJumpPx = Math.max(canvas.width, canvas.height) * 0.25;
      const boundaryR = 0.992;

      function emitPoint(px, py, X, Y) {
        if (!Number.isFinite(px) || !Number.isFinite(py)) return false;
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else if (prevPx !== null && Math.hypot(px - prevPx, py - prevPy) > maxJumpPx) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
        prevPx = px;
        prevPy = py;
        lastX = X;
        lastY = Y;
        points += 1;
        return points < maxPoints;
      }

      function emitBoundaryCap(X, Y) {
        if (!started || lastX === null || lastY === null) return;
        const prevRad = Math.hypot(lastX, lastY);
        const rad = Math.hypot(X, Y);
        if (!Number.isFinite(rad) || rad <= 1e-9 || prevRad > boundaryR) return;
        if (rad - prevRad > 0.25) return; // evita tampa falsa após salto grande
        const scale = boundaryR / rad;
        const capX = X * scale;
        const capY = Y * scale;
        const c = toCanvas(capX, capY);
        emitPoint(c.px, c.py, capX, capY);
      }

      for (let i = 0; i < maxIter && points < maxPoints; i++) {
        if (!Number.isFinite(x) || !Number.isFinite(y)) break;
        if (isRaw) {
          if (Math.hypot(x, y) > 25) break;
          const { px, py } = toRawCanvas(x, y);
          if (!emitPoint(px, py, x, y)) break;
          const nxt = rk4Step(field, x, y, baseH, mode);
          if (!Number.isFinite(nxt.x) || !Number.isFinite(nxt.y) || Math.hypot(nxt.x, nxt.y) > 1e4) break;
          x = nxt.x;
          y = nxt.y;
          continue;
        }

        const p0 = toPoincare(x, y);
        const rad0 = Math.hypot(p0.X, p0.Y);
        if (!Number.isFinite(p0.X) || !Number.isFinite(p0.Y) || rad0 > boundaryR) {
          if (Number.isFinite(p0.X) && Number.isFinite(p0.Y)) emitBoundaryCap(p0.X, p0.Y);
          break;
        }
        const c0 = toCanvas(p0.X, p0.Y);
        if (!emitPoint(c0.px, c0.py, p0.X, p0.Y)) break;

        const r2 = x * x + y * y;
        const eff = Math.abs(baseH) * (1 + r2);
        const subSteps = eff > 0.03 ? Math.min(256, Math.ceil(eff / 0.03)) : 1;
        const h = baseH / subSteps;

        let stopped = false;
        for (let s = 0; s < subSteps; s++) {
          const r2Now = x * x + y * y;
          const maxStep = 0.04 / Math.max(1, 1 + r2Now);
          const stepH = Math.abs(h) > maxStep ? Math.sign(h) * maxStep : h;
          const nxt = rk4Step(field, x, y, stepH, mode);
          if (!Number.isFinite(nxt.x) || !Number.isFinite(nxt.y) || Math.hypot(nxt.x, nxt.y) > 1e4) {
            stopped = true;
            break;
          }
          x = nxt.x;
          y = nxt.y;

          const p = toPoincare(x, y);
          const rad = Math.hypot(p.X, p.Y);
          if (!Number.isFinite(p.X) || !Number.isFinite(p.Y)) {
            stopped = true;
            break;
          }
          if (rad > boundaryR) {
            emitBoundaryCap(p.X, p.Y);
            stopped = true;
            break;
          }
          if (lastX === null || Math.hypot(p.X - lastX, p.Y - lastY) >= 0.004 * (1 - Math.min(0.95, rad * 0.7))) {
            const c = toCanvas(p.X, p.Y);
            if (!emitPoint(c.px, c.py, p.X, p.Y)) {
              stopped = true;
              break;
            }
          }
        }
        if (stopped) break;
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
