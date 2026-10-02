(function () {
  const STORAGE_KEY = "mir_lang";
  const LANGS = ["ru", "uz", "kz"];

  const langLabels = { ru: "RU", uz: "UZ", kz: "KZ" };

  const translations = window.__MIR_I18N__ || {};

  function migrateStorage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "kk") {
      localStorage.setItem(STORAGE_KEY, "kz");
    }
  }

  function getLang() {
    migrateStorage();
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && translations[saved] ? saved : "ru";
  }

  function resolve(dict, key) {
    if (!dict || !key) return undefined;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    const parts = key.split(".");
    let cur = dict;
    for (let i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== "object") return undefined;
      cur = cur[parts[i]];
    }
    return typeof cur === "string" ? cur : undefined;
  }

  function t(key, fallback) {
    const lang = getLang();
    const dict = translations[lang] || {};
    const val = resolve(dict, key);
    if (val !== undefined) return val;
    const ruVal = resolve(translations.ru, key);
    if (ruVal !== undefined) return ruVal;
    return fallback !== undefined ? fallback : key;
  }

  function getBodymapData() {
    const lang = getLang();
    const dict = translations[lang] || translations.ru || {};
    return dict.bodymapData || (translations.ru && translations.ru.bodymapData) || {};
  }

  function htmlLang(code) {
    if (code === "kz") return "kk";
    if (code === "uz") return "uz";
    return "ru";
  }

  function applyTranslations(lang) {
    const dict = translations[lang] || {};
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = resolve(dict, key);
      if (val === undefined) return;
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = resolve(dict, key);
      if (val !== undefined) el.placeholder = val;
    });
    document.querySelectorAll("[data-i18n-option]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-option");
      const val = resolve(dict, key);
      if (val !== undefined) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      const val = resolve(dict, key);
      if (val !== undefined) el.setAttribute("aria-label", val);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      const val = resolve(dict, key);
      if (val !== undefined) el.setAttribute("alt", val);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      const val = resolve(dict, key);
      if (val !== undefined) el.setAttribute("title", val);
    });
  }

  function updateSwitcher(lang) {
    document.querySelectorAll(".lang-switcher__btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
  }

  function setLang(lang) {
    if (!translations[lang]) return;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = htmlLang(lang);
    applyTranslations(lang);
    updateSwitcher(lang);
    document.dispatchEvent(new CustomEvent("mir:langchange", { detail: { lang } }));
  }

  function initSwitcher() {
    document.querySelectorAll(".lang-switcher").forEach(function (switcher) {
      if (switcher.dataset.initialized) return;
      switcher.dataset.initialized = "1";
      switcher.setAttribute("data-i18n-aria", "common.langSwitcher");

      Object.keys(langLabels).forEach(function (code) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lang-switcher__btn";
        btn.dataset.lang = code;
        btn.textContent = langLabels[code];
        btn.setAttribute("aria-label", langLabels[code]);
        btn.addEventListener("click", function () {
          setLang(code);
        });
        switcher.appendChild(btn);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    migrateStorage();
    initSwitcher();
    setLang(getLang());
  });

  window.MirI18n = {
    getLang: getLang,
    setLang: setLang,
    t: t,
    getBodymapData: getBodymapData,
    translations: translations,
    applyTranslations: applyTranslations
  };
})();
