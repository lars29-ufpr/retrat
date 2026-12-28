(function () {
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

    function showCredits() {
      if (finished) return;
      clearTimeout(timer);
      stageAnim.classList.remove('is-active');
      stageCredits.classList.add('is-active');
    }

    function enterApp() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      overlay.classList.add('is-fading');
      window.setTimeout(() => {
        overlay.classList.add('is-done');
        overlay.setAttribute('aria-hidden', 'true');
        if (typeof options.onComplete === 'function') options.onComplete();
      }, fadeMs);
    }

    btnSkip?.addEventListener('click', showCredits);
    btnEnter?.addEventListener('click', enterApp);

    stageAnim.classList.add('is-active');
    timer = window.setTimeout(showCredits, animDurationMs);

    return { showCredits, enterApp };
  }

  window.RetratIntro = { initRetratIntro };
})();
