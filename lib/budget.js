/*
 * Spend ledger for the chat assistant.
 *
 * Every request first RESERVES its worst-case cost against three counters:
 *   - the visitor (signed cookie)        -> USER_CAP_USD, default $2.00
 *   - the visitor's IP address           -> IP_CAP_USD, default $6.00
 *   - the whole site, per UTC day        -> DAILY_CAP_USD, default $25.00
 * If any counter would go over its cap the reservation is rolled back and the
 * request is refused before Claude is called. After the response, the
 * reservation is SETTLED to the real cost from the API's usage block.
 * Counters are integer micro-dollars, updated atomically with INCRBY, so
 * concurrent requests cannot overspend.
 */
import {Redis} from "@upstash/redis";
import {usdToMicros} from "./pricing.js";

const DAY = 86400;

export function limitsFromEnv(env = process.env) {
  return {
    user: usdToMicros(env.USER_CAP_USD ?? 2),
    ip: usdToMicros(env.IP_CAP_USD ?? 6),
    daily: usdToMicros(env.DAILY_CAP_USD ?? 25),
    perMinute: Number(env.REQUESTS_PER_MINUTE ?? 10)
  };
}

/** In-memory store with the same subset of the Redis API. Dev and tests only. */
export function memoryStore() {
  const m = new Map();
  return {
    async incrby(k, n) { const v = (m.get(k) ?? 0) + n; m.set(k, v); return v; },
    async get(k) { return m.get(k) ?? null; },
    async expire() { return 1; }
  };
}

export function storeFromEnv(env = process.env) {
  const url = env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN;
  if (url && token) return new Redis({url, token});
  if (env.ALLOW_MEMORY_BUDGET === "1") return memoryStore();
  // Fail closed: without a durable ledger the cap cannot be enforced.
  return null;
}

const today = () => new Date().toISOString().slice(0, 10);

export function keysFor(visitorId, ipHash) {
  return {
    user: `chat:spend:user:${visitorId}`,
    ip: `chat:spend:ip:${ipHash}`,
    daily: `chat:spend:day:${today()}`,
    rate: `chat:rate:${visitorId}:${Math.floor(Date.now() / 60000)}`
  };
}

export class BudgetError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

export async function checkRate(store, keys, limits) {
  const n = await store.incrby(keys.rate, 1);
  if (n === 1) await store.expire(keys.rate, 120);
  if (n > limits.perMinute) {
    throw new BudgetError("rate_limited", "You're sending messages quickly. Please wait a minute and try again.");
  }
}

/** Atomically reserve `micros` on all counters, or throw and roll back. */
export async function reserve(store, keys, limits, micros) {
  const plan = [
    [keys.user, limits.user, 180 * DAY, "user_cap", "You've reached this assistant's per-visitor limit. Please email Rohan directly; he'd love to hear from you."],
    [keys.ip, limits.ip, 180 * DAY, "ip_cap", "This network has reached the assistant's usage limit. Please email Rohan directly."],
    [keys.daily, limits.daily, 2 * DAY, "daily_cap", "The assistant has reached today's usage limit. Please try again tomorrow or email Rohan directly."]
  ];
  const done = [];
  for (const [key, cap, ttl, code, msg] of plan) {
    const total = await store.incrby(key, micros);
    done.push(key);
    if (total === micros) await store.expire(key, ttl);
    if (total > cap) {
      await Promise.all(done.map(k => store.incrby(k, -micros)));
      throw new BudgetError(code, msg);
    }
  }
}

/** Replace a reservation with the real cost (can be negative: a refund). */
export async function settle(store, keys, reservedMicros, actualMicros) {
  const delta = actualMicros - reservedMicros;
  if (delta !== 0) {
    await Promise.all([keys.user, keys.ip, keys.daily].map(k => store.incrby(k, delta)));
  }
}

export async function spentMicros(store, keys) {
  return Number((await store.get(keys.user)) ?? 0);
}
