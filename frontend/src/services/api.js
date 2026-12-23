
const API_BASE_URL = import.meta.env.VITE_API_URL;

async function apiRequest(url, options = {}) {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Something went wrong.");
  }

  return result.data;
}

export function getServices() {
  return apiRequest("/services");
}

export function getServiceBySlug(slug) {
  return apiRequest(`/services/${slug}`);
}

export function submitEnquiry(payload) {
  return apiRequest("/enquiries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function sendEnquiryOtp(trackingId, channel = "SMS") {
  return apiRequest(`/enquiries/${trackingId}/send-otp`, {
    method: "POST",
    body: JSON.stringify({ channel }),
  });
}

export function verifyEnquiryOtp(trackingId, otp) {
  return apiRequest(`/enquiries/${trackingId}/verify-otp`, {
    method: "POST",
    body: JSON.stringify({ otp }),
  });
}
