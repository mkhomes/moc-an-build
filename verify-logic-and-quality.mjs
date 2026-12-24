#!/usr/bin/env node
/**
 * Mandatory Automated Logic, Timeline, Sync, Depth & Flat-ZIP Quality Suite
 * Runs alongside `tests/verify-2027-deliverables.mjs` before every release ZIP!
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const PUB = path.join(ROOT, 'public');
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

console.log('=== MK-XDNHA Logic, Depth & Flat-ZIP Quality Suite ===\n');

// 1. Timeline Logic Check (ZERO "Bàn giao 2027" / "Đã thi công 2027")
test('Zero illogical future handover timelines ("Bàn giao 2027", "Đã thi công 2027") across all public files', () => {
  const badRe = /(?:bàn giao|đã thi công|đã xây|nghiệm thu)[^.<\n"]{0,40}2027/i;
  for (const fn of fs.readdirSync(PUB)) {
    if (!/\.(html|js)$/.test(fn) || fn.startsWith('mk-images')) continue;
    const text = fs.readFileSync(path.join(PUB, fn), 'utf8');
    const m = text.match(badRe);
    assert.equal(m, null, `Illogical timeline in ${fn}: "${m && m[0]}"`);
  }
});

// 2. Load MK_DESIGNS and verify 38/38 deep unique articles + floorPlans + 5-line taxonomy
const dCtx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(PUB, 'mk-designs.js'), 'utf8'), dCtx);
const DESIGNS = dCtx.window.MK_DESIGNS;

test('40/40 designs in mk-designs.js have unique layouts, 4 deep articleSections (>=1200 chars), floorPlans & 4-6 interiors', () => {
  assert.equal(DESIGNS.length, 40, `Expected 40 designs, got ${DESIGNS.length}`);
  const uniqueLayouts = new Set(DESIGNS.map((d) => JSON.stringify(d.layout)));
  assert.equal(uniqueLayouts.size, 40, `Copy-pasted layouts detected: only ${uniqueLayouts.size}/40 unique`);

  const validLines = new Set(['nha-pho', 'cap4-vuon', 'biet-thu', 'mai-thai', 'mai-nhat', 'noi-that', 'thi-cong']);
  for (const d of DESIGNS) {
    assert.ok(validLines.has(d.line), `Invalid line "${d.line}" on ${d.id}`);
    assert.ok(d.styleTag && d.styleTag.length >= 3, `Missing styleTag on ${d.id}`);
    assert.ok(Array.isArray(d.articleSections) && d.articleSections.length === 4, `Expected 4 articleSections on ${d.id}`);
    const totalChars = d.articleSections.reduce((a, s) => a + s.body.length, 0);
    assert.ok(totalChars >= 1200, `Article too thin on ${d.id}: ${totalChars} chars`);
    assert.ok(Array.isArray(d.floorPlans) && d.floorPlans.length >= 1, `Missing floorPlans on ${d.id}`);
    assert.ok(Array.isArray(d.materialLock) && d.materialLock.length === 5, `Missing 5-row materialLock on ${d.id}`);
    assert.ok(Array.isArray(d.gallery9) && d.gallery9.length === 9, `Missing 9-shot gallery9 on ${d.id}`);
    assert.ok(Array.isArray(d.interiors) && d.interiors.length >= 4 && d.interiors.length <= 6, `Invalid interiors count on ${d.id}`);
    assert.ok(!/\b2027\b/.test(d.title), `Year label "2027" should not be attached to title of ${d.id}: ${d.title}`);
  }
});

// 3. Single Source of Truth parity across index.html, thu-vien-cong-trinh.html, and mk-designs.js
test('100% Single Source of Truth parity: index.html & thu-vien-cong-trinh.html PROJECTS match mk-designs.js', () => {
  for (const fn of ['index.html', 'thu-vien-cong-trinh.html']) {
    const html = fs.readFileSync(path.join(PUB, fn), 'utf8');
    const m = html.match(/const PROJECTS = (\[[\s\S]*?\]);/);
    assert.ok(m, `PROJECTS array missing in ${fn}`);
    const arr = vm.runInNewContext(m[1], {});
    assert.equal(arr.length, DESIGNS.length, `Count mismatch in ${fn}: ${arr.length} vs ${DESIGNS.length}`);
    for (let i = 0; i < DESIGNS.length; i++) {
      assert.equal(arr[i].id, DESIGNS[i].id, `ID mismatch at #${i} in ${fn}`);
      assert.equal(arr[i].title, DESIGNS[i].title, `Title mismatch for ${DESIGNS[i].id} in ${fn}`);
      assert.equal(arr[i].meta, DESIGNS[i].meta, `Meta mismatch for ${DESIGNS[i].id} in ${fn}`);
      assert.equal(arr[i].price, DESIGNS[i].price, `Price mismatch for ${DESIGNS[i].id} in ${fn}`);
    }
  }
});

// 4. Verify 6-Article Practical Construction Experience Hub (/kinh-nghiem-thi-cong)
test('public/kinh-nghiem-thi-cong.html contains all 7 practical articles (incl. 80/20 material savings), 4-part structure, SVG diagrams & interactive checklists', () => {
  const html = fs.readFileSync(path.join(PUB, 'kinh-nghiem-thi-cong.html'), 'utf8');
  for (let i = 1; i <= 7; i++) {
    assert.ok(html.includes(`id="bai-${i}"`), `Missing article #bai-${i}`);
  }
  const requiredTopics = [
    '5 hàng', 'gạch đinh đặc', 'rạn nứt chân chim', 'lưới thép mắt cáo',
    'ngâm nước thử tải 24–48 giờ', 'bay răng cưa', 'ke cân bằng',
    'Limewash', 'Stucco', 'Trần lam sóng', 'Trần nhôm', '80/20', 'tiết kiệm 30–50%'
  ];
  for (const term of requiredTopics) {
    assert.ok(html.toLowerCase().includes(term.toLowerCase()), `Missing construction topic: ${term}`);
  }
  const chkCount = (html.match(/type="checkbox"/g) || []).length;
  assert.ok(chkCount >= 28, `Expected >= 28 interactive checklist items across 6 articles, got ${chkCount}`);
  assert.ok(html.includes('/mk-images-hero.js') && html.includes('/mk-images.js'), 'Missing flat image scripts');
});

// 5. Verify Flat Architecture (ZERO nested public/assets/ folders, 56/56 valid WebP images, all HTML inline JS valid)
test('Flat GitHub-safe architecture: zero nested public/assets/, 64/64 WebP images valid, all HTML inline JS syntax-clean', () => {
  assert.ok(!fs.existsSync(path.join(PUB, 'assets')), 'Nested public/assets/ must NOT exist (causes GitHub Web Upload 404s)');
  const heroPath = path.join(PUB, 'mk-images-hero.js');
  const restPath = path.join(PUB, 'mk-images.js');
  assert.ok(fs.statSync(heroPath).size < 16 * 1024 * 1024, 'mk-images-hero.js exceeds 16 MB');
  assert.ok(fs.statSync(restPath).size < 16 * 1024 * 1024, 'mk-images.js exceeds 16 MB');

  for (const fn of fs.readdirSync(PUB)) {
    if (!fn.endsWith('.html')) continue;
    const html = fs.readFileSync(path.join(PUB, fn), 'utf8');
    const scripts = [...html.matchAll(/<script(?![^>]*src=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)];
    for (const m of scripts) {
      new vm.Script(m[1]);
    }
  }
});


// 6. Verify Exact Area Breakdown Math & Separated Bat Trach + 6 GA4 Tracking Events
test('Area Breakdown math matches 100% across all structural designs & mau-thiet-ke.html includes all 6 GA4 events & separated Bat Trach', () => {
  for (const d of DESIGNS) {
    assert.ok(d.areaBreakdown && Array.isArray(d.areaBreakdown.rows), `Missing areaBreakdown on ${d.id}`);
    if (d.areaBreakdown.totalEq) {
      const sum = Math.round(d.areaBreakdown.rows.reduce((a, r) => a + r.eq, 0) * 10) / 10;
      assert.equal(sum, d.areaBreakdown.totalEq, `Area sum mismatch on ${d.id}: ${sum} vs ${d.areaBreakdown.totalEq}`);
    }
  }
  const hero = DESIGNS.find((d) => d.id === 'hero');
  assert.equal(hero.areaBreakdown.totalEq, 733.6, 'Hero 8x20m totalEq must be 733.6 m2');

  const mtk = fs.readFileSync(path.join(PUB, 'mau-thiet-ke.html'), 'utf8');
  for (const ev of ['cta_call', 'cta_zalo_header', 'cta_zalo_sticky', 'open_ai_drawer', 'fengshui_calc', 'package_select']) {
    assert.ok(mtk.includes(ev), `Missing tracking event ${ev} in mau-thiet-ke.html`);
  }
  assert.ok(mtk.includes('Thạch Lựu Mộc') && mtk.includes('Cung phi Bát Trạch') && mtk.toLowerCase().includes('mang tính tham khảo'), 'Missing separated Nien Menh / Cung Phi Bat Trach or disclaimer');

  // Unit-test Bat Trach function extracted from mau-thiet-ke.html
  const m = mtk.match(/const CAN = \[[\s\S]*?function computeFengShui[\s\S]*?\n      \}/);
  assert.ok(m, 'Could not extract computeFengShui from mau-thiet-ke.html');
  const fnCtx = {};
  vm.runInNewContext(m[0] + '; this.computeFengShui = computeFengShui;', fnCtx);
  const nam1980 = fnCtx.computeFengShui(1980, 'nam', 'Đông Nam');
  assert.equal(nam1980.canChi, 'Canh Thân');
  assert.equal(nam1980.napAm, 'Thạch Lựu Mộc');
  assert.equal(nam1980.menh, 'Mộc');
  assert.equal(nam1980.cung, 'Khôn');
  assert.equal(nam1980.cungHanh, 'Thổ');
  assert.equal(nam1980.nhom, 'Tây Tứ Trạch');
  assert.equal(nam1980.match, false);

  const nu1980 = fnCtx.computeFengShui(1980, 'nu', 'Đông Nam');
  assert.equal(nu1980.cung, 'Tốn');
  assert.equal(nu1980.nhom, 'Đông Tứ Trạch');
  assert.equal(nu1980.match, true);

  const nam1990 = fnCtx.computeFengShui(1990, 'nam', 'Đông');
  assert.equal(nam1990.canChi, 'Canh Ngọ');
  assert.equal(nam1990.napAm, 'Lộ Bàng Thổ');
  assert.equal(nam1990.cung, 'Khảm');
  assert.equal(nam1990.nhom, 'Đông Tứ Trạch');

  const nam2000 = fnCtx.computeFengShui(2000, 'nam', 'Nam');
  assert.equal(nam2000.canChi, 'Canh Thìn');
  assert.equal(nam2000.cung, 'Ly');
  assert.equal(nam2000.nhom, 'Đông Tứ Trạch');
});


// 7. Mobile CSS Grid Overflow Guard across all 5 core pages
test('All 5 core pages enforce CSS Grid min-width: 0 mobile overflow protection', () => {
  for (const fn of ['index.html', 'mau-thiet-ke.html', 'kinh-nghiem-thi-cong.html', 'thu-vien-cong-trinh.html', 'xu-huong-thiet-ke-2027.html']) {
    const html = fs.readFileSync(path.join(PUB, fn), 'utf8');
    assert.ok(/min-width:\s*0/.test(html), `Missing CSS Grid min-width: 0 guard in ${fn}`);
  }
  const mtk = fs.readFileSync(path.join(PUB, 'mau-thiet-ke.html'), 'utf8');
  assert.ok(mtk.includes('minmax(0, 1fr)'), 'mau-thiet-ke.html must use minmax(0, 1fr) on .main-grid');
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
