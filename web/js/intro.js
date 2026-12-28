(function () {
  const I18N = {
    'pt-br': {
      skip: 'Pular',
      soundOn: 'Ativar som',
      soundOff: 'Silenciar',
      creditsTitle: 'RETRAT',
      creditsLead: 'Laboratório interativo de retratos de fase no disco de Poincaré para sistemas polinomiais bidimensionais, parte do ecossistema suite-edo ao lado de dfieldX, pplaneX e dplane.',
      creditsHow: 'Clique no disco para semear órbitas (t > 0 em azul, t < 0 em rosa), inspecione pontos no infinito e alterne entre Poincaré (suave) e Plano (x, y).',
      creditsAuthor: 'Autoria: Prof. Dr. Luiz Antonio Ribeiro de Santana — Departamento de Matemática (DMAT), Universidade Federal do Paraná (UFPR).',
      creditsInst: 'Agradecimentos: referência ao P4-7.0.1 (GSD-UAB, LGPL-3.0 / GPL-3.0, preservando LICENSE e COPYING.LESSER), ao padrão de créditos do dplane e aos colegas do DMAT/UFPR (Prof. Dr. José Renato Ramos Barbosa e Profa. Dra. Elizabeth Wegner Karas).',
      creditsRef: 'Base teórica: compactificação de Poincaré, cartas locais (U1, U2, V1, V2) e análise qualitativa no infinito.',
      enter: 'Entrar no Retrat'
    },
    'en': {
      skip: 'Skip',
      soundOn: 'Enable sound',
      soundOff: 'Mute',
      creditsTitle: 'RETRAT',
      creditsLead: 'Interactive phase-portrait laboratory on the Poincaré disk for two-dimensional polynomial systems, part of the suite-edo ecosystem alongside dfieldX, pplaneX, and dplane.',
      creditsHow: 'Click the disk to seed orbits (t > 0 in blue, t < 0 in pink), inspect points at infinity, and switch between Poincaré (smooth) and Plane (x, y).',
      creditsAuthor: 'Author: Prof. Dr. Luiz Antonio Ribeiro de Santana — Department of Mathematics (DMAT), Federal University of Paraná (UFPR).',
      creditsInst: 'Acknowledgments: reference to P4-7.0.1 (GSD-UAB, LGPL-3.0 / GPL-3.0, preserving LICENSE and COPYING.LESSER), the dplane credits style, and DMAT/UFPR colleagues (Prof. Dr. José Renato Ramos Barbosa and Prof. Dr. Elizabeth Wegner Karas).',
      creditsRef: 'Theoretical basis: Poincaré compactification, local charts (U1, U2, V1, V2), and qualitative dynamics at infinity.',
      enter: 'Enter Retrat'
    },
    'ca': {
      skip: 'Omet',
      soundOn: 'Activa el so',
      soundOff: 'Silencia',
      creditsTitle: 'RETRAT',
      creditsLead: 'Laboratori interactiu de retrats de fase al disc de Poincaré per a sistemes polinòmics bidimensionals, dins l’ecosistema suite-edo amb dfieldX, pplaneX i dplane.',
      creditsHow: 'Clica al disc per afegir òrbites (t > 0 en blau, t < 0 en rosa), explora els punts a l’infinit i alterna entre Poincaré (suau) i Pla (x, y).',
      creditsAuthor: 'Autoria: Prof. Dr. Luiz Antonio Ribeiro de Santana — Departament de Matemàtica (DMAT), Universitat Federal del Paraná (UFPR).',
      creditsInst: 'Agraïments: referència a P4-7.0.1 (GSD-UAB, LGPL-3.0 / GPL-3.0, preservant LICENSE i COPYING.LESSER), a l’estil de crèdits de dplane i als companys del DMAT/UFPR (Prof. Dr. José Renato Ramos Barbosa i Profa. Dra. Elizabeth Wegner Karas).',
      creditsRef: 'Base teòrica: compactificació de Poincaré, cartes locals (U1, U2, V1, V2) i anàlisi qualitativa a l’infinit.',
      enter: 'Entrar a Retrat'
    },
    'es': {
      skip: 'Saltar',
      soundOn: 'Activar sonido',
      soundOff: 'Silenciar',
      creditsTitle: 'RETRAT',
      creditsLead: 'Laboratorio interactivo de retratos de fase en el disco de Poincaré para sistemas polinómicos bidimensionales, dentro del ecosistema suite-edo junto a dfieldX, pplaneX y dplane.',
      creditsHow: 'Haz clic en el disco para sembrar órbitas (t > 0 en azul, t < 0 en rosa), inspecciona puntos en el infinito y alterna entre Poincaré (suave) y Plano (x, y).',
      creditsAuthor: 'Autoría: Prof. Dr. Luiz Antonio Ribeiro de Santana — Departamento de Matemática (DMAT), Universidad Federal de Paraná (UFPR).',
      creditsInst: 'Agradecimientos: referencia a P4-7.0.1 (GSD-UAB, LGPL-3.0 / GPL-3.0, conservando LICENSE y COPYING.LESSER), al estilo de créditos de dplane y a los colegas del DMAT/UFPR (Prof. Dr. José Renato Ramos Barbosa y Prof. Dr. Elizabeth Wegner Karas).',
      creditsRef: 'Base teórica: compactificación de Poincaré, cartas locales (U1, U2, V1, V2) y análisis cualitativo en el infinito.',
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
      const lang = typeof options.getLang === 'function' ? options.getLang() : '';
      const s = getStrings(lang || detectBrowserLang());
      btnSound.textContent = video.muted ? s.soundOn : s.soundOff;
      btnSound.setAttribute('aria-pressed', String(!video.muted));
    }

    function renderLinks() {
      const box = overlay.querySelector('[data-intro-links]');
      if (!box) return;
      const links = Array.isArray(options.links) && options.links.length ? options.links : [
        { label: 'DMAT — UFPR', href: 'http://www.mat.ufpr.br/departamento/index.html' },
        { label: 'UFPR', href: 'https://ufpr.br/' },
        { label: 'Suíte EDO', href: 'https://lars29-ufpr.github.io/suite-edo/' }
      ];
      box.replaceChildren(...links.map((item) => {
        const a = document.createElement('a');
        a.href = item.href;
        a.textContent = item.label;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        return a;
      }));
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
      const explicitLang = typeof options.getLang === 'function' ? options.getLang() : '';
      const lang = explicitLang || detectBrowserLang();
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
      renderLinks();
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
    overlay.addEventListener('pointerdown', () => {
      if (!video || !video.muted) return;
      video.muted = false;
      const p = video.play?.();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      syncSoundLabel();
    }, { once: true });
    document.addEventListener('keydown', onKeyDown);

    if (video) {
      video.addEventListener('ended', showCredits, { once: true });
      video.addEventListener('error', showCredits, { once: true });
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
