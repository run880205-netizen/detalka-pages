(() => {
  const supported = new Set(["uk", "ru", "en"]);
  const titles = {
    privacy: {
      uk: "Політика конфіденційності — Деталька",
      ru: "Политика конфиденциальности — Деталька",
      en: "Privacy policy — Detalka"
    },
    offer: {
      uk: "Публічна оферта та умови купівлі — Деталька",
      ru: "Публичная оферта и условия покупки — Деталька",
      en: "Public Offer and Purchase Terms — Detalka"
    }
  };

  function readSavedLanguage() {
    try {
      const saved = localStorage.getItem("detalka-language");
      if (supported.has(saved)) return saved;
    } catch {
      // The page still works with its document language when storage is unavailable.
    }
    return supported.has(document.documentElement.lang) ? document.documentElement.lang : "uk";
  }

  function writeSavedLanguage(language) {
    try {
      localStorage.setItem("detalka-language", language);
    } catch {
      // Language switching remains available for the current page.
    }
  }

  function preserveSectionForLanguage(language) {
    const match = decodeURIComponent(window.location.hash.slice(1)).match(/^(uk|ru|en)-(.+)$/);
    if (!match) return;
    const target = document.querySelector(
      `[data-legal-lang="${language}"] [data-section="${match[2]}"]`
    );
    if (!target) return;
    const nextHash = `#${target.id}`;
    if (window.location.hash !== nextHash) {
      history.replaceState(null, "", `${window.location.pathname}${window.location.search}${nextHash}`);
    }
    target.scrollIntoView({ block: "start" });
  }

  function showLanguage(language, { persist = false } = {}) {
    if (!supported.has(language)) return;

    document.querySelectorAll("[data-legal-lang]").forEach((node) => {
      const visible = node.dataset.legalLang === language;
      node.hidden = !visible;
      node.setAttribute("aria-hidden", String(!visible));
      if ("inert" in node) node.inert = !visible;
    });

    document.querySelectorAll("[data-lang]").forEach((button) => {
      const selected = button.dataset.lang === language;
      button.setAttribute("aria-pressed", String(selected));
    });

    document.documentElement.lang = language;
    const title = titles[document.body.dataset.page]?.[language];
    if (title) document.title = title;
    if (persist) writeSavedLanguage(language);
    preserveSectionForLanguage(language);
  }

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => showLanguage(button.dataset.lang, { persist: true }));
  });

  showLanguage(readSavedLanguage());
})();
