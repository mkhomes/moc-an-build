/*!
 * MK-XDNHA Architectural 2D CAD Floor Plan Engine (mk-floorplan-cad.js)
 * AutoCAD / Revit crisp white-sheet technical SVG generator for 5 architectural typologies.
 * Zero external dependencies, exact W x L dimension lines, 1-tap high-res PNG export.
 */
(() => {
  if (window.MKFloorplanCAD) return;

  const TYPOLOGY_LABELS = {
    A: "Khuôn A · Nhà phố hẹp 4m–5m (1 gian dọc)",
    B: "Khuôn B · Nhà phố rộng 6m–8m / Shophouse",
    C: "Khuôn C · Nhà cấp 4 có Gác lửng & Thông tầng",
    D: "Khuôn D · Nhà vườn 1 tầng 4 mặt thoáng",
    E: "Khuôn E · Biệt thự vườn 2–3 tầng",
  };

  function parseDims(design) {
    const src = `${design.meta || ""} ${(design.specs || []).join(" ")} ${design.title || ""}`;
    const m = src.match(/(\d+(?:[.,]\d+)?)\s*[×xX]\s*(\d+(?:[.,]\d+)?)\s*m/i);
    if (m) {
      const w = parseFloat(m[1].replace(",", "."));
      const l = parseFloat(m[2].replace(",", "."));
      if (w > 0 && l > 0) return { w, l };
    }
    return { w: 5, l: 16 };
  }

  function fmtM(v) {
    return (Math.round(v * 10) / 10).toFixed(1).replace(".", ",") + "m";
  }

  function parseArea(sizeStr) {
    const m = String(sizeStr || "").match(/(\d+(?:[.,]\d+)?)/);
    return m ? parseFloat(m[1].replace(",", ".")) : 0;
  }

  function classifyTypology(design) {
    const id = String(design.id || "");
    if (id === "cap4_gac_lung") return "C";
    if (id === "cap4_thai" || id === "vuon_nhat" || id === "bungalow_farmhouse") return "D";
    if (id === "bt_nhat_2t" || id === "pool") return "E";
    const { w } = parseDims(design);
    if (w <= 5.5) return "A";
    return "B";
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function roomKind(name) {
    const n = String(name || "").toLowerCase();
    if (n.includes("thông tầng") || n.includes("giếng trời") && !n.includes("thang")) return "void";
    if (n.includes("hồ bơi")) return "pool";
    if (n.includes("thang")) return "stair";
    if (n.includes("gara") || n.includes("sân xe") || n.includes("cổng") || n.includes("bãi xe") || n.includes("sân trước")) return "garage";
    if (n.includes("khách") || n.includes("showroom") || n.includes("kinh doanh")) return "living";
    if (n.includes("bếp") || n.includes("ăn")) return "kitchen";
    if (n.includes("thờ")) return "altar";
    if (n.includes("ngủ") || n.includes("pn")) return "bedroom";
    if (n.includes("wc") && !n.includes("sân sau") && !n.includes("ngủ")) return "wc";
    if (n.includes("sân sau") || n.includes("sân phơi") || n.includes("sân vườn") || n.includes("bbq") || n.includes("sân thượng") || n.includes("vườn")) return "garden";
    if (n.includes("giặt") || n.includes("kho")) return "laundry";
    return "generic";
  }

  // Architectural CAD furniture & symbol helpers (all drawn inside rx, ry, rw, rh)
  function drawTree(cx, cy, r) {
    return `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#DCFCE7" stroke="#166534" stroke-width="0.9"/>
      <circle cx="${cx - r * 0.25}" cy="${cy - r * 0.2}" r="${r * 0.45}" fill="none" stroke="#166534" stroke-width="0.6" stroke-dasharray="2 1.5"/>
      <circle cx="${cx}" cy="${cy}" r="1.4" fill="#166534"/>`;
  }

  function drawDoorSwing(x, y, r, dir) {
    // dir: 'right-down' | 'right-up' | 'left-down' | 'down-right'
    if (dir === "down-right") {
      return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + r}" stroke="#0F172A" stroke-width="1.2"/>
              <path d="M ${x} ${y + r} A ${r} ${r} 0 0 0 ${x + r} ${y}" fill="none" stroke="#64748B" stroke-width="0.7" stroke-dasharray="2 1.5"/>`;
    }
    if (dir === "right-up") {
      return `<line x1="${x}" y1="${y}" x2="${x + r}" y2="${y}" stroke="#0F172A" stroke-width="1.2"/>
              <path d="M ${x + r} ${y} A ${r} ${r} 0 0 0 ${x} ${y - r}" fill="none" stroke="#64748B" stroke-width="0.7" stroke-dasharray="2 1.5"/>`;
    }
    return `<line x1="${x}" y1="${y}" x2="${x + r}" y2="${y}" stroke="#0F172A" stroke-width="1.2"/>
            <path d="M ${x + r} ${y} A ${r} ${r} 0 0 1 ${x} ${y + r}" fill="none" stroke="#64748B" stroke-width="0.7" stroke-dasharray="2 1.5"/>`;
  }

  function drawFurniture(kind, x, y, w, h, typology, roomName) {
    const pad = 6;
    const ix = x + pad;
    const iy = y + pad;
    const iw = Math.max(10, w - pad * 2);
    const ih = Math.max(10, h - pad * 2);
    const cx = x + w / 2;
    const cy = y + h / 2;

    if (kind === "void") {
      return `
        <rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" fill="#F8FAFC" stroke="#475569" stroke-width="1" stroke-dasharray="4 3"/>
        <line x1="${x + 3}" y1="${y + 3}" x2="${x + w - 3}" y2="${y + h - 3}" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="5 3"/>
        <line x1="${x + w - 3}" y1="${y + 3}" x2="${x + 3}" y2="${y + h - 3}" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="5 3"/>`;
    }

    if (kind === "stair") {
      const steps = Math.max(7, Math.min(12, Math.floor(iw / 6)));
      const sw = iw / steps;
      const sh = Math.min(ih * 0.42, 46);
      const sy = iy + 2;
      let s = `<rect x="${ix}" y="${sy}" width="${iw}" height="${sh}" fill="#F8FAFC" stroke="#334155" stroke-width="0.9"/>`;
      for (let i = 1; i < steps; i++) {
        const lx = ix + i * sw;
        s += `<line x1="${lx.toFixed(1)}" y1="${sy}" x2="${lx.toFixed(1)}" y2="${(sy + sh).toFixed(1)}" stroke="#475569" stroke-width="0.7"/>`;
      }
      // Arrow UP
      const ay = sy + sh / 2;
      s += `<line x1="${ix + 6}" y1="${ay}" x2="${ix + iw - 8}" y2="${ay}" stroke="#0F172A" stroke-width="1.1"/>
            <polyline points="${ix + iw - 13},${ay - 4} ${ix + iw - 7},${ay} ${ix + iw - 13},${ay + 4}" fill="none" stroke="#0F172A" stroke-width="1.1"/>
            <circle cx="${ix + 6}" cy="${ay}" r="2" fill="#0F172A"/>`;
      // Skylight X below stair if space permits
      if (ih > sh + 26) {
        const vy = sy + sh + 6;
        const vh = Math.min(28, ih - sh - 8);
        s += `<rect x="${ix + 4}" y="${vy}" width="${iw - 8}" height="${vh}" fill="#F1F5F9" stroke="#64748B" stroke-width="0.75" stroke-dasharray="3 2"/>
              <line x1="${ix + 4}" y1="${vy}" x2="${ix + iw - 4}" y2="${vy + vh}" stroke="#94A3B8" stroke-width="0.65" stroke-dasharray="3 2"/>
              <line x1="${ix + iw - 4}" y1="${vy}" x2="${ix + 4}" y2="${vy + vh}" stroke="#94A3B8" stroke-width="0.65" stroke-dasharray="3 2"/>`;
      }
      return s;
    }

    if (kind === "garage") {
      // Top-down car + green tree canopies
      const carW = Math.min(iw * 0.72, 68);
      const carH = Math.min(ih * 0.34, 34);
      const carX = cx - carW / 2;
      const carY = iy + 6;
      let s = `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" fill="#F8FAF8" opacity="0.7"/>`;
      // Gate line on front edge
      s += `<line x1="${x + 1}" y1="${y + 14}" x2="${x + 1}" y2="${y + h - 14}" stroke="#0F172A" stroke-width="2.4" stroke-dasharray="6 3"/>`;
      if (carW >= 28 && carH >= 18) {
        s += `
          <rect x="${carX.toFixed(1)}" y="${carY.toFixed(1)}" width="${carW.toFixed(1)}" height="${carH.toFixed(1)}" rx="6" fill="#FFFFFF" stroke="#475569" stroke-width="1"/>
          <rect x="${(carX + carW * 0.18).toFixed(1)}" y="${(carY + 4).toFixed(1)}" width="${(carW * 0.56).toFixed(1)}" height="${(carH - 8).toFixed(1)}" rx="3" fill="#F1F5F9" stroke="#64748B" stroke-width="0.75"/>
          <line x1="${(carX + carW * 0.32).toFixed(1)}" y1="${(carY + 4).toFixed(1)}" x2="${(carX + carW * 0.25).toFixed(1)}" y2="${(carY + carH - 4).toFixed(1)}" stroke="#94A3B8" stroke-width="0.7"/>`;
      }
      s += drawTree(ix + 10, iy + ih - 12, Math.min(10, iw * 0.16));
      if (iw > 52) s += drawTree(ix + iw - 11, iy + ih - 12, Math.min(9, iw * 0.14));
      return s;
    }

    if (kind === "living") {
      // L-shaped sofa + coffee table + TV console
      const sofaW = Math.min(iw * 0.68, 76);
      const sofaD = 14;
      const sx = cx - sofaW / 2;
      const sy = iy + 6;
      const tvW = Math.min(iw * 0.55, 58);
      let s = `
        <path d="M ${sx} ${sy} h ${sofaW} v ${sofaD} h -${sofaW - 14} v 14 h -14 z" fill="#F1F5F9" stroke="#334155" stroke-width="0.95"/>
        <rect x="${(sx + 18).toFixed(1)}" y="${(sy + sofaD + 6).toFixed(1)}" width="${Math.max(18, sofaW - 26).toFixed(1)}" height="12" rx="2" fill="#FFFFFF" stroke="#64748B" stroke-width="0.8"/>
        <rect x="${(cx - tvW / 2).toFixed(1)}" y="${(iy + ih - 12).toFixed(1)}" width="${tvW.toFixed(1)}" height="7" fill="#E2E8F0" stroke="#334155" stroke-width="0.85"/>`;
      s += drawDoorSwing(x + 2, y + h - 18, 16, "right-up");
      return s;
    }

    if (kind === "kitchen") {
      // L-shaped kitchen counter + hob + sink + dining table
      const cD = 12;
      let s = `
        <path d="M ${ix} ${iy} h ${iw} v ${cD} h -${iw - cD} v ${Math.min(34, ih * 0.32)} h -${cD} z" fill="#F1F5F9" stroke="#334155" stroke-width="0.9"/>
        <circle cx="${ix + cD + 12}" cy="${iy + 6}" r="2.6" fill="none" stroke="#475569" stroke-width="0.8"/>
        <circle cx="${ix + cD + 20}" cy="${iy + 6}" r="2.6" fill="none" stroke="#475569" stroke-width="0.8"/>
        <rect x="${ix + iw - 20}" y="${iy + 2.5}" width="14" height="7" rx="1.5" fill="#FFFFFF" stroke="#475569" stroke-width="0.75"/>`;
      // Dining table + chairs in bottom half
      const tw = Math.min(iw * 0.56, 50);
      const th = Math.min(ih * 0.22, 20);
      const tx = cx - tw / 2;
      const ty = iy + ih - th - 10;
      if (ty > iy + cD + 12) {
        s += `<rect x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" width="${tw.toFixed(1)}" height="${th.toFixed(1)}" rx="2" fill="#FFFFFF" stroke="#334155" stroke-width="0.9"/>`;
        for (let k = 0; k < 3; k++) {
          const chX = tx + 5 + k * ((tw - 14) / 2);
          s += `<rect x="${chX.toFixed(1)}" y="${(ty - 4).toFixed(1)}" width="6" height="3" fill="#CBD5E1"/>
                <rect x="${chX.toFixed(1)}" y="${(ty + th + 1).toFixed(1)}" width="6" height="3" fill="#CBD5E1"/>`;
        }
      }
      return s;
    }

    if (kind === "bedroom") {
      // Double bed + pillows + wardrobe
      const bw = Math.min(iw * 0.54, 46);
      const bh = Math.min(ih * 0.36, 40);
      const bx = cx - bw / 2;
      const by = iy + 6;
      let s = `
        <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="2.5" fill="#FFFFFF" stroke="#334155" stroke-width="0.95"/>
        <rect x="${(bx + 3).toFixed(1)}" y="${(by + 3).toFixed(1)}" width="${(bw / 2 - 5).toFixed(1)}" height="7" rx="1.5" fill="#F1F5F9" stroke="#64748B" stroke-width="0.7"/>
        <rect x="${(bx + bw / 2 + 2).toFixed(1)}" y="${(by + 3).toFixed(1)}" width="${(bw / 2 - 5).toFixed(1)}" height="7" rx="1.5" fill="#F1F5F9" stroke="#64748B" stroke-width="0.7"/>
        <line x1="${bx.toFixed(1)}" y1="${(by + 14).toFixed(1)}" x2="${(bx + bw).toFixed(1)}" y2="${(by + 14).toFixed(1)}" stroke="#94A3B8" stroke-width="0.7"/>
        <rect x="${ix}" y="${(iy + ih - 11).toFixed(1)}" width="${Math.min(iw * 0.65, 56).toFixed(1)}" height="9" fill="#F1F5F9" stroke="#475569" stroke-width="0.8"/>`;
      s += drawDoorSwing(x + 2, y + h - 16, 14, "right-up");
      return s;
    }

    if (kind === "wc" || (roomName && roomName.toLowerCase().includes("wc"))) {
      // Shower glass + toilet + sink
      let s = `
        <rect x="${ix}" y="${iy}" width="${Math.min(iw * 0.48, 28)}" height="${Math.min(ih * 0.3, 28)}" fill="#EFF6FF" stroke="#64748B" stroke-width="0.8"/>
        <circle cx="${ix + 7}" cy="${iy + 7}" r="1.6" fill="#64748B"/>
        <ellipse cx="${ix + iw - 9}" cy="${iy + 10}" rx="5" ry="7" fill="#FFFFFF" stroke="#475569" stroke-width="0.85"/>
        <rect x="${ix + iw - 15}" y="${iy + ih - 14}" width="12" height="9" rx="3" fill="#FFFFFF" stroke="#475569" stroke-width="0.85"/>`;
      return s;
    }

    if (kind === "altar") {
      const aw = Math.min(iw * 0.56, 48);
      return `
        <rect x="${(cx - aw / 2).toFixed(1)}" y="${iy + 5}" width="${aw.toFixed(1)}" height="12" fill="#FEF3C7" stroke="#92400E" stroke-width="0.9"/>
        <circle cx="${cx}" cy="${iy + 11}" r="2.2" fill="#92400E"/>`;
    }

    if (kind === "garden" || kind === "pool") {
      let s = `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" fill="${kind === "pool" ? "#E0F2FE" : "#F0FDF4"}" opacity="0.85"/>`;
      if (kind === "pool") {
        s += `<line x1="${ix + 4}" y1="${cy - 8}" x2="${ix + iw - 4}" y2="${cy - 8}" stroke="#0284C7" stroke-width="0.8" stroke-dasharray="6 4"/>
              <line x1="${ix + 4}" y1="${cy + 8}" x2="${ix + iw - 4}" y2="${cy + 8}" stroke="#0284C7" stroke-width="0.8" stroke-dasharray="6 4"/>`;
      } else {
        s += drawTree(ix + 12, iy + 14, Math.min(11, iw * 0.18));
        s += drawTree(ix + iw - 13, iy + ih - 14, Math.min(10, iw * 0.16));
      }
      return s;
    }

    if (kind === "laundry") {
      return `
        <rect x="${ix + 3}" y="${iy + 4}" width="14" height="14" rx="2" fill="#FFFFFF" stroke="#475569" stroke-width="0.85"/>
        <circle cx="${ix + 10}" cy="${iy + 11}" r="4.2" fill="none" stroke="#64748B" stroke-width="0.8"/>`;
    }

    return "";
  }

  function renderCadSvg(design, floorIdx) {
    const fps = Array.isArray(design.floorPlans) ? design.floorPlans : [];
    const fp = fps[floorIdx] || fps[0];
    if (!fp) return "";

    const { w: lotW, l: lotL } = parseDims(design);
    const typology = classifyTypology(design);
    const rooms = Array.isArray(fp.rooms) ? fp.rooms : [];

    // Coordinate space: 640 x 340 architectural CAD sheet (clean 16:8.5 ratio, sharp on phones & desktop)
    const VW = 640;
    const VH = 340;
    const drawX = 68;
    const drawY = 48;
    const drawW = 524;
    const drawH = 216;

    // Normalize existing room coordinates (from 10..390 x 10..162) into CAD interior (drawX..drawX+drawW, drawY..drawY+drawH)
    const minRx = rooms.length ? Math.min(...rooms.map((r) => r.x)) : 10;
    const maxRx = rooms.length ? Math.max(...rooms.map((r) => r.x + r.w)) : 390;
    const minRy = rooms.length ? Math.min(...rooms.map((r) => r.y)) : 10;
    const maxRy = rooms.length ? Math.max(...rooms.map((r) => r.y + r.h)) : 162;
    const spanX = Math.max(1, maxRx - minRx);
    const spanY = Math.max(1, maxRy - minRy);

    const sx = (rx) => drawX + ((rx - minRx) / spanX) * drawW;
    const sy = (ry) => drawY + ((ry - minRy) / spanY) * drawH;
    const sw = (rw) => (rw / spanX) * drawW;
    const sh = (rh) => (rh / spanY) * drawH;

    // Calculate proportional top dimension bays (unique X column segments)
    const xEdgesSet = new Set([minRx, maxRx]);
    rooms.forEach((r) => {
      xEdgesSet.add(r.x);
      xEdgesSet.add(r.x + r.w);
    });
    // Merge very close edges (e.g., 6px gap between boxes -> shared partition wall)
    const rawEdges = [...xEdgesSet].sort((a, b) => a - b);
    const colSplits = [minRx];
    for (let i = 1; i < rawEdges.length; i++) {
      if (rawEdges[i] - colSplits[colSplits.length - 1] > 14) {
        colSplits.push(rawEdges[i]);
      } else if (i === rawEdges.length - 1) {
        colSplits[colSplits.length - 1] = rawEdges[i];
      }
    }

    // Build CAD room boxes snapped cleanly to shared interior walls
    const mappedRooms = rooms.map((r) => {
      const rx = sx(r.x);
      const ry = sy(r.y);
      const rw = sw(r.w);
      const rh = sh(r.h);
      return { ...r, rx, ry, rw, rh, kind: roomKind(r.name) };
    });

    // Build structural column grid points along top & bottom exterior walls
    const colXs = colSplits.map((e) => sx(e));
    let columnsSvg = "";
    let axisSvg = "";
    colXs.forEach((cx, idx) => {
      const axisNum = idx + 1;
      columnsSvg += `<rect x="${(cx - 3.5).toFixed(1)}" y="${(drawY - 3.5).toFixed(1)}" width="7" height="7" fill="#0F172A"/>`;
      columnsSvg += `<rect x="${(cx - 3.5).toFixed(1)}" y="${(drawY + drawH - 3.5).toFixed(1)}" width="7" height="7" fill="#0F172A"/>`;
      // Axis bubble on top
      axisSvg += `
        <line x1="${cx.toFixed(1)}" y1="22" x2="${cx.toFixed(1)}" y2="${drawY - 4}" stroke="#CBD5E1" stroke-width="0.7" stroke-dasharray="3 2"/>
        <circle cx="${cx.toFixed(1)}" cy="14" r="8" fill="#FFFFFF" stroke="#334155" stroke-width="0.9"/>
        <text x="${cx.toFixed(1)}" y="17.2" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-size="8.5" font-weight="700" fill="#0F172A">${axisNum}</text>`;
    });

    // Top per-bay dimension segments matching lotL
    let topDimsSvg = "";
    const dimY = 34;
    topDimsSvg += `<line x1="${drawX}" y1="${dimY}" x2="${drawX + drawW}" y2="${dimY}" stroke="#475569" stroke-width="0.85"/>`;
    for (let i = 0; i < colXs.length; i++) {
      const x = colXs[i];
      topDimsSvg += `<line x1="${(x - 3).toFixed(1)}" y1="${dimY + 3}" x2="${(x + 3).toFixed(1)}" y2="${dimY - 3}" stroke="#0F172A" stroke-width="1.1"/>`;
      if (i < colXs.length - 1) {
        const segW = colXs[i + 1] - x;
        const segMeters = (segW / drawW) * lotL;
        const midX = x + segW / 2;
        if (segW >= 36) {
          topDimsSvg += `<rect x="${(midX - 18).toFixed(1)}" y="${dimY - 6}" width="36" height="11" fill="#FFFFFF"/>
                         <text x="${midX.toFixed(1)}" y="${dimY + 2.8}" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-size="8.5" font-weight="700" fill="#0F172A">${fmtM(segMeters)}</text>`;
        }
      }
    }

    // Left vertical dimension line (Mặt tiền W) + Axis A / B
    const dimX = 34;
    const leftDimSvg = `
      <line x1="${dimX}" y1="${drawY}" x2="${dimX}" y2="${drawY + drawH}" stroke="#475569" stroke-width="0.9"/>
      <line x1="${dimX - 3}" y1="${drawY + 3}" x2="${dimX + 3}" y2="${drawY - 3}" stroke="#0F172A" stroke-width="1.2"/>
      <line x1="${dimX - 3}" y1="${drawY + drawH + 3}" x2="${dimX + 3}" y2="${drawY + drawH - 3}" stroke="#0F172A" stroke-width="1.2"/>
      <line x1="${dimX}" y1="${drawY}" x2="${drawX - 4}" y2="${drawY}" stroke="#CBD5E1" stroke-width="0.7" stroke-dasharray="3 2"/>
      <line x1="${dimX}" y1="${drawY + drawH}" x2="${drawX - 4}" y2="${drawY + drawH}" stroke="#CBD5E1" stroke-width="0.7" stroke-dasharray="3 2"/>
      <g transform="translate(${dimX - 12}, ${drawY + drawH / 2}) rotate(-90)">
        <rect x="-26" y="-7" width="52" height="13" fill="#FFFFFF"/>
        <text x="0" y="3" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-size="9.5" font-weight="800" fill="#19593B">RỘNG ${fmtM(lotW)}</text>
      </g>
      <circle cx="14" cy="${drawY}" r="7.5" fill="#FFFFFF" stroke="#334155" stroke-width="0.9"/>
      <text x="14" y="${drawY + 3}" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-size="8" font-weight="700" fill="#0F172A">A</text>
      <circle cx="14" cy="${drawY + drawH}" r="7.5" fill="#FFFFFF" stroke="#334155" stroke-width="0.9"/>
      <text x="14" y="${drawY + drawH + 3}" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-size="8" font-weight="700" fill="#0F172A">B</text>`;

    // Bottom overall length dimension line (Chiều sâu L)
    const botDimY = drawY + drawH + 22;
    const botDimSvg = `
      <line x1="${drawX}" y1="${botDimY}" x2="${drawX + drawW}" y2="${botDimY}" stroke="#475569" stroke-width="0.9"/>
      <line x1="${drawX - 3}" y1="${botDimY + 3}" x2="${drawX + 3}" y2="${botDimY - 3}" stroke="#0F172A" stroke-width="1.2"/>
      <line x1="${drawX + drawW - 3}" y1="${botDimY + 3}" x2="${drawX + drawW + 3}" y2="${botDimY - 3}" stroke="#0F172A" stroke-width="1.2"/>
      <rect x="${drawX + drawW / 2 - 48}" y="${botDimY - 7}" width="96" height="13" fill="#FFFFFF"/>
      <text x="${drawX + drawW / 2}" y="${botDimY + 3}" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-size="9.5" font-weight="800" fill="#0F172A">CHIỀU SÂU ${fmtM(lotL)}</text>`;

    // Optional perimeter greenery strip for Typology D (Nhà vườn) & E (Biệt thự)
    let yardBorderSvg = "";
    if (typology === "D" || typology === "E") {
      yardBorderSvg = `
        <rect x="${drawX - 6}" y="${drawY - 6}" width="${drawW + 12}" height="${drawH + 12}" rx="4" fill="#F0FDF4" stroke="#166534" stroke-width="0.9" stroke-dasharray="5 3"/>`;
    }

    // Draw rooms (partition walls, subtle fill, CAD furniture, crisp label pill)
    const roomsSvg = mappedRooms
      .map((r) => {
        const furn = drawFurniture(r.kind, r.rx, r.ry, r.rw, r.rh, typology, r.name);
        const cx = r.rx + r.rw / 2;
        const cy = r.ry + r.rh / 2;
        const pillW = Math.min(r.rw - 8, Math.max(58, r.name.length * 5.2 + 10));
        return `
          <g class="cad-room">
            <rect x="${r.rx.toFixed(1)}" y="${r.ry.toFixed(1)}" width="${r.rw.toFixed(1)}" height="${r.rh.toFixed(1)}" fill="#FFFFFF" stroke="#334155" stroke-width="1.35"/>
            ${furn}
            <rect x="${(cx - pillW / 2).toFixed(1)}" y="${(cy - 13).toFixed(1)}" width="${pillW.toFixed(1)}" height="25" rx="4" fill="#FFFFFF" fill-opacity="0.92" stroke="#E2E8F0" stroke-width="0.7"/>
            <text x="${cx.toFixed(1)}" y="${(cy - 2).toFixed(1)}" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-size="9" font-weight="700" fill="#0F172A">${esc(r.name)}</text>
            <text x="${cx.toFixed(1)}" y="${(cy + 9).toFixed(1)}" text-anchor="middle" font-family="Be Vietnam Pro,sans-serif" font-size="8.5" font-weight="800" fill="#19593B">${esc(r.size)}</text>
          </g>`;
      })
      .join("");

    // Outer 200mm structural wall frame + CAD title strip at bottom
    const footerY = VH - 20;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Bản vẽ CAD 2D ${esc(fp.floor)} — ${esc(design.title)}" style="width:100%;height:auto;display:block;background:#FFFFFF;">
      <rect x="0.5" y="0.5" width="${VW - 1}" height="${VH - 1}" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
      ${yardBorderSvg}
      ${axisSvg}
      ${topDimsSvg}
      ${leftDimSvg}
      ${botDimSvg}
      <!-- Outer 200mm Structural Wall -->
      <rect x="${drawX - 3}" y="${drawY - 3}" width="${drawW + 6}" height="${drawH + 6}" fill="#CBD5E1" stroke="#0F172A" stroke-width="2.2"/>
      <rect x="${drawX}" y="${drawY}" width="${drawW}" height="${drawH}" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.1"/>
      ${roomsSvg}
      ${columnsSvg}
      <!-- Front / Back Direction Indicators -->
      <text x="${drawX}" y="${drawY + drawH + 39}" font-family="Be Vietnam Pro,sans-serif" font-size="8.5" font-weight="800" fill="#19593B">▲ MẶT TIỀN ĐƯỜNG (${fmtM(lotW)})</text>
      <text x="${drawX + drawW}" y="${drawY + drawH + 39}" text-anchor="end" font-family="Be Vietnam Pro,sans-serif" font-size="8.5" font-weight="700" fill="#64748B">MẶT HẬU / SÂN SAU →</text>
      <!-- Technical Title Block -->
      <line x1="12" y1="${footerY - 12}" x2="${VW - 12}" y2="${footerY - 12}" stroke="#E2E8F0" stroke-width="0.9"/>
      <text x="16" y="${footerY + 2}" font-family="Be Vietnam Pro,sans-serif" font-size="8.5" font-weight="800" fill="#0F172A">MK-XDNHA · BẢN VẼ CAD 2D SƠ BỘ · ${esc(fp.floor.toUpperCase())}</text>
      <text x="${VW - 16}" y="${footerY + 2}" text-anchor="end" font-family="Be Vietnam Pro,sans-serif" font-size="8" font-weight="700" fill="#475569">${esc(TYPOLOGY_LABELS[typology])} · Tỷ lệ 1:100</text>
    </svg>`;
  }

  function renderSpecListHtml(design, floorIdx) {
    const fps = Array.isArray(design.floorPlans) ? design.floorPlans : [];
    const fp = fps[floorIdx] || fps[0];
    if (!fp) return "";
    const rooms = Array.isArray(fp.rooms) ? fp.rooms : [];
    const total = rooms.reduce((sum, r) => sum + parseArea(r.size), 0);
    const { w, l } = parseDims(design);
    const typology = classifyTypology(design);
    const items = rooms
      .map(
        (r, i) => `
        <li>
          <span class="cad-spec-idx">${String(i + 1).padStart(2, "0")}</span>
          <span class="cad-spec-name">${esc(r.name)}</span>
          <strong class="cad-spec-area">${esc(r.size)}</strong>
        </li>`
      )
      .join("");

    return `
      <div class="cad-spec-head">
        <strong>Công năng ${esc(fp.floor)}</strong>
        <span>${fmtM(w)} × ${fmtM(l)}</span>
      </div>
      <ul class="cad-spec-list">${items}</ul>
      <div class="cad-spec-foot">
        <span>${esc(TYPOLOGY_LABELS[typology])}</span>
        <strong>Tổng: ${Math.round(total * 10) / 10} m²</strong>
      </div>`;
  }

  function exportCadPng(svgContainerEl, filename) {
    const svgEl = svgContainerEl && svgContainerEl.querySelector("svg");
    if (!svgEl) return;
    const xml = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1600;
      canvas.height = 850;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = filename || "mat-bang-cad-mk-xdnha.png";
      a.href = canvas.toDataURL("image/png");
      document.body.appendChild(a);
      a.click();
      a.remove();
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  }

  window.MKFloorplanCAD = {
    TYPOLOGY_LABELS,
    parseDims,
    classifyTypology,
    renderCadSvg,
    renderSpecListHtml,
    exportCadPng,
  };
})();
