// One helper for every call to our Express API.
// VITE_API_URL stays empty when the site and the API share one address
// (the Vite proxy on your computer, or the /api rewrite on Render).
const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export async function apiRequest(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(API_URL + path, {
      method,
      credentials: "include", // send the session cookie with the request
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Can't reach the store server. Check your connection and try again.");
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status}).`);
  }
  return data;
}
