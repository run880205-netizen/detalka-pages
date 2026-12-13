export async function submitDeletionRequest({ supabaseUrl, publishableKey, deletionRequestUrl, email, fetchImpl = fetch }) {
  const response = await fetchImpl(deletionRequestUrl, {
    method: "POST",
    headers: { apikey: publishableKey, "content-type": "application/json" },
    body: JSON.stringify({ email: email.trim(), requestType: "deletion", message: "" }),
  });
  const body = await response.json().catch(() => ({}));
  if (response.status === 400 && body?.code === "invalid_email") throw new Error("invalid_email");
  if (response.status === 429 || body?.code === "too_many_requests") throw new Error("too_many_requests");
  if (!response.ok || body?.received !== true) throw new Error("request_failed");
  return { received: true };
}
