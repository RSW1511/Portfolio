import {test} from "node:test";
import assert from "node:assert/strict";
import {identify, verify, ipHash, COOKIE} from "../lib/visitor.js";

const secret = "test-secret";

test("issues a signed cookie and recognises it next time", () => {
  const first = identify({headers: {}}, secret);
  assert.ok(first.setCookie);
  const value = first.setCookie.split(";")[0].slice(COOKIE.length + 1);
  const again = identify({headers: {cookie: `${COOKIE}=${value}`}}, secret);
  assert.equal(again.id, first.id);
  assert.equal(again.setCookie, null);
});

test("rejects a forged cookie", () => {
  assert.equal(verify("someone-else.fake-signature", secret), null);
});

test("hashes the first forwarded IP", () => {
  const a = ipHash({headers: {"x-forwarded-for": "1.2.3.4, 10.0.0.1"}}, secret);
  const b = ipHash({headers: {"x-forwarded-for": "1.2.3.4"}}, secret);
  assert.equal(a, b);
  assert.ok(!a.includes("1.2.3.4"));
});
