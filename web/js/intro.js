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

  function initRetratIntro(options = {}) {
    const overlay = document.getElementById(options.overlayId || 'retratIntro');
    const stageAnim = document.getElementById(options.animId || 'introAnimStage');
    const stageCredits = document.getElementById(options.creditsId || 'introCreditsStage');
    const btnEnter = document.getElementById(options.enterBtnId || 'introEnterBtn');
    const btnSkip = document.getElementById(options.skipBtnId || 'introSkipBtn');
    const video = document.getElementById(options.videoId || 'introVideo');

    if (!overlay || !stageAnim || !stageCredits) return;

    const fadeMs = Number.isFinite(options.fadeMs) ? options.fadeMs : 650;
    const fallbackMs = Number.isFinite(options.fallbackMs) ? options.fallbackMs : 12000;
    let timer = null;
    let finished = false;
    let onCredits = false;

    function stopVideo() {
      if (!video) return;
      try { video.pause(); } catch (_) {}
    }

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
      stopVideo();
      stageAnim.classList.remove('is-active');
      stageCredits.classList.add('is-active');
      btnEnter?.focus();
    }

    function enterApp() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      stopVideo();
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

    if (video) {
      video.addEventListener('ended', showCredits, { once: true });
      video.addEventListener('error', showCredits, { once: true });
      const playPromise = video.play?.();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }

    applyLang();
    stageAnim.classList.add('is-active');
    timer = window.setTimeout(showCredits, fallbackMs);

    return { showCredits, enterApp, applyLang };
  }

  window.RetratIntro = { initRetratIntro };
})();
