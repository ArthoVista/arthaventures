const API_URL = import.meta.env.VITE_API_URL;

export async function submitQuery(query) {
  if (!API_URL) {
    console.error("VITE_API_URL is not set.");
    return {
      success: false,
      message: "Service configuration error. Please contact us on WhatsApp.",
    };
  }

  try {
    const response = await fetch(`${API_URL}/api/queries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(query),
    });

    // Guard: if the response is not JSON (e.g. an HTML error page),
    // don't try to parse it — surface a clean message instead.
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error(
        `Server returned an unexpected response (HTTP ${response.status}). Please try again or contact us on WhatsApp.`
      );
    }

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Query submission failed.");
    }

    return { success: true, message: result.message };
  } catch (error) {
    console.error("Query submission error:", error);
    return {
      success: false,
      message:
        error.message ||
        "Unable to submit your query. Please try again or contact us on WhatsApp.",
    };
  }
}
