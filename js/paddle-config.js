// Public client-side Paddle Sandbox config (clientToken and priceIds are public browser values;
// never put PADDLE_WEBHOOK_SECRET or Paddle API keys in client-side files).
// When running via server.js, /js/paddle-config.js is served dynamically from environment variables.
window.SPLUS_PADDLE_CONFIG = Object.freeze({
  env: "sandbox",
  clientToken: "",
  prices: {
    "business-english": "",
    "exam-preparation": "",
    "day-to-day-english": "",
    "private-tutoring": ""
  }
});
