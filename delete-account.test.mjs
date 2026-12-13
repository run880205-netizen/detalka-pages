import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { deleteAccountWithCredentials } from "./delete-account.mjs";

const config = {
  supabaseUrl: "https://example.supabase.co",
  publishableKey: "sb_publishable_test",
  deleteAccountUrl: "https://example.supabase.co/functions/v1/delete-account",
  email: "buyer@example.com",
  password: "correct-horse-battery",
};

function response(status, body) {
  return { ok: status >= 200 && status < 300, json: async () => body };
}

test("authenticates by password then requests immediate account deletion with the verified bearer", async () => {
  const calls = [];
  const result = await deleteAccountWithCredentials({
    ...config,
    fetchImpl: async (url, options) => {
      calls.push({ url: String(url), options });
      return calls.length === 1
        ? response(200, { access_token: "verified-access-token" })
        : response(200, { deleted: true });
    },
  });
  assert.deepEqual(result, { deleted: true });
  assert.match(calls[0].url, /\/auth\/v1\/token\?grant_type=password$/);
  assert.equal(JSON.parse(calls[0].options.body).password, config.password);
  assert.equal(calls[1].options.headers.Authorization, "Bearer verified-access-token");
  assert.deepEqual(JSON.parse(calls[1].options.body), {});
  assert.equal(calls.length, 2);
});

test("invalid credentials never call the account deletion endpoint", async () => {
  let calls = 0;
  await assert.rejects(
    deleteAccountWithCredentials({ ...config, fetchImpl: async () => { calls += 1; return response(400, { error: "invalid_grant" }); } }),
    /credentials_invalid/,
  );
  assert.equal(calls, 1);
});

test("protected administrator accounts are not deleted", async () => {
  let calls = 0;
  await assert.rejects(
    deleteAccountWithCredentials({ ...config, fetchImpl: async () => {
      calls += 1;
      return calls === 1 ? response(200, { access_token: "verified-access-token" }) : response(403, { code: "protected_account" });
    } }),
    /protected_account/,
  );
  assert.equal(calls, 2);
});

test("a failed deletion does not report success", async () => {
  let calls = 0;
  await assert.rejects(
    deleteAccountWithCredentials({ ...config, fetchImpl: async () => {
      calls += 1;
      return calls === 1 ? response(200, { access_token: "verified-access-token" }) : response(500, { code: "delete_failed" });
    } }),
    /delete_failed/,
  );
});

test("never creates an account or sends an email confirmation link", async () => {
  let calls = 0;
  await deleteAccountWithCredentials({ ...config, fetchImpl: async () => {
    calls += 1;
    return calls === 1 ? response(200, { access_token: "verified-access-token" }) : response(200, { deleted: true });
  } });
  assert.equal(calls, 2);
});

test("public page stays open without prior login and uses email plus password fields", async () => {
  const page = await readFile(new URL("./index.html", import.meta.url), "utf8");
  assert.match(page, /<body data-page="delete">/);
  assert.match(page, /id="email"[^>]*type="email"/);
  assert.match(page, /id="password"[^>]*type="password"[^>]*autocomplete="current-password"/);
  assert.equal((page.match(/id="password"/g) || []).length, 1, "the password input must appear exactly once");
  assert.equal((page.match(/for="password"/g) || []).length, 1, "the password label must appear exactly once");
  assert.match(page, /class="deletion-card-brand"/);
  assert.match(page, /Деталька/);
  assert.match(page, /<h1 data-i18n="deleteFormTitle"/);
});

test("site deletion flow does not use email OTP or create a manual request", async () => {
  const app = await readFile(new URL("./app.js", import.meta.url), "utf8");
  const policy = await readFile(new URL("./privacy.html", import.meta.url), "utf8");
  assert.match(app, /deleteAccountWithCredentials/);
  assert.doesNotMatch(app, /\/auth\/v1\/otp/);
  assert.doesNotMatch(policy, /одноразове посилання|одноразовая ссылка|one-time confirmation link/);
  assert.match(policy, /лист із посиланням не надсилається/);
  assert.match(policy, /no confirmation email link is sent/);
});

test("successful account deletion clears credentials and leaves only one success message", async () => {
  const page = await readFile(new URL("./index.html", import.meta.url), "utf8");
  const app = await readFile(new URL("./app.js", import.meta.url), "utf8");
  const css = await readFile(new URL("./styles.css", import.meta.url), "utf8");
  assert.match(page, /id="form-status" class="form-status"/);
  assert.match(page, /id="deletion-success"[^>]*hidden[^>]*data-i18n="deletionSuccess"/);
  assert.match(app, /email\.value = "";/);
  assert.match(app, /password\.value = "";/);
  assert.match(app, /status\.textContent = "";/);
  assert.match(app, /status\.hidden = true;/);
  assert.match(app, /form\.hidden = true;/);
  assert.match(app, /successMessage\.hidden = false;/);
  assert.match(app, /deletionSuccess:"Ваш аккаунт успешно удалён"/);
  assert.ok(css.includes("#request-form[hidden] {\n  display: none !important;"));
});
