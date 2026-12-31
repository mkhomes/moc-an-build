/*!
 * MK-XDNHA WebGL 3D Depth Parallax Engine (mk-parallax.js)
 * Inspired by antfu/img-auto-parallax — precompiled src-depth + WebGL fallback
 * Zero external dependencies, zero ML model download, mobile-first & battery-safe.
 */
(() => {
  if (window.MKParallax) return;

  const VERT_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision mediump float;
    uniform sampler2D u_img;
    uniform sampler2D u_depth;
    uniform vec2 u_offset;
    uniform vec2 u_scale;
    uniform vec2 u_align;
    uniform float u_overscan;
    varying vec2 v_uv;

    vec2 coverUv(vec2 uv) {
      vec2 centered = (uv - 0.5) / u_overscan + 0.5;
      return (centered - u_align) * u_scale + u_align;
    }

    void main() {
      vec2 baseUv = coverUv(v_uv);
      float d1 = texture2D(u_depth, clamp(baseUv, 0.002, 0.998)).r;
      vec2 midUv = clamp(baseUv - u_offset * (d1 - 0.5) * 0.5, 0.002, 0.998);
      float d2 = texture2D(u_depth, midUv).r;
      float d = mix(d1, d2, 0.5);
      vec2 finalUv = clamp(baseUv - u_offset * (d - 0.5), 0.001, 0.999);
      gl_FragColor = texture2D(u_img, finalUv);
    }
  `;

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function createProgram(gl) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function uploadTexture(gl, unit, source) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    return tex;
  }

  // Fast (<6ms) offscreen architectural depth synthesizer for images without precompiled src-depth
  function synthesizeDepthCanvas(imgEl) {
    const w = 128;
    const h = 96;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(imgEl, 0, 0, w, h);
    let data;
    try {
      data = ctx.getImageData(0, 0, w, h);
    } catch {
      return null;
    }
    const px = data.data;
    for (let y = 0; y < h; y++) {
      const yn = y / (h - 1);
      const base = 0.08 + 0.84 * Math.pow(yn, 1.15);
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const r = px[i];
        const g = px[i + 1];
        const b = px[i + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const mx = Math.max(r, g, b);
        const mn = Math.min(r, g, b);
        const sat = mx > 0 ? (mx - mn) / (mx + 0.001) : 0;
        let val = base;

        if (yn < 0.48) {
          const blueSky = b > r + 10 && b > g - 5 && lum > 0.42;
          const brightSky = lum > 0.78 && sat < 0.22;
          if (blueSky || brightSky) {
            const sw = 1 - yn / 0.48;
            val = val * (1 - 0.82 * sw) + 0.04 * (0.82 * sw);
          }
        }
        if (g > r + 8 && g > b + 6 && sat > 0.16 && yn > 0.2) {
          val = Math.min(1, val + 0.12);
        }
        const xn = Math.abs(x / (w - 1) - 0.5) * 2;
        if (yn > 0.18 && yn < 0.85) {
          val += 0.08 * (1 - xn * xn) * (1 - Math.abs(lum - 0.5));
        }
        const v = Math.max(5, Math.min(250, Math.round(val * 255)));
        px[i] = px[i + 1] = px[i + 2] = v;
        px[i + 3] = 255;
      }
    }
    ctx.putImageData(data, 0, 0);

    // Smooth pass to avoid sharp artifacts on thin railings/louvers
    const out = document.createElement("canvas");
    out.width = w;
    out.height = h;
    const octx = out.getContext("2d");
    if (octx) {
      octx.filter = "blur(5px)";
      octx.drawImage(c, 0, 0);
      return out;
    }
    return c;
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      if (/^https?:\/\//i.test(src)) im.crossOrigin = "anonymous";
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
    });
  }

  function needsIosGyroPermission() {
    const isCoarse = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    return (
      isCoarse &&
      typeof window.DeviceOrientationEvent !== "undefined" &&
      typeof window.DeviceOrientationEvent.requestPermission === "function"
    );
  }

  function attach(imgEl, opts = {}) {
    if (!imgEl || !imgEl.parentElement) return null;
    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const config = {
      strength: typeof opts.strength === "number" ? opts.strength : 0.018,
      overscan: typeof opts.overscan === "number" ? opts.overscan : 1.032,
      smoothing: typeof opts.smoothing === "number" ? opts.smoothing : 0.11,
      alignY: typeof opts.alignY === "number" ? opts.alignY : 0.5,
      enabled: opts.enabled !== undefined ? !!opts.enabled : !reducedMotion,
      onStateChange: typeof opts.onStateChange === "function" ? opts.onStateChange : null,
    };

    const host = imgEl.parentElement;
    if (getComputedStyle(host).position === "static") {
      host.style.position = "relative";
    }

    const canvas = document.createElement("canvas");
    canvas.className = "mk-parallax-canvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;opacity:0;transition:opacity 220ms ease;z-index:2;border-radius:inherit;";
    host.appendChild(canvas);

    const gl =
      canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }) ||
      canvas.getContext("experimental-webgl", { alpha: false, antialias: false });

    if (!gl) {
      canvas.remove();
      return {
        supported: false,
        needsGyroPermission: false,
        isEnabled: () => false,
        setEnabled: () => {},
        setImage: () => {},
        requestGyro: async () => false,
        destroy: () => {},
      };
    }

    const prog = createProgram(gl);
    if (!prog) {
      canvas.remove();
      return null;
    }

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uImg = gl.getUniformLocation(prog, "u_img");
    const uDepth = gl.getUniformLocation(prog, "u_depth");
    const uOffset = gl.getUniformLocation(prog, "u_offset");
    const uScale = gl.getUniformLocation(prog, "u_scale");
    const uAlign = gl.getUniformLocation(prog, "u_align");
    const uOverscan = gl.getUniformLocation(prog, "u_overscan");
    gl.uniform1i(uImg, 0);
    gl.uniform1i(uDepth, 1);
    gl.uniform2f(uAlign, 0.5, config.alignY);
    gl.uniform1f(uOverscan, config.overscan);

    let imgTex = null;
    let depthTex = null;
    let imgW = 4;
    let imgH = 3;
    let ready = false;
    let enabled = config.enabled;
    let visible = true;
    let destroyed = false;
    let rafId = 0;
    let loadToken = 0;
    let gyroActive = false;
    let gyroBaseBeta = null;
    let gyroBaseGamma = null;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    function syncSize() {
      const rect = host.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.round(rect.width * dpr);
      const ph = Math.round(rect.height * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
        gl.viewport(0, 0, pw, ph);
      }
      const viewAspect = rect.width / rect.height;
      const imgAspect = imgW / imgH;
      let sx = 1;
      let sy = 1;
      if (viewAspect > imgAspect) {
        sy = imgAspect / viewAspect;
      } else {
        sx = viewAspect / imgAspect;
      }
      gl.uniform2f(uScale, sx, sy);
      return true;
    }

    function drawFrame() {
      if (!ready || !enabled || destroyed) return;
      if (!syncSize()) return;
      gl.uniform2f(uOffset, cx * config.strength, cy * config.strength);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function tick() {
      rafId = 0;
      if (!ready || !enabled || !visible || document.hidden || destroyed) return;
      const dx = tx - cx;
      const dy = ty - cy;
      cx += dx * config.smoothing;
      cy += dy * config.smoothing;
      drawFrame();
      if (Math.abs(dx) + Math.abs(dy) > 0.0004) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function schedule() {
      if (!rafId && ready && enabled && visible && !document.hidden && !destroyed) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function setTarget(nx, ny) {
      tx = Math.max(-1, Math.min(1, nx));
      ty = Math.max(-1, Math.min(1, ny));
      schedule();
    }

    async function setImage(src, depthSrc) {
      if (!src || destroyed) return;
      const token = ++loadToken;
      try {
        const mainImg = await loadImage(src);
        if (token !== loadToken || destroyed) return;
        let depthSource = null;
        if (depthSrc) {
          try {
            depthSource = await loadImage(depthSrc);
          } catch {
            depthSource = null;
          }
        }
        if (!depthSource) {
          depthSource = synthesizeDepthCanvas(mainImg);
        }
        if (token !== loadToken || destroyed || !depthSource) return;

        imgW = mainImg.naturalWidth || 4;
        imgH = mainImg.naturalHeight || 3;
        if (imgTex) gl.deleteTexture(imgTex);
        if (depthTex) gl.deleteTexture(depthTex);
        imgTex = uploadTexture(gl, 0, mainImg);
        depthTex = uploadTexture(gl, 1, depthSource);
        ready = true;
        canvas.style.opacity = enabled ? "1" : "0";
        drawFrame();
        schedule();
      } catch {
        // Fallback silently to crisp underlying <img>
        ready = false;
        canvas.style.opacity = "0";
      }
    }

    function setEnabled(next) {
      enabled = !!next;
      canvas.style.opacity = enabled && ready ? "1" : "0";
      if (enabled) {
        drawFrame();
        schedule();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (config.onStateChange) config.onStateChange(enabled, gyroActive);
    }

    // Desktop pointer parallax
    function onPointerMove(e) {
      if (!enabled || e.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setTarget(nx, ny);
    }
    function onPointerLeave() {
      if (!enabled || gyroActive) return;
      setTarget(0, 0);
    }

    // Mobile scroll parallax (works out-of-the-box on all phones without permissions)
    function onScroll() {
      if (!enabled || !visible || gyroActive) return;
      const rect = host.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = (rect.top + rect.height * 0.5) / vh; // 0..1
      const ny = (0.5 - progress) * 1.4;
      const nx = Math.sin(progress * Math.PI) * 0.25;
      setTarget(nx, ny);
    }

    // Mobile gyroscope tilt parallax
    function onDeviceOrientation(e) {
      if (!enabled || e.beta == null || e.gamma == null) return;
      if (gyroBaseBeta === null) {
        gyroBaseBeta = e.beta;
        gyroBaseGamma = e.gamma;
      }
      gyroActive = true;
      const dx = Math.max(-1, Math.min(1, (e.gamma - gyroBaseGamma) / 22));
      const dy = Math.max(-1, Math.min(1, (e.beta - gyroBaseBeta) / 22));
      setTarget(dx, dy);
    }

    async function requestGyro() {
      if (typeof window.DeviceOrientationEvent === "undefined") return false;
      try {
        if (needsIosGyroPermission()) {
          const res = await window.DeviceOrientationEvent.requestPermission();
          if (res !== "granted") return false;
        }
        gyroBaseBeta = null;
        gyroBaseGamma = null;
        window.addEventListener("deviceorientation", onDeviceOrientation, { passive: true });
        gyroActive = true;
        if (config.onStateChange) config.onStateChange(enabled, gyroActive);
        return true;
      } catch {
        return false;
      }
    }

    // Auto-enable gyro on Android / non-permission browsers when coarse pointer is detected
    if (
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches &&
      typeof window.DeviceOrientationEvent !== "undefined" &&
      !needsIosGyroPermission()
    ) {
      window.addEventListener("deviceorientation", onDeviceOrientation, { passive: true });
    }

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", drawFrame, { passive: true });

    let io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          visible = entries[0] ? entries[0].isIntersecting : true;
          if (visible && enabled) schedule();
        },
        { threshold: 0.05 }
      );
      io.observe(host);
    }

    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      ready = false;
      canvas.style.opacity = "0";
    });

    if (opts.src) {
      setImage(opts.src, opts.depthSrc);
    } else if (imgEl.getAttribute("src")) {
      setImage(imgEl.getAttribute("src"), opts.depthSrc);
    }

    return {
      supported: true,
      needsGyroPermission: needsIosGyroPermission(),
      isEnabled: () => enabled,
      setEnabled,
      setImage,
      requestGyro,
      destroy() {
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        host.removeEventListener("pointermove", onPointerMove);
        host.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", drawFrame);
        window.removeEventListener("deviceorientation", onDeviceOrientation);
        if (io) io.disconnect();
        canvas.remove();
      },
    };
  }

  window.MKParallax = { attach, needsIosGyroPermission };
})();
