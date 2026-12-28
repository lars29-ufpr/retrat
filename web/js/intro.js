(function () {
  const I18N = {
    'pt-br': {
      skip: 'Pular',
      soundOn: 'Ativar som',
      soundOff: 'Silenciar',
      creditsTitle: 'RETRAT',
      creditsLead: 'Laboratório interativo de retratos de fase no disco de Poincaré para sistemas polinomiais bidimensionais.',
      creditsHow: 'Clique no disco para semear órbitas (t > 0 em azul, t < 0 em rosa), inspecione pontos no infinito e alterne entre Poincaré (suave) e Plano (x, y).',
      creditsAuthor: 'Autoria: Luiz Antonio Ribeiro de Santana',
      creditsInst: 'Departamento de Matemática (DMAT) — Universidade Federal do Paraná (UFPR)',
      creditsRef: 'Base teórica: compactificação de Poincaré, cartas locais (U1, U2, V1, V2) e análise qualitativa no infinito.',
      enter: 'Entrar no Retrat'
    },
    'en': {
      skip: 'Skip',
      soundOn: 'Enable sound',
      soundOff: 'Mute',
      creditsTitle: 'RETRAT',
      creditsLead: 'Interactive phase-portrait laboratory on the Poincaré disk for two-dimensional polynomial systems.',
      creditsHow: 'Click the disk to seed orbits (t > 0 in blue, t < 0 in pink), inspect points at infinity, and switch between Poincaré (smooth) and Plane (x, y).',
      creditsAuthor: 'Author: Luiz Antonio Ribeiro de Santana',
      creditsInst: 'Department of Mathematics (DMAT) — Federal University of Paraná (UFPR)',
      creditsRef: 'Theoretical basis: Poincaré compactification, local charts (U1, U2, V1, V2), and qualitative dynamics at infinity.',
      enter: 'Enter Retrat'
    },
    'ca': {
      skip: 'Omet',
      soundOn: 'Activa el so',
      soundOff: 'Silencia',
      creditsTitle: 'RETRAT',
      creditsLead: 'Laboratori interactiu de retrats de fase al disc de Poincaré per a sistemes polinòmics bidimensionals.',
      creditsHow: 'Clica al disc per afegir òrbites (t > 0 en blau, t < 0 en rosa), explora els punts a l’infinit i alterna entre Poincaré (suau) i Pla (x, y).',
      creditsAuthor: 'Autoria: Luiz Antonio Ribeiro de Santana',
      creditsInst: 'Departament de Matemàtica (DMAT) — Universitat Federal del Paraná (UFPR)',
      creditsRef: 'Base teòrica: compactificació de Poincaré, cartes locals (U1, U2, V1, V2) i anàlisi qualitativa a l’infinit.',
      enter: 'Entrar a Retrat'
    },
    'es': {
      skip: 'Saltar',
      soundOn: 'Activar sonido',
      soundOff: 'Silenciar',
      creditsTitle: 'RETRAT',
      creditsLead: 'Laboratorio interactivo de retratos de fase en el disco de Poincaré para sistemas polinómicos bidimensionales.',
      creditsHow: 'Haz clic en el disco para sembrar órbitas (t > 0 en azul, t < 0 en rosa), inspecciona puntos en el infinito y alterna entre Poincaré (suave) y Plano (x, y).',
      creditsAuthor: 'Autoría: Luiz Antonio Ribeiro de Santana',
      creditsInst: 'Departamento de Matemática (DMAT) — Universidad Federal de Paraná (UFPR)',
      creditsRef: 'Base teórica: compactación de Poincaré, cartas locales (U1, U2, V1, V2) y análisis cualitativo en el infinito.',
      enter: 'Entrar en Retrat'
    }
  };

  function detectBrowserLang() {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    for (const raw of candidates) {
      const tag = String(raw || '').toLowerCase();
      if (!tag) continue;
      if (tag === 'pt-br' || tag.startsWith('pt')) return 'pt-br';
      if (tag === 'ca' || tag.startsWith('ca-')) return 'ca';
      if (tag === 'es' || tag.startsWith('es-')) return 'es';
      if (tag === 'en' || tag.startsWith('en-')) return 'en';
    }
    return 'pt-br';
  }

  function getStrings(lang) {
    return I18N[lang] || I18N['pt-br'];
  }

  function initRetratIntro(options = {}) {
    const overlay = document.getElementById(options.overlayId || 'retratIntro');
    const stageAnim = document.getElementById(options.animId || 'introAnimStage');
    const stageCredits = document.getElementById(options.creditsId || 'introCreditsStage');
    const btnEnter = document.getElementById(options.enterBtnId || 'introEnterBtn');
    const btnSkip = document.getElementById(options.skipBtnId || 'introSkipBtn');
    const btnSound = document.getElementById(options.soundBtnId || 'introSoundBtn');
    const video = document.getElementById(options.videoId || 'introVideo');

    if (!overlay || !stageAnim || !stageCredits) return;

    const fadeMs = Number.isFinite(options.fadeMs) ? options.fadeMs : 650;
    const stageFadeMs = Number.isFinite(options.stageFadeMs) ? options.stageFadeMs : 550;
    const holdAfterVideoMs = Number.isFinite(options.holdAfterVideoMs) ? options.holdAfterVideoMs : 900;
    const fallbackMs = Number.isFinite(options.fallbackMs) ? options.fallbackMs : 15000;

    let timer = null;
    let creditsTimer = null;
    let finished = false;
    let onCredits = false;

    function syncSoundLabel() {
      if (!btnSound || !video) return;
      const explicitLang = typeof options.getLang === 'function' ? options.getLang() : '';
      const lang = explicitLang || detectBrowserLang();
      const s = getStrings(lang);
      btnSound.textContent = video.muted ? s.soundOn : s.soundOff;
      btnSound.setAttribute('aria-pressed', String(!video.muted));
    }

    function toggleSound() {
      if (!video) return;
      video.muted = !video.muted;
      if (!video.muted) {
        const p = video.play?.();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
      syncSoundLabel();
    }

    function stopVideo() {
      if (!video) return;
      try { video.pause(); } catch (_) {}
    }

    function applyLang() {
      const lang = typeof options.getLang === 'function' ? options.getLang() : 'pt-br';
      const s = getStrings(lang);
      const map = {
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
      syncSoundLabel();
    }

    function showCreditsNow() {
      if (finished || onCredits) return;
      onCredits = true;
      clearTimeout(timer);
      clearTimeout(creditsTimer);
      stopVideo();
      stageAnim.classList.remove('is-visible');
      window.setTimeout(() => {
        stageAnim.classList.remove('is-active');
        stageCredits.classList.add('is-active');
        window.requestAnimationFrame(() => {
          stageCredits.classList.add('is-visible');
          btnEnter?.focus();
        });
      }, stageFadeMs);
    }

    function showCredits() {
      if (finished || onCredits || creditsTimer) return;
      creditsTimer = window.setTimeout(showCreditsNow, holdAfterVideoMs);
    }

    function enterApp() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      clearTimeout(creditsTimer);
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
      if (ev.key === 'm' || ev.key === 'M') {
        toggleSound();
        return;
      }
      if (ev.key !== 'Escape') return;
      if (!onCredits && !creditsTimer) showCreditsNow();
      else enterApp();
    }

    btnSkip?.addEventListener('click', showCreditsNow);
    btnEnter?.addEventListener('click', enterApp);
    btnSound?.addEventListener('click', toggleSound);
    document.addEventListener('keydown', onKeyDown);

    if (video) {
      video.addEventListener('ended', showCredits, { once: true });
      video.addEventListener('error', showCredits, { once: true });
      // Tenta reproduzir com som; se o navegador bloquear, cai para muted sem travar
      video.muted = false;
      const playWithSound = video.play?.();
      if (playWithSound && typeof playWithSound.catch === 'function') {
        playWithSound.catch(() => {
          video.muted = true;
          const playMuted = video.play?.();
          if (playMuted && typeof playMuted.catch === 'function') playMuted.catch(() => {});
          syncSoundLabel();
        });
      }
    }

    applyLang();
    stageAnim.classList.add('is-active');
    window.requestAnimationFrame(() => stageAnim.classList.add('is-visible'));
    timer = window.setTimeout(showCredits, fallbackMs);

    return { showCredits: showCreditsNow, enterApp, applyLang, toggleSound };
  }

  window.RetratIntro = { initRetratIntro };
})();
