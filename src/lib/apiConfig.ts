const rawApiUrl = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"
).trim();

const withProtocol = /^https?:\/\//i.test(rawApiUrl)
  ? rawApiUrl
  : `https://${rawApiUrl}`;

export const API_ROOT = withProtocol.replace(/\/+$/, "");
