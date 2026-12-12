// Vercel Serverless Function (CommonJS) — Live Seasonal & Promo Config API
// GET /api/config (public read, no-store)
// POST /api/config (strictly requires verified HMAC-SHA256 HttpOnly Admin Cookie)
const fs = require("fs");
const path = require("path");
const { verifyAdminCookie } = require("./admin-auth");

const REDIS_KEY = "mk_xdnha:site_config_v1";

function readFallbackFile() {
  try {
    const fp = path.join(process.cwd(), "public", "season-config.json");
    return JSON.parse(fs.readFileSync(fp, "utf8"));
  } catch {
    return {
      mode: "auto",
      noel: { startMonth: 12, startDay: 10, endMonth: 12, endDay: 26 },
      tetWindows: [
        ["2026-02-02", "2026-03-03"],
        ["2027-01-22", "2027-02-20"],
        ["2028-01-11", "2028-02-09"],
        ["2029-01-29", "2029-02-27"],
        ["2030-01-19", "2030-02-17"]
      ],
      promoPanel: { mode: "off", autoOpen: true, delayMs: 1500, repeatEverySec: 30, peekDurationSec: 8 }
    };
  }
}

function getRedisCreds() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

async function redisGet(creds) {
  const r = await fetch(creds.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${creds.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(["GET", REDIS_KEY])
  });
  if (!r.ok) return null;
  const j = await r.json();
  if (!j || j.error || !j.result) return null;
  const parsed = typeof j.result === "string" ? JSON.parse(j.result) : j.result;
  return parsed && typeof parsed === "object" ? Object.assign({}, parsed, { _source: "redis" }) : null;
}

async function redisSet(creds, payload) {
  const r = await fetch(creds.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${creds.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(["SET", REDIS_KEY, JSON.stringify(payload)])
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || (j && j.error)) {
    throw new Error((j && j.error) || `Redis HTTP ${r.status}`);
  }
}

async function githubSave(payload) {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO || "mkhomes/moc-an-build";
  const filePath = "public/season-config.json";
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "User-Agent": "MK-XDNHA-Admin"
  };
  let sha;
  const getRes = await fetch(apiUrl, { headers });
  if (getRes.ok) {
    const info = await getRes.json();
    sha = info.sha;
  }
  const content = Buffer.from(JSON.stringify(payload, null, 2) + "\n", "utf8").toString("base64");
  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: "chore(admin): update season-config.json via secure portal",
      content,
      ...(sha ? { sha } : {})
    })
  });
  if (!putRes.ok) throw new Error(`GitHub HTTP ${putRes.status}`);
}

function sanitizeConfig(raw) {
  const base = readFallbackFile();
  const mode = ["auto", "noel", "tet", "normal"].includes(raw.mode) ? raw.mode : "auto";
  const ppIn = (raw.promoPanel && typeof raw.promoPanel === "object") ? raw.promoPanel : {};
  const ppMode = ["off", "on", "holiday"].includes(ppIn.mode) ? ppIn.mode : "off";
  const clip = (v, max, fb) => String(v || fb || "").trim().slice(0, max);
  return {
    mode,
    noel: base.noel,
    tetWindows: base.tetWindows,
    noelText: clip(raw.noelText, 240, base.noelText),
    tetText: clip(raw.tetText, 240, base.tetText),
    promoPanel: {
      mode: ppMode,
      autoOpen: ppIn.autoOpen !== false,
      delayMs: Math.max(0, Math.min(15000, Number(ppIn.delayMs) || 1500)),
      repeatEverySec: Math.max(0, Math.min(300, parseInt(ppIn.repeatEverySec, 10) || 0)),
      peekDurationSec: Math.max(3, Math.min(30, parseInt(ppIn.peekDurationSec, 10) || 8)),
      fabLabel: clip(ppIn.fabLabel, 40, "Ưu Đãi Xây Nhà"),
      title: clip(ppIn.title, 120, "Ưu Đãi Xây Nhà MK-XDNHA — Tiết Kiệm Tới 35 Triệu"),
      slotsText: clip(ppIn.slotsText, 80, "Còn 4/10 suất ưu đãi trong tháng"),
      code: clip(ppIn.code, 32, "MK-UDAI2026"),
      offer1: clip(ppIn.offer1, 180, base.promoPanel && base.promoPanel.offer1),
      offer2: clip(ppIn.offer2, 180, base.promoPanel && base.promoPanel.offer2),
      offer3: clip(ppIn.offer3, 180, base.promoPanel && base.promoPanel.offer3)
    },
    updatedAt: new Date().toISOString()
  };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET") {
    try {
      const creds = getRedisCreds();
      if (creds) {
        const live = await redisGet(creds);
        if (live && typeof live === "object") {
          return res.status(200).json(live);
        }
      }
      return res.status(200).json(readFallbackFile());
    } catch {
      return res.status(200).json(readFallbackFile());
    }
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Strict server-side HMAC HttpOnly cookie verification
  if (!verifyAdminCookie(req)) {
    return res.status(401).json({ error: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const clean = sanitizeConfig(body);
    const creds = getRedisCreds();
    if (creds) {
      await redisSet(creds, clean);
      return res.status(200).json({ ok: true, storage: "redis", instant: true, config: clean });
    }
    if (process.env.GITHUB_TOKEN) {
      await githubSave(clean);
      return res.status(200).json({ ok: true, storage: "github", instant: false, config: clean });
    }
    return res.status(200).json({
      ok: false,
      needsSetup: true,
      message: "Chưa kết nối Upstash Redis hoặc GITHUB_TOKEN trên Vercel. Vui lòng bấm 'Tải season-config.json' hoặc bật Upstash Redis Free trong tab Storage của Vercel.",
      config: clean
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Lỗi lưu cấu hình." });
  }
};
