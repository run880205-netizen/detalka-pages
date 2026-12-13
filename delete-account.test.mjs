import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { deleteAccountWithCredentials } from "./delete-account.mjs";

const config = {
  supabaseUrl: "https://example.supabase.co",
  publishableKey: "sb_publishable_test",
  deleteAccountUrl: "https://example.supabase.co/functions/v1/delete-account",
  email: "buyer@example.com",
  password: "test-password",
};
const response = (status, body = {}) => ({ ok: status >= 200 && status < 300, status, json: async () => body });
function fakeClient({ signInError = null, accessToken = "user-access-token" } = {}) {
  const calls = [];
  return {
    calls,
    client: {
      auth: {
        signInWithPassword: async (credentials) => {
          calls.push({ type: "signInWithPassword", credentials });
          return signInError
            ? { data: { session: null }, error: signInError }
            : { data: { session: { access_token: accessToken } }, error: null };
        },
      },
    },
  };
}

test("signs in with email/password and immediately calls delete-account with the user session", async () => {
  const fake = fakeClient();
  let request;
  const result = await deleteAccountWithCredentials({
    ...config,
    createClientImpl: (_url, _key, options) => { assert.equal(options.auth.persistSession, false); return fake.client; },
    fetchImpl: async (url, options) => { request = { url, options }; return response(200, { deleted: true }); },
  });
  assert.deepEqual(result, { deleted: true });
  assert.equal(fake.calls[0].type, "signInWithPassword");
  assert.deepEqual(fake.calls[0].credentials, { email: config.email, password: config.password });
  assert.equal(request.url, config.deleteAccountUrl);
  assert.equal(request.options.headers.authorization, "Bearer user-access-token");
  assert.equal(request.options.headers.apikey, config.publishableKey);
  assert.equal(request.options.body, "{}");
});

test("invalid credentials are returned as a clear sign-in error and deletion is not called", async () => {
  const fake = fakeClient({ signInError: { code: "invalid_credentials", status: 400 } });
  let deletionCalled = false;
  await assert.rejects(deleteAccountWithCredentials({
    ...config, createClientImpl: () => fake.client,
    fetchImpl: async () => { deletionCalled = true; return response(200, { deleted: true }); },
  }), /credentials_invalid/);
  assert.equal(deletionCalled, false);
});

test("protected accounts and failed deletion return distinct errors", async () => {
  const fake = fakeClient();
  await assert.rejects(deleteAccountWithCredentials({
    ...config, createClientImpl: () => fake.client,
    fetchImpl: async () => response(403, { code: "protected_account" }),
  }), /protected_account/);
  await assert.rejects(deleteAccountWithCredentials({
    ...config, createClientImpl: () => fake.client,
    fetchImpl: async () => response(500, { code: "delete_failed" }),
  }), /delete_failed/);
});

test("public page asks for email and password and provides password-recovery contact", async () => {
  const page = await readFile(new URL("./index.html", import.meta.url), "utf8");
  assert.match(page, /id="email"[^>]*type="email"/);
  assert.match(page, /id="password"[^>]*type="password"/);
  assert.match(page, /mailto:zalizomoto@gmail\.com/);
  assert.match(page, /id="send-request"[^>]*type="submit"/);
});

test("browser flow signs in and displays the same final deletion status as Android", async () => {
  const app = await readFile(new URL("./app.js", import.meta.url), "utf8");
  assert.match(app, /deleteAccountWithCredentials/);
  assert.match(app, /deletionSuccess:"Акаунт видалено, а пов’язані персональні дані знеособлено/);
  assert.doesNotMatch(app, /submitDeletionRequest|account-deletion-request/);
});

test("privacy policy describes the same password-authenticated immediate deletion flow in all languages", async () => {
  const policy = await readFile(new URL("./privacy.html", import.meta.url), "utf8");
  const sections = [...policy.matchAll(/<section[^>]*data-section="deletion"[^>]*>([\s\S]*?)<\/section>/g)].map((m) => m[1]);
  assert.equal(sections.length, 3);
  for (const section of sections) {
    assert.match(section, /email/i);
    assert.match(section, /password|пароль/i);
    assert.match(section, /delete-account/);
    assert.match(section, /Auth-акаунт|Auth-аккаунт|Auth account/);
  }
  assert.match(policy, /Мінімальні відомості про замовлення можуть зберігатися лише відповідно до вимог закону/);
  assert.match(policy, /Минимальные сведения о заказах могут храниться только согласно требованиям закона/);
  assert.match(policy, /Minimal order records may be retained only as legally required/);
});
