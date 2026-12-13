export async function deleteAccountWithCredentials({
  supabaseUrl,
  publishableKey,
  deleteAccountUrl,
  email,
  password,
  fetchImpl = fetch,
  createClientImpl,
}) {
  const createClient = createClientImpl ?? (await import("https://esm.sh/@supabase/supabase-js@2.120.0")).createClient;
  const supabase = createClient(supabaseUrl, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) {
    const code = error.code ?? error.errorCode ?? "";
    if (code === "email_not_confirmed") throw new Error("email_not_confirmed");
    if (error.status === 429 || code === "over_request_rate_limit" || code === "over_email_send_rate_limit") {
      throw new Error("auth_rate_limited");
    }
    if (code === "email_address_invalid" || code === "validation_failed") throw new Error("email_invalid");
    throw new Error("credentials_invalid");
  }

  const accessToken = data?.session?.access_token;
  if (!accessToken) throw new Error("auth_session_missing");

  const response = await fetchImpl(deleteAccountUrl, {
    method: "POST",
    headers: {
      apikey: publishableKey,
      authorization: "Bearer " + accessToken,
      "content-type": "application/json",
    },
    body: "{}",
  });
  const body = await response.json().catch(() => ({}));
  if (response.ok && body?.deleted === true) return { deleted: true };
  if (body?.code === "protected_account") throw new Error("protected_account");
  if (response.status === 401 || body?.code === "not_authenticated" || body?.code === "invalid_session") {
    throw new Error("auth_session_missing");
  }
  if (response.status === 429 || body?.code === "too_many_requests") throw new Error("auth_rate_limited");
  throw new Error("delete_failed");
}
