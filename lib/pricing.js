/*
 * Claude API pricing in USD per million tokens (first-party API rates).
 * Cache writes use the 5-minute TTL rate (1.25x input).
 * Spend is tracked in integer micro-dollars (1 USD = 1_000_000) so Redis
 * counters stay exact.
 */
export const PRICES = {
  "claude-opus-5-5": {input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5},
  "claude-opus-4-8": {input: 5, output: 25, cacheRead: 0.5, cacheWrite: 6.25},
  "claude-sonnet-5-5": {input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5},
  "claude-sonnet-5": {input: 2, output: 10, cacheRead: 0.2, cacheWrite: 2.5},
  "claude-haiku-5-5": {input: 0.1, output: 0.5, cacheRead: 0.01, cacheWrite: 0.125}
};

// Unknown models are billed at the most expensive rate in the table, so the
// cap can only over-count, never under-count.
const FALLBACK_RATE = Object.values(PRICES).reduce((max, r) => ({
  input: Math.max(max.input, r.input),
  output: Math.max(max.output, r.output),
  cacheRead: Math.max(max.cacheRead, r.cacheRead),
  cacheWrite: Math.max(max.cacheWrite, r.cacheWrite)
}));

export const MICRO = 1_000_000;

export function rateFor(...models) {
  const rates = models.map(m => PRICES[m] ?? FALLBACK_RATE);
  return rates.reduce((a, b) => ({
    input: Math.max(a.input, b.input),
    output: Math.max(a.output, b.output),
    cacheRead: Math.max(a.cacheRead, b.cacheRead),
    cacheWrite: Math.max(a.cacheWrite, b.cacheWrite)
  }));
}

/** Actual cost of a response in micro-dollars, from its `usage` block. */
export function usageCostMicros(usage, ...models) {
  const r = rateFor(...models);
  const usd =
    ((usage.input_tokens ?? 0) * r.input +
      (usage.cache_creation_input_tokens ?? 0) * r.cacheWrite +
      (usage.cache_read_input_tokens ?? 0) * r.cacheRead +
      (usage.output_tokens ?? 0) * r.output) /
    MICRO;
  return Math.ceil(usd * MICRO);
}

/**
 * Worst-case cost of a request before it runs: every input token billed at
 * the cache-write rate (the dearest input rate) and the full max_tokens of
 * output. Used to reserve budget up front.
 */
export function worstCaseMicros({inputChars, maxTokens}, ...models) {
  const r = rateFor(...models);
  // ~3 characters per token is a conservative (high) estimate for English.
  const inputTokens = Math.ceil(inputChars / 3);
  const usd = (inputTokens * Math.max(r.input, r.cacheWrite) + maxTokens * r.output) / MICRO;
  return Math.ceil(usd * MICRO);
}

export const usdToMicros = usd => Math.round(Number(usd) * MICRO);
export const microsToUsd = micros => micros / MICRO;
