# Báo Cáo Nghiên Cứu & Kiến Trúc Thiết Kế Tối Ưu Xu Hướng 2027
## Ngành Xây Dựng Nhà Ở Dân Dụng & 12 Hạng Mục Phụ — Dành Riêng Cho MK-XDNHA (Hóc Môn, TP. Hồ Chí Minh)

> **Đơn vị áp dụng:** MK-XDNHA · 145 Lê Thị Lơ, Hóc Môn, TP. Hồ Chí Minh · Hotline / Zalo: `0927.88.28.68` · Website: `https://mk-xdnha.vn`  
> **Phạm vi nghiên cứu:** Tổng hợp 75+ nguồn dữ liệu toàn cầu & Việt Nam (Awwwards, ArchDaily, Dezeen, Houzz, EuroCucina, Sika, Thịnh Phát, Nhất Tín, Minh Duy, Kiểm Thành, An Cường, Vicostone, iWood Hóc Môn, Weber, Maxpro.JP, Conpa, Anfaco) kết hợp kiểm toán trực tiếp mã nguồn sản xuất `/home/antigravity/moc-an-deploy`.  
> **Lưu ý đơn giá:** Mọi khung đơn giá trong tài liệu này là *Đơn giá tham khảo TP.HCM 2026–2027 — báo giá chính xác sau khảo sát thực tế*.

---

## Phần 1: Tổng Quan Xu Hướng Thiết Kế Web & UX 2027 Ngành Xây Dựng – Kiến Trúc (Toàn Cầu & Việt Nam)

### 1.1. Chuẩn Mực Thiết Kế Web & UX Toàn Cầu 2026–2027

Dựa trên phân tích các studio kiến trúc – bất động sản đoạt giải Awwwards 2026 và các chuẩn hiệu năng Google Core Web Vitals 2026, thiết kế web ngành xây dựng nhà ở 2027 hội tụ vào **6 trụ cột cốt lõi**:

1. **Warm Minimalism kết hợp bảng màu Deep Forest – Travertine – Brass (Đồng thuận màu sắc 2027):**
   - Xu hướng toàn cầu rời bỏ nền xám lạnh/trắng gắt để chuyển sang *Warm Editorial Minimalism* gợi cảm giác vật liệu thật (đá travertine, vữa vôi, gỗ sồi) ([MDG 2027](https://media-dg.com/en/blog/trendy-web-design-2027), [Creative Bloq 2026](https://www.creativebloq.com/design/graphic-design/texture-warmth-and-tactile-rebellion-the-big-graphic-design-trends-for-2026)).
   - Dự báo màu sắc 2027 hội tụ quanh **xanh rừng đậm & tông đất ấm**: Benjamin Moore chọn *Webster Green (HC-130)*, Behr chọn *Grounded*, Envato 2027 nhấn mạnh *Clay & Meadowland Green* ([MeltFlex Dec 2026](https://www.meltflexai.com/blog/kitchen-trends-2027), [Envato 2027](https://elements.envato.com/learn/color-trends)).
   - Trên web, **Belgrade Arbor** ([Awwwards SOTD 17/10/2026](https://www.awwwards.com/sites/belgrade-arbor), [CODE Barcelona](https://codewebbarcelona.com/en/real-estate-web-design-belgrade-arbor-3d/)) dùng nền kem ấm + xanh rừng đậm làm chủ đạo. Đây là sự tương thích 100% với **đồng phục xanh rừng MK-XDNHA** (`#153B2E`) kết hợp nền đá Travertine (`#F7F4EE`) và điểm nhấn đồng thau mờ (`#B5833E`).

2. **Accessible 3D Neumorphism / Claymorphism (Chiều sâu xúc giác đạt chuẩn WCAG AAA):**
   - Neumorphism tương phản thấp thuần túy bị loại khỏi chuẩn truy cập ([IxDF 2026](https://ixdf.org/literature/topics/neumorphism)). Phiên bản 2027 tiến hóa thành **Accessible 3D Neumorphism / Claymorphism**: kết hợp bóng đổ 3 lớp thuần CSS (1 bóng ngoài mềm + 2 bóng trong tạo độ nổi vật lý) đi kèm viền sắc nét `1px solid rgba(21,59,46,0.10)` và chữ đậm `#111C18` đạt tỷ lệ tương phản `>13:1` trên `#F7F4EE` ([The Plus Addons 2026](https://theplusaddons.com/blog/claymorphism/), [SetProduct 2026](https://www.setproduct.com/blog/claymorphism-design-guide)).

3. **Bento Grid Modular Layout (Bố cục lưới Bento):**
   - Bento Grid là xu hướng cấu trúc số 1 năm 2026–2027 ([Medium/Aksamark 2026](https://medium.com/@aksamark/web-design-trends-2026-why-minimalism-is-evolving-into-bento-grids-16839fd31fb7), [StudioMeyer 2026](https://studiomeyer.io/en/blog/webdesign-trends-2026)), giúp tách bạch rõ ràng thông số kỹ thuật, hình ảnh công trình, bảng vật tư và công cụ dự toán thành các khối trực quan dễ quét trên cả máy tính lẫn điện thoại.

4. **Zero-Overlay Editorial Gallery (Ảnh sạch 100% không chèn chữ/badge):**
   - Các studio hàng đầu như **Mjölk Architects** ([Le-Artist 2026](https://www.le-artist.cz/en/blog/web-design-trends-2026)), **Bjarke Ingels Group (`big.dk`)** ([Whitelam Media 2026](https://whitelam.media/insights/best-architecture-firm-websites-2026)), và **Olson Kundig (`olsonkundig.com`)** ([Pravaah Consulting 2026](https://www.pravaahconsulting.com/post/architecture-website-designs)) đặt toàn bộ nhãn, tiêu đề, diện tích và vật liệu **bên dưới ảnh** (`<figcaption>`), không dán tem khuyến mãi hay chữ đè lên kiến trúc. Khảo sát Pravaah 2026 xác nhận **ảnh công trình chất lượng cao tạo ra 85% mức độ tương tác**.
   - **ERA Residence** ([Awwwards SOTD/SOTM 08/2026](https://www.awwwards.com/sites/era-residence)) phổ biến hóa nút chuyển chế độ **Ngày / Đêm (Light / Dark Mode)** giúp gia chủ cảm nhận ánh sáng kiến trúc ban ngày và buổi tối.

5. **Typography tiếng Việt chuẩn Editorial (`Be Vietnam Pro` + `Lora`):**
   - `Be Vietnam Pro` ([Google Fonts](https://fonts.google.com/specimen/Be+Vietnam+Pro)) được thiết kế chuyên biệt cho dấu thanh tiếng Việt ở mọi độ dày nét; kết hợp `Lora` serif cho tiêu đề biên tập (`line-height ≥ 1.24`, chữ nội dung `≥ 16px`, `line-height 1.65`) loại bỏ hoàn toàn lỗi chồng dấu (`ệ`, `ố`, `ữ`).

6. **Core Web Vitals 2026 & Mobile Thumb-Zone Ergonomics:**
   - **65%–68%** lưu lượng truy cập ngành xây dựng đến từ điện thoại; **53%** người dùng thoát trang nếu tải chậm quá 3 giây ([Pixarts 2026](https://pixarts.eu/en/blog/sito-responsive-mobile-first)).
   - Chuẩn Google CWV 2026 bắt buộc: **INP ≤ 200ms**, **LCP ≤ 2.5s**, **CLS ≤ 0.1** ([Design Key 2026](https://www.designkey.studio/post/core-web-vitals-2026-what-still-matters), [Presta 2026](https://wearepresta.com/performance-first-ux-2026-architecting-for-revenue-and-speed/)).
   - **Thumb-Zone Mobile UX:** Các nút chuyển đổi chính (`Gọi Hotline`, `Chat Zalo`, `Dự Toán 2027`) đặt cố định tại vùng ngón cái dưới cùng với kích thước chạm tối thiểu **48×48px** và `env(safe-area-inset-bottom)` ([WE Interactive Singapore 2026](https://we-interactive.com/insights/mobile-first-web-design-best-practices-a-strategic-guide-for-2026)).

---

### 1.2. Benchmark UX Website Xây Dựng Việt Nam 2026–2027 & 6 Lỗi Phổ Biến Cần Tránh

Khảo sát các nhà thầu và nền tảng hàng đầu tại TP.HCM & Việt Nam — gồm **Thịnh Phát Construction**, **Xây Dựng Nhất Tín**, **Xây Dựng Minh Duy**, **Kiểm Thành Group**, **H77Cons**, **Happynest**, **Kiến trúc Akisa** và **XHome** — cho thấy:

- **Điểm mạnh tạo chuyển đổi của top nhà thầu VN:**
  1. Công khai đơn giá phân tầng rõ ràng tại TP.HCM 2026–2027: phần thô & nhân công hoàn thiện `3.400.000 – 3.900.000 đ/m²` (nhà phố hiện đại), trọn gói `4.900.000 – 7.500.000 đ/m²` chia 3 gói Tiết kiệm / Tiêu chuẩn / Cao cấp ([Thịnh Phát](https://thinhphatconstruction.vn/bao-gia-xay-nha-tron-goi-2026-moi-nhat-tiet-kiem-chi-phi/), [Nhất Tín](https://xaydungnhattin.com/bao-gia-xay-nha/tphcm/), [H77Cons](https://h77cons.vn/bao-gia-xay-nha-tron-goi)).
  2. Công cụ tính chi phí xây nhà tức thì trong 60 giây ([Minh Duy](https://xaydungminhduy.com/chi-phi-xay-dung), [Thịnh Phát](https://thinhphatconstruction.vn/du-toan-chi-phi-xay-dung-thinh-phat/)).
  3. Nhật ký công trình thực tế (kể cả tại **Hóc Môn, Củ Chi, Bình Tân**) & chuyên mục *"Thăm lại nhà sau 1 năm bàn giao"* ([Thịnh Phát](https://thinhphatconstruction.vn/category/nhat-ky-cong-trinh-ky-hop-dong/), [Kiểm Thành](https://xaydungkiemthanh.com/top-6-cong-ty-thiet-ke-thi-cong-nha-pho-biet-thu-dep-tai-tphcm-2026)).
  4. Thẻ dự án chuẩn hóa ([Akisa](https://akisa.vn/biet-thu-pho)) & album ảnh sạch theo không gian ([Happynest](https://happynest.vn/)).

- **6 Lỗi UX Phổ Biến Của Website Xây Dựng VN (Khe hở để MK-XDNHA bứt phá):**
  1. **Chèn chữ, khung viền đỏ/vàng, tem "HOT/GIÁ RẺ" đè lên ảnh công trình**, làm rẻ hóa thương hiệu và che chi tiết kiến trúc trên điện thoại.
  2. **Lạm dụng ảnh 3D đại trà**, thiếu ảnh kỹ sư/đội ngũ mặc đồng phục thật tại công trình địa phương.
  3. **Bảng giá nhiều cột hoặc chụp ảnh PNG bảng giá** vỡ bố cục trên màn hình di động 375px.
  4. **Spam bài viết SEO lặp theo phường/xã**, thiếu chiều sâu kỹ thuật cho các hạng mục hoàn thiện phụ trợ.
  5. **Ẩn giá ("Liên hệ") ở các hạng mục phụ** (tủ bếp, cửa nhôm, chống thấm, cổng CNC), khiến gia chủ ngại hỏi vì sợ phát sinh.
  6. **Giao diện WordPress cũ nặng nề, bật popup liên tục** che khuất nội dung trên di động.

---

## Phần 2: Audit Benchmark Website Hiện Tại (`/home/antigravity/moc-an-deploy`)

Kiểm toán trực tiếp toàn bộ 30 tập tin (16 trang HTML trong `public/`, 5 hàm serverless trong `api/`, `vercel.json`, `sitemap.xml`, `mk-images.js`, `mk-designs.js`) chỉ ra các điểm mạnh cốt lõi và những lỗ hổng cần nâng cấp cho năm 2027:

### 2.1. Điểm Mạnh Nền Tảng Đang Có
- `public/index.html` đã có công cụ dự toán 6 hình dạng đất (Shoelace 2D/3D), AI Expert Chat (`api/chat.js`), thư viện 35 công trình (`public/mk-designs.js`), bảng tra cứu 30 vật tư (`public/tra-cuu-vat-tu.html`), và chế độ 3D Neumorphism + WCAG AAA + Mobile Sticky Bar trên trang chủ.
- `public/thu-vien-cong-trinh.html` (L47–58) đã tuân thủ nghiêm ngặt quy tắc **ZERO overlays on photos**.

### 2.2. Các Lỗ Hổng Kỹ Thuật & Nội Dung Cần Khắc Phục (Trích Dẫn Dòng Mã)

| Hạng mục kiểm toán | Hiện trạng & Dẫn chứng mã nguồn | Tác động UX / SEO 2027 |
|---|---|---|
| **Nút thắt hiệu năng `mk-images.js`** | `public/mk-images.js` nặng **12.74 MB** (53 ảnh WebP base64), được nạp đồng bộ trong `<head>` trên 7 trang (`index.html:826`, `thu-vien-cong-trinh.html:71`, v.v.). | Chặn First Paint trên mạng 4G di động, làm trượt chuẩn LCP ≤ 2.5s. Cần tách thành file tĩnh `public/assets/img/*.webp` với `loading="lazy" decoding="async"`. |
| **Phân mảnh 3 bảng màu thiết kế** | 5 trang dùng 3D Neumorphism (`#EAEFE9`, `index.html:509–650`), 3 trang dùng Flat Warm Minimalism (`#FAF9F5`), 7 trang SEO dùng Legacy Flat (`#f8f6f1`). Dark mode chỉ có ở 1/16 trang. | Trải nghiệm thương hiệu thiếu nhất quán khi người dùng chuyển giữa các trang dịch vụ. |
| **Thiếu hoàn toàn Mobile Navigation Drawer** | `index.html:169,175`, `thu-vien-cong-trinh.html:34`, `phong-cach-thiet-ke-nha-pho.html:85` ẩn `.nav` trên di động nhưng **không có nút hamburger hay menu kéo ra**. | Khách dùng điện thoại bị "mắc kẹt" trên trang đích, không thể chuyển sang trang Xu hướng 2027, Thư viện hay Tra cứu vật tư. |
| **Vi phạm Zero-Overlay trên ảnh so sánh** | `index.html:1177–1178` đặt 2 thẻ `<span class="cmp-tag">` (`PHỐI CẢNH 3D THIẾT KẾ` & `THỰC TẾ BÀN GIAO`) đè trực tiếp lên ảnh so sánh 3D–Thực tế. | Trái với chuẩn Zero-Overlay Editorial Gallery; cần di chuyển nhãn xuống thanh điều khiển bên dưới khung ảnh. |
| **Lỗ hổng 12 Hạng mục phụ 2027** | **0 lần nhắc** tới *Tấm ốp sợi than tre* và *Đèn ray nam châm* trên toàn bộ 16 trang; *Tủ quần áo cánh kính Slim* (1 lần), *Cổng rào CNC* (2 lần), *Sân thượng BBQ* (2 lần), *Bếp Inox 304 cánh kính* (4 lần). | Bỏ lỡ lượng tìm kiếm lớn nhất của gia chủ TP.HCM 2027 và các hạng mục hoàn thiện biên lợi nhuận cao. |
| **Trang kỹ thuật quá mỏng** | `public/ky-thuat-chong-tham-lat-gach-son-hieu-ung.html` chỉ dài 83 dòng (5.8 KB), không có hình ảnh và không có công cụ tương tác. | Khó thuyết phục gia chủ so với các đối thủ có hướng dẫn kỹ thuật trực quan. |
| **SEO & Sitemap Hygiene (2026 → 2027)** | `public/sitemap.xml` thiếu `/mau-thiet-ke` (có trong `vercel.json:64`) và chưa có `/xu-huong-thiet-ke-2027`. Nhiều tiêu đề/mã ưu đãi (`public/season-config.json:16,27`, `api/chat.js:10`) vẫn ghi cứng năm 2026. | Giảm chỉ mục SEO và tạo cảm giác thông tin cũ khi bước sang chu kỳ xây dựng 2027. |

---

## Phần 3: Xu Hướng Kiến Trúc Xây Dựng Nhà Ở Dân Dụng 2027 (4 Dòng Chủ Lực)

### 3.1. Nhà Phố 1 Mặt Tiền 4m–5m TP.HCM (Trọng Tâm Hóc Môn, Quận 12, Bình Tân)
- **Thẩm mỹ mặt tiền 2027:** 4 phong cách dẫn đầu gồm *Modern Minimalism* (tông kem/trắng ấm + lam tối màu), *Tropical Modernism* (bê tông trần/sơn hiệu ứng + cây xanh tầng bậc), *Kiến trúc bo cong/vòm mềm* (xóa cảm giác ống hẹp, tiêu biểu như *Cloud House* TP.HCM bởi ROOM+ trên [Designboom](https://www.designboom.com/architecture/cloud-shaped-openings-urban-co-living-unit-concrete-facade-vietnam-room-design-build-05-08-2025/)), và *Indochine tinh gọn* ([Đức Tín](https://ductinconstruction.vn/tin-tuc/top-4-phong-cach-thiet-ke-nha-pho-2026), [Nandesign](https://nandesign.com.vn/15-mau-nha-2-tang-mat-tien-4m-hien-dai-dep-hut-mat-2026/)).
- **Quy tắc chống nóng 3 lớp cho nhà phố hướng Tây (giảm tới 80% bức xạ nhiệt):**
  1. *Lớp lọc nắng ngoài cùng:* Lam nhôm/gỗ nhựa mật độ cao, gạch bông gió chắn mưa (như công trình *Terracotta Breath* trên [Dezeen](https://www.dezeen.com/2025/12/12/terracotta-breath-home-vietnam-live-out-studio/)) hoặc tấm CNC — **bắt buộc chừa khe thoát nhiệt tối thiểu 20cm** so với tường/kính.
  2. *Khoảng đệm khí (Logia lùi sâu 0.6m–1.5m):* Tạo bóng đổ tự thân từ 14h–16h, kết hợp bồn cây chống thấm 3 lớp + tưới nhỏ giọt ([Hometalk](https://hometalk.com.vn/mau-nha-pho-mat-tien-huong-tay/), [VnExpress](https://vnexpress.net/nha-ong-huong-tay-loc-nang-bang-mat-tien-hai-lop-5052423.html)).
  3. *Đối lưu giếng trời (Stack Effect):* Giếng trời giữa/cuối nhà kết hợp cửa kính hộp Low-E kéo khí nóng thoát lên mái.
- **Tối ưu gara ô tô tầng trệt:** Lệch tầng hoặc đưa phòng khách lên tầng lửng (mẫu 4×15m, 5×20m), bố trí **quạt hút mùi độc lập cho gara** tách biệt hoàn toàn với bếp và phòng ngủ ([NEOHouse](https://neohouse.vn/mat-tien-nha-pho-4m/)).

### 3.2. Nhà Cấp 4 / Nhà Vườn Mái Nhật & Mái Thái (Thế Mạnh Hóc Môn – Củ Chi)
- **Mái Nhật dẫn đầu xu hướng 2027:** Độ dốc thanh thoát **20%–30%**, xòe đều 4 phía, phối cùng hiên rộng, sân vườn tiểu cảnh, thảm cỏ và cửa kính lớn liên thông phòng khách – bếp – hiên ([CafeF 2026](https://cafef.vn/6-mau-nha-cap-4-mai-nhat-dan-dau-xu-huong-2026-188261021083346928.chn), [SEN Design Build](https://sendesignbuild.com/mau-nha-cap-4-dep/)).
- **Mái Thái 3–4 phòng ngủ + 1 phòng thờ:** Thoát nước mưa cực nhanh, chống nóng tầng áp mái hiệu quả, cực kỳ được ưa chuộng trên quỹ đất rộng tại Hóc Môn, Củ Chi, Bình Chánh ([Vĩnh Tường](https://vinhtuong.com/nha-mai-Thai), [Thiết Kế Nhà Đẹp Mới](https://thietkenhadepmoi.com/nha-vuon-mai-nhat-3-4-phong-ngu.html)).

### 3.3. Biệt Thự Hiện Đại / Japandi / Wabi-Sabi / Indochine 2027
- **Japandi & Wabi-Sabi:** Kết hợp vật liệu mộc nguyên bản (gỗ sồi, đá thô, sơn hiệu ứng Limewash/Stucco) với công năng tối giản Bắc Âu, ánh sáng gián tiếp 2700K–3000K, phòng tắm kiểu spa và vườn thiền ([Anyhome](https://www.anyhome.com.vn/tin-tuc/xu-huong-noi-that-japandi-2026), [Xây Dựng Khải Minh 2027](https://xaydungkhaiminh.vn/thiet-ke-nha-phong-cach-japandi)).
- **Indochine đương đại & Biệt thự "Sáng – Xanh – Thoáng":** Gạch bông, mây tre, gỗ tối màu tiết chế kết hợp thông gió tự nhiên và cảnh quan hồ bơi sân vườn ([Kiến Việt – SBS Villa](https://kienviet.net/2026/12/16/sbs-villa-tu-tu-duy-thiet-ke-den-giai-phap-kien-truc-biet-thu), [NEOHouse](https://neohouse.vn/biet-thu-indochine/)).

### 3.4. Cải Tạo & Nâng Tầng Nhà Phố TP.HCM
- **Phương án 1 — Khung thép nhẹ + sàn Cemboard / bê tông nhẹ EPS:** Tối ưu cho nhà phố cũ nền móng yếu, giảm 40%–50% tải trọng, rút ngắn 1/3 thời gian thi công. **Đơn giá trọn gói tham khảo TP.HCM: từ 3.800.000 đ/m²** ([Minh Duy 2027](https://xaydungminhduy.com/sua-chua-nha/sua-nha-nang-tang)).
- **Phương án 2 — Đổ Bê tông cốt thép (BTCT) + gia cố móng/cột:** Tạo đai móng băng liên kết móng cũ, khoan cấy thép Ramset/Hilti, độ cứng cách âm tương đương nhà xây mới. **Đơn giá trọn gói tham khảo TP.HCM: từ 5.050.000 đ/m²** ([Dimhome](https://dimhome.vn/sua-nha-nang-tang-tphcm/), [Bảo Tín Home](https://baotinhome.com.vn/sua-chua-nha-nang-tang-uy-tin-tai-tphcm/)).

---

## Phần 4: Ma Trận Thiết Kế & Kỹ Thuật 12 Hạng Mục Phụ / Hoàn Thiện 2027

> *Tất cả đơn giá dưới đây là đơn giá tham khảo thị trường TP.HCM 2026–2027, được chuẩn hóa từ khảo sát thực tế các nhà cung cấp & đơn vị thi công uy tín; báo giá cuối cùng xác nhận sau khảo sát hiện trạng.*

| # | Hạng mục phụ 2027 | Xu hướng thiết kế 2027 | Thông số & Thương hiệu chuẩn VN | Đơn giá tham khảo TP.HCM (2026–2027) | Nỗi đau gia chủ & Checklist nghiệm thu MK-XDNHA |
|---|---|---|---|---|---|
| **1** | **Mặt tiền 2027** *(Đá, Conwood, lam nhôm, gạch bông gió)* | Mặt tiền 2–3 lớp chống nóng hướng Tây, mảng bo cong tối giản, trần ban công ốp gỗ xi măng Conwood/nhôm giả gỗ, gạch bông gió chắn mưa. | **Conwood** (Thái Lan), lam **WPC**, trần nhôm giả gỗ **HTWood/Topmat**, gạch bông gió **Viettiles/Secoin**, sơn giả đá. | Thanh Conwood vật tư từ **185.000 đ/md**; Ốp lam WPC/Conwood mặt tiền trọn gói **650.000–1.500.000 đ/m²**; Ốp PVC giả đá ~**377.000 đ/m²**. | **Lỗi sợ:** Lam sát tường truyền nhiệt, bạc màu dưới nắng 40°C, thấm bồn hoa. **Checklist:** Khe thoát nhiệt ≥20cm, khung xương mạ kẽm, chống thấm 3 lớp bồn cây + tưới nhỏ giọt. |
| **2** | **Tủ bếp Inox 304 cánh kính / Acrylic / Lacquered Laminate + Đá nung kết** | Tủ dưới **Inox 304 chấn CNC không keo** (0% mối mọt/nước, Formaldehyde `<0.005 mg/m³`) phối cánh lì chống vân tay *Lacquered Laminate*, *Acrylic không đường line* hoặc *cánh kính nhôm Anode*; mặt bếp & vách ốp liền khối **Đá nung kết** hoặc **Vicostone**. | Thùng **Inox 304** module 2 lớp; cánh **An Cường**; phụ kiện **Blum/Hafele**; đá **Vicostone**, đá nung kết **Vasta Stone / Lamar / Neolith**. | Tủ MDF An Cường **3.200.000–4.500.000 đ/md**; Tủ dưới Inox 304 cánh Acrylic/kính **7.800.000 đ/md** (combo trên+dưới **8.300.000+ đ/md**); Đá Vicostone 20mm **2.650.000–10.500.000 đ/m²**. | **Lỗi sợ:** Trương nở khoang chậu rửa, mẻ cạnh đá nung kết, phát sinh phụ kiện. **Checklist:** Inox 304 test dung dịch chuẩn, bo cạnh đá CNC chống sứt, tách khu bếp ướt/khô, báo giá trọn gói phụ kiện. |
| **3** | **Tủ quần áo cánh kính Slim + Đèn LED cảm biến** | Thiết kế kịch trần, khung nhôm **Slim 20×22mm / 20×45mm** Anode đen mờ/champagne/đồng ấm, kính cường lực 5mm trà/xám khói/sọc, tích hợp **LED thanh cảm biến 12V 3000K** tự sáng khi mở. | Nhôm Slim dày **1.8–2.2mm** Anode; kính cường lực 5mm; thùng MDF lõi xanh An Cường; bản lề chịu tải **Blum/Hettich**; LED 12V. | Cánh lộng kính khung MDF **2.600.000 đ/m²**; Tủ áo cánh kính khung nhôm Slim giá xưởng TP.HCM **3.500.000–4.800.000 đ/m²** (bộ lớn 16–35 triệu). | **Lỗi sợ:** Xệ cánh do kính nặng, cháy nguồn LED âm. **Checklist:** Tối thiểu 4 bản lề chịu tải/cánh cao >2.2m, hộp kỹ thuật giấu nguồn LED dễ thay thế, dùng kính trà/xám khói giảm lộ đồ. |
| **4** | **Tấm ốp sợi than tre (Bamboo Charcoal Panel)** | Vật liệu nội thất đột phá 2027 nhờ khả năng **uốn cong/gập góc 90° không lộ mạch** cho vách TV, đầu giường, cột tròn; 7 dòng vân (gỗ, vải, đá, kim loại xước, đơn sắc). | Chuẩn **9mm PVC-Composite** (chống cháy lan B1, Formaldehyde **E0 ≤0.07 mg/m³**, chống nước 100%) khổ `1220×2440–4000mm`. Thương hiệu: **iWood** (nhà máy ngay **69/5A Võ Thị Hồi, Hóc Môn**), Kosmos, Galawood. | Vật tư tận xưởng **330.000–415.000 đ/m²**; Thi công hoàn thiện (keo, nẹp nhôm, công thợ) **550.000–750.000 đ/m²**. | **Lỗi sợ:** Mua nhầm tấm lõi PS 4–5mm không chống cháy/dễ ẩm; gãy film PET khi gập góc; lắp sai ngoài trời. **Checklist:** Chỉ dùng nội thất khô, nghiệm thu độ dày 8–9mm chuẩn E0/B1, phay rãnh V chuẩn CNC trước khi gập. |
| **5** | **Chống thấm Sika (Sân thượng, WC, ban công, hố thang máy)** | Hệ thống chống thấm đa lớp chuyên biệt từng khu vực: xi măng polymer 2 thành phần cho WC/ban công, màng PU-Acrylic kháng UV lộ thiên cho sân thượng, chống thấm nghịch + vữa không co ngót cho hố pit. | **Sika Việt Nam:** `SikaTop Seal 107/109`, `Sika Latex TH`, `Sikalastic 590` (PU-Acrylic lộ thiên), `Sika Grout 214-11` (cổ ống/hố pit), `Sika Waterstop`. | Vật tư: `SikaTop 107` ~**960.000 đ/bộ 25kg**, `Sikalastic 590` ~**2.590.000–2.815.000 đ/thùng 20kg**; Thi công trọn gói **250.000–450.000 đ/m²**. | **Lỗi sợ:** Thấm cổ ống WC & chân tường sau 1 mùa mưa, hàng Sika giả. **Checklist:** Quét mã QR Sika chính hãng, bo vát góc chân tường + lưới thủy tinh, rót Grout cổ ống, **ngâm thử nước 48–72h** ký biên bản trước khi cán nền. |
| **6** | **Ốp lát gạch khổ lớn 60×120 / 80×160** | Sàn – tường liền mạch (*Architectural Continuity*) vân đá travertine/limestone mờ (matte/lappato), mạch ron siêu nhỏ chống ố bằng **keo dán gạch + ron Epoxy 2 thành phần**. | Keo dán gạch **Weber** (`Weber.tai Gres/Flex`), **SikaCeram 200 HP**, **Bestmix**; keo chà ron Epoxy 2 thành phần **Saveto / VCC / Weber**; ke cân bằng & hít kính. | Nhân công lát chuẩn **160.000–280.000 đ/m²** (khổ lớn cần 2 thợ + hít kính); Chà ron Epoxy 2 thành phần từ **60.000 đ/m²** (diện tích >100m²). | **Lỗi sợ:** Gạch bị bộp (rỗng tiếng) do dùng hồ dầu, lệch mép, ron xi măng trắng ố đen. **Checklist:** Cấm dùng hồ dầu, trét keo 2 mặt (nền + lưng gạch) bằng bay răng cưa, 100% dùng ke cân bằng & ron Epoxy WC/bếp. |
| **7** | **Sơn hiệu ứng (Bê tông, Stucco, Limewash, Cashmere)** | Tạo bề mặt khoáng vật có chiều sâu xúc giác, không mối nối, biến đổi sắc độ theo nắng tự nhiên — linh hồn của Japandi, Wabi-Sabi và Warm Minimalism 2027. | **Conpa** (công nghệ Ba Lan), **Pukaco**, **Waldo**, **TexaCoat**, **Vasari**, **Tambour** (Cashmere). | Vật tư lon 5kg **820.000–1.020.000 đ**; Thi công hoàn thiện trọn gói (tường đã bả phẳng) **280.000–380.000+ đ/m²**. | **Lỗi sợ:** Lộ vết nối chổi/bay, dễ bám bẩn nếu thiếu Wax bảo vệ. **Checklist:** Tường bả phẳng tuyệt đối + lót kháng kiềm, làm mẫu duyệt vân trước trên diện tích 1m², phủ tối thiểu 2 lớp Wax/Clear bảo vệ. |
| **8** | **Cổng rào CNC / Sắt hộp sơn tĩnh điện / Nhôm đúc** | Tối giản kỷ hà, nan thẳng ngang/dọc, họa tiết CNC Laser Fiber sai số ±0.5mm tông xám titan/đen mờ/đồng ấm, phối gỗ nhựa WPC; ưu tiên cổng trượt/xếp tự động cho mặt tiền 4m–5m. | Sắt tấm cắt **Laser Fiber CNC** mạ kẽm + sơn tĩnh điện/2K; sắt hộp mạ kẽm; **hợp kim nhôm đúc** chân không 6–9cm; motor tự động âm sàn/tay đòn. | Sắt hộp sơn tĩnh điện từ **1.700.000 đ/m²**; Cổng sắt CNC **1.850.000–4.500.000 đ/m²**; Cổng nhôm đúc **6.000.000–11.000.000 đ/m²**. | **Lỗi sợ:** Rỉ sét mối hàn, xệ cánh cổng 4 cánh. **Checklist:** Thép mạ kẽm dày ≥1.8–2.5mm, xử lý mài phẳng + sơn lót Epoxy giàu kẽm trước khi sơn tĩnh điện, bản lề cối bạc đạn chịu tải. |
| **9** | **Hồ bơi gia đình (Composite FRP / BTCT, lọc không đường ống)** | Hồ bơi mini / Plunge Pool sân vườn hoặc sân thượng (`18–40m²`) ốp đá sọc dưa/mosaic, kết hợp bậc ngồi thư giãn và **máy lọc thông minh không đường ống** loại bỏ rủi ro vỡ ống âm. | Kết cấu **BTCT chuẩn TCVN 5641** hoặc **Composite FRP dày 9mm** phủ Epoxy; hệ lọc tuần hoàn / lọc thông minh không đường ống; đá sọc dưa / mosaic thủy tinh. | Hồ mini 18–20m² từ **180–220 triệu**; Hồ Composite FRP 30–40m² trọn gói ~**280–400+ triệu** tùy thiết bị lọc/điện phân muối. | **Lỗi sợ:** Thấm thành bể, vỡ ống âm khó sửa, quá tải sàn sân thượng. **Checklist:** Tính toán kết cấu tải trọng nước (`1 tấn/m³`) trước khi đổ sàn, chống thấm kết tinh 2 mặt, ưu tiên lọc không đường ống cho nhà cải tạo/sân thượng. |
| **10** | **Sân thượng BBQ / Vườn trên mái Pergola** | Biến sân thượng thành "phòng khách thứ 2 trên cao" với **giàn Pergola gỗ nhựa lồng lõi thép mạ kẽm + mái kính cường lực**, bếp nướng BBQ ngoài trời, sàn gỗ nhựa và vỉ thoát nước chống nóng cho tầng dưới. | Thanh hộp gỗ nhựa **Nhựa Việt Pháp / Kosmos / Hwood** lồng thép hộp mạ kẽm; kính cường lực 10mm; vỉ thoát nước **VersiCell** + vải địa kỹ thuật cho bồn cây. | Vật tư thanh hộp Pergola **174.900–356.400 đ/md**, sàn gỗ nhựa **106.700–139.700 đ/md**; nhân công dựng giàn **200.000–250.000 đ/m²** (chưa gồm thép lõi, mái kính, bếp BBQ). | **Lỗi sợ:** Thấm xuống phòng ngủ tầng dưới, đọng nước mưa, gió bão rung mái. **Checklist:** Chống thấm Sikalastic 590 + thử nước 72h, độ dốc thoát nước ≥1.5%, bắt buộc dùng vỉ thoát nước VersiCell + vải địa trong bồn cây, neo cột thép vào dầm BTCT. |
| **11** | **Đèn ray nam châm 48V (Âm trần / Nổi siêu mỏng)** | Chiếu sáng kiến trúc phân lớp tối giản, điện áp **DC 48V an toàn chạm tay**, tháo lắp linh hoạt module tán quang/spotlight/đèn gập; nổi bật ray nổi **siêu mỏng 6mm** cho trần cải tạo & dimming Smart Home. | **Anfaco**, **Kingled**, **Lumi**, **Vinaled**, **Nanoco**; nhiệt độ màu **2700K–3000K** (phòng khách/ngủ), **CRI ≥ 90 (R9 ≥ 50)**, **UGR < 19**; nguồn DC 48V 100W/200W. | Đèn module 48V **141.000–498.000 đ/cái** (Anfaco 18W ~298.800đ, siêu mỏng ~498.600đ); thanh ray theo mét dài + bộ nguồn 48V. | **Lỗi sợ:** Quên đi ray âm trước khi đóng thạch cao; cháy nguồn 48V do bí nhiệt; LED CRI thấp làm xỉn màu gỗ/đá. **Checklist:** Thi công ray âm trần trước khi bả thạch cao (khoảng trống trần 75–80mm), tính nguồn dư tải 20% (chạy ≤80%), cấp nguồn 2 đầu cho tuyến >5m, có lỗ thăm trần cho nguồn. |
| **12** | **Kính Low-E & Cửa nhôm cầu cách nhiệt (Maxpro.JP / Xingfa)** | Chống nóng – cách âm đỉnh cao cho mặt tiền hướng Tây: nhôm xử lý **Anodize ED bền màu 40 năm** hoặc **nhôm cầu cách nhiệt Polyamide** kết hợp **kính hộp 22mm Low-E/Solar bơm khí Argon** & gioăng EPDM đa điểm. | **Maxpro.JP** (hệ 65Plus/R65Plus 1.4–2.0mm, lùa SD115 2.0mm), **Xingfa tem đỏ Quảng Đông**; phụ kiện **CMECH / Roto / Sigico**; kính hộp 22mm Low-E. | Cửa nhôm **Xingfa** kính cường lực **1.700.000–2.400.000 đ/m²**; **Maxpro.JP + kính hộp 22mm cách nhiệt** **3.950.000–5.880.000 đ/m²**. | **Lỗi sợ:** Nhôm/phụ kiện nhái gây xệ cánh, thấm nước mưa tạt qua khung bao, hiệu ứng nhà kính hướng Tây. **Checklist:** Kiểm tra tem CO/CQ chính hãng, ép góc CNC + bơm keo kết cấu Silicone trung tính ngoài trời, thử xịt nước áp lực khung bao sau lắp. |

---

## Phần 5: Hệ Thống Thiết Kế 2027 (Design System Tokens & CSS Blueprint) + Lộ Trình Nâng Cấp P0 / P1 / P2

### 5.1. Bộ Design Tokens 2027 Cho MK-XDNHA (Warm Forest & Travertine + Accessible 3D Neumorphism)

```css
:root {
  /* Palette 2027 — Đồng bộ đồng phục xanh rừng MK-XDNHA & chuẩn Awwwards 2027 */
  --bg: #F7F4EE;                  /* Warm Limestone Canvas */
  --bg-soft: #EAEFE9;             /* Soft Architectural Clay */
  --surface: #FBF9F5;             /* Tactile Card Surface */
  --forest: #153B2E;              /* MK-XDNHA Deep Forest Primary */
  --forest-2: #1E5441;            /* Interactive Hover */
  --brass: #B5833E;               /* Muted Architectural Brass */
  --terracotta: #B85D3F;          /* Subtle Micro-Accent */
  --ink: #111C18;                 /* WCAG AAA Charcoal Ink (>13:1 on #F7F4EE) */
  --ink-2: #3A4D45;               /* Secondary Text (>7.5:1) */
  --line: rgba(21, 59, 46, 0.11);

  /* Accessible 3D Neumorphism / Claymorphism Elevation */
  --neu-card:
    0 12px 28px -10px rgba(21, 59, 46, 0.11),
    inset 0 2px 4px rgba(255, 255, 255, 0.92),
    inset 0 -3px 7px rgba(181, 131, 62, 0.06);
  --neu-inset:
    inset 3px 3px 7px rgba(21, 59, 46, 0.09),
    inset -3px -3px 7px rgba(255, 255, 255, 0.90);

  /* Vietnamese Editorial Typography */
  --font-sans: 'Be Vietnam Pro', system-ui, -apple-system, sans-serif;
  --font-serif: 'Lora', Georgia, serif;
}

/* Zero-Overlay Editorial Figure Rule */
.mk-fig { margin: 0; display: flex; flex-direction: column; }
.mk-fig img { width: 100%; display: block; border-radius: 16px; object-fit: cover; }
.mk-fig figcaption { padding: 0.9rem 0.25rem 0; color: var(--ink-2); font-size: 0.88rem; }
```

### 5.2. Lộ Trình Nâng Cấp Website MK-XDNHA (P0 / P1 / P2)

| Mức ưu tiên | Hạng mục triển khai | Trạng thái trong Milestone M1 |
|---|---|---|
| **P0 — Tốc độ & Di động** | 1. Tách ảnh WebP tĩnh sang `public/assets/img/*.webp` với `loading="lazy" decoding="async"` (tránh nạp 12.74 MB `mk-images.js` trên trang mới).<br>2. Bổ sung **Mobile Navigation Drawer** hoạt động trên `public/index.html` và trang mới `public/xu-huong-thiet-ke-2027.html` kèm **Thumb-Zone Sticky Bar** (nút ≥48px). | **Đã triển khai ngay trong M1** (14 ảnh WebP tĩnh, Mobile Drawer trên `index.html` & `xu-huong-thiet-ke-2027.html`). |
| **P0 — Flagship 2027 & 12 Hạng mục phụ** | Ra mắt trang tương tác `/xu-huong-thiet-ke-2027` gồm Bento Grid 4 dòng nhà ở 2027, Hub lọc & tìm kiếm đủ 12 hạng mục phụ, Công cụ Dự toán tham số 2027 + cộng hạng mục phụ gửi Zalo, Bộ so sánh vật tư 5 tab, và Nhật ký công trình 5 giai đoạn ảnh thật sạch 100%. | **Đã triển khai ngay trong M1** (`public/xu-huong-thiet-ke-2027.html`, `vercel.json`, `sitemap.xml`). |
| **P1 — Zero-Overlay & SEO Hygiene** | 1. Gỡ 2 nhãn `.cmp-tag` đè lên ảnh so sánh 3D–Thực tế tại `index.html:1177–1178`, đưa xuống thanh chú thích bên dưới ảnh.<br>2. Cập nhật `public/sitemap.xml` bổ sung `/xu-huong-thiet-ke-2027` và `/mau-thiet-ke`. | **Đã triển khai ngay trong M1.** |
| **P2 — Đồng bộ toàn site (Đợt kế tiếp)** | 1. Tách nốt 39 ảnh còn lại của `mk-images.js` ra `/assets/img/` cho 7 trang cũ.<br>2. Gom Design Tokens 2027 vào `public/mk-design-system.css` dùng chung cho 15 trang công khai.<br>3. Nâng cấp nội dung & hình ảnh cho `ky-thuat-chong-tham-lat-gach-son-hieu-ung.html`, cập nhật năm `2026 → 2027` trong `season-config.json` & `api/chat.js`, đồng bộ `LEAD_WEBHOOK_URL` trong `api/lead.js` / `README.md`. | **Lên kế hoạch cho M2** (ngoài phạm vi ghi file của M1). |
