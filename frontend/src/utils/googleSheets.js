const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function submitQuery(query) {
  try {
    const response = await fetch(`${API_URL}/api/queries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(query),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Query submission failed.");
    }

    return {
      success: true,
      message: result.message,
    };
  } catch (error) {
    console.error("Query submission error:", error);

    return {
      success: false,
      message: error.message || "Unable to submit your query.",
    };
  }
}