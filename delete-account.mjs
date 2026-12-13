export async function requestDeletionMagicLink({ supabaseUrl, publishableKey, email, redirectTo, fetchImpl = fetch }) {
  const endpoint = new URL("/auth/v1/otp", supabaseUrl);
  endpoint.searchParams.set("redirect_to", redirectTo);
  // Supabase's GoTrue OTP endpoint accepts create_user=false. Every HTTP
  // response receives the same public result to prevent account enumeration.
  await fetchImpl(endpoint, {
    method: "POST",
    headers: { apikey: publishableKey, "content-type": "application/json" },
    body: JSON.stringify({ email: email.trim(), create_user: false }),
  });
  return { requestAccepted: true };
}

export async function confirmDeletionWithAccessToken({ supabaseUrl, publishableKey, accessToken, deleteAccountUrl, fetchImpl = fetch }) {
  if (typeof accessToken !== "string" || accessToken.length < 20) throw new Error("confirmation_expired");
  const identity = await fetchImpl(new URL("/auth/v1/user", supabaseUrl), {
    method: "GET",
    headers: { apikey: publishableKey, Authorization: `Bearer ${accessToken}` },
  });
  if (!identity.ok) throw new Error("confirmation_expired");

  const response = await fetchImpl(deleteAccountUrl, {
    method: "POST",
    headers: {
      apikey: publishableKey,
      Authorization: `Bearer ${accessToken}`,
      "content-type": "application/json",
    },
    body: "{}",
  });
  const body = await response.json().catch(() => ({}));
  if (response.status === 401 || response.status === 404) throw new Error("confirmation_expired");
  if (!response.ok) throw new Error(body?.code === "protected_account" ? "protected_account" : "delete_failed");
  if (body?.deleted !== true) throw new Error("delete_failed");
  return { deleted: true };
}
