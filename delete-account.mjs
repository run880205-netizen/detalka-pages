export async function deleteAccountWithCredentials({
  supabaseUrl,
  publishableKey,
  deleteAccountUrl,
  email,
  password,
  fetchImpl = fetch,
}) {
  const base = String(supabaseUrl ?? "").trim().replace(/\/$/, "");
  const key = String(publishableKey ?? "").trim();
  const normalizedEmail = String(email ?? "").trim();
  const suppliedPassword = String(password ?? "");
  if (!base.startsWith("https://") || !key.startsWith("sb_publishable_") ||
      !String(deleteAccountUrl ?? "").startsWith("https://") ||
      !normalizedEmail || !suppliedPassword) {
    throw new Error("invalid_input");
  }

  const tokenUrl = new URL(`${base}/auth/v1/token`);
  tokenUrl.searchParams.set("grant_type", "password");
  let authResponse;
  try {
    authResponse = await fetchImpl(tokenUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key },
      body: JSON.stringify({ email: normalizedEmail, password: suppliedPassword }),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error("auth_unavailable");
  }
  const session = await authResponse.json().catch(() => ({}));
  if (!authResponse.ok || typeof session.access_token !== "string" || !session.access_token) {
    // Do not reveal whether an email address exists.
    throw new Error("credentials_invalid");
  }

  let deletionResponse;
  try {
    deletionResponse = await fetchImpl(deleteAccountUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${session.access_token}`,
      },
      body: "{}",
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error("delete_unavailable");
  }
  const result = await deletionResponse.json().catch(() => ({}));
  if (deletionResponse.ok && result.deleted === true) return { deleted: true };
  if (result.code === "protected_account") throw new Error("protected_account");
  if (result.code === "invalid_session") throw new Error("credentials_invalid");
  throw new Error("delete_failed");
}
