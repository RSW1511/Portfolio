import {test} from "node:test";
import assert from "node:assert/strict";
import {memoryStore, keysFor, reserve, settle, spentMicros, checkRate, BudgetError} from "../lib/budget.js";

const limits = {user: 2_000_000, ip: 6_000_000, daily: 25_000_000, perMinute: 3};

test("reserve then settle charges the actual cost", async () => {
  const s = memoryStore();
  const k = keysFor("v1", "ip1");
  await reserve(s, k, limits, 60_000);
  await settle(s, k, 60_000, 12_000);
  assert.equal(await spentMicros(s, k), 12_000);
});

test("a visitor cannot spend past $2", async () => {
  const s = memoryStore();
  const k = keysFor("v2", "ip2");
  await reserve(s, k, limits, 1_990_000);
  await assert.rejects(reserve(s, k, limits, 60_000), e => e instanceof BudgetError && e.code === "user_cap");
  // rolled back: still exactly the first reservation
  assert.equal(await spentMicros(s, k), 1_990_000);
});

test("IP cap applies across visitor ids", async () => {
  const s = memoryStore();
  for (let i = 0; i < 3; i++) await reserve(s, keysFor(`v-${i}`, "shared"), limits, 1_900_000);
  await assert.rejects(reserve(s, keysFor("v-new", "shared"), limits, 1_000_000), e => e.code === "ip_cap");
});

test("per-minute rate limit", async () => {
  const s = memoryStore();
  const k = keysFor("v3", "ip3");
  for (let i = 0; i < 3; i++) await checkRate(s, k, limits);
  await assert.rejects(checkRate(s, k, limits), e => e.code === "rate_limited");
});
