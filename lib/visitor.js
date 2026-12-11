/*
 * Anonymous visitor identity: a random id in an HttpOnly cookie, signed with
 * HMAC so it cannot be forged to reset or borrow someone else's budget.
 * The IP is only ever stored as a keyed hash.
 */
import {createHmac, randomUUID, timingSafeEqual} from "node:crypto";

export const COOKIE = "rw_vid";

const sign = (id, secret) => createHmac("sha256", secret).update(id).digest("base64url");

export function verify(value, secret) {
  if (typeof value !== "string") return null;
  const [id, sig] = value.split(".");
  if (!id || !sig) return null;
  const expected = Buffer.from(sign(id, secret));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  return id;
}

export function parseCookies(header = "") {
  return Object.fromEntries(
    header.split(";").map(p => p.trim()).filter(Boolean).map(p => {
      const i = p.indexOf("=");
      return [p.slice(0, i), decodeURIComponent(p.slice(i + 1))];
    })
  );
}

/** Returns {id, setCookie} where setCookie is a header value when a new id was issued. */
export function identify(req, secret) {
  const existing = verify(parseCookies(req.headers.cookie)[COOKIE], secret);
  if (existing) return {id: existing, setCookie: null};
  const id = randomUUID();
  const setCookie = `${COOKIE}=${id}.${sign(id, secret)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${180 * 86400}`;
  return {id, setCookie};
}

export function ipHash(req, secret) {
  const fwd = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(fwd) ? fwd[0] : fwd)?.split(",")[0].trim() || req.headers["x-real-ip"] || req.socket?.remoteAddress || "unknown";
  return createHmac("sha256", secret).update(`ip:${ip}`).digest("base64url").slice(0, 22);
}
