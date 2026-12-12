import test from "node:test";
import assert from "node:assert/strict";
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
  assert.equal(JSON.parse(calls[1].options.body), "{}");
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
