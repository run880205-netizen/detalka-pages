import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [app, index, privacy, deletion] = await Promise.all([
  readFile(new URL('../app.js', import.meta.url), 'utf8'),
  readFile(new URL('../index.html', import.meta.url), 'utf8'),
  readFile(new URL('../privacy.html', import.meta.url), 'utf8'),
  readFile(new URL('../delete-account.mjs', import.meta.url), 'utf8'),
]);

const locales = Object.fromEntries(['uk', 'ru', 'en'].map((locale) => {
  const start = app.indexOf(`  ${locale}: {`);
  const candidates = [app.indexOf('\n  },', start), app.indexOf('\n};', start)].filter((value) => value >= 0);
  const end = Math.min(...candidates);
  assert.notEqual(start, -1, `missing ${locale} dictionary`);
  assert.notEqual(end, -1, `unterminated ${locale} dictionary`);
  return [locale, app.slice(start, end)];
}));

test('deletion page translation keys exist in Ukrainian, Russian, and English', () => {
  const keys = [...index.matchAll(/data-i18n="([^"]+)"/g)].map((match) => match[1]);
  for (const [locale, dictionary] of Object.entries(locales)) {
    for (const key of keys) assert.match(dictionary, new RegExp(`\\b${key}\\s*:`), `${locale}.${key}`);
  }
});

test('public deletion page uses a single email field and neutral confirmation responses', () => {
  assert.match(index, /<h1 data-i18n="deleteFormTitle">Видалення акаунта Деталька<\/h1>/);
  assert.match(index, /<input id="email"[^>]*type="email"/);
  assert.doesNotMatch(index, /<select\b|<textarea\b|request-type|id="message"/);
  assert.match(index, /deletionWarning/);
  assert.match(app, /requestDeletionMagicLink/);
  assert.match(deletion, /create_user:\s*false/);
  assert.match(app, /deletionCheckEmail/);
  assert.match(deletion, /Authorization:\s*`Bearer \$\{accessToken\}`/);
  assert.match(app, /history\.replaceState\(null, "",/);
});

test('privacy policy describes confirmed deletion and anonymized retained order data in all languages', () => {
  const deletionSections = [...privacy.matchAll(/<section id="deletion">([\s\S]*?)<\/section>/g)].map((match) => match[1]);
  assert.equal(deletionSections.length, 3);
  for (const [index, section] of deletionSections.entries()) {
    assert.match(section, /<h2>[^<]*(?:account|deletion|аккаунт|акаунт|видалення|удалени)[^<]*<\/h2>/i, `deletion heading ${index}`);
    assert.match(section, /one-time|одноразов\w*|одноразов\w*/i, `confirmation link ${index}`);
    assert.match(section, /anonymi[sz]|знеособлен|обезлич/i, `anonymized records ${index}`);
    assert.match(section, /Telegram.*TurboSMS|TurboSMS.*Telegram/i, `third-party notifications ${index}`);
  }
});
