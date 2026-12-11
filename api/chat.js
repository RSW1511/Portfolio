/*
 * POST /api/chat — streams the portfolio assistant's reply as NDJSON lines:
 *   {"type":"text","text":"..."}                         (repeated)
 *   {"type":"done","spentUsd":0.12,"capUsd":2}           (last line on success)
 *   {"type":"error","code":"user_cap","message":"..."}   (last line on failure)
 *
 * Required environment variables (see README):
 *   ANTHROPIC_API_KEY, VISITOR_SECRET, and Upstash Redis credentials.
 */
import Anthropic from "@anthropic-ai/sdk";
import {buildSystemPrompt} from "../lib/knowledge.js";
import {sanitizeMessages, totalChars} from "../lib/messages.js";
import {identify, ipHash} from "../lib/visitor.js";
import {storeFromEnv, limitsFromEnv, keysFor, checkRate, reserve, settle, spentMicros, BudgetError} from "../lib/budget.js";
import {usageCostMicros, worstCaseMicros, microsToUsd} from "../lib/pricing.js";

export const config = {maxDuration: 60};

const MODEL = process.env.CHAT_MODEL || "claude-opus-5-5";
const MAX_TOKENS = Number(process.env.CHAT_MAX_TOKENS || 1500);
const EFFORT = process.env.CHAT_EFFORT || "low";
// Server-side refusal fallback (beta). On a policy decline the API reruns the
// request on a fallback model inside the same call. Set to "0" to turn off.
const USE_FALLBACK = process.env.CHAT_REFUSAL_FALLBACK !== "0";
// Fallbacks can be served by a different model; reserve and bill at the
// dearest rate that could apply so the cap is never under-counted.
const BILLING_MODELS = USE_FALLBACK ? [MODEL, "claude-opus-4-8"] : [MODEL];

const SYSTEM = buildSystemPrompt();
let client;

function send(res, obj) {
  res.write(`${JSON.stringify(obj)}\n`);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({error: "Method not allowed"});
  }
  const origin = process.env.ALLOWED_ORIGIN;
  if (origin && req.headers.origin && req.headers.origin !== origin) {
    return res.status(403).json({error: "Forbidden"});
  }
  const secret = process.env.VISITOR_SECRET;
  const store = storeFromEnv();
  if (!secret || !store || !process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({error: "The assistant is not configured yet."});
  }

  const body = typeof req.body === "string" ? safeJson(req.body) : req.body;
  const messages = sanitizeMessages(body?.messages);
  if (!messages) return res.status(400).json({error: "Send a messages array that ends with a user message."});

  const visitor = identify(req, secret);
  if (visitor.setCookie) res.setHeader("Set-Cookie", visitor.setCookie);
  const keys = keysFor(visitor.id, ipHash(req, secret));
  const limits = limitsFromEnv();

  res.writeHead(200, {
    "Content-Type": "application/x-ndjson; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Accel-Buffering": "no"
  });

  let reserved = 0;
  try {
    await checkRate(store, keys, limits);
    reserved = worstCaseMicros({inputChars: SYSTEM.length + totalChars(messages), maxTokens: MAX_TOKENS}, ...BILLING_MODELS);
    await reserve(store, keys, limits, reserved);
  } catch (err) {
    if (err instanceof BudgetError) {
      send(res, {type: "error", code: err.code, message: err.message, capUsd: microsToUsd(limits.user)});
      return res.end();
    }
    console.error("budget store error", err);
    send(res, {type: "error", code: "unavailable", message: "The assistant is temporarily unavailable."});
    return res.end();
  }

  client ??= new Anthropic();
  const api = USE_FALLBACK ? client.beta.messages : client.messages;
  const params = {
    model: MODEL,
    max_tokens: MAX_TOKENS,
    output_config: {effort: EFFORT},
    system: [{type: "text", text: SYSTEM, cache_control: {type: "ephemeral"}}],
    messages,
    ...(USE_FALLBACK ? {betas: ["server-side-fallback-2026-07-01"], fallbacks: "default"} : {})
  };

  const stream = api.stream(params);
  let clientGone = false;
  res.on("close", () => {
    if (!res.writableEnded) {
      clientGone = true;
      stream.abort();
    }
  });
  let sentText = false;
  stream.on("text", delta => {
    sentText = true;
    send(res, {type: "text", text: delta});
  });

  try {
    const final = await stream.finalMessage();
    const actual = usageCostMicros(final.usage, ...BILLING_MODELS, final.model);
    await settle(store, keys, reserved, actual);
    if (final.stop_reason === "refusal") {
      send(res, {type: "text", text: "\n\nSorry, I can't help with that. Feel free to ask about Rohan's experience, projects or skills."});
    } else if (final.stop_reason === "max_tokens") {
      send(res, {type: "text", text: " …"});
    }
    const spent = await spentMicros(store, keys);
    send(res, {type: "done", spentUsd: microsToUsd(spent), capUsd: microsToUsd(limits.user)});
  } catch (err) {
    // On an aborted or failed stream the real usage is unknown, so the
    // worst-case reservation stays charged. API errors returned before any
    // output was generated are refunded.
    if (!clientGone && !sentText && err instanceof Anthropic.APIError && err.status) {
      await settle(store, keys, reserved, 0).catch(() => {});
    }
    if (!clientGone) {
      console.error("chat stream error", err?.status, err?.message);
      const message = err instanceof Anthropic.RateLimitError
        ? "The assistant is busy right now. Please try again in a moment."
        : "Something went wrong. Please try again, or email Rohan directly.";
      send(res, {type: "error", code: "upstream", message});
    }
  }
  if (!res.writableEnded) res.end();
}

function safeJson(s) {
  try { return JSON.parse(s); } catch { return null; }
}
