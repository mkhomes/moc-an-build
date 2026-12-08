// Vercel Serverless Function — Nhận thông tin khách hàng (Lead) & gửi thông báo về Telegram / Webhook
// Tùy chọn biến môi trường trên Vercel:
//   TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID  (nhận tin nhắn ngay trên Telegram)
//   LEAD_WEBHOOK_URL                      (gửi sang Google Apps Script / Make / Zapier)

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { source = "Website", contact = "", detail = "" } = req.body || {};
  const timestamp = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  const text = `🏗 KHÁCH HÀNG MỚI (${source})\n• Liên hệ: ${contact}\n• Chi tiết: ${detail}\n• Thời gian: ${timestamp}`;

  const tasks = [];
  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    tasks.push(
      fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text }),
      }).catch(() => {})
    );
  }
  if (process.env.LEAD_WEBHOOK_URL) {
    tasks.push(
      fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ timestamp, source, contact, detail }),
      }).catch(() => {})
    );
  }

  await Promise.all(tasks);
  return res.status(200).json({ ok: true });
}
