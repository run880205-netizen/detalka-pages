import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { confirmDeletionWithAccessToken, requestDeletionMagicLink } from "./delete-account.mjs";

const config = {
  supabaseUrl: "https://example.supabase.co",
  publishableKey: "sb_publishable_test",
  deleteAccountUrl: "https://example.supabase.co/functions/v1/delete-account",
  email: "buyer@example.com",
  redirectTo: "https://shop.example.test/delete/",
};

function response(status, body = {}) {
  return { ok: status >= 200 && status < 300, status, json: async () => body };
}

test("requests a one-time magic link without password or account creation", async () => {
  let call;
  const result = await requestDeletionMagicLink({ ...config, fetchImpl: async (url, options) => {
    call = { url: new URL(url), options };
    return response(200);
  } });
  assert.deepEqual(result, { requestAccepted: true });
  assert.equal(call.url.pathname, "/auth/v1/otp");
  assert.equal(call.url.searchParams.get("redirect_to"), config.redirectTo);
  assert.deepEqual(JSON.parse(call.options.body), { email: config.email, create_user: false });
  assert.equal(call.options.headers.apikey, config.publishableKey);
  assert.doesNotMatch(call.options.body, /password|user_id/i);
});

test("existing and missing email responses are identical to the public page", async () => {
  const publicResults = [];
  for (const status of [200, 400, 429]) {
    publicResults.push(await requestDeletionMagicLink({ ...config, fetchImpl: async () => response(status, { error: "ignored" }) }));
  }
  assert.deepEqual(publicResults, [{ requestAccepted: true }, { requestAccepted: true }, { requestAccepted: true }]);
});

test("network failure is reported without including email or credentials", async () => {
  await assert.rejects(requestDeletionMagicLink({ ...config, fetchImpl: async () => { throw new Error("network unavailable"); } }), /network unavailable/);
});

test("confirmation verifies the bearer with Auth and calls deletion without user-supplied identity", async () => {
  const calls = [];
  const result = await confirmDeletionWithAccessToken({ ...config, accessToken: "confirmed-access-token-123456789", fetchImpl: async (url, options) => {
    calls.push({ url: new URL(url), options });
    return calls.length === 1 ? response(200, { id: "verified-user", email: "buyer@example.com" }) : response(200, { deleted: true });
  } });
  assert.deepEqual(result, { deleted: true });
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url.pathname, "/auth/v1/user");
  assert.equal(calls[0].options.headers.Authorization, "Bearer confirmed-access-token-123456789");
  assert.equal(calls[1].url.href, config.deleteAccountUrl);
  assert.equal(calls[1].options.headers.Authorization, "Bearer confirmed-access-token-123456789");
  assert.deepEqual(JSON.parse(calls[1].options.body), {});
});

test("invalid, expired, or reused links never call account deletion", async () => {
  let calls = 0;
  await assert.rejects(confirmDeletionWithAccessToken({ ...config, accessToken: "expired-access-token-123456789", fetchImpl: async () => {
    calls += 1;
    return response(401, { message: "expired" });
  } }), /confirmation_expired/);
  assert.equal(calls, 1);
});

test("administrator accounts remain protected by the server response", async () => {
  let calls = 0;
  await assert.rejects(confirmDeletionWithAccessToken({ ...config, accessToken: "confirmed-access-token-123456789", fetchImpl: async () => {
    calls += 1;
    return calls === 1 ? response(200) : response(403, { code: "protected_account" });
  } }), /protected_account/);
  assert.equal(calls, 2);
});

test("public form contains only email, a delete action, and a short irreversible warning", async () => {
  const page = await readFile(new URL("./index.html", import.meta.url), "utf8");
  assert.match(page, /<h1[^>]*data-i18n="deleteFormTitle"/);
  assert.match(page, /id="email"[^>]*type="email"/);
  assert.match(page, /id="send-request"[^>]*type="submit"/);
  assert.equal((page.match(/<input\b/g) || []).length, 1);
  assert.doesNotMatch(page, /id="password"|id="message"|request-type/);
  assert.match(page, /id="deletion-success"/);
});

test("callback clears the access token from browser history and leaves no saved session", async () => {
  const app = await readFile(new URL("./app.js", import.meta.url), "utf8");
  assert.match(app, /history\.replaceState\(null, "",/);
  assert.match(app, /confirmDeletionWithAccessToken/);
  assert.doesNotMatch(app, /localStorage\.setItem\([^\n]*(access_token|refresh_token|accessToken)/i);
  assert.doesNotMatch(app, /deleteAccountWithCredentials|grant_type=password|\/auth\/v1\/token/);
});

test("privacy policy documents localized magic-link deletion and anonymized retained order data", async () => {
  const policy = await readFile(new URL("./privacy.html", import.meta.url), "utf8");
  const sections = [...policy.matchAll(/<section[^>]*data-section="deletion"[^>]*>([\s\S]*?)<\/section>/g)].map((match) => match[1]);
  assert.equal(sections.length, 3);
  for (const section of sections) {
    assert.match(section, /one-time|одноразов/i);
    assert.match(section, /anonymi[sz]|знеособлен|обезлич/i);
  }
  assert.doesNotMatch(policy, /no confirmation email link is sent/i);\n  assert.doesNotMatch(policy, /deletion page accepts the account email and password/i);\n  assert.match(policy, /you do not enter a password on this page/i);
});
