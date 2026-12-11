// Vercel Serverless Function (CommonJS) — Enterprise Admin Authentication
// 5-Layer Security: Server-only ADMIN_PASSWORD, SHA-256 timingSafeEqual, HMAC-SHA256 HttpOnly Cookie, IP Rate Limit
const crypto = require("crypto");

const COOKIE_NAME = "mk_admin_sess";
const SESSION_TTL_SEC = 7200; // 2 hours
const MAX_FAILED = 5;
const LOCK_MS = 15 * 60 * 1000; // 15 minutes

// In-memory IP rate-limit bucket (per warm lambda instance)
const ipBuckets = new Map();

function sha256Buf(str) {
  return crypto.createHash("sha256").update(String(str || ""), "utf8").digest();
}

function getSessionSecret() {
  if (process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  if (!process.env.ADMIN_PASSWORD) return null;
  return crypto.createHash("sha256").update(process.env.ADMIN_PASSWORD + "::mk_xdnha_sess_v1").digest("hex");
}

function signToken(expSec, secret) {
  const payload = `v1.${expSec}`;
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

function parseCookies(req) {
  const out = {};
  const raw = (req.headers && req.headers.cookie) || "";
  raw.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = decodeURIComponent(v);
    }
  });
  return out;
}

function verifyAdminCookie(req) {
  const secret = getSessionSecret();
  if (!secret) return false;
  const cookies = parseCookies(req);
  const tok = cookies[COOKIE_NAME];
  if (!tok || typeof tok !== "string") return false;
  const parts = tok.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;
  const expSec = parseInt(parts[1], 10);
  if (!Number.isFinite(expSec) || Math.floor(Date.now() / 1000) > expSec) return false;
  const expected = signToken(expSec, secret);
  const a = Buffer.from(tok, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function getClientIp(req) {
  const xf = (req.headers && req.headers["x-forwarded-for"]) || "";
  if (xf) return String(xf).split(",")[0].trim();
  return (req.socket && req.socket.remoteAddress) || "unknown";
}

function setSessionCookie(res, token, maxAgeSec) {
  const isProd = process.env.VERCEL === "1" || process.env.NODE_ENV === "production";
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    `Max-Age=${maxAgeSec}`
  ];
  if (isProd) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");

  const configured = Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 8);

  if (req.method === "GET") {
    return res.status(200).json({
      configured,
      authenticated: configured ? verifyAdminCookie(req) : false
    });
  }

  if (req.method === "DELETE") {
    setSessionCookie(res, "", 0);
    return res.status(200).json({ ok: true, authenticated: false });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Fail-closed: refuse login if ADMIN_PASSWORD is not configured on Vercel
  if (!configured) {
    return res.status(503).json({
      error: "Chưa cấu hình biến môi trường ADMIN_PASSWORD trên Vercel (tối thiểu 8 ký tự).",
      configured: false
    });
  }

  const ip = getClientIp(req);
  const now = Date.now();
  const rec = ipBuckets.get(ip) || { fails: 0, lockedUntil: 0 };
  if (rec.lockedUntil > now) {
    const waitMin = Math.ceil((rec.lockedUntil - now) / 60000);
    res.setHeader("Retry-After", String(Math.ceil((rec.lockedUntil - now) / 1000)));
    return res.status(429).json({
      error: `Nhập sai quá ${MAX_FAILED} lần. Tạm khóa truy cập ${waitMin} phút để bảo vệ hệ thống.`
    });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const pw = String(body.password || "");
  const ok = crypto.timingSafeEqual(sha256Buf(pw), sha256Buf(process.env.ADMIN_PASSWORD));

  if (!ok) {
    rec.fails += 1;
    if (rec.fails >= MAX_FAILED) {
      rec.lockedUntil = now + LOCK_MS;
      rec.fails = 0;
    }
    ipBuckets.set(ip, rec);
    return res.status(401).json({
      error: rec.lockedUntil > now
        ? `Nhập sai quá ${MAX_FAILED} lần. Đã tạm khóa IP 15 phút.`
        : `Sai mật khẩu Ban Quản Trị (còn ${MAX_FAILED - rec.fails} lần thử).`
    });
  }

  ipBuckets.delete(ip);
  const expSec = Math.floor(now / 1000) + SESSION_TTL_SEC;
  const token = signToken(expSec, getSessionSecret());
  setSessionCookie(res, token, SESSION_TTL_SEC);
  return res.status(200).json({ ok: true, authenticated: true, expiresInSec: SESSION_TTL_SEC });
}

handler.verifyAdminCookie = verifyAdminCookie;
handler._resetRateLimitForTest = () => ipBuckets.clear();
module.exports = handler;
