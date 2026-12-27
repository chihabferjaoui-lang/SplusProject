// Paddle Billing v2 Sandbox & Production Checkout Helper

let paddleLoadPromise = null;
let paddleInitializedToken = "";

function getPaddleConfig() {
  return window.SPLUS_PADDLE_CONFIG || { env: "sandbox", clientToken: "", prices: {} };
}

function loadPaddleScript() {
  if (window.Paddle) return Promise.resolve();
  if (!paddleLoadPromise) {
    paddleLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
      script.async = true;
      script.onload = resolve;
      script.onerror = () => reject(new Error("Could not load Paddle.js checkout script."));
      document.head.append(script);
    });
  }
  return paddleLoadPromise;
}

async function ensurePaddleReady(onEvent) {
  const cfg = getPaddleConfig();
  const token = String(cfg.clientToken || "").trim();
  if (!token) {
    throw new Error(
      "Paddle Sandbox client token is not configured yet. Add PADDLE_CLIENT_TOKEN and PADDLE_PRICE_* to your .env secrets."
    );
  }
  await loadPaddleScript();
  if (paddleInitializedToken !== token) {
    if ((cfg.env || "sandbox") === "sandbox") {
      window.Paddle.Environment.set("sandbox");
    }
    window.Paddle.Initialize({
      token,
      eventCallback: (event) => {
        if (typeof onEvent === "function") {
          onEvent(event);
        }
      }
    });
    paddleInitializedToken = token;
  }
  return cfg;
}

export async function openPaddleCheckout({
  programSlug = "business-english",
  programName = "English Program",
  priceId = "",
  customerEmail = "",
  bookingRef = "",
  studentId = "",
  onCompleted = null,
  onStatus = null
} = {}) {
  const report = (msg, isError = false) => {
    if (typeof onStatus === "function") onStatus(msg, isError);
  };

  try {
    report("Initializing Paddle Sandbox checkout…", false);
    const cfg = await ensurePaddleReady((event) => {
      if (event?.name === "checkout.completed") {
        report("Sandbox payment completed! Webhook verification will confirm enrollment.", false);
        if (typeof onCompleted === "function") {
          onCompleted(event.data || {});
        }
      } else if (event?.name === "checkout.closed") {
        report("Checkout closed.", false);
      }
    });

    const resolvedPriceId = String(priceId || cfg.prices?.[programSlug] || "").trim();
    if (!resolvedPriceId) {
      throw new Error(
        `No Paddle Sandbox Price ID is set for "${programName}". Add PADDLE_PRICE_${programSlug.split("-")[0].toUpperCase()} to your .env secrets.`
      );
    }

    let convertedHint = "";
    try {
      if (typeof window.Paddle.PricePreview === "function") {
        const preview = await window.Paddle.PricePreview({
          items: [{ priceId: resolvedPriceId, quantity: 1 }]
        });
        const line = preview?.data?.details?.lineItems?.[0];
        const formatted = line?.formattedTotals?.total;
        const currency = preview?.data?.currencyCode;
        if (formatted && currency) {
          convertedHint = ` Checkout currency: ${formatted} (${currency}).`;
        }
      }
    } catch {
      // Proceed to checkout even if price preview is unavailable
    }

    const openOptions = {
      items: [{ priceId: resolvedPriceId, quantity: 1 }],
      customData: {
        programSlug,
        programName,
        bookingRef: bookingRef || "",
        studentId: studentId || ""
      }
    };
    if (customerEmail && customerEmail.includes("@")) {
      openOptions.customer = { email: customerEmail.trim().toLowerCase() };
    }

    window.Paddle.Checkout.open(openOptions);
    report(`Paddle Sandbox checkout opened.${convertedHint}`, false);
    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Could not open Paddle checkout.";
    report(msg, true);
    return { ok: false, error: msg };
  }
}

window.SPlusPaddle = {
  getConfig: getPaddleConfig,
  openCheckout: openPaddleCheckout
};
