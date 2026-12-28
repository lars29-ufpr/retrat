(function () {
  const I18N = {
    'pt-br': {
      animTitle: 'RETRAT',
      animSub: 'Compactificação de Poincaré para campos polinomiais planos',
      skip: 'Pular',
      creditsTitle: 'RETRAT',
      creditsLead: 'Laboratório interativo de retratos de fase no disco de Poincaré para sistemas polinomiais bidimensionais.',
      creditsHow: 'Clique no disco para semear órbitas (t > 0 em azul, t < 0 em rosa), inspecione pontos no infinito e alterne entre Poincaré (suave) e Plano (x, y).',
      creditsAuthor: 'Autoria: Luiz Antonio Ribeiro de Santana',
      creditsInst: 'Departamento de Matemática (DMAT) — Universidade Federal do Paraná (UFPR)',
      creditsRef: 'Base teórica: compactificação de Poincaré, cartas locais (U1, U2, V1, V2) e análise qualitativa no infinito.',
      enter: 'Entrar no Retrat'
    },
    'en': {
      animTitle: 'RETRAT',
      animSub: 'Poincaré compactification for planar polynomial vector fields',
      skip: 'Skip',
      creditsTitle: 'RETRAT',
      creditsLead: 'Interactive phase-portrait laboratory on the Poincaré disk for two-dimensional polynomial systems.',
      creditsHow: 'Click the disk to seed orbits (t > 0 in blue, t < 0 in pink), inspect points at infinity, and switch between Poincaré (smooth) and Plane (x, y).',
      creditsAuthor: 'Author: Luiz Antonio Ribeiro de Santana',
      creditsInst: 'Department of Mathematics (DMAT) — Federal University of Paraná (UFPR)',
      creditsRef: 'Theoretical basis: Poincaré compactification, local charts (U1, U2, V1, V2), and qualitative dynamics at infinity.',
      enter: 'Enter Retrat'
    },
    'ca': {
      animTitle: 'RETRAT',
      animSub: 'Compactificació de Poincaré per a camps vectorials polinòmics plans',
      skip: 'Omet',
      creditsTitle: 'RETRAT',
      creditsLead: 'Laboratori interactiu de retrats de fase al disc de Poincaré per a sistemes polinòmics bidimensionals.',
      creditsHow: 'Clica al disc per afegir òrbites (t > 0 en blau, t < 0 en rosa), explora els punts a l’infinit i alterna entre Poincaré (suau) i Pla (x, y).',
      creditsAuthor: 'Autoria: Luiz Antonio Ribeiro de Santana',
      creditsInst: 'Departament de Matemàtica (DMAT) — Universitat Federal del Paraná (UFPR)',
      creditsRef: 'Base teòrica: compactificació de Poincaré, cartes locals (U1, U2, V1, V2) i anàlisi qualitativa a l’infinit.',
      enter: 'Entrar a Retrat'
    },
    'es': {
      animTitle: 'RETRAT',
      animSub: 'Compactación de Poincaré para campos vectoriales polinómicos planos',
      skip: 'Saltar',
      creditsTitle: 'RETRAT',
      creditsLead: 'Laboratorio interactivo de retratos de fase en el disco de Poincaré para sistemas polinómicos bidimensionales.',
      creditsHow: 'Haz clic en el disco para sembrar órbitas (t > 0 en azul, t < 0 en rosa), inspecciona puntos en el infinito y alterna entre Poincaré (suave) y Plano (x, y).',
      creditsAuthor: 'Autoría: Luiz Antonio Ribeiro de Santana',
      creditsInst: 'Departamento de Matemática (DMAT) — Universidad Federal de Paraná (UFPR)',
      creditsRef: 'Base teórica: compactación de Poincaré, cartas locales (U1, U2, V1, V2) y análisis cualitativo en el infinito.',
      enter: 'Entrar en Retrat'
    }
  };

  function getStrings(lang) {
    return I18N[lang] || I18N['pt-br'];
  }

  function startDiskAnimation(canvas, durationMs) {
    if (!canvas) return () => {};
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};

    let rafId = 0;
    const start = performance.now();

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.min(window.innerWidth * 0.62, window.innerHeight * 0.44, 340);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      canvas.style.width = `${Math.round(size)}px`;
      canvas.style.height = `${Math.round(size)}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return size;
    }

    let size = resize();
    const onResize = () => { size = resize(); };
    window.addEventListener('resize', onResize);

    function frame(now) {
      const t = Math.min(1, (now - start) / Math.max(800, durationMs));
      const cx = size / 2;
      const cy = size / 2;
      const r = size * 0.42;

      ctx.clearRect(0, 0, size, size);

      // Disco externo
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Eixos
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy);
      ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r);
      ctx.stroke();

      // Trajetória animada (t > 0)
      const maxSteps = 220;
      const drawSteps = Math.floor(maxSteps * Math.min(1, t * 1.25));
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= drawSteps; i++) {
        const u = (i / maxSteps) * Math.PI * 4.2;
        const rad = r * (0.28 + 0.42 * (1 - Math.exp(-u * 0.22)) + 0.06 * Math.sin(u * 2));
        const ang = u + 0.25 * Math.sin(u);
        const px = cx + rad * Math.cos(ang);
        const py = cy - rad * Math.sin(ang);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Ramo reverso (t < 0)
      const revSteps = Math.floor(70 * Math.max(0, (t - 0.25) / 0.75));
      if (revSteps > 1) {
        ctx.strokeStyle = '#f472b6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= revSteps; i++) {
          const v = (i / 70) * 1.4;
          const rad = r * Math.min(0.98, 0.48 + 0.36 * v * v);
          const ang = -Math.PI / 2 + 0.35 * v;
          const px = cx + rad * Math.cos(ang);
          const py = cy - rad * Math.sin(ang);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Pontos no infinito
      const poles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
      const alpha = Math.min(1, t * 1.8);
      ctx.fillStyle = `rgba(59, 130, 246, ${alpha})`;
      for (const a of poles) {
        ctx.beginPath();
        ctx.arc(cx + r * Math.cos(a), cy - r * Math.sin(a), 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (t < 1) rafId = window.requestAnimationFrame(frame);
    }

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }

  function initRetratIntro(options = {}) {
    const overlay = document.getElementById(options.overlayId || 'retratIntro');
    const stageAnim = document.getElementById(options.animId || 'introAnimStage');
    const stageCredits = document.getElementById(options.creditsId || 'introCreditsStage');
    const btnEnter = document.getElementById(options.enterBtnId || 'introEnterBtn');
    const btnSkip = document.getElementById(options.skipBtnId || 'introSkipBtn');
    const canvas = document.getElementById(options.canvasId || 'introCanvas');

    if (!overlay || !stageAnim || !stageCredits) return;

    const fadeMs = Number.isFinite(options.fadeMs) ? options.fadeMs : 650;
    const animDurationMs = Number.isFinite(options.animDurationMs) ? options.animDurationMs : 4200;
    let timer = null;
    let finished = false;
    let onCredits = false;
    const stopAnim = startDiskAnimation(canvas, animDurationMs);

    function applyLang() {
      const lang = typeof options.getLang === 'function' ? options.getLang() : 'pt-br';
      const s = getStrings(lang);
      const map = {
        'anim-title': s.animTitle,
        'anim-sub': s.animSub,
        'credits-title': s.creditsTitle,
        'credits-lead': s.creditsLead,
        'credits-how': s.creditsHow,
        'credits-author': s.creditsAuthor,
        'credits-inst': s.creditsInst,
        'credits-ref': s.creditsRef
      };
      for (const [key, val] of Object.entries(map)) {
        const el = overlay.querySelector(`[data-intro="${key}"]`);
        if (el) el.textContent = val;
      }
      if (btnSkip) btnSkip.textContent = s.skip;
      if (btnEnter) btnEnter.textContent = s.enter;
    }

    function showCredits() {
      if (finished || onCredits) return;
      onCredits = true;
      clearTimeout(timer);
      stopAnim();
      stageAnim.classList.remove('is-active');
      stageCredits.classList.add('is-active');
      btnEnter?.focus();
    }

    function enterApp() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      stopAnim();
      document.removeEventListener('keydown', onKeyDown);
      overlay.classList.add('is-fading');
      window.setTimeout(() => {
        overlay.classList.add('is-done');
        overlay.setAttribute('aria-hidden', 'true');
        if (typeof options.onComplete === 'function') options.onComplete();
      }, fadeMs);
    }

    function onKeyDown(ev) {
      if (ev.key !== 'Escape') return;
      if (!onCredits) showCredits();
      else enterApp();
    }

    btnSkip?.addEventListener('click', showCredits);
    btnEnter?.addEventListener('click', enterApp);
    document.addEventListener('keydown', onKeyDown);

    applyLang();
    stageAnim.classList.add('is-active');
    timer = window.setTimeout(showCredits, animDurationMs);

    return { showCredits, enterApp, applyLang };
  }

  window.RetratIntro = { initRetratIntro };
})();
