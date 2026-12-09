// Central API base URL.
//
// In production (e.g. Vercel) set VITE_API_URL to the deployed backend URL.
// Locally it falls back to the dev server on port 3001.
export const API = import.meta.env.VITE_API_URL || "http://localhost:3001";
