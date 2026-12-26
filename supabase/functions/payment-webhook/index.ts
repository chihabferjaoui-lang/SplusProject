import {
  corsHeaders,
  errorResponse,
  InputError,
  jsonResponse,
  readText,
} from "../_shared/http.ts";
import { createServiceClient } from "../_shared/service-client.ts";

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function parsePaddleSignature(header: string | null): { ts: string; h1: string } | null {
  if (!header) return null;
  let ts = "";
  let h1 = "";
  for (const part of header.split(";")) {
    const [k, v] = part.trim().split("=");
    if (k === "ts" && v) ts = v.trim();
    if (k === "h1" && v) h1 = v.trim().toLowerCase();
  }
  return ts && h1 ? { ts, h1 } : null;
}

async function verifySignature(
  rawBody: string,
  signatureHeader: string | null,
  paddleSignatureHeader: string | null,
): Promise<{ ok: boolean; isPaddle: boolean }> {
  if (paddleSignatureHeader) {
    const paddleSecret = Deno.env.get("PADDLE_WEBHOOK_SECRET") ?? Deno.env.get("PAYMENT_WEBHOOK_SECRET");
    const parsed = parsePaddleSignature(paddleSignatureHeader);
    if (!paddleSecret || !parsed) return { ok: false, isPaddle: true };
    const expected = await hmacSha256Hex(paddleSecret, `${parsed.ts}:${rawBody}`);
    return { ok: parsed.h1 === expected, isPaddle: true };
  }

  const secret = Deno.env.get("PAYMENT_WEBHOOK_SECRET") ?? Deno.env.get("WEBHOOK_SECRET");
  if (!secret || !signatureHeader) return { ok: false, isPaddle: false };
  const normalized = signatureHeader.trim().toLowerCase();
  const expected = await hmacSha256Hex(secret, rawBody);
  return { ok: normalized.replace(/^sha256=/i, "") === expected || normalized === expected, isPaddle: false };
}

Deno.serve(async (request) => {
  const cors = corsHeaders(request);
  if (request.method === "OPTIONS") {
    return new Response(null, { status: cors ? 204 : 403, headers: cors ?? undefined });
  }
  if (request.method !== "POST") {
    return jsonResponse({ error: "Use POST for this endpoint." }, 405, cors);
  }

  try {
    const rawBody = await request.text();
    const signature = request.headers.get("x-signature") ?? request.headers.get("X-Signature");
    const paddleSignature = request.headers.get("paddle-signature") ?? request.headers.get("Paddle-Signature");
    const { ok: signed, isPaddle } = await verifySignature(rawBody, signature, paddleSignature);
    if (!signed) {
      return jsonResponse({ error: "Webhook signature is invalid." }, 401, cors);
    }

    let payload: unknown;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      throw new InputError("Send a valid JSON webhook payload.");
    }
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      throw new InputError("Send a valid JSON webhook payload.");
    }

    const event = payload as Record<string, unknown>;
    const provider = isPaddle ? "paddle" : (readText(event, "provider", 64, false, 1) || "unknown");
    const providerEventId = readText(event, "event_id", 256, false, 1)
      || readText(event, "providerEventId", 256, false, 1)
      || readText(event, "eventId", 256, false, 1)
      || crypto.randomUUID();
    const status = readText(event, "event_type", 64, false, 1)
      || readText(event, "status", 32, false, 1)
      || "received";

    const supabase = createServiceClient();
    const { error: insertError } = await supabase.from("payment_webhook_events").upsert(
      {
        provider,
        provider_event_id: providerEventId,
        processed_at: new Date().toISOString(),
      },
      { onConflict: "provider,provider_event_id" },
    );
    if (insertError) throw insertError;

    return jsonResponse({ ok: true, provider, providerEventId, status }, 200, cors);
  } catch (error) {
    return errorResponse(error, cors);
  }
});
