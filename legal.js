(() => {
  const supported = new Set(["uk", "ru", "en"]);
  const titles = {
    privacy: { uk: "Політика конфіденційності — Деталька", ru: "Политика конфиденциальности — Деталька", en: "Privacy policy — Detalka" },
    offer: { uk: "Публічна оферта та умови купівлі — Деталька", ru: "Публичная оферта и условия покупки — Деталька", en: "Public Offer and Purchase Terms — Detalka" }
  };
  function showLanguage(language) {
    if (!supported.has(language)) return;
    document.querySelectorAll("[data-legal-lang]").forEach((node) => { node.hidden = node.dataset.legalLang !== language; });
    document.documentElement.lang = language;
    const title = titles[document.body.dataset.page]?.[language];
    if (title) document.title = title;
  }
  const saved = localStorage.getItem("detalka-language");
  showLanguage(supported.has(saved) ? saved : (supported.has(document.documentElement.lang) ? document.documentElement.lang : "uk"));
  document.querySelectorAll("[data-lang]").forEach((button) => button.addEventListener("click", () => showLanguage(button.dataset.lang)));
})();
