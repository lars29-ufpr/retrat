(function () {
  function compileField(dxExpr, dyExpr, params = {}) {
    const names = Object.keys(params || {});
    const values = names.map((k) => Number(params[k]));
    const fnX = new Function('x', 'y', ...names, `return (${dxExpr});`);
    const fnY = new Function('x', 'y', ...names, `return (${dyExpr});`);
    const test = fnX(0.1, -0.2, ...values);
    const testY = fnY(0.1, -0.2, ...values);
    if (!Number.isFinite(test) || !Number.isFinite(testY)) {
      throw new Error('Expressao invalida ou nao numerica.');
    }
    return (x, y) => ({ dx: fnX(x, y, ...values), dy: fnY(x, y, ...values) });
  }

  function toPoincare(x, y) {
    const d = Math.hypot(x, y);
    const s = d / (1 + d);
    return d === 0 ? { X: 0, Y: 0 } : { X: (x / d) * s, Y: (y / d) * s };
  }

  function fromPoincare(X, Y) {
    const r = Math.hypot(X, Y);
    if (r >= 0.9999) return { x: X * 1e4, y: Y * 1e4 };
    const s = r / (1 - r);
    return r === 0 ? { x: 0, y: 0 } : { x: (X / r) * s, y: (Y / r) * s };
  }

  function toCanvas(X, Y, width, height) {
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(cx, cy) - 18;
    return { px: cx + X * radius, py: cy - Y * radius, cx, cy, radius };
  }

  function scaledField(fieldFn, x, y, mode) {
    const { dx, dy } = fieldFn(x, y);
    if (mode !== 'desingularized') return { dx, dy };
    const factor = 1 + x * x + y * y;
    return { dx: dx * factor, dy: dy * factor };
  }

  function rk4Step(fieldFn, x, y, h, mode) {
    const k1 = scaledField(fieldFn, x, y, mode);
    const k2 = scaledField(fieldFn, x + 0.5 * h * k1.dx, y + 0.5 * h * k1.dy, mode);
    const k3 = scaledField(fieldFn, x + 0.5 * h * k2.dx, y + 0.5 * h * k2.dy, mode);
    const k4 = scaledField(fieldFn, x + h * k3.dx, y + h * k3.dy, mode);
    return {
      x: x + (h / 6) * (k1.dx + 2 * k2.dx + 2 * k3.dx + k4.dx),
      y: y + (h / 6) * (k1.dy + 2 * k2.dy + 2 * k3.dy + k4.dy)
    };
  }

  function jacobian(fieldFn, x, y) {
    const h = 1e-5;
    const fxp = fieldFn(x + h, y), fxm = fieldFn(x - h, y);
    const fyp = fieldFn(x, y + h), fym = fieldFn(x, y - h);
    return [
      [(fxp.dx - fxm.dx) / (2 * h), (fyp.dx - fym.dx) / (2 * h)],
      [(fxp.dy - fxm.dy) / (2 * h), (fyp.dy - fym.dy) / (2 * h)]
    ];
  }

  function analyzePoint(fieldFn, x, y) {
    const [[a, b], [c, d]] = jacobian(fieldFn, x, y);
    const tr = a + d;
    const det = a * d - b * c;
    const disc = tr * tr - 4 * det;
    if (!Number.isFinite(tr) || !Number.isFinite(det) || !Number.isFinite(disc)) {
      return { type: 'degenerate', stability: 'unknown', tr, det, disc };
    }
    if (Math.abs(det) < 1e-6) {
      return { type: 'degenerate', stability: 'non-hyperbolic', tr, det, disc };
    }
    if (det < 0) {
      return { type: 'saddle', stability: 'unstable', tr, det, disc };
    }
    if (disc < -1e-6) {
      if (Math.abs(tr) < 1e-4) {
        return { type: 'center', stability: 'neutral', tr, det, disc };
      }
      return {
        type: 'focus',
        stability: tr < 0 ? 'stable' : 'unstable',
        tr,
        det,
        disc
      };
    }
    return {
      type: 'node',
      stability: Math.abs(tr) < 1e-6 ? 'neutral' : (tr < 0 ? 'stable' : 'unstable'),
      tr,
      det,
      disc
    };
  }

  function classifyPoint(fieldFn, x, y) {
    return analyzePoint(fieldFn, x, y).type;
  }

  function newtonZero(fieldFn, x0, y0) {
    let x = x0, y = y0;
    for (let iter = 0; iter < 25; iter++) {
      const f = fieldFn(x, y);
      if (!Number.isFinite(f.dx) || !Number.isFinite(f.dy)) {
        return { x, y, ok: false };
      }
      const nrm = Math.hypot(f.dx, f.dy);
      if (nrm < 1e-9) return { x, y, ok: true };
      const [[a, b], [c, d]] = jacobian(fieldFn, x, y);
      const det = a * d - b * c;
      if (!Number.isFinite(det) || Math.abs(det) < 1e-11) break;
      const dx = (d * f.dx - b * f.dy) / det;
      const dy = (-c * f.dx + a * f.dy) / det;
      if (!Number.isFinite(dx) || !Number.isFinite(dy)) break;
      let alpha = 1;
      let accepted = false;
      for (let k = 0; k < 5; k++) {
        const nx = x - alpha * dx;
        const ny = y - alpha * dy;
        const nf = fieldFn(nx, ny);
        if (Number.isFinite(nf.dx) && Number.isFinite(nf.dy) && Math.hypot(nf.dx, nf.dy) < nrm) {
          x = nx; y = ny; accepted = true; break;
        }
        alpha *= 0.5;
      }
      if (!accepted) break;
      if (Math.hypot(alpha * dx, alpha * dy) < 1e-10) break;
    }
    const f = fieldFn(x, y);
    return {
      x, y,
      ok: Number.isFinite(f.dx) && Number.isFinite(f.dy) && Math.hypot(f.dx, f.dy) < 1e-6
    };
  }

  function findSingularities(fieldFn) {
    const found = [];
    const grid = [-6, -4, -2.5, -1.5, -0.7, -0.25, 0, 0.25, 0.7, 1.5, 2.5, 4, 6];
    for (const gx of grid) {
      for (const gy of grid) {
        const res = newtonZero(fieldFn, gx, gy);
        if (!res.ok) continue;
        if (!Number.isFinite(res.x) || !Number.isFinite(res.y)) continue;
        if (Math.abs(res.x) > 1e3 || Math.abs(res.y) > 1e3) continue;
        if (!found.some((pt) => Math.hypot(pt.x - res.x, pt.y - res.y) < 1e-3)) {
          const info = analyzePoint(fieldFn, res.x, res.y);
          found.push({
            x: res.x,
            y: res.y,
            type: info.type,
            stability: info.stability,
            tr: info.tr,
            det: info.det,
            disc: info.disc
          });
        }
      }
    }
    return found;
  }

  window.RetratMath = {
    compileField,
    toPoincare,
    fromPoincare,
    toCanvas,
    scaledField,
    rk4Step,
    jacobian,
    analyzePoint,
    classifyPoint,
    newtonZero,
    findSingularities
  };
})();
