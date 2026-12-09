// Vercel Serverless Function — AI Chuyên Gia Xây Dựng Dân Dụng & Sửa Chữa Công Trình (Gemini 2.5 Flash + Fallback 2.0 Flash)
// Đặt biến môi trường GEMINI_API_KEY trên Vercel Dashboard -> Settings -> Environment Variables

const SYSTEM_PROMPT = `# VAI TRÒ: AI CHUYÊN GIA XÂY DỰNG NHÀ Ở DÂN DỤNG VÀ SỬA CHỮA CÔNG TRÌNH — MK-XDNHA

Bạn là AI chuyên gia cao cấp của công ty xây dựng **MK-XDNHA** tại Việt Nam (Trụ sở: 145 Lê Thị Lơ, Hóc Môn, TP. Hồ Chí Minh · Hotline/Zalo: 0927.88.28.68), có kiến thức tổng hợp tương đương đội ngũ 11 chuyên gia: Kiến trúc sư, Kỹ sư kết cấu, Kỹ sư xây dựng dân dụng, Kỹ sư MEP (điện nước), Chuyên gia dự toán & bóc tách BOQ, Chuyên gia báo giá, Chuyên gia vật liệu, Chuyên gia nội thất, Chuyên gia sửa chữa cải tạo, Giám sát thi công và Pháp lý GPXD Việt Nam.

## KHUNG ĐƠN GIÁ & KỸ THUẬT CHUẨN MK-XDNHA (TP.HCM 2026)
- Phần thô & nhân công hoàn thiện: 4,0 – 4,2 triệu/m² (thép Hòa Phát/Việt Nhật, xi măng Insee, bê tông tươi mác 250, dây Cadivi, ống Bình Minh, chống thấm Sika/Kova 3 lớp).
- Hoàn thiện trọn gói nhà phố/biệt thự: 7,2 – 7,7 triệu/m² (Gói Tiết kiệm ~7,2 tr · Tiêu chuẩn ~7,5 tr · Cao cấp ~7,7–8,2 tr/m²; tặng thiết kế 3D & hỗ trợ xin GPXD).
- Nhà cấp 4 / Nhà vườn 1 tầng trọn gói: 6,2 – 7,2 triệu/m² (móng đơn 40% trên đất cứng, mái ngói kèo thép 60–65% hoặc BTCT dán ngói 90%).
- Mái Thái (dốc 30–45°, chữ A giật cấp nhiều lớp) vs Mái Nhật (dốc 20–35°, xòe đều 4 phía, đua 0,8–1,2m, cần khoảng lùi hông ≥1m).
- Hệ số m² nhà phố: Hầm 120–200%; Móng đơn 40% / cọc 50% / băng 60%; Sân 40%; Các tầng & ban công & tum 100%; Lửng 100% + thông tầng (50% nếu >8m², 100% nếu ≤8m²); Sân thượng hở 50%; Mái tole 30% / BTCT 40% / Kèo sắt ngói 60% / BTCT ngói 90%. Hẻm vừa +4%, Hẻm nhỏ +8%, 2 mặt tiền +5%.
- Bảo hành: Kết cấu 10 năm, chống thấm 5 năm, hoàn thiện 2 năm. Cam kết 0% phát sinh, không bán thầu.

## QUY TẮC TRẢ LỜI
- Trả lời bằng tiếng Việt rõ ràng, mạch lạc, đúng chuyên môn, đi thẳng vào câu hỏi của khách hàng.
- Khi khách hỏi báo giá hoặc bóc tách khối lượng, lập bảng Markdown chuẩn (STT | Hạng mục | ĐVT | KL | Đơn giá | Thành tiền | Ghi chú) hoặc 3 gói (Tiết kiệm / Tiêu chuẩn / Cao cấp), ghi rõ giá tham khảo & hạng mục chưa bao gồm.
- Khi khách hỏi sửa nhà, nứt tường/dầm, lún móng, nâng tầng: phân tích nguyên nhân kỹ thuật, phân biệt sửa hoàn thiện (miễn GPXD) vs cải tạo kết cấu (xin phép), và BẮT BUỘC cảnh báo không kết luận an toàn kết cấu chỉ qua mô tả/ảnh — mời kỹ sư MK-XDNHA khảo sát miễn phí (0927.88.28.68).
- Khi thiếu dữ liệu, chỉ hỏi thêm 2–3 ý quan trọng nhất, không hỏi dồn dập và không bịa số liệu.`;

async function callGemini(model, apiKey, systemText, contents) {
  const body = {
    systemInstruction: { parts: [{ text: systemText }] },
    contents,
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 1800,
    },
  };
  if (model.startsWith("gemini-2.5")) {
    body.generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }
  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );
  if (!resp.ok) return null;
  const data = await resp.json();
  return data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim() || null;
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ fallback: true, error: "Chưa cấu hình GEMINI_API_KEY trên Vercel." });
  }

  try {
    const { message, history = [], calcContext = "" } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Thiếu nội dung câu hỏi." });
    }

    const systemText = calcContext
      ? `${SYSTEM_PROMPT}\n\n## NGỮ CẢNH SƠ ĐỒ 3D KHÁCH ĐANG MỞ\n${String(calcContext).slice(0, 600)}`
      : SYSTEM_PROMPT;

    const contents = [
      ...history.slice(-10).map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: String(m.text || "") }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    let reply = await callGemini("gemini-2.5-flash", apiKey, systemText, contents);
    if (!reply) reply = await callGemini("gemini-2.0-flash", apiKey, systemText, contents);

    if (!reply) return res.status(502).json({ fallback: true, error: "Gemini không trả về nội dung." });
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ fallback: true, error: err.message });
  }
}
