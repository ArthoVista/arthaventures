const {
  GOOGLE_SHEETS_WEB_APP_URL,
} = require("../config/env");

async function saveQueryToGoogleSheets(query) {
  const formData = new URLSearchParams();

  formData.append("name", query.name);
  formData.append("phone", query.phone);
  formData.append("email", query.email || "");
  formData.append("service", query.service || "");
  formData.append("message", query.message);
  formData.append("source", query.source || "Website");

  const response = await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formData.toString(),
    redirect: "follow",
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error("Google Sheets service is unavailable.");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Unable to save query.");
  }

  return true;
}

module.exports = { saveQueryToGoogleSheets };