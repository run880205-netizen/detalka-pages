import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [app, index, privacy, offer, legal, styles, deletion] = await Promise.all([
  readFile(new URL("../app.js", import.meta.url), "utf8"),
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../privacy.html", import.meta.url), "utf8"),
  readFile(new URL("../offer.html", import.meta.url), "utf8"),
  readFile(new URL("../legal.js", import.meta.url), "utf8"),
  readFile(new URL("../styles.css", import.meta.url), "utf8"),
  readFile(new URL("../delete-account.mjs", import.meta.url), "utf8"),
]);

const locales = Object.fromEntries(["uk", "ru", "en"].map((locale) => {
  const start = app.indexOf("  " + locale + ": {");
  const candidates = [app.indexOf("\n  },", start), app.indexOf("\n};", start)].filter((value) => value >= 0);
  const end = Math.min(...candidates);
  assert.notEqual(start, -1, "missing " + locale + " dictionary");
  assert.notEqual(end, -1, "unterminated " + locale + " dictionary");
  return [locale, app.slice(start, end)];
}));

function localeBlock(html, locale) {
  const start = html.indexOf('<div class="policy-locale" data-legal-lang="' + locale + '"');
  assert.notEqual(start, -1, "missing " + locale + " legal content");
  const next = html.indexOf('<div class="policy-locale" data-legal-lang=', start + 1);
  return html.slice(start, next < 0 ? html.length : next);
}

test("deletion page and shared navigation keys exist in all three dictionaries", () => {
  const pages = [index, privacy, offer];
  const keys = pages.flatMap((page) => [...page.matchAll(/data-i18n="([^"]+)"/g)].map((match) => match[1]));
  for (const [locale, dictionary] of Object.entries(locales)) {
    for (const key of new Set(keys)) {
      assert.match(dictionary, new RegExp("\\b" + key + "\\s*:"), locale + "." + key);
    }
  }
});

test("public deletion page uses one email field and explains the one-time confirmation flow", () => {
  assert.match(index, /<h1[^>]*data-i18n="deleteFormTitle"/);
  assert.match(index, /id="email"[^>]*type="email"/);
  assert.match(index, /id="send-request"[^>]*type="submit"/);
  assert.equal((index.match(/<input\b/g) || []).length, 1);
  assert.doesNotMatch(index, /id="password"|id="message"|request-type/);
  assert.match(index, /deleteStepEmail/);
  assert.match(index, /deleteStepLink/);
  assert.match(index, /deleteStepDone/);
  assert.match(index, /deletionWarning/);
  assert.match(app, /requestDeletionMagicLink/);
  assert.match(deletion, /create_user:\s*false/);
  assert.match(app, /deletionCheckEmail/);
  assert.match(app, /history\.replaceState\(null, "",/);
  assert.match(app, /Пароль на цій сторінці вводити не потрібно/);
  assert.match(app, /You do not enter a password on this page/);
});

test("privacy policy has seven structured sections per language with unique anchors", () => {
  const allIds = [...privacy.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(allIds).size, allIds.length, "HTML ids must be unique across language blocks");

  for (const locale of ["uk", "ru", "en"]) {
    const block = localeBlock(privacy, locale);
    const sections = [...block.matchAll(/<section class="policy-card[^"]*" id="([^"]+)" data-section="([^"]+)"/g)];
    assert.equal(sections.length, 7, locale + " must contain seven policy cards");
    assert.deepEqual(sections.map((match) => match[2]), [
      "owner", "data", "recipients", "not-collected", "security", "deletion", "rights"
    ]);
    const anchors = [...block.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
    for (const anchor of anchors) {
      assert.equal(sections.filter((match) => match[1] === anchor).length, 1, locale + " TOC target " + anchor);
    }
    assert.match(block, /3088226545/);
    assert.match(block, /zalizomoto@gmail\.com/);
    assert.match(block, /\+380 96 146 22 69/);
    assert.match(block, /LiqPay/);
    assert.match(block, /Telegram/);
    assert.match(block, /TurboSMS/);
    assert.match(block, /AES-256/);
    assert.match(block, /TLS 1\.2/);
    assert.match(block, /одноразов|one-time/i);
    assert.match(block, /знеособлен|обезлич|anonymi[sz]/i);
    assert.match(block, /Deleted account/);
    assert.match(block, /автоматич|automatic/i);
  }
});

test("privacy policy keeps the required operator, delivery, and store details", () => {
  for (const locale of ["uk", "ru", "en"]) {
    const block = localeBlock(privacy, locale);
    assert.match(block, /Бондаренко|Bondarenko/);
    assert.match(block, /вул\. Трамвайна, 36/);
    assert.match(block, /Вінниця/);
    assert.match(block, /Нова Пошта|Новая Почта|Nova Poshta/);
    assert.match(block, /відділення|отделения|branch/);
    assert.match(block, /поштомат|почтомат|parcel locker/);
  }
});

test("privacy page does not describe password entry for external deletion", () => {
  assert.doesNotMatch(privacy, /На сторінці видалення користувач вводить email і пароль/i);
  assert.doesNotMatch(privacy, /На странице удаления пользователь вводит email и пароль/i);
  assert.doesNotMatch(privacy, /deletion page accepts the account email and password/i);
  assert.match(privacy, /пароль вводити не потрібно/i);
  assert.match(privacy, /you do not enter a password/i);
});

test("legal language script switches one content block and keeps matching section anchors", () => {
  assert.match(legal, /node\.hidden = !visible/);
  assert.match(legal, /aria-pressed/);
  assert.match(legal, /data-section/);
  assert.match(legal, /preserveSectionForLanguage/);
  assert.match(privacy, /data-legal-lang="uk"/);
  assert.match(privacy, /data-legal-lang="ru" hidden/);
  assert.match(privacy, /data-legal-lang="en" hidden/);
});

test("public offer has unique language-scoped section ids", () => {
  const allIds = [...offer.matchAll(/\\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(allIds).size, allIds.length, "offer ids must be unique across language blocks");

  for (const locale of ["uk", "ru", "en"]) {
    const start = offer.indexOf('<div data-legal-lang="' + locale + '"');
    assert.notEqual(start, -1, "missing offer locale " + locale);
    const next = ["uk", "ru", "en"]
      .map((other) => other === locale ? -1 : offer.indexOf('<div data-legal-lang="' + other + '"', start + 1))
      .filter((value) => value >= 0);
    const end = next.length ? Math.min(...next) : offer.length;
    const block = offer.slice(start, end);
    const sections = [...block.matchAll(/<section id="([^"]+)" data-section="([^"]+)"/g)];
    assert.equal(sections.length, 13, locale + " offer sections");
    for (const section of sections) {
      assert.equal(section[1], locale + "-" + section[2]);
    }
  }
});

test("language selection works when browser storage is unavailable", () => {
  assert.match(app, /function readSavedLanguage\\(\\)[\\s\\S]*?try[\\s\\S]*?localStorage\\.getItem/);
  assert.match(app, /localStorage\\.setItem\\("detalka-language", language\\)/);
  assert.match(app, /catch \\{/);
});

test("pages load the ES module app script and responsive legal styles", () => {
  for (const page of [index, privacy, offer]) {
    assert.match(page, /<script type="module" src="app\.js/);
  }
  assert.match(styles, /grid-template-areas: "brand nav language"/);
  assert.match(styles, /policy-grid/);
  assert.match(styles, /overflow-x: auto/);
  assert.match(styles, /@media \(max-width: 560px\)/);
});
