// Vercel Serverless Function (CommonJS) — Firecrawl Data Scraper & AI Market Intel Curator
// Security: Strictly requires verified HMAC-SHA256 HttpOnly Admin Cookie from /api/admin-auth
// Env: FIRECRAWL_API_KEY (from firecrawl.dev), optional GEMINI_API_KEY, optional KV_REST_API_URL/TOKEN

const { verifyAdminCookie } = require("./admin-auth");

const FEED_KEY = "mk_xdnha:crawled_feed_v1";

function getRedisCreds() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

async function redisCmd(creds, arr) {
  const r = await fetch(creds.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${creds.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(arr),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || (j && j.error)) throw new Error((j && j.error) || `Redis HTTP ${r.status}`);
  return j.result;
}

async function getFeed() {
  const creds = getRedisCreds();
  if (!creds) return [];
  try {
    const raw = await redisCmd(creds, ["GET", FEED_KEY]);
    if (!raw) return [];
    const arr = typeof raw === "string" ? JSON.parse(raw) : raw;
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

async function summarizeWithGemini(rawMarkdown, sourceLabel) {
  const gKey = process.env.GEMINI_API_KEY;
  if (!gKey) return rawMarkdown.slice(0, 1200);
  const prompt = `Bạn là biên tập viên kỹ thuật xây dựng của MK-XDNHA (TP.HCM). Hãy tóm tắt nội dung vừa cào từ "${sourceLabel}" thành bản tin ngắn gọn, chuẩn tiếng Việt, giữ lại các số liệu giá vật liệu / kỹ thuật / xu hướng quan trọng nhất (tối đa 220 từ, dùng gạch đầu dòng rõ ràng):\n\n${rawMarkdown.slice(0, 6000)}`;
  for (const model of ["gemini-3.8-flash", "gemini-flash-latest", "gemini-2.5-flash"]) {
    try {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(gKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: 0.3, maxOutputTokens: 600 } }),
        }
      );
      if (!r.ok) continue;
      const d = await r.json().catch(() => ({}));
      const txt = d?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
      if (txt) return txt;
    } catch {}
  }
  return rawMarkdown.slice(0, 1200);
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");

  if (req.method === "GET") {
    const items = await getFeed();
    return res.status(200).json({
      ok: true,
      firecrawlConfigured: Boolean(process.env.FIRECRAWL_API_KEY),
      items,
    });
  }

  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  // Strict HMAC HttpOnly Cookie verification
  if (!verifyAdminCookie(req)) {
    return res.status(401).json({ error: "Chỉ Ban Quản Trị đã đăng nhập mới được phép dùng Firecrawl." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const { action = "scrape", url = "", query = "", title = "", summary = "", sourceUrl = "" } = body;

    if (action === "publish") {
      const creds = getRedisCreds();
      if (!creds) return res.status(503).json({ error: "Chưa kết nối Upstash Redis trên Vercel để lưu bản tin." });
      const feed = await getFeed();
      const entry = {
        id: "fc_" + Date.now(),
        title: String(title || "Bản tin thị trường xây dựng MK-XDNHA").trim().slice(0, 140),
        summary: String(summary || "").trim().slice(0, 2000),
        sourceUrl: String(sourceUrl || "").trim().slice(0, 300),
        createdAt: new Date().toISOString(),
      };
      feed.unshift(entry);
      await redisCmd(creds, ["SET", FEED_KEY, JSON.stringify(feed.slice(0, 15))]);
      return res.status(200).json({ ok: true, entry, total: Math.min(feed.length, 15) });
    }

    const fcKey = process.env.FIRECRAWL_API_KEY;
    if (!fcKey) {
      return res.status(503).json({
        error: "Chưa cấu hình biến môi trường FIRECRAWL_API_KEY trên Vercel (đăng ký miễn phí 500 credit tại firecrawl.dev).",
      });
    }

    if (action === "scrape") {
      if (!/^https?:\/\/.+/i.test(url.trim())) {
        return res.status(400).json({ error: "Vui lòng nhập đường dẫn URL hợp lệ bắt đầu bằng http:// hoặc https://." });
      }
      const r = await fetch("https://api.firecrawl.dev/v1/scrape", {
        method: "POST",
        headers: { Authorization: `Bearer ${fcKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim(), formats: ["markdown"], onlyMainContent: true }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.success) {
        return res.status(502).json({ error: j.error || `Firecrawl HTTP ${r.status}` });
      }
      const md = j?.data?.markdown || "";
      const pageTitle = j?.data?.metadata?.title || url.trim();
      const curated = await summarizeWithGemini(md, pageTitle);
      return res.status(200).json({ ok: true, mode: "scrape", title: pageTitle, sourceUrl: url.trim(), summary: curated, rawLength: md.length });
    }

    if (action === "search") {
      if (!query || String(query).trim().length < 3) {
        return res.status(400).json({ error: "Vui lòng nhập từ khóa tìm kiếm (tối thiểu 3 ký tự)." });
      }
      const r = await fetch("https://api.firecrawl.dev/v1/search", {
        method: "POST",
        headers: { Authorization: `Bearer ${fcKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim(), limit: 4, lang: "vi", country: "vn", scrapeOptions: { formats: ["markdown"] } }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.success) {
        return res.status(502).json({ error: j.error || `Firecrawl Search HTTP ${r.status}` });
      }
      const docs = Array.isArray(j.data) ? j.data : [];
      const combined = docs.map((d, i) => `### Nguồn ${i + 1}: ${d.title || d.url}\n${(d.markdown || d.description || "").slice(0, 1500)}`).join("\n\n");
      const curated = await summarizeWithGemini(combined, query.trim());
      return res.status(200).json({
        ok: true,
        mode: "search",
        title: `Tổng hợp thị trường: ${query.trim()}`,
        sourceUrl: docs[0]?.url || "",
        sources: docs.map((d) => ({ title: d.title || d.url, url: d.url })),
        summary: curated,
      });
    }

    return res.status(400).json({ error: "Hành động không hợp lệ (hỗ trợ: scrape, search, publish)." });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Lỗi Firecrawl API." });
  }
};
