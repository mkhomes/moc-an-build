# Project: MK-XDNHA 2027 Optimal Design Trends Research, Benchmark & Flagship Showcase

## Architecture
- **Workspace**: `/home/antigravity/moc-an-deploy` (static HTML/CSS/JS site in `public/` + 5 Vercel serverless APIs in `api/` + `vercel.json` clean URL rewrites).
- **Deliverable Architecture**:
  1. **Research & Blueprint Dossier (`docs/XU_HUONG_THIET_KE_2027_MK_XDNHA.md`)**: Comprehensive Vietnamese executive report synthesizing 35+ global sources (Awwwards, ArchDaily, Dezeen, Houzz, EuroCucina, Sika) and 40+ Vietnamese sources (Thịnh Phát, Nhất Tín, Minh Duy, Kiểm Thành, An Cường, Vicostone, iWood Hóc Môn, Weber, Maxpro.JP, Conpa, Anfaco), paired with a line-cited benchmark audit of `/home/antigravity/moc-an-deploy`, CSS-ready 2027 design system tokens, 12 auxiliary category blueprints, and a prioritized P0/P1/P2 site upgrade roadmap.
  2. **Flagship Interactive 2027 Showcase Page (`public/xu-huong-thiet-ke-2027.html`)**: Self-contained, Mobile-First, WCAG AAA Warm Forest & Travertine Minimalism + Accessible 3D Neumorphism page implementing the 2027 optimal design standard for MK-XDNHA — with zero photo overlays (`<figure>` + `<figcaption>`), mobile navigation drawer, thumb-zone sticky bar, Bento Grid 2027 residential architecture trends, interactive 12-category auxiliary & finishing hub, interactive 2027 parametric cost + auxiliary add-on estimator with Zalo handoff, interactive material spec comparator, and 5-stage trust/site-diary proof.
  3. **Lightweight Static Media Extraction (`public/assets/img/*.webp`)**: Extract only the authentic MK-XDNHA WebP photos used by `public/xu-huong-thiet-ke-2027.html` from existing `public/mk-images.js` into individual static `.webp` files loaded with native `loading="lazy" decoding="async"`, avoiding the 12.74 MB synchronous `<head>` bundle on the new page while keeping `public/mk-images.js` intact for backward compatibility with existing pages.
  4. **Surgical Production Integration & Compliance (`vercel.json`, `public/sitemap.xml`, `public/index.html`)**: Clean URL rewrite for `/xu-huong-thiet-ke-2027`, sitemap update (adding `/xu-huong-thiet-ke-2027` and missing `/mau-thiet-ke`), navigation link + mobile navigation drawer on `public/index.html`, and removal of `.cmp-tag` text overlays from top of the 3D-vs-Real comparison photos in `public/index.html` (moved cleanly below the image).
  5. **Automated Verification Suite (`tests/verify-2027-deliverables.mjs`)**: Node.js verification script validating all deliverables (JSON/XML validity, HTML structure, zero photo overlays, all 12 auxiliary categories present, extracted WebP integrity, estimator math accuracy, SEO/JSON-LD completeness, and zero regression on `public/index.html`).

## Code Layout
- `docs/XU_HUONG_THIET_KE_2027_MK_XDNHA.md` — Comprehensive 2027 trends research, benchmark audit & blueprint (new)
- `public/xu-huong-thiet-ke-2027.html` — Flagship interactive 2027 design trends & 12 auxiliary categories page (new)
- `public/assets/img/*.webp` — Extracted authentic MK-XDNHA WebP photos for lazy loading on the 2027 showcase (new)
- `vercel.json` — Clean URL rewrites (surgical update: add `/xu-huong-thiet-ke-2027`)
- `public/sitemap.xml` — XML sitemap (surgical update: add `/xu-huong-thiet-ke-2027` and `/mau-thiet-ke`)
- `public/index.html` — Homepage (surgical update: nav link, mobile drawer, move `.cmp-tag` overlays off photos)
- `tests/verify-2027-deliverables.mjs` — Automated verification & regression test suite (new)

## Feature Inventory
Every Survey feature is assigned to Milestone M1 (single-cycle execution — 7 source files, self-contained scope).

| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Global 2026–2027 Web & UX Trends Synthesis | Warm Minimalism, Deep Forest + Travertine + Brass palette, Accessible 3D Neumorphism/Claymorphism, Bento Grids, Vietnamese typography (`Be Vietnam Pro` + `Lora`/`Playfair Display`), Zero-Overlay Editorial Gallery, CWV 2026 (INP ≤ 200ms, LCP ≤ 2.5s), Mobile Thumb-Zone UX | M1 | explorer_survey_2 |
| 2 | Vietnamese Construction UX & Competitor Benchmark | Analysis of Thịnh Phát, Nhất Tín, Minh Duy, Kiểm Thành, H77Cons, Happynest, Akisa, XHome; 6 common VN contractor UX flaws and MK-XDNHA differentiation strategy (Hóc Môn local authority) | M1 | explorer_survey_3 |
| 3 | Production Site Benchmark Audit (`/home/antigravity/moc-an-deploy`) | Line-cited audit of 16 HTML pages, 5 APIs, 12.74 MB `mk-images.js` bottleneck, 3 conflicting palettes, missing mobile nav drawer, `.cmp-tag` overlay violation, 2026→2027 hygiene gaps, prioritized P0/P1/P2 roadmap | M1 | explorer_survey_1 |
| 4 | 4 Core Residential Construction Trends (2027) | (1) Nhà phố 1 MT 4m–5m TP.HCM (3-layer West-facing heat mitigation, curved facades, ventilated garage), (2) Cấp 4 / Nhà vườn Mái Nhật (20–30% slope) & Mái Thái, (3) Biệt thự Hiện đại / Japandi / Wabi-Sabi / Indochine, (4) Cải tạo & Nâng tầng (khung thép nhẹ Cemboard vs BTCT) | M1 | explorer_survey_2, explorer_survey_3 |
| 5 | All 12 Auxiliary & Finishing Categories Matrix | Complete 2027 trends, VN brands/specs, HCMC reference unit prices, buyer pain points & checklists for: (1) Mặt tiền 2027, (2) Bếp Inox 304 cánh kính / Acrylic / Lacquered Laminate + Đá nung kết, (3) Tủ quần áo cánh kính Slim, (4) Tấm ốp sợi than tre (iWood Hóc Môn / E0-B1), (5) Chống thấm Sika, (6) Gạch khổ lớn 60×120 / 80×160 (Weber + Epoxy), (7) Sơn hiệu ứng (Conpa/Pukaco/Limewash/Microcement), (8) Cổng rào CNC, (9) Hồ bơi gia đình (Composite/BTCT/lọc không đường ống), (10) Sân thượng BBQ / Pergola, (11) Đèn ray nam châm 48V CRI≥90, (12) Kính Low-E & nhôm cầu cách nhiệt Maxpro.JP/Xingfa | M1 | explorer_survey_1, explorer_survey_2, explorer_survey_3 |
| 6 | Flagship Interactive Page (`public/xu-huong-thiet-ke-2027.html`) | Mobile-First Warm Minimalism + 3D Neumorphism page with Bento Grid, 12-category filterable hub, interactive 2027 Parametric Cost + Auxiliary Add-on Estimator with Zalo handoff, Material Spec Comparator, 5-stage Site-Diary Trust section, dark mode toggle, mobile nav drawer, thumb-zone sticky bar, JSON-LD SEO | M1 | explorer_survey_1, explorer_survey_2, explorer_survey_3 |
| 7 | Zero-Overlay Photo Compliance & Lazy WebP Extraction | Extract authentic MK-XDNHA WebP photos into `public/assets/img/*.webp` for `xu-huong-thiet-ke-2027.html` (no 12.74 MB sync JS), strict `<figure>` + `<figcaption>` zero-overlay framing, and remove `.cmp-tag` overlays from `public/index.html` comparison photos | M1 | explorer_survey_1, explorer_survey_2 |
| 8 | Production Routing, Sitemap & Mobile Navigation Integration | Add `/xu-huong-thiet-ke-2027` to `vercel.json`, add `/xu-huong-thiet-ke-2027` + `/mau-thiet-ke` to `public/sitemap.xml`, add nav link & mobile navigation drawer to `public/index.html` | M1 | explorer_survey_1 |
| 9 | Automated Verification & Regression Test Suite | `tests/verify-2027-deliverables.mjs` verifying all deliverables, estimator math, zero overlays, 12 categories, extracted WebP headers, JSON/XML validity, and index.html integrity | M1 | orchestrator_1 |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M1 | 2027 Trends Dossier, Flagship Showcase, Surgical Site Upgrades & Verification Suite | All 9 Feature Inventory items (single Explorer→Worker→Verification cycle) | Step 0 Survey (complete) | IN_PROGRESS |

## Interface Contracts
### `vercel.json` ↔ `public/xu-huong-thiet-ke-2027.html`
- Rewrite rule: `{ "source": "/xu-huong-thiet-ke-2027", "destination": "/xu-huong-thiet-ke-2027.html" }` (and trailing slash or standard pattern matching existing `vercel.json` rewrites).
- Canonical URL: `https://mk-xdnha.vn/xu-huong-thiet-ke-2027` (matching existing pages' domain in `public/sitemap.xml`).

### `public/assets/img/*.webp` ↔ `public/xu-huong-thiet-ke-2027.html`
- Extracted directly from valid base64 WebP payloads in `public/mk-images.js` (no fabricated or external hotlinked images).
- Every `<img>` uses `src="/assets/img/<name>.webp"`, `loading="lazy"`, `decoding="async"`, explicit `alt` in Vietnamese, and zero text/badge overlays positioned over the image box.

### `public/xu-huong-thiet-ke-2027.html` Parametric Estimator ↔ Zalo CTA
- Inputs: house type (`nha-pho`, `cap-4`, `biet-thu`, `cai-tao`), width (m), length (m), floors, finish tier (`tiet-kiem`, `tieu-chuan`, `cao-cap`), and selectable auxiliary add-ons (12 categories).
- Output: deterministic itemized VND range (clearly labeled *"Đơn giá tham khảo TP.HCM 2026–2027 — báo giá chính xác sau khảo sát thực tế"*), plus 1-tap `https://zalo.me/0927882868` and `tel:0927882868` CTAs.
