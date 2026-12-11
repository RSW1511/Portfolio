import {test} from "node:test";
import assert from "node:assert/strict";
import {buildSystemPrompt} from "../lib/knowledge.js";

test("system prompt is deterministic so the prompt cache hits", () => {
  assert.equal(buildSystemPrompt(), buildSystemPrompt());
});

test("system prompt covers every section of the portfolio", () => {
  const s = buildSystemPrompt();
  for (const needle of ["Patriot Enterprises", "ICCSAI", "MS in Business Analytics", "Lean Six Sigma", "Pitch Presentation Analyzer", "github.com/RSW1511"]) {
    assert.ok(s.includes(needle), needle);
  }
});
