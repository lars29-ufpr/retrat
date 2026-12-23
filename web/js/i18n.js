(function () {
  function createI18nController({ translations, getLang, onAfterApply }) {
    function applyLang() {
      const lang = getLang();
      const dict = translations[lang] || translations.en || {};
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
      });
      if (typeof onAfterApply === 'function') {
        onAfterApply(lang, dict);
      }
    }

    return { applyLang };
  }

  window.RetratI18n = { createI18nController };
})();
