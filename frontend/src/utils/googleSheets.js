const API_URL = import.meta.env.VITE_API_URL;

// Direct Google Apps Script URL — used as fallback when the Express
// backend is unreachable. Keep in sync with backend/.env value.
const DIRECT_SHEETS_URL = import.meta.env.VITE_SHEETS_URL || "";

/* ── helpers ─────────────────────────────────────────── */

async function postToBackend(query) {
  const response = await fetch(`${API_URL}/api/queries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(query),
  });

  const ct = response.headers.get("content-type") || "";
  if (!ct.includes("application/json")) {
    throw new Error(
      `Server returned HTTP ${response.status}. Please try again or reach us on WhatsApp.`
    );
  }

  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || "Submission failed.");
  }
  return result;
}

async function postDirectToSheets(query) {
  if (!DIRECT_SHEETS_URL) throw new Error("No direct sheets URL configured.");

  const form = new URLSearchParams();
  form.append("name",    query.name);
  form.append("phone",   query.phone);
  form.append("email",   query.email    || "");
  form.append("service", query.service  || "");
  form.append("message", query.message);
  form.append("source",  query.source   || "Website");

  const response = await fetch(DIRECT_SHEETS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
    redirect: "follow",
  });

  if (!response.ok) throw new Error(`Sheets responded with HTTP ${response.status}.`);

  const result = await response.json();
  if (!result.success) throw new Error(result.message || "Sheets write failed.");
  return result;
}

/* ── public API ───────────────────────────────────────── */

export async function submitQuery(query) {
  // Primary: Express backend
  if (API_URL) {
    try {
      await postToBackend(query);
      return { success: true, message: "Your query has been submitted successfully." };
    } catch (err) {
      console.warn("Backend submission failed, trying direct fallback:", err.message);
      // Fall through to direct path
    }
  }

  // Fallback: Google Apps Script directly
  if (DIRECT_SHEETS_URL) {
    try {
      await postDirectToSheets(query);
      return { success: true, message: "Your query has been submitted successfully." };
    } catch (err) {
      console.error("Direct sheets fallback also failed:", err.message);
      return {
        success: false,
        message: "Unable to submit your query right now. Please contact us on WhatsApp.",
      };
    }
  }

  // Neither configured
  console.error("No API_URL or SHEETS_URL configured.");
  return {
    success: false,
    message: "Service not configured. Please contact us directly on WhatsApp.",
  };
}
