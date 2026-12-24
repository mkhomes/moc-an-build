#!/usr/bin/env node
/**
 * Automated Verification & Regression Test Suite
 * MK-XDNHA 2027 Optimal Design Trends Deliverables
 * Zero external dependencies — runs with `node tests/verify-2027-deliverables.mjs`
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    failed++;
    console.error(`  [FAIL] ${name}\n         ${err.message}`);
  }
}

console.log('=== MK-XDNHA 2027 Deliverables Verification Suite ===\n');

// 1. Executive Dossier Verification
const dossierPath = path.join(ROOT, 'docs/XU_HUONG_THIET_KE_2027_MK_XDNHA.md');
test('docs/XU_HUONG_THIET_KE_2027_MK_XDNHA.md exists and is substantial (>= 12 KB)', () => {
  assert.ok(fs.existsSync(dossierPath), 'Dossier file missing');
  const stat = fs.statSync(dossierPath);
  assert.ok(stat.size >= 12000, `Expected >= 12000 bytes, got ${stat.size}`);
});

test('Dossier cites verified URLs and covers all 5 parts, 4 core lines, and 12 auxiliary categories', () => {
  const md = fs.readFileSync(dossierPath, 'utf8');
  const urls = md.match(/https?:\/\/[^\s)]+/g) || [];
  assert.ok(urls.length >= 25, `Expected >= 25 cited URLs, found ${urls.length}`);

  const requiredTerms = [
    'Phần 1', 'Phần 2', 'Phần 3', 'Phần 4', 'Phần 5',
    'Belgrade Arbor', 'ERA Residence', 'Core Web Vitals',
    'Nhà Phố 1 Mặt Tiền', 'Mái Nhật', 'Biệt Thự', 'Cải Tạo',
    'Conwood', 'Inox 304', 'cánh kính Slim', 'sợi than tre',
    'Sika', 'gạch khổ lớn', 'Sơn hiệu ứng', 'Cổng rào CNC',
    'Hồ bơi', 'Sân thượng BBQ', 'Đèn ray nam châm', 'Low-E',
    'Maxpro.JP', 'iWood', 'An Cường', 'Vicostone', 'Weber'
  ];
  for (const term of requiredTerms) {
    assert.ok(md.toLowerCase().includes(term.toLowerCase()), `Missing required term in dossier: ${term}`);
  }
});

// 2. Flagship Page HTML, SEO, Zero-Overlay, WebP Assets & Inline JS
const pagePath = path.join(ROOT, 'public/xu-huong-thiet-ke-2027.html');
const pageHtml = fs.readFileSync(pagePath, 'utf8');

test('public/xu-huong-thiet-ke-2027.html has valid HTML5 skeleton, canonical URL, and loads flat mk-images-hero.js + mk-images.js', () => {
  assert.ok(pageHtml.startsWith('<!DOCTYPE html>'), 'Missing DOCTYPE');
  assert.ok(pageHtml.includes('<html lang="vi">'), 'Missing Vietnamese lang attribute');
  assert.ok(pageHtml.includes('https://mk-xdnha.vn/xu-huong-thiet-ke-2027'), 'Missing canonical URL');
  assert.ok(pageHtml.includes('/mk-images-hero.js') && pageHtml.includes('/mk-images.js'), 'Flagship 2027 page must load flat mk-images-hero.js + mk-images.js');
  assert.ok(pageHtml.includes('Be+Vietnam+Pro') && pageHtml.includes('Lora'), 'Missing Google Fonts Be Vietnam Pro + Lora');
  assert.ok(pageHtml.includes('id="mobile-drawer"') && pageHtml.includes('class="mobile-thumb-bar"'), 'Missing mobile drawer or thumb-zone sticky bar');
  assert.ok(pageHtml.includes('0927.88.28.68') && pageHtml.includes('145 Lê Thị Lơ, Hóc Môn'), 'Missing brand hotline or Hóc Môn address');
});

test('public/xu-huong-thiet-ke-2027.html contains valid JSON-LD blocks (HomeAndConstructionBusiness, Article, FAQPage)', () => {
  const ldMatches = [...pageHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.ok(ldMatches.length >= 3, `Expected >= 3 JSON-LD blocks, found ${ldMatches.length}`);
  const types = new Set();
  for (const m of ldMatches) {
    const parsed = JSON.parse(m[1]);
    types.add(parsed['@type']);
  }
  assert.ok(types.has('HomeAndConstructionBusiness'), 'Missing HomeAndConstructionBusiness JSON-LD');
  assert.ok(types.has('Article'), 'Missing Article JSON-LD');
  assert.ok(types.has('FAQPage'), 'Missing FAQPage JSON-LD');
});

test('public/xu-huong-thiet-ke-2027.html enforces STRICT ZERO photo overlays and lazy WebP loading', () => {
  // Check static <img> tags inside HTML
  const imgTags = pageHtml.match(/<img\b[^>]*>/g) || [];
  assert.ok(imgTags.length >= 8, `Expected >= 8 static <img> elements, found ${imgTags.length}`);
  for (const tag of imgTags) {
    assert.ok(tag.includes('loading="lazy"'), `Missing loading="lazy" on ${tag}`);
    assert.ok(tag.includes('decoding="async"'), `Missing decoding="async" on ${tag}`);
    assert.ok(/alt="[^"]{10,}"/.test(tag), `Missing descriptive alt attribute on ${tag}`);
  }
  // Ensure no overlay badge CSS targeting .mk-fig
  const styleBlock = (pageHtml.match(/<style>([\s\S]*?)<\/style>/) || ['', ''])[1];
  assert.ok(!/\.mk-fig[^{]*\{[^}]*position\s*:\s*relative/.test(styleBlock), 'Unexpected relative overlay container on .mk-fig');
  assert.ok(!/cmp-tag|gal-badge|news-badge|img-overlay/.test(pageHtml), 'Found prohibited photo-overlay class');
});

test('100% Flat Retina WebP integrity: all xu-huong-thiet-ke-2027.html refs exist in mk-images-hero.js + mk-images.js with valid WebP headers', () => {
  const heroSrc = fs.readFileSync(path.join(ROOT, 'public/mk-images-hero.js'), 'utf8');
  const restSrc = fs.readFileSync(path.join(ROOT, 'public/mk-images.js'), 'utf8');
  const ctx = { window: {}, document: { readyState: 'complete', querySelectorAll: () => [] } };
  vm.runInNewContext(heroSrc, ctx);
  vm.runInNewContext(restSrc, ctx);
  const allImgs = ctx.window.MK_IMG || {};
  assert.equal(Object.keys(allImgs).length, 56, `Expected 56 total images, found ${Object.keys(allImgs).length}`);

  const refs = new Set([
    ...[...pageHtml.matchAll(/data-mk-img="(img_\d+)"/g)].map(m => m[1]),
    ...[...pageHtml.matchAll(/MK_IMG\.(img_\d+)/g)].map(m => m[1]),
  ]);
  assert.ok(refs.size >= 14, `Expected >= 14 unique MK_IMG refs, found ${refs.size}`);
  for (const k of refs) {
    const uri = allImgs[k];
    assert.ok(uri && uri.startsWith('data:image/webp;base64,'), `Missing or invalid WebP data URI for ${k}`);
    const buf = Buffer.from(uri.slice('data:image/webp;base64,'.length), 'base64');
    assert.equal(buf.slice(0, 4).toString('ascii'), 'RIFF', `Invalid RIFF header in ${k}`);
    assert.equal(buf.slice(8, 12).toString('ascii'), 'WEBP', `Invalid WEBP signature in ${k}`);
  }
});

test('public/xu-huong-thiet-ke-2027.html satisfies WCAG 2.1 AA contrast tokens, 44px .addon-chip target, and Escape drawer close', () => {
  const styleBlock = (pageHtml.match(/<style>([\s\S]*?)<\/style>/) || ['', ''])[1];
  const rootBlock = (styleBlock.match(/:root\s*\{([\s\S]*?)\}/) || ['', ''])[1];
  const darkBlock = (styleBlock.match(/\[data-theme="dark"\]\s*\{([\s\S]*?)\}/) || ['', ''])[1];

  assert.ok(/--brass-ink\s*:\s*#825A21\s*;/.test(rootBlock), 'Missing --brass-ink: #825A21 in :root');
  assert.ok(/--brass-ink\s*:\s*#E0AE66\s*;/.test(darkBlock), 'Missing --brass-ink: #E0AE66 in [data-theme="dark"]');
  assert.ok(/\.brand__sub\s*\{[^}]*color\s*:\s*var\(--brass-ink\)/.test(styleBlock), '.brand__sub must use color: var(--brass-ink)');
  assert.ok(/\.aux-num\s*\{[^}]*color\s*:\s*var\(--brass-ink\)/.test(styleBlock), '.aux-num must use color: var(--brass-ink)');
  assert.ok(/\.stage-box\s+span\s*\{[^}]*color\s*:\s*var\(--brass-ink\)/.test(styleBlock), '.stage-box span must use color: var(--brass-ink)');
  assert.ok(/\[data-theme="dark"\]\s*\.skip-link\s*\{\s*color\s*:\s*#0B1914\s*;\s*\}/.test(styleBlock), 'Missing [data-theme="dark"] .skip-link { color: #0B1914; }');
  assert.ok(/\.addon-chip\s*\{[^}]*min-height\s*:\s*44px/.test(styleBlock), '.addon-chip must have min-height: 44px');

  // Programmatic WCAG 2.1 relative luminance check for fixed contrast pairs
  const luminance = (hex) => {
    const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };
  const contrast = (a, b) => {
    const l1 = luminance(a), l2 = luminance(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  assert.ok(contrast('#825A21', '#F7F4EE') >= 4.5, 'Light --brass-ink on --bg must be >= 4.5:1');
  assert.ok(contrast('#825A21', '#FBF9F5') >= 4.5, 'Light --brass-ink on --surface must be >= 4.5:1');
  assert.ok(contrast('#E0AE66', '#152821') >= 7.0, 'Dark --brass-ink on --surface must be >= 7.0:1');
  assert.ok(contrast('#0B1914', '#62C394') >= 7.0, 'Dark .skip-link on --forest must be >= 7.0:1');

  assert.ok(/e\.key\s*===\s*['"]Escape['"]/.test(pageHtml), 'Missing Escape keydown listener for #mobile-drawer');
});

// 3. Inline JS Syntax & Estimator Sandbox Verification
const pageScripts = [...pageHtml.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
  .filter(m => !m[1].includes('application/ld+json') && !m[1].includes('src='))
  .map(m => m[2]);

test('Inline JS in public/xu-huong-thiet-ke-2027.html parses cleanly and defines all 12 auxiliary categories & 5 comparisons', () => {
  assert.ok(pageScripts.length >= 1, 'No inline script found');
  const code = pageScripts.join('\n');
  new vm.Script(code); // throws on syntax error

  const sandbox = {};
  vm.runInNewContext(code + '\nthis.__exports = { AUX_CATEGORIES, COMPARISONS, computeEstimate2027, formatVnd };', sandbox);
  const { AUX_CATEGORIES, COMPARISONS, computeEstimate2027, formatVnd } = sandbox.__exports;

  assert.equal(AUX_CATEGORIES.length, 12, `Expected 12 auxiliary categories, got ${AUX_CATEGORIES.length}`);
  assert.equal(COMPARISONS.length, 5, `Expected 5 material comparisons, got ${COMPARISONS.length}`);

  // Scenario 1: Townhouse 4.5x16, 3 floors, tieu-chuan, btct + 2 add-ons
  const s1 = computeEstimate2027({
    type: 'nha-pho', tier: 'tieu-chuan', width: 4.5, length: 16, floors: 3, roof: 'btct',
    addons: ['tu-bep-inox', 'chong-tham-sika']
  });
  assert.equal(s1.footprint, 72);
  assert.equal(s1.totalArea, Math.round(72 * 3.85));
  assert.ok(s1.grandMin > s1.baseMin && s1.grandMax > s1.grandMin, 'Scenario 1 totals invalid');
  assert.equal(s1.addonItems.length, 2);

  // Scenario 2: Cap 4 Mai Nhat 8x14, 1 floor, tiet-kiem, no add-ons
  const s2 = computeEstimate2027({
    type: 'cap-4', tier: 'tiet-kiem', width: 8, length: 14, floors: 1, roof: 'mai-nhat', addons: []
  });
  assert.equal(s2.totalArea, Math.round(112 * 2.1));
  assert.equal(s2.addonMin, 0);
  assert.equal(s2.grandMin, s2.baseMin);

  // Scenario 3: Biet thu 10x18, 2 floors, cao-cap + pool + maxpro
  const s3 = computeEstimate2027({
    type: 'biet-thu', tier: 'cao-cap', width: 10, length: 18, floors: 2, roof: 'mai-nhat',
    addons: ['ho-boi', 'kinh-lowe-maxpro']
  });
  assert.ok(s3.grandMin > s1.grandMax, 'Villa estimate should exceed standard townhouse');
  assert.ok(formatVnd(s3.grandMin).includes('tỷ'), 'formatVnd should format billions as tỷ');

  // Scenario 4: Cai tao nang tang 4x15, 1 floor, thep nhe (tiet-kiem) + than tre + den ray
  const s4 = computeEstimate2027({
    type: 'cai-tao', tier: 'tiet-kiem', width: 4, length: 15, floors: 1, roof: 'nang-tang',
    addons: ['tam-than-tre', 'den-ray-nam-cham']
  });
  assert.equal(s4.unitMin, 3800000);
  assert.equal(s4.totalArea, Math.round(60 * 1.35));
  assert.ok(s4.grandMin > 0 && Number.isFinite(s4.grandMax));

  // Boundary clamping check & clamped dimension return
  const s5 = computeEstimate2027({ type: 'nha-pho', tier: 'tieu-chuan', width: -5, length: 999, floors: 99, roof: 'btct', addons: [] });
  assert.equal(s5.width, 3, 'Clamped width should be 3');
  assert.equal(s5.length, 50, 'Clamped length should be 50');
  assert.equal(s5.floors, 6, 'Clamped floors should be 6');
  assert.equal(s5.footprint, 3 * 50, 'Width/length should clamp to [3..30] x [6..50]');

  const sEmpty = computeEstimate2027({ type: 'nha-pho', tier: 'tieu-chuan', width: '', length: 0, floors: '', roof: 'btct', addons: [] });
  assert.equal(sEmpty.width, 4.5, 'Empty width should fall back to 4.5');
  assert.equal(sEmpty.length, 16, 'Zero length should fall back to 16');
  assert.equal(sEmpty.floors, 3, 'Empty floors should fall back to 3');

  // Prototype-key safety checks (roof, type, tier)
  const protoCases = [
    { type: 'nha-pho', tier: 'tieu-chuan', width: 4.5, length: 16, floors: 3, roof: 'toString', addons: [] },
    { type: 'constructor', tier: 'tieu-chuan', width: 4.5, length: 16, floors: 3, roof: 'btct', addons: [] },
    { type: 'nha-pho', tier: 'toString', width: 4.5, length: 16, floors: 3, roof: 'btct', addons: [] },
    { type: 'constructor', tier: 'toString', width: 4.5, length: 16, floors: 3, roof: 'toString', addons: [] }
  ];
  for (const tc of protoCases) {
    const r = computeEstimate2027(tc);
    assert.ok(Number.isFinite(r.totalArea) && r.totalArea > 0, `Prototype-key totalArea invalid for ${JSON.stringify(tc)}`);
    assert.ok(Number.isFinite(r.grandMin) && r.grandMin > 0, `Prototype-key grandMin invalid for ${JSON.stringify(tc)}`);
    assert.ok(Number.isFinite(r.grandMax) && r.grandMax >= r.grandMin, `Prototype-key grandMax invalid for ${JSON.stringify(tc)}`);
  }

  // Verify updateEstimate renders clamped res.width/res.length/res.floors (not raw st.*) and #est-type change listener exists
  const updateFnMatch = code.match(/function updateEstimate\(\)[\s\S]*?\n      \}/);
  assert.ok(updateFnMatch, 'Could not locate updateEstimate() function');
  const updateFnSrc = updateFnMatch[0];
  assert.ok(updateFnSrc.includes('${res.width}') && updateFnSrc.includes('${res.length}') && updateFnSrc.includes('${res.floors}'),
    'updateEstimate() must render clamped res.width, res.length, and res.floors');
  assert.ok(!/\$\{st\.(width|length|floors)\}/.test(updateFnSrc),
    'updateEstimate() must NOT render raw unclamped st.width/st.length/st.floors');
  assert.ok(/getElementById\('est-type'\)\.addEventListener\('change'/.test(code),
    'Missing #est-type change listener for smart floor/roof defaults');
});

// 4. vercel.json Verification
test('vercel.json is valid JSON and includes /xu-huong-thiet-ke-2027 rewrite', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  assert.ok(Array.isArray(cfg.rewrites), 'rewrites array missing');
  const match = cfg.rewrites.find(r => r.source === '/xu-huong-thiet-ke-2027' && r.destination === '/xu-huong-thiet-ke-2027.html');
  assert.ok(match, 'Missing /xu-huong-thiet-ke-2027 rewrite in vercel.json');
});

// 5. sitemap.xml Verification & 100% Parity with vercel.json
test('public/sitemap.xml is well-formed XML with 100% <loc> path parity against vercel.json rewrites', () => {
  const xml = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8');
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), 'Missing XML declaration');
  assert.ok(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') && xml.includes('</urlset>'), 'Malformed urlset');
  assert.ok(xml.includes('<loc>https://mk-xdnha.vn/xu-huong-thiet-ke-2027</loc>'), 'Missing /xu-huong-thiet-ke-2027 in sitemap');
  assert.ok(xml.includes('<loc>https://mk-xdnha.vn/mau-thiet-ke</loc>'), 'Missing /mau-thiet-ke in sitemap');
  const openUrls = (xml.match(/<url>/g) || []).length;
  const closeUrls = (xml.match(/<\/url>/g) || []).length;
  assert.equal(openUrls, closeUrls, 'Mismatched <url> tags in sitemap.xml');

  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const rewriteMap = new Map(cfg.rewrites.map(r => [r.source, r.destination]));
  const locs = [...xml.matchAll(/<loc>(https:\/\/mk-xdnha\.vn(\/[^<]*))<\/loc>/g)].map(m => m[2]);
  assert.equal(locs.length, openUrls, 'Every <url> must have a valid https://mk-xdnha.vn <loc>');
  for (const locPath of locs) {
    assert.ok(rewriteMap.has(locPath), `Sitemap path ${locPath} is missing from vercel.json rewrites`);
    const dest = rewriteMap.get(locPath).replace(/^\//, '');
    assert.ok(fs.existsSync(path.join(ROOT, 'public', dest)), `Rewrite destination public/${dest} for ${locPath} does not exist`);
  }
});

// 6. public/index.html Surgical Upgrade & Zero-Regression Verification
const indexHtml = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');

test('public/index.html links to /xu-huong-thiet-ke-2027 and includes Mobile Navigation Drawer with Escape close', () => {
  assert.ok(indexHtml.includes('href="/xu-huong-thiet-ke-2027"'), 'Missing /xu-huong-thiet-ke-2027 link in index.html');
  assert.ok(indexHtml.includes('id="mobile-menu-toggle"'), 'Missing mobile menu toggle button in index.html');
  assert.ok(indexHtml.includes('id="mobile-nav-drawer"'), 'Missing mobile navigation drawer in index.html');
  assert.ok(/e\.key\s*===\s*["']Escape["'][\s\S]*?_setMobDrawer\(false\)/.test(indexHtml), 'Missing Escape keydown listener for #mobile-nav-drawer in index.html');
});

test('public/index.html removed .cmp-tag overlays from inside #compare-box and placed them below in .cmp-legend-bar', () => {
  const cmpBoxMatch = indexHtml.match(/<div class="compare" id="compare-box"[\s\S]*?<\/div>\s*<div class="cmp-legend-bar"/);
  assert.ok(cmpBoxMatch, 'Expected .cmp-legend-bar directly after #compare-box');
  assert.ok(!cmpBoxMatch[0].includes('class="cmp-tag"'), '.cmp-tag must NOT appear inside #compare-box');
  assert.ok(indexHtml.includes('PHỐI CẢNH 3D THIẾT KẾ') && indexHtml.includes('THỰC TẾ BÀN GIAO'), 'Comparison labels missing');
});

test('public/index.html preserves existing sections/scripts and inline JS parses with zero syntax errors', () => {
  assert.ok(indexHtml.includes('id="du-toan"'), 'Calculator section #du-toan missing');
  assert.ok(indexHtml.includes('id="du-an"'), 'Gallery section #du-an missing');
  assert.ok(indexHtml.includes('src="/mk-images.js"'), 'Existing mk-images.js reference altered');

  const idxScripts = [...indexHtml.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(m => !m[1].includes('application/ld+json') && !m[1].includes('src='))
    .map(m => m[2]);
  assert.ok(idxScripts.length >= 1, 'No inline script found in index.html');
  for (const s of idxScripts) {
    new vm.Script(s); // throws on syntax error
  }
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
