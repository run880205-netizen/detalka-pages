import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [app, index, privacy] = await Promise.all([
  readFile(new URL('../app.js', import.meta.url), 'utf8'),
  readFile(new URL('../index.html', import.meta.url), 'utf8'),
  readFile(new URL('../privacy.html', import.meta.url), 'utf8'),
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

test('privacy policy explains app deletion, the manual website request, and retained orders in all languages', () => {
  const deletionSections = [...privacy.matchAll(/<section id="deletion">([\s\S]*?)<\/section>/g)].map((match) => match[1]);
  assert.equal(deletionSections.length, 3);
  for (const [index, section] of deletionSections.entries()) {
    assert.match(section, /<h2>[^<]*(?:account|аккаунт|акаунт)[^<]*<\/h2>/i, `deletion heading ${index}`);
    assert.match(section, /<a href="index\.html">/i, `website form ${index}`);
    assert.match(section, /manual|вручну|вручную/i, `manual review ${index}`);
    assert.match(section, /order history|истори[яю] заказ|історі[яю] замов/i, `retained orders ${index}`);
  }
});
