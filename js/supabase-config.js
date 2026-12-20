// Public client-side Supabase config (the publishableKey is a public anon key safe for browsers with RLS;
// never put service_role, SESSION_SECRET, or GEMINI_API_KEY here).
// When running via server.js, /js/supabase-config.js is served dynamically from environment variables.
window.SPLUS_SUPABASE_CONFIG = Object.freeze({
  url: "https://awhcmgyoldepoghxmtfs.supabase.co",
  publishableKey: "sb_publishable_z0XE84bwp4vKDoZ0jAIuHw_dLhUd6jE",
  turnstileSiteKey: ""
});
