(function () {
  const ALLOWED_MATH_FUNCS = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    asin: Math.asin,
    acos: Math.acos,
    atan: Math.atan,
    atan2: Math.atan2,
    sinh: Math.sinh,
    cosh: Math.cosh,
    tanh: Math.tanh,
    asinh: Math.asinh,
    acosh: Math.acosh,
    atanh: Math.atanh,
    exp: Math.exp,
    log: (v) => Math.log(v),
    log10: Math.log10,
    log2: Math.log2,
    sqrt: Math.sqrt,
    cbrt: Math.cbrt,
    abs: Math.abs,
    floor: Math.floor,
    ceil: Math.ceil,
    round: Math.round,
    sign: Math.sign,
    min: Math.min,
    max: Math.max,
    pow: Math.pow
  };

  function stripStringsAndComments(expr) {
    return String(expr || '')
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/\/\/[^\n]*/g, ' ')
      .replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/g, ' ');
  }

  function rewriteCaretPower(expr) {
    const s = String(expr ?? '');
    let i = 0;
    function skipWs() { while (i < s.length && /\s/.test(s[i])) i++; }
    function parseExpr(minPrec = 0) {
      let left = parseUnary();
      while (true) {
        skipWs();
        const ch = s[i];
        if (!ch || ch === ')' || ch === ',') break;
        let op = null, prec = 0;
        if (ch === '*' || ch === '/' || ch === '%') { op = ch; prec = 3; }
        else if (ch === '+' || ch === '-') { op = ch; prec = 2; }
        else break;
        if (prec < minPrec) break;
        i += 1;
        const right = parseExpr(prec + 1);
        left = `${left} ${op} ${right}`;
      }
      return left;
    }
    function parseUnary() {
      skipWs();
      if (s[i] === '+' || s[i] === '-') {
        const op = s[i++];
        return `${op}${parseUnary()}`;
      }
      return parsePower();
    }
    function parsePower() {
      const left = parsePrimary();
      skipWs();
      const two = s.slice(i, i + 2);
      if (two === '**' || s[i] === '^') {
        i += (two === '**' ? 2 : 1);
        const right = parseUnary();
        return `pow(${left},${right})`;
      }
      return left;
    }
    function parsePrimary() {
      skipWs();
      if (s[i] === '(') {
        i++;
        const inner = parseExpr(0);
        skipWs();
        if (s[i] === ')') i++;
        return `(${inner})`;
      }
      const start = i;
      if (/[0-9.]/.test(s[i])) {
        while (i < s.length && /[0-9.eE]/.test(s[i])) {
          if ((s[i] === 'e' || s[i] === 'E') && (s[i + 1] === '+' || s[i + 1] === '-')) i += 2;
          else i++;
        }
        return s.slice(start, i);
      }
      if (/[A-Za-z_$]/.test(s[i])) {
        while (i < s.length && /[A-Za-z0-9_$.]/.test(s[i])) i++;
        const ident = s.slice(start, i);
        skipWs();
        if (s[i] === '(') {
          i++;
          const args = [];
          skipWs();
          if (s[i] !== ')') {
            while (i < s.length) {
              args.push(parseExpr(0));
              skipWs();
              if (s[i] === ',') { i++; continue; }
              break;
            }
          }
          if (s[i] === ')') i++;
          return `${ident}(${args.join(',')})`;
        }
        return ident;
      }
      return s[i++] || '';
    }
    const out = parseExpr(0);
    return i < s.length ? s : out;
  }

  const RESERVED_PARAMS = new Set([
    'x', 'y', 't', 'PI', 'pi', 'E', 'in', 'if', 'do', 'for', 'var', 'let',
    'const', 'new', 'try', 'this', 'return', 'eval', 'arguments', 'NaN', 'Infinity', 'undefined'
  ]);

  function validateAndNormalizeExpr(rawExpr, paramNames) {
    const raw = String(rawExpr ?? '').trim();
    if (!raw) return '0';
    if (/[\['"`\{\};\\]|\/\*|\/\/|=>/.test(raw)) {
      const err = new Error('Expressao contem caracteres ou delimitadores nao permitidos.');
      err.code = 'FORBIDDEN_SYNTAX';
      throw err;
    }
    const allowed = new Set(['x', 'y', 'PI', 'pi', 'E', ...paramNames, ...Object.keys(ALLOWED_MATH_FUNCS)]);
    const tokens = raw.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) || [];
    for (const tok of tokens) {
      if (tok === 't' && !paramNames.includes('t')) {
        const err = new Error('Sistema nao autonomo: variavel t nao suportada no disco de Poincare.');
        err.code = 'NON_AUTONOMOUS_T';
        throw err;
      }
      if (!allowed.has(tok)) {
        const err = new Error(`Identificador nao permitido na expressao: ${tok}`);
        err.code = 'INVALID_IDENTIFIER';
        throw err;
      }
    }
    let expr = rewriteCaretPower(raw);
    expr = expr.replace(/\b(PI|pi)\b/g, 'Math.PI').replace(/\bE\b/g, 'Math.E');
    return expr;
  }

  function compileField(dxExpr, dyExpr, params = {}) {
    const rawEntries = Object.entries(params || {});
    const paramNames = [];
    const paramValues = [];
    for (const [k, v] of rawEntries) {
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(k) || RESERVED_PARAMS.has(k) || k in ALLOWED_MATH_FUNCS) {
        throw new Error(`Nome de parametro invalido: ${k}`);
      }
      paramNames.push(k);
      const numVal = Number(v);
      if (!Number.isFinite(numVal)) {
        const err = new Error(`Valor de parametro invalido para ${k}`);
        err.code = 'INVALID_PARAM_VALUE';
        throw err;
      }
      paramValues.push(numVal);
    }
    const bodyX = validateAndNormalizeExpr(dxExpr, paramNames);
    const bodyY = validateAndNormalizeExpr(dyExpr, paramNames);
    const fnNames = Object.keys(ALLOWED_MATH_FUNCS);
    const fnVals = fnNames.map((k) => ALLOWED_MATH_FUNCS[k]);
    const fnX = new Function('x', 'y', ...paramNames, ...fnNames, `"use strict"; return (${bodyX});`);
    const fnY = new Function('x', 'y', ...paramNames, ...fnNames, `"use strict"; return (${bodyY});`);
    const probes = [[0.1, -0.2], [-0.35, 0.25]];
    for (const [px, py] of probes) {
      const tx = Number(fnX(px, py, ...paramValues, ...fnVals));
      const ty = Number(fnY(px, py, ...paramValues, ...fnVals));
      if (!Number.isFinite(tx) || !Number.isFinite(ty)) {
        throw new Error('Expressao invalida ou nao numerica.');
      }
    }
    return (x, y) => ({
      dx: Number(fnX(x, y, ...paramValues, ...fnVals)),
      dy: Number(fnY(x, y, ...paramValues, ...fnVals))
    });
  }

  function toPoincare(x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return { X: 0, Y: 0 };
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
    if (mode !== 'compact' && mode !== 'desingularized') return { dx, dy };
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
    const h = 1e-5 * Math.max(1, Math.abs(x), Math.abs(y));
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
      if (Math.abs(tr) < 1e-7) {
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
