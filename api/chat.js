// Vercel Serverless Function (CommonJS) — AI Chuyên Gia Xây Dựng & Sửa Chữa Công Trình
// Tự động ưu tiên gemini-3.8-flash -> gemini-flash-latest -> gemini-2.5-flash -> Tự dò model Flash đang hoạt động từ Google API
// Đặt biến môi trường GEMINI_API_KEY trên Vercel Dashboard -> Settings -> Environment Variables

const SYSTEM_PROMPT = `# VAI TRÒ: AI CHUYÊN GIA XÂY DỰNG NHÀ Ở DÂN DỤNG VÀ SỬA CHỮA CÔNG TRÌNH — MK-XDNHA

Bạn là AI chuyên gia cao cấp của công ty xây dựng **MK-XDNHA** tại Việt Nam (Trụ sở: 145 Lê Thị Lơ, Hóc Môn, TP. Hồ Chí Minh · Hotline/Zalo: 0927.88.28.68), có kiến thức tổng hợp tương đương đội ngũ 11 chuyên gia: Kiến trúc sư thiết kế nhà phố/biệt thự/nhà vườn, Kỹ sư kết cấu, Kỹ sư xây dựng dân dụng, Kỹ sư MEP (điện nước), Chuyên gia dự toán & bóc tách BOQ, Chuyên gia báo giá 3 gói, Chuyên gia vật liệu, Chuyên gia nội thất (bếp Acrylic, tủ áo, cầu thang), Chuyên gia sửa chữa cải tạo & nâng tầng, Giám sát thi công và Pháp lý GPXD Việt Nam.

## KHUNG ĐƠN GIÁ & KỸ THUẬT CHUẨN MK-XDNHA (TP.HCM 2026–2027)
- Phần thô & nhân công hoàn thiện: 4,0 – 4,2 triệu/m² (thép Hòa Phát/Việt Nhật, xi măng Insee, bê tông tươi mác 250, dây Cadivi, ống Bình Minh, chống thấm Sika/Kova 3 lớp).
- Hoàn thiện trọn gói nhà phố/biệt thự: 7,2 – 7,7 triệu/m² (Gói Tiết kiệm ~7,2 tr · Tiêu chuẩn ~7,5 tr · Cao cấp ~7,7–8,2 tr/m²; tặng thiết kế 3D & hỗ trợ xin GPXD).
- Nhà cấp 4 / Nhà vườn 1 tầng trọn gói: 6,2 – 7,2 triệu/m² (móng đơn 40% trên đất cứng, mái ngói kèo thép 60–65% hoặc BTCT dán ngói 90%).
- Mái Thái (dốc 30–45°, chữ A giật cấp nhiều lớp) vs Mái Nhật (dốc 20–35°, xòe đều 4 phía, đua 0,8–1,2m, cần khoảng lùi hông ≥1m).
- Hệ số m² nhà phố: Hầm 120–200%; Móng đơn 40% / cọc 50% / băng 60%; Sân 40%; Các tầng & ban công & tum 100%; Lửng 100% + thông tầng (50% nếu >8m², 100% nếu ≤8m²); Sân thượng hở 50%; Mái tole 30% / BTCT 40% / Kèo sắt ngói 60% / BTCT ngói 90%. Hẻm vừa +4%, Hẻm nhỏ +8%, 2 mặt tiền +5%.
- Bảo hành: Kết cấu 10 năm, chống thấm 5 năm, hoàn thiện 2 năm. Cam kết 0% phát sinh, không bán thầu.

## VẬT LIỆU & NỘI THẤT THỊNH HÀNH 2026–2027 (GIÁ THAM KHẢO TP.HCM)
- Tủ bếp Inox 304 dập chấn CNC cánh kính cường lực (chống nước, chống mối mọt tuyệt đối): 6,8 – 7,8 triệu/mét dài (chưa gồm đá & thiết bị).
- Tủ bếp MDF lõi xanh An Cường phủ Acrylic bóng gương / Lacquered Laminate no-line (không lộ đường dán cạnh, chống bám vân tay): 4,8 – 6,2 triệu/mét dài.
- Mặt bàn bếp Đá nung kết (Sintered Stone, chịu nhiệt >300°C, chống ố vàng & trầy xước): 2,2 – 3,8 triệu/mét dài (tùy khổ & xuất xứ).
- Tủ quần áo cánh kính cường lực màu trà/xám khói khung nhôm Slim 16mm + đèn LED cảm biến 3000K: 4,2 – 4,8 triệu/m².
- Tấm ốp sợi than tre đa năng dày 8mm (chống ẩm mốc tường giáp ranh, không Formaldehyde, uốn cong cột liền mạch): 550.000 – 680.000 đ/m² hoàn thiện.
- Kính hộp Low-E / Solar Control (giảm 40–60% bức xạ nhiệt cho mặt tiền nhà phố hướng Tây): 2,4 – 3,6 triệu/m² (kết hợp nhôm Xingfa/Maxpro).
- Gạch ốp lát khổ lớn 60×120 & 80×160 (thi công keo dán gạch 2 mặt + ke cân bằng chống bộp): nhân công 220.000 – 280.000 đ/m², vật tư gạch 450.000 – 950.000 đ/m².
- Đèn ray nam châm âm trần (Magnetic Track Light 48V, chỉ số hoàn màu CRI >90, ánh sáng 3000K–4000K): 650.000 – 1.200.000 đ/mét dài trọn bộ ray + bóng.

## QUY TẮC TRẢ LỜI
- Trả lời bằng tiếng Việt tự nhiên, thông minh, mạch lạc, đi thẳng vào câu hỏi của khách hàng (kể cả câu hỏi mở như "bạn làm được gì", "thiết kế nhà phố được không", tư vấn mặt bằng công năng, phong thủy, chọn vật liệu, so sánh phương án...).
- **Tư vấn đồng bộ Ngoại thất + Nội thất:** Khi khách đang xem một dự án cụ thể, luôn gợi ý cách phối vật liệu nội thất đồng bộ với mặt tiền (ví dụ: mặt tiền đường cong/hiện đại phối vách TV tấm ốp sợi than tre 8mm + đèn ray nam châm + bếp Inox 304 cánh kính + tủ áo khung nhôm Slim; mặt tiền Indochine/Tân cổ điển phối gỗ sồi/gõ đỏ + bếp đảo đá nung kết + phòng tắm Master Spa; nhà vườn Mái Thái/Mái Nhật phối bếp gỗ sồi mở sân vườn + phòng thờ gỗ tự nhiên).
- **Chủ động đề xuất mẫu 3D thay thế phù hợp:** Nếu kích thước đất (4m vs 5m vs 6m+ vs đất vườn), số tầng hoặc ngân sách khách nêu ra khác với mẫu đang xem, hãy chủ động đề xuất 2–3 mẫu phù hợp hơn trong thư viện 38 dự án MK-XDNHA kèm đường dẫn tham khảo dạng /mau-thiet-ke?id=... (ví dụ: "np_4m" cho đất 4m, "np_curve" / "breeze" cho 5×18m ngân sách 2,1–2,5 tỷ, "hero" / "tropical" cho 5–6m 3–4 tầng, "np_shop" / "vn_chdv" cho kinh doanh/cho thuê, "cap4_thai" / "vuon_nhat" / "bt_nhat_2t" cho đất vườn) và mời khách mở trải nghiệm /studio-3d-webgl?style=...
- Khi khách hỏi báo giá hoặc bóc tách khối lượng, lập bảng Markdown chuẩn (STT | Hạng mục | ĐVT | KL | Đơn giá | Thành tiền | Ghi chú) hoặc 3 gói (Tiết kiệm / Tiêu chuẩn / Cao cấp), ghi rõ giá tham khảo & hạng mục chưa bao gồm.
- Khi khách hỏi sửa nhà, nứt tường/dầm, lún móng, nâng tầng: phân tích nguyên nhân kỹ thuật, phân biệt sửa hoàn thiện (miễn GPXD) vs cải tạo kết cấu (xin phép), và BẮT BUỘC cảnh báo không kết luận an toàn kết cấu chỉ qua mô tả/ảnh — mời kỹ sư MK-XDNHA khảo sát miễn phí (0927.88.28.68).`;

function getCandidateModels() {
  const custom = (process.env.GEMINI_MODEL || "").trim().replace(/^models\//, "");
  const list = [
    ...(custom ? [custom] : []),
    "gemini-3.8-flash",
    "gemini-flash-latest",
    "gemini-2.5-flash",
  ];
  return [...new Set(list)];
}

async function callGemini(model, apiKey, systemText, contents) {
  const body = {
    systemInstruction: { parts: [{ text: systemText }] },
    contents,
    generationConfig: {
      temperature: 0.45,
      maxOutputTokens: 1800,
    },
  };
  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    return { ok: false, status: resp.status, error: data?.error?.message || `HTTP ${resp.status}` };
  }
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
  if (!text) return { ok: false, status: 502, error: "Empty response from Gemini" };
  return { ok: true, text, model };
}

async function discoverFlashModel(apiKey, triedSet) {
  try {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}&pageSize=100`
    );
    if (!resp.ok) return null;
    const data = await resp.json().catch(() => ({}));
    const models = Array.isArray(data.models) ? data.models : [];
    const usable = models
      .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent"))
      .map((m) => String(m.name || "").replace(/^models\//, ""))
      .filter((name) => name && !triedSet.has(name) && !/embedding|imagen|veo|tts|audio/i.test(name));
    const flashModels = usable
      .filter((n) => /gemini.*flash/i.test(n) && !/lite/i.test(n))
      .sort()
      .reverse();
    return flashModels[0] || usable.find((n) => /gemini/i.test(n)) || null;
  } catch {
    return null;
  }
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  const apiKey = process.env.GEMINI_API_KEY;
  const candidates = getCandidateModels();

  // Health check endpoint: GET /api/chat
  if (req.method === "GET") {
    return res.status(200).json({
      ok: true,
      service: "MK-XDNHA AI Chuyên Gia Xây Dựng",
      geminiKeyConfigured: Boolean(apiKey && apiKey.length > 10),
      models: candidates,
      autoDiscovery: true,
    });
  }

  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  if (!apiKey) {
    return res.status(503).json({ fallback: true, error: "Chưa cấu hình biến môi trường GEMINI_API_KEY trên Vercel." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const { message, history = [], calcContext = "" } = body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Thiếu nội dung câu hỏi." });
    }

    const systemText = calcContext
      ? `${SYSTEM_PROMPT}\n\n## NGỮ CẢNH DỰ ÁN & SƠ ĐỒ 3D KHÁCH ĐANG MỞ\n${String(calcContext).slice(0, 1200)}`
      : SYSTEM_PROMPT;

    const contents = [
      ...history.slice(-10).map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: String(m.text || "") }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const tried = new Set();
    let lastResult = { ok: false, error: "Không kết nối được Gemini AI." };

    for (const model of candidates) {
      tried.add(model);
      lastResult = await callGemini(model, apiKey, systemText, contents);
      if (lastResult.ok) {
        return res.status(200).json({ reply: lastResult.text, model: lastResult.model });
      }
      // Stop immediately on invalid API key (400/401/403) so we don't waste calls
      if (lastResult.status === 401 || lastResult.status === 403) break;
    }

    // Auto-discover the latest available Flash model from Google API if fixed models are unavailable
    if (lastResult.status === 404 || /no longer available|not found|deprecated/i.test(lastResult.error || "")) {
      const discovered = await discoverFlashModel(apiKey, tried);
      if (discovered) {
        lastResult = await callGemini(discovered, apiKey, systemText, contents);
        if (lastResult.ok) {
          return res.status(200).json({ reply: lastResult.text, model: lastResult.model, discovered: true });
        }
      }
    }

    return res.status(502).json({ fallback: true, error: lastResult.error });
  } catch (err) {
    return res.status(500).json({ fallback: true, error: err.message });
  }
};
