// Public client-side Paddle Sandbox config (clientToken and priceIds are public browser values;
// never put PADDLE_WEBHOOK_SECRET or Paddle API keys in client-side files).
// When running via server.js, /js/paddle-config.js is served dynamically from environment variables.
window.SPLUS_PADDLE_CONFIG = Object.freeze({
  env: "sandbox",
  clientToken: "test_f0d8734793ec81b49180cfc1fed",
  prices: {
    "business-english": "pri_01mb3bsekqbtvzcja1dpqn96j7",
    "exam-preparation": "pri_01mb3bhqnb70b8qa8bea2nb5px",
    "day-to-day-english": "pri_01mb3bb2dty3v10rjw1tn0s0vs",
    "private-tutoring": "pri_01mb3atetg95e1qadaxx39t9j8",
    "speaking-classes": "pri_01mb3c8nmhgt3sgkfehjws76g5"
  }
});
