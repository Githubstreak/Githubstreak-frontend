const PRODUCTION_API = "https://api.ggithubstreak.com";
const DEVELOPMENT_API = "http://localhost:3001";

/**
 * Resolve the backend API base URL.
 * VITE_API_URL wins when set so local and preview builds can point at any API.
 */
export const resolveApiBase = (env = import.meta.env) => {
  if (env?.VITE_API_URL) return env.VITE_API_URL;
  return env?.DEV ? DEVELOPMENT_API : PRODUCTION_API;
};
