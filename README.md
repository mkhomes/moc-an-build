# Hướng dẫn Xuất bản Website Mộc An Build (Miễn phí trên Vercel)

Gói này đã bao gồm sẵn:
- `public/index.html` — Website hoàn chỉnh (12 ảnh WebP nhúng sẵn, Công cụ Dự toán 3D, Quản trị SEO/CRM, Chatbot AI).
- `api/chat.js` — Backend gọi **Gemini 2.5 Flash** để AI trả lời tự nhiên mọi câu hỏi xây dựng.
- `api/lead.js` — Backend nhận SĐT/Zalo khách hàng và bắn thông báo về **Telegram** hoặc **Google Sheets**.
- `public/robots.txt` & `public/sitemap.xml` — Chuẩn SEO Google & AI Search.

## 3 bước xuất bản lên mạng trong 2 phút

### Bước 1: Tạo khóa AI miễn phí
1. Vào https://aistudio.google.com/apikey
2. Đăng nhập Google → bấm **Create API Key** → sao chép chuỗi khóa `AIza...`.

### Bước 2: Đưa lên Vercel (miễn phí, có sẵn HTTPS)
- **Cách 1 (Không cần cài gì):** Đẩy thư mục này lên 1 kho GitHub → vào https://vercel.com → **Add New Project** → chọn kho GitHub vừa tạo.
- **Cách 2 (Dùng dòng lệnh trên máy tính):**
  ```bash
  npx vercel --prod
  ```

### Bước 3: Bật AI thật & Thông báo khách hàng
Trong trang quản trị dự án trên **Vercel → Settings → Environment Variables**, thêm:
- `GEMINI_API_KEY` = khóa `AIza...` bạn vừa tạo ở Bước 1.
- *(Tùy chọn nhận thông báo SĐT khách về điện thoại)*:
  - `TELEGRAM_BOT_TOKEN` và `TELEGRAM_CHAT_ID`, hoặc
  - `LEAD_WEBHOOK_URL` (link Google Apps Script / Make / Zapier).

Sau đó bấm **Redeploy** → Website chạy chính thức kèm tên miền `.vercel.app` (có thể gắn tên miền riêng `.vn` / `.com` miễn phí trong mục **Domains**).
