export async function deleteAccountWithCredentials({ supabaseUrl, publishableKey, deleteAccountUrl, email, password, fetchImpl = fetch }) {
  const tokenUrl = new URL("/auth/v1/token", supabaseUrl);
  tokenUrl.searchParams.set("grant_type", "password");
  const authResponse = await fetchImpl(tokenUrl, {
    method: "POST",
    headers: { apikey: publishableKey, "content-type": "application/json" },
    body: JSON.stringify({ email: email.trim(), password }),
  });
  const authBody = await authResponse.json().catch(() => ({}));
  if (!authResponse.ok || typeof authBody?.access_token !== "string") {
    if ([400, 401, 404].includes(authResponse.status)) throw new Error("credentials_invalid");
    if (authResponse.status === 429) throw new Error("auth_rate_limited");
    throw new Error("auth_failed");
  }
  const response = await fetchImpl(deleteAccountUrl, {
    method: "POST",
    headers: { apikey: publishableKey, Authorization: `Bearer ${authBody.access_token}`, "content-type": "application/json" },
    body: "{}",
  });
  const body = await response.json().catch(() => ({}));
  if (response.status === 401 || response.status === 404) throw new Error("credentials_invalid");
  if (!response.ok) throw new Error(body?.code === "protected_account" ? "protected_account" : "delete_failed");
  if (body?.deleted !== true) throw new Error("delete_failed");
  return { deleted: true };
}
