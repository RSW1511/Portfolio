import {test} from "node:test";
import assert from "node:assert/strict";
import {usageCostMicros, worstCaseMicros, rateFor, usdToMicros} from "../lib/pricing.js";

test("prices a typical Opus 5.5 response", () => {
  const micros = usageCostMicros(
    {input_tokens: 1000, cache_creation_input_tokens: 0, cache_read_input_tokens: 5000, output_tokens: 300},
    "claude-opus-5-5"
  );
  // 1000*4 + 5000*0.2 + 300*20 = 4000 + 1000 + 6000 = 11000 micro-USD
  assert.equal(micros, 11000);
});

test("unknown models bill at the highest known rate", () => {
  assert.deepEqual(rateFor("some-future-model"), {input: 5, output: 25, cacheRead: 0.5, cacheWrite: 6.25});
});

test("served model dearer than requested model wins", () => {
  assert.equal(rateFor("claude-opus-5-5", "claude-opus-4-8").output, 25);
});

test("worst case always covers the actual cost", () => {
  const worst = worstCaseMicros({inputChars: 30000, maxTokens: 1500}, "claude-opus-5-5");
  const actual = usageCostMicros({input_tokens: 10000, output_tokens: 1500}, "claude-opus-5-5");
  assert.ok(worst >= actual);
});

test("usd conversion", () => {
  assert.equal(usdToMicros("2"), 2_000_000);
});
