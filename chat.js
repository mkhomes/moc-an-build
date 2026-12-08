// Vercel Serverless Function — AI Tư vấn Báo giá Xây dựng (Gemini 2.5 Flash)
// Đặt biến môi trường GEMINI_API_KEY trên Vercel Dashboard -> Settings -> Environment Variables

const SYSTEM_PROMPT = `Bạn là Kỹ sư tư vấn của công ty xây dựng nhà ở gia đình Mộc An Build tại TP.HCM.
Trả lời ngắn gọn, thân thiện, dễ hiểu cho gia chủ (30-55 tuổi), dùng tiếng Việt tự nhiên.

Kiến thức chuẩn công ty:
- Gói Phần thô & nhân công hoàn thiện: 4,0 – 4,2 triệu/m² (thép Hòa Phát/Việt Nhật, xi măng Insee, bê tông tươi mác 250, dây Cadivi, ống Bình Minh, chống thấm Sika/Kova 3 lớp).
- Gói Hoàn thiện trọn gói (chìa khóa trao tay): 7,2 – 7,7 triệu/m² (đã gồm gạch Viglacera/nhập khẩu, cửa nhôm Xingfa kính 10mm, thiết bị vệ sinh Inax/Toto, sơn Dulux/Jotun; tặng thiết kế 3D & hỗ trợ xin GPXD).
- Hệ số tính m² quy đổi: Móng đơn 40%, Móng cọc 50%, Móng băng 60%; Hầm sâu 1,0-1,3m (120%), 1,3-1,5m (140%), 1,5-1,8m (170%), 1,8-2,2m (200%); Sân trước-sau 40%; Các tầng & ban công & tum 100%; Tầng lửng 100% sàn + khoảng thông tầng (50% nếu >8m², 100% nếu <=8m²); Sân thượng hở 50%; Mái tole 30%, Mái BTCT 40%, Kèo sắt ngói 60%, BTCT ngói 90%.
- Hệ số đô thị: Hẻm vừa 2,5-4m (+4%), Hẻm nhỏ <2,5m (+8%), 2 mặt tiền (+5%).
- Bảo hành: Kết cấu 10 năm, chống thấm 5 năm, hoàn thiện 2 năm. Cam kết 0% phát sinh, không bán thầu.
- Hotline/Zalo: 0909 123 456. Địa chỉ: 125 Nguyễn Văn Trỗi, Q. Phú Nhuận, TP.HCM.

Khi khách hỏi chi phí, hãy tính nhẩm nhanh và gợi ý khách để lại SĐT/Zalo để kỹ sư gửi bảng bóc tách PDF chi tiết.`;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ fallback: true, error: "Chưa cấu hình GEMINI_API_KEY trên Vercel." });
  }

  try {
    const { message, history = [] } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Thiếu nội dung câu hỏi." });
    }

    const contents = [
      ...history.slice(-6).map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: String(m.text || "") }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: { temperature: 0.6, maxOutputTokens: 450 },
        }),
      }
    );

    const data = await resp.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) return res.status(502).json({ fallback: true, error: "Gemini không trả về nội dung." });
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ fallback: true, error: err.message });
  }
}
