(function () {
  const I18N = {
    'pt-br': {
      animSub: 'Disco de Poincaré — animação inicial',
      skip: 'Pular',
      creditsDesc: 'Retratos de fase no disco de Poincaré para campos polinomiais planos.',
      creditsMeta: 'Departamento de Matemática — UFPR · Luiz Antonio Ribeiro de Santana',
      enter: 'Entrar'
    },
    'en': {
      animSub: 'Poincaré disk — opening animation',
      skip: 'Skip',
      creditsDesc: 'Phase portraits on the Poincaré disk for planar polynomial vector fields.',
      creditsMeta: 'Department of Mathematics — UFPR · Luiz Antonio Ribeiro de Santana',
      enter: 'Enter'
    },
    'ca': {
      animSub: 'Disc de Poincaré — animació inicial',
      skip: 'Omet',
      creditsDesc: 'Retrats de fase al disc de Poincaré per a camps vectorials polinòmics plans.',
      creditsMeta: 'Departament de Matemàtica — UFPR · Luiz Antonio Ribeiro de Santana',
      enter: 'Entrar'
    },
    'es': {
      animSub: 'Disco de Poincaré — animación inicial',
      skip: 'Saltar',
      creditsDesc: 'Retratos de fase en el disco de Poincaré para campos vectoriales polinómicos planos.',
      creditsMeta: 'Departamento de Matemática — UFPR · Luiz Antonio Ribeiro de Santana',
      enter: 'Entrar'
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

    if (!overlay || !stageAnim || !stageCredits) return;

    const fadeMs = Number.isFinite(options.fadeMs) ? options.fadeMs : 650;
    const animDurationMs = Number.isFinite(options.animDurationMs) ? options.animDurationMs : 4200;
    let timer = null;
    let finished = false;
    let onCredits = false;

    function applyLang() {
      const lang = typeof options.getLang === 'function' ? options.getLang() : 'pt-br';
      const s = getStrings(lang);
      const animSub = overlay.querySelector('[data-intro="anim-sub"]');
      const creditsDesc = overlay.querySelector('[data-intro="credits-desc"]');
      const creditsMeta = overlay.querySelector('[data-intro="credits-meta"]');
      if (animSub) animSub.textContent = s.animSub;
      if (btnSkip) btnSkip.textContent = s.skip;
      if (creditsDesc) creditsDesc.textContent = s.creditsDesc;
      if (creditsMeta) creditsMeta.textContent = s.creditsMeta;
      if (btnEnter) btnEnter.textContent = s.enter;
    }

    function showCredits() {
      if (finished || onCredits) return;
      onCredits = true;
      clearTimeout(timer);
      stageAnim.classList.remove('is-active');
      stageCredits.classList.add('is-active');
      btnEnter?.focus();
    }

    function enterApp() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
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
