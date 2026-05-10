/**
 * Calls the backend /api/claude endpoint.
 * The backend holds the Anthropic API key securely.
 */
export async function callClaude(messages, useSearch = false) {
  const res = await fetch("/api/claude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, useSearch }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Unknown error" }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }

  const data = await res.json();
  return data.text || "";
}
