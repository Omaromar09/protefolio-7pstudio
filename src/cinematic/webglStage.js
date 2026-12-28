// ==========================================================================
// 7P STUDIO — PREMIUM SHARED THREE.JS WEBGL STAGE (FINAL QUALITY OVERHAUL)
// One renderer powering:
//   - Scene 1: Sculptural 14-slice extruded official 7P monogram + elliptical
//              3D orbit where champagne sphere occludes behind & shines in front
//   - Scene 2: Commercial-grade Satin Silver/Champagne 3D Laptop with real
//              InstancedMesh 3D chiclet keys, beveled glass trackpad, rear
//              dual-hinge barrel, rubber feet, and true hinge rotation (0°–108°)
//   - Scene 3: Exact 19.5:9 Anodized Titanium 3D Smartphone displaying ONLY
//              clean raw edge-to-edge Wazakkir screens with a crisp GLSL
//              directional wipe transition (zero ghosting / zero double exposure)
// ==========================================================================

import * as THREE from 'three';

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (t) => { const x = clamp(t); return x * x * (3 - 2 * x); };
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
const easeInOutCubic = (t) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const rr = Math.min(r, hw * 0.9, hh * 0.9);
  s.moveTo(-hw + rr, -hh);
  s.lineTo(hw - rr, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + rr);
  s.lineTo(hw, hh - rr);
  s.quadraticCurveTo(hw, hh, hw - rr, hh);
  s.lineTo(-hw + rr, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - rr);
  s.lineTo(-hw, -hh + rr);
  s.quadraticCurveTo(-hw, -hh, -hw + rr, -hh);
  return s;
}

// High-craft studio softbox HDRI-like PMREM environment (warm champagne + ivory highlights)
function createStudioEnvMap(renderer) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  // Bright warm-neutral studio dome so brushed aluminum gleams luxuriously instead of going black!
  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0.0, '#eae3d6');
  bg.addColorStop(0.28, '#bfb5a4');
  bg.addColorStop(0.50, '#5a544c');
  bg.addColorStop(0.68, '#8a8275');
  bg.addColorStop(1.0, '#cec5b5');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  const softbox = (x, y, rx, ry, col, alpha = 1) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0.05, 0, 0, 1);
    g.addColorStop(0, `rgba(${col},${alpha})`);
    g.addColorStop(0.55, `rgba(${col},${alpha * 0.45})`);
    g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  softbox(256, 37, 170, 43, '255,252,244', 1.0);
  softbox(85, 105, 65, 80, '255,238,208', 0.85);
  softbox(430, 100, 60, 88, '245,244,242', 0.78);
  softbox(256, 215, 140, 35, '253,247,235', 0.65);

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(tex).texture;
  tex.dispose();
  pmrem.dispose();
  return env;
}

// Brushed anodized aluminum micro-grain map (makes laptop look photographed, not CG plastic!)
function createBrushedMetalTexture(baseHex = '#cfc9bf', streakAlpha = 0.06) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);
  // Subtle horizontal brushed lines
  let seed = 1337;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let y = 0; y < 512; y++) {
    const v = rand() > 0.5 ? 255 : 0;
    const a = rand() * streakAlpha;
    ctx.fillStyle = `rgba(${v},${v},${v},${a.toFixed(3)})`;
    ctx.fillRect(0, y, 512, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Crisp top-deck base texture (recessed speaker dots + subtle keybed well border)
function createDeckTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 680;
  const ctx = c.getContext('2d');

  // Satin warm-silver aluminum deck
  const g = ctx.createLinearGradient(0, 0, 1024, 680);
  g.addColorStop(0, '#cfc8be');
  g.addColorStop(0.5, '#c4bdb2');
  g.addColorStop(1, '#b8b0a4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 680);

  // Subtle speaker perforations flanking keyboard
  ctx.fillStyle = 'rgba(28,26,24,0.52)';
  for (let side = 0; side < 2; side++) {
    const sx = side === 0 ? 36 : 922;
    for (let y = 78; y < 388; y += 9) {
      for (let x = 0; x < 62; x += 9) {
        ctx.beginPath();
        ctx.arc(sx + x, y, 1.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Deep matte anodized keyboard well
  ctx.fillStyle = '#1b1a19';
  ctx.beginPath();
  ctx.roundRect(118, 56, 788, 344, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Subtle machined trackpad outline
  const tpW = 356, tpH = 204;
  const tpX = (1024 - tpW) / 2, tpY = 434;
  const tg = ctx.createLinearGradient(tpX, tpY, tpX + tpW, tpY + tpH);
  tg.addColorStop(0, '#bab3a8');
  tg.addColorStop(1, '#ada69b');
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.roundRect(tpX, tpY, tpW, tpH, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,28,24,0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Soft layered studio contact shadow (elliptical, warm charcoal tint)
function createShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(256, 256, 24, 256, 256, 240);
  g.addColorStop(0, 'rgba(24,20,14,0.42)');
  g.addColorStop(0.4, 'rgba(24,20,14,0.20)');
  g.addColorStop(0.72, 'rgba(24,20,14,0.06)');
  g.addColorStop(1, 'rgba(24,20,14,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  return new THREE.CanvasTexture(c);
}

// Diagonal subtle studio glass sheen texture
function createGlassSheenTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0.0, 'rgba(255,255,255,0.16)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.03)');
  g.addColorStop(0.48, 'rgba(255,255,255,0.0)');
  g.addColorStop(0.62, 'rgba(255,255,255,0.06)');
  g.addColorStop(0.85, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  return new THREE.CanvasTexture(c);
}

function makeCoverTexture(image, targetAspect) {
  const cw = 1024;
  const ch = Math.round(cw / targetAspect);
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0c0c0c';
  ctx.fillRect(0, 0, cw, ch);

  const iw = image.naturalWidth || image.width;
  const ih = image.naturalHeight || image.height;
  const imgAspect = iw / ih;
  let sx = 0, sy = 0, sw = iw, sh = ih;
  if (imgAspect > targetAspect) {
    sw = ih * targetAspect;
    sx = (iw - sw) / 2;
  } else {
    sh = iw / targetAspect;
    sy = (ih - sh) * 0.08;
  }
  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, cw, ch);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Safely frames raw app screenshots inside the 19.5:9 rounded screen bezel & Dynamic Island
function makePhoneScreenTexture(image, targetAspect, padColor = '#EAE5E1', padX = 0.05, padTop = 0.058, padBottom = 0.02) {
  const cw = 720;
  const ch = Math.round(cw / targetAspect);
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const ctx = c.getContext('2d');
  ctx.fillStyle = padColor;
  ctx.fillRect(0, 0, cw, ch);

  const iw = image.naturalWidth || image.width;
  const ih = image.naturalHeight || image.height;
  const availW = cw * (1 - padX * 2);
  const availH = ch * (1 - padTop - padBottom);
  const scale = Math.min(availW / iw, availH / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) / 2;
  const dy = ch * padTop + (availH - dh) / 2;
  ctx.drawImage(image, dx, dy, dw, dh);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function detectRenderTier() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(window.location.search);
  const override = params.get('tier');
  const mobile = window.innerWidth <= 900;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;

  const diag = {
    tier: 3,
    requestedOverride: override || null,
    webglVersion: 0,
    renderer: 'unavailable',
    vendor: 'unavailable',
    isSoftware: false,
    mobile,
    cores,
    memory,
    reducedMotion,
    dpr: window.devicePixelRatio || 1,
    contextError: null,
    reason: 'init'
  };

  if (override === '3') {
    diag.reason = 'url_override_tier3';
    window.__7pRenderDiag = diag;
    return diag;
  }

  // Probe WebGL2 first, then WebGL1 without failIfMajorPerformanceCaveat
  let testCanvas = null;
  let gl = null;
  try {
    testCanvas = document.createElement('canvas');
    gl = testCanvas.getContext('webgl2', { alpha: true, antialias: false, failIfMajorPerformanceCaveat: false });
    if (gl) {
      diag.webglVersion = 2;
    } else {
      gl = testCanvas.getContext('webgl', { alpha: true, antialias: false, failIfMajorPerformanceCaveat: false })
        || testCanvas.getContext('experimental-webgl', { alpha: true, antialias: false, failIfMajorPerformanceCaveat: false });
      if (gl) diag.webglVersion = 1;
    }
    if (gl) {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        diag.renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || 'unknown');
        diag.vendor = String(gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) || 'unknown');
      } else {
        diag.renderer = String(gl.getParameter(gl.RENDERER) || 'webgl');
        diag.vendor = String(gl.getParameter(gl.VENDOR) || 'unknown');
      }
      diag.isSoftware = /swiftshader|llvmpipe|software|warp/i.test(diag.renderer);
      const ext = gl.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
    }
  } catch (e) {
    diag.reason = `probe_error:${e?.message || 'unknown'}`;
  } finally {
    testCanvas = null;
    gl = null;
  }

  if (!diag.webglVersion) {
    diag.tier = 3;
    if (diag.reason === 'init') diag.reason = 'no_webgl_context';
    window.__7pRenderDiag = diag;
    return diag;
  }

  if (override === '1') {
    diag.tier = 1;
    diag.reason = 'url_override_tier1';
  } else if (override === '2') {
    diag.tier = 2;
    diag.reason = 'url_override_tier2';
  } else if (diag.isSoftware || mobile || cores <= 2 || memory < 4 || diag.webglVersion === 1) {
    diag.tier = 2;
    diag.reason = diag.isSoftware ? 'software_renderer' : (mobile ? 'mobile_optimized' : 'low_spec_optimized');
  } else {
    diag.tier = 1;
    diag.reason = 'hardware_full_3d';
  }

  window.__7pRenderDiag = diag;
  return diag;
}

export function createCinematicStage(canvas, initialDiag = null) {
  if (!canvas) return null;

  const diag = initialDiag || detectRenderTier();
  if (diag.tier === 3) {
    return null;
  }

  const reducedMotion = diag.reducedMotion;
  const isMobile = () => window.innerWidth <= 900;
  let activeTier = diag.tier;

  let renderer = null;
  const onCreationError = (e) => {
    diag.contextError = e?.statusMessage || 'context_creation_error';
    window.__7pRenderDiag = diag;
  };
  canvas.addEventListener('webglcontextcreationerror', onCreationError, false);

  const tryCreate = (opts) => {
    try {
      return new THREE.WebGLRenderer({ canvas, alpha: true, failIfMajorPerformanceCaveat: false, ...opts });
    } catch (err) {
      return { __err: err };
    }
  };

  if (activeTier === 1 && !isMobile()) {
    const r = tryCreate({ antialias: true, powerPreference: 'high-performance' });
    if (r && !r.__err) renderer = r;
    else {
      activeTier = 2;
      diag.tier = 2;
      diag.reason = `tier1_fallback:${r?.__err?.message || 'context_failed'}`;
    }
  }
  if (!renderer) {
    const r = tryCreate({ antialias: false, powerPreference: 'default' });
    if (r && !r.__err) renderer = r;
    else {
      canvas.removeEventListener('webglcontextcreationerror', onCreationError, false);
      diag.tier = 3;
      diag.reason = `context_creation_failed:${r?.__err?.message || diag.contextError || 'unknown'}`;
      window.__7pRenderDiag = diag;
      console.warn('[7P WebGL Tier-3 Fallback]:', diag.reason);
      return null;
    }
  }

  window.__7pRenderDiag = diag;
  document.documentElement.classList.remove('no-webgl', 'render-tier-1', 'render-tier-2', 'render-tier-3');
  document.documentElement.classList.add(activeTier === 1 ? 'render-tier-1' : 'render-tier-2');

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.1, 60);
  camera.position.set(0, 0.15, 7.6);

  const envMap = createStudioEnvMap(renderer);
  scene.environment = envMap;

  // Commercial studio lighting rig (Tier 2 keeps balanced directional clarity)
  const ambientLight = new THREE.AmbientLight(0xfffaf2, activeTier === 1 ? 0.88 : 0.96);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfff9ee, 2.35);
  keyLight.position.set(5.2, 6.8, 6.0);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xeae2d4, 1.35);
  fillLight.position.set(-4.8, 3.0, 5.2);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xd9bc90, activeTier === 1 ? 1.65 : 1.35);
  rimLight.position.set(-5.2, 3.2, -4.0);
  scene.add(rimLight);

  const emeraldBounce = new THREE.PointLight(0x16b981, 0, 16);
  emeraldBounce.position.set(2.8, 1.8, 3.2);
  scene.add(emeraldBounce);

  // Subtle warm point light tracking the Hero champagne sphere so the monogram catches moving reflections
  const sphereLight = new THREE.PointLight(0xd9bc90, 0, 5.2);
  scene.add(sphereLight);

  const textureLoader = new THREE.TextureLoader();
  textureLoader.setCrossOrigin('anonymous');
  const maxAniso = Math.min(activeTier === 1 ? 8 : 4, renderer.capabilities.getMaxAnisotropy?.() || 1);
  const shadowTex = createShadowTexture();
  const sheenTex = createGlassSheenTexture();

  // =========================================================================
  // SIGNATURE 3D CHAMPAGNE SPHERE (Fast MeshStandardMaterial, zero clearcoat tax!)
  // =========================================================================
  const sphereSeg = activeTier === 1 ? 36 : 24;
  const orbitSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, sphereSeg, sphereSeg),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E3C79B'),
      metalness: 0.90,
      roughness: 0.14,
      emissive: new THREE.Color('#7a5b2e'),
      emissiveIntensity: 0.24
    })
  );
  scene.add(orbitSphere);

  // Subtle restrained warm specular glow sprite
  const hc = document.createElement('canvas');
  hc.width = 128; hc.height = 128;
  const hctx = hc.getContext('2d');
  const hg = hctx.createRadialGradient(64, 64, 4, 64, 64, 58);
  hg.addColorStop(0, 'rgba(217,188,144,0.34)');
  hg.addColorStop(0.45, 'rgba(217,188,144,0.08)');
  hg.addColorStop(1, 'rgba(217,188,144,0)');
  hctx.fillStyle = hg;
  hctx.fillRect(0, 0, 128, 128);
  const sphereHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(hc), transparent: true, depthWrite: false })
  );
  sphereHalo.scale.set(0.56, 0.56, 1);
  orbitSphere.add(sphereHalo);

  // Lightweight metallic shockwave ring fired during Sphere→Laptop & Laptop→Phone morph bursts!
  const burstRingMat = new THREE.MeshBasicMaterial({
    color: 0xd9bc90,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });
  const burstRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.022, 8, 48), burstRingMat);
  burstRing.visible = false;
  scene.add(burstRing);

  // =========================================================================
  // SCENE 1 — SCULPTURAL 3D EXTRUDED 7P MONOGRAM (5 optimized slices: ~65% less overdraw!)
  // =========================================================================
  const heroGroup = new THREE.Group();
  scene.add(heroGroup);

  const LOGO_SIZE = 2.68;
  const logoPlaneGeo = new THREE.PlaneGeometry(LOGO_SIZE, LOGO_SIZE);
  const SLICES = activeTier === 1 ? 9 : 5;
  const DEPTH_TOTAL = activeTier === 1 ? 0.16 : 0.14;
  const heroMaterials = [];

  for (let i = 0; i < SLICES; i++) {
    const frac = i / (SLICES - 1);
    const isFront = i === SLICES - 1;
    const isBevel = i === SLICES - 2;
    const mat = new THREE.MeshStandardMaterial({
      color: isFront ? 0xf5efe4 : (isBevel ? 0xe1c597 : 0x8f7650),
      metalness: isFront ? 0.58 : 0.88,
      roughness: isFront ? 0.24 : 0.28,
      transparent: true,
      opacity: 1,
      alphaTest: 0.42,
      depthWrite: true,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(logoPlaneGeo, mat);
    mesh.position.z = (frac - 0.5) * DEPTH_TOTAL;
    heroGroup.add(mesh);
    heroMaterials.push(mat);
  }

  textureLoader.load(
    '/brand/monogram-orbit-ivory.png?v=6',
    (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      heroMaterials.forEach((m) => {
        m.map = tex;
        m.needsUpdate = true;
      });
      markDirty();
    },
    undefined,
    () => console.warn('[7P Texture Load Warning]: /brand/monogram-orbit-ivory.png?v=6')
  );

  // Elliptical metallic champagne orbit ring passing cleanly behind & across front
  const orbitSeg = activeTier === 1 ? 140 : 88;
  const heroOrbitMain = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.0085, 12, orbitSeg),
    new THREE.MeshStandardMaterial({
      color: 0xd9bc90,
      metalness: 0.92,
      roughness: 0.18,
      transparent: true,
      opacity: 0.48
    })
  );
  heroOrbitMain.scale.set(1.12, 0.84, 1);
  heroOrbitMain.rotation.set(0.52, -0.22, -0.14);
  heroGroup.add(heroOrbitMain);

  const heroOrbitHalo = new THREE.Mesh(
    new THREE.TorusGeometry(1.78, 0.004, 12, 160),
    new THREE.MeshStandardMaterial({
      color: 0xc8bba7,
      metalness: 0.78,
      roughness: 0.34,
      transparent: true,
      opacity: 0.20
    })
  );
  heroOrbitHalo.rotation.set(-0.48, 0.36, 0.24);
  heroGroup.add(heroOrbitHalo);

  // Subtle floor/wall depth shadow disc behind emblem
  const heroShadowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 4.2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.35, depthWrite: false })
  );
  heroShadowDisc.position.set(0, -0.05, -0.5);
  heroGroup.add(heroShadowDisc);

  // =========================================================================
  // SCENE 2 — COMMERCIAL-GRADE SATIN ALUMINUM 3D LAPTOP (ÉLARA 16:10)
  // Real InstancedMesh 3D chiclet keys + beveled trackpad + dual hinge + feet!
  // =========================================================================
  const laptopGroup = new THREE.Group();
  laptopGroup.visible = false;
  scene.add(laptopGroup);

  const BASE_W = 3.36;
  const BASE_D = 2.26;
  const BASE_H = 0.088;
  const LID_H = 2.16;
  const LID_T = 0.048;

  const brushedTex = createBrushedMetalTexture('#cfc9bf', 0.07);
  const aluminumBodyMat = new THREE.MeshStandardMaterial({
    color: 0xd8d2c7,
    map: brushedTex,
    metalness: 0.84,
    roughness: 0.26
  });
  const aluminumTrimMat = new THREE.MeshStandardMaterial({
    color: 0xe6dcc9,
    metalness: 0.92,
    roughness: 0.16
  });
  const graphiteKeyMat = new THREE.MeshStandardMaterial({
    color: 0x1d1c1b,
    metalness: 0.18,
    roughness: 0.42
  });
  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0x0d0d0f,
    metalness: 0.2,
    roughness: 0.18
  });

  // Extruded machined lower chassis
  const baseGeo = new THREE.ExtrudeGeometry(roundedRectShape(BASE_W, BASE_D, 0.13), {
    depth: BASE_H,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 5
  });
  baseGeo.rotateX(Math.PI / 2);
  const baseMesh = new THREE.Mesh(baseGeo, aluminumBodyMat);
  baseMesh.position.y = BASE_H / 2;
  laptopGroup.add(baseMesh);

  // Subtle underside rubber feet (4 corners)
  const footGeo = new THREE.CylinderGeometry(0.085, 0.095, 0.022, 16);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x1a1918, roughness: 0.85, metalness: 0.05 });
  [
    [-BASE_W * 0.4, -BASE_D * 0.36],
    [BASE_W * 0.4, -BASE_D * 0.36],
    [-BASE_W * 0.4, BASE_D * 0.36],
    [BASE_W * 0.4, BASE_D * 0.36]
  ].forEach(([fx, fz]) => {
    const f = new THREE.Mesh(footGeo, footMat);
    f.position.set(fx, -BASE_H / 2 - 0.018, fz);
    laptopGroup.add(f);
  });

  // Front machined thumb notch
  const thumbNotch = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.028, 0.045),
    new THREE.MeshStandardMaterial({ color: 0x3b3833, metalness: 0.6, roughness: 0.3 })
  );
  thumbNotch.position.set(0, 0.036, BASE_D / 2 + 0.008);
  laptopGroup.add(thumbNotch);

  // Top deck surface (silver satin + recessed well + speaker perforations + trackpad outline)
  const deckMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(BASE_W - 0.06, BASE_D - 0.06),
    new THREE.MeshStandardMaterial({
      map: createDeckTexture(),
      metalness: 0.72,
      roughness: 0.30
    })
  );
  deckMesh.rotation.x = -Math.PI / 2;
  deckMesh.position.y = BASE_H / 2 + 0.0165;
  laptopGroup.add(deckMesh);

  // REAL 3D INSTANCED CHICLET KEYBOARD (74 physical raised keys!)
  const keyRows = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1.15],       // Fn
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1.55],       // Num
    [1.45,1,1,1,1,1,1,1,1,1,1,1,1,1.10],    // Qwerty
    [1.75,1,1,1,1,1,1,1,1,1,1,1,1.80],      // Home
    [2.25,1,1,1,1,1,1,1,1,1,1,2.30],        // Shift
    [1.05,1.05,1.05,1.25,5.3,1.25,1.05,1.05,1.05] // Space
  ];
  const totalKeys = keyRows.reduce((acc, r) => acc + r.length, 0);
  const keyUnitGeo = new THREE.BoxGeometry(1, 0.022, 1);
  const keyInst = new THREE.InstancedMesh(keyUnitGeo, graphiteKeyMat, totalKeys);
  const dummy = new THREE.Object3D();

  const kbW = 2.48;
  const kbStartX = -kbW / 2;
  const kbStartZ = -BASE_D * 0.395;
  const rowDepths = [0.092, 0.145, 0.145, 0.145, 0.145, 0.15];
  const rowGap = 0.026;
  const keyGap = 0.022;
  let kIdx = 0;
  let curZ = kbStartZ;

  keyRows.forEach((row, r) => {
    const sum = row.reduce((a, b) => a + b, 0);
    const rd = rowDepths[r];
    const availW = kbW - keyGap * (row.length - 1);
    let curX = kbStartX;
    row.forEach((u) => {
      const kw = (u / sum) * availW;
      dummy.position.set(curX + kw / 2, BASE_H / 2 + 0.028, curZ + rd / 2);
      dummy.scale.set(kw, 1, rd);
      dummy.updateMatrix();
      keyInst.setMatrixAt(kIdx++, dummy.matrix);
      curX += kw + keyGap;
    });
    curZ += rd + rowGap;
  });
  keyInst.instanceMatrix.needsUpdate = true;
  laptopGroup.add(keyInst);

  // Subtle glass trackpad cap slightly proud of deck
  const trackpadCap = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roundedRectShape(1.12, 0.64, 0.055), {
      depth: 0.005, bevelEnabled: false
    }).rotateX(Math.PI / 2),
    new THREE.MeshStandardMaterial({
      color: 0xbeb7ac,
      metalness: 0.55,
      roughness: 0.22
    })
  );
  trackpadCap.position.set(0, BASE_H / 2 + 0.021, 0.64);
  laptopGroup.add(trackpadCap);

  // Rear precision hinge barrel (dark anodized core + twin aluminum knuckles)
  const hingeCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.038, BASE_W * 0.72, 24),
    bezelMat
  );
  hingeCore.rotation.z = Math.PI / 2;
  hingeCore.position.set(0, BASE_H / 2 + 0.012, -BASE_D / 2 + 0.025);
  laptopGroup.add(hingeCore);

  // LID PIVOT — anchored precisely at rear hinge axis!
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, BASE_H / 2 + 0.014, -BASE_D / 2 + 0.025);
  laptopGroup.add(lidPivot);

  const lidShell = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roundedRectShape(BASE_W, LID_H, 0.13), {
      depth: LID_T,
      bevelEnabled: true,
      bevelThickness: 0.011,
      bevelSize: 0.011,
      bevelSegments: 5
    }).translate(0, LID_H / 2, -LID_T),
    aluminumBodyMat
  );
  lidPivot.add(lidShell);

  // Champagne lid back edge accent
  const lidLip = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.01, 0.016), aluminumTrimMat);
  lidLip.position.set(0, LID_H + 0.01, -LID_T / 2);
  lidPivot.add(lidLip);

  // Subtle engraved 7P monogram on outer closed lid
  const backLogoMat = new THREE.MeshStandardMaterial({
    color: 0x3b352c,
    metalness: 0.9,
    roughness: 0.22,
    transparent: true,
    opacity: 0.72,
    alphaTest: 0.1
  });
  const backLogo = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.82), backLogoMat);
  backLogo.position.set(0, LID_H / 2, -LID_T - 0.0125);
  backLogo.rotation.y = Math.PI;
  lidPivot.add(backLogo);
  textureLoader.load(
    '/brand/emblem-full-light.png?v=6',
    (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      backLogoMat.map = t;
      backLogoMat.needsUpdate = true;
      markDirty();
    },
    undefined,
    () => console.warn('[7P Texture Load Warning]: /brand/emblem-full-light.png?v=6')
  );

  // Thin obsidian screen glass bezel
  const lidBezel = new THREE.Mesh(
    new THREE.ShapeGeometry(roundedRectShape(BASE_W - 0.05, LID_H - 0.05, 0.10)),
    bezelMat
  );
  lidBezel.position.set(0, LID_H / 2, 0.012);
  lidPivot.add(lidBezel);

  // Display screen (exact 16:10 — elara-preview.jpg 1200x750!)
  const SCR_W = BASE_W - 0.18;
  const SCR_H = SCR_W / 1.6;
  const elaraMat = new THREE.MeshStandardMaterial({
    color: 0x1a1816,
    emissive: 0xffffff,
    emissiveIntensity: 0.92,
    roughness: 0.12,
    metalness: 0.04
  });
  const elaraScreen = new THREE.Mesh(new THREE.PlaneGeometry(SCR_W, SCR_H), elaraMat);
  elaraScreen.position.set(0, LID_H / 2 - 0.018, 0.014);
  lidPivot.add(elaraScreen);

  // Subtle diagonal glass reflection sheen overlay across display
  const lidSheen = new THREE.Mesh(
    new THREE.PlaneGeometry(SCR_W, SCR_H),
    new THREE.MeshBasicMaterial({ map: sheenTex, transparent: true, opacity: 0.42, depthWrite: false })
  );
  lidSheen.position.set(0, LID_H / 2 - 0.018, 0.0155);
  lidPivot.add(lidSheen);

  // Tiny centered webcam notch
  const camNotch = new THREE.Mesh(
    new THREE.BoxGeometry(0.30, 0.048, 0.008),
    new THREE.MeshBasicMaterial({ color: 0x050505 })
  );
  camNotch.position.set(0, LID_H - 0.056, 0.0165);
  lidPivot.add(camNotch);

  textureLoader.load(
    '/projects/elara-preview.jpg',
    (tex) => {
      const cover = makeCoverTexture(tex.image, 1.6);
      elaraMat.map = cover;
      elaraMat.emissiveMap = cover;
      elaraMat.color.setHex(0xffffff);
      elaraMat.needsUpdate = true;
      markDirty();
    },
    undefined,
    () => console.warn('[7P Texture Load Warning]: /projects/elara-preview.jpg')
  );

  // Soft studio contact shadow underneath laptop
  const laptopShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.9, 3.2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.56, depthWrite: false })
  );
  laptopShadow.rotation.x = -Math.PI / 2;
  laptopShadow.position.set(0, -0.09, 0.08);
  laptopGroup.add(laptopShadow);

  const LID_CLOSED_X = Math.PI / 2 - 0.028;
  const LID_OPEN_X = -0.32; // ~108° natural studio angle
  lidPivot.rotation.x = LID_CLOSED_X;

  // =========================================================================
  // SCENE 3 — EXACT 19.5:9 ANODIZED TITANIUM 3D SMARTPHONE (WAZAKKIR RAW)
  // Custom GLSL directional wipe between Home & Quran (zero double exposure!)
  // =========================================================================
  const phoneGroup = new THREE.Group();
  phoneGroup.visible = false;
  scene.add(phoneGroup);

  const PH_W = 1.54;
  const PH_H = 3.24; // Exact sleek 19.5:9 smartphone proportions!
  const PH_D = 0.135;

  const phFrameMat = new THREE.MeshStandardMaterial({
    color: 0x3b443f,
    metalness: 0.90,
    roughness: 0.22
  });
  const phEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xd9bc90,
    metalness: 0.94,
    roughness: 0.16
  });

  const phBody = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roundedRectShape(PH_W, PH_H, 0.25), {
      depth: PH_D,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.022,
      bevelSegments: 6
    }).translate(0, 0, -PH_D / 2),
    phFrameMat
  );
  phoneGroup.add(phBody);

  // Subtle chamfered champagne antenna band trim
  const phTrim = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roundedRectShape(PH_W + 0.012, PH_H + 0.012, 0.255), {
      depth: PH_D * 0.52,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 3
    }).translate(0, 0, -PH_D * 0.26),
    phEdgeMat
  );
  phoneGroup.add(phTrim);

  // Physical side hardware buttons
  const powerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.26, 0.034), phEdgeMat);
  powerBtn.position.set(PH_W / 2 + 0.022, 0.50, 0);
  const volUp = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.22, 0.032), phEdgeMat);
  volUp.position.set(-PH_W / 2 - 0.022, 0.65, 0);
  const volDn = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.22, 0.032), phEdgeMat);
  volDn.position.set(-PH_W / 2 - 0.022, 0.36, 0);
  phoneGroup.add(powerBtn, volUp, volDn);

  // Thin obsidian front glass bezel
  const phBezel = new THREE.Mesh(
    new THREE.ShapeGeometry(roundedRectShape(PH_W - 0.03, PH_H - 0.03, 0.22)),
    new THREE.MeshStandardMaterial({ color: 0x050807, roughness: 0.14, metalness: 0.2 })
  );
  phBezel.position.z = PH_D / 2 + 0.023;
  phoneGroup.add(phBezel);

  // Exact screen area with gentler rounded corners & normalized UVs (zero edge cropping!)
  const PH_SCR_W = PH_W - 0.10;
  const PH_SCR_H = PH_H - 0.12;
  const phScrGeo = new THREE.ShapeGeometry(roundedRectShape(PH_SCR_W, PH_SCR_H, 0.155), 20);
  const uv = phScrGeo.attributes.uv;
  const pos = phScrGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + PH_SCR_W / 2) / PH_SCR_W, (pos.getY(i) + PH_SCR_H / 2) / PH_SCR_H);
  }
  uv.needsUpdate = true;

  // Custom crisp GLSL directional wipe shader (ZERO muddy crossfade ghosting!)
  const blankTex = new THREE.DataTexture(new Uint8Array([12, 34, 28, 255]), 1, 1);
  blankTex.needsUpdate = true;

  const phoneScreenMat = new THREE.ShaderMaterial({
    uniforms: {
      uTexA: { value: blankTex },
      uTexB: { value: blankTex },
      uWipe: { value: 0.0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uTexA;
      uniform sampler2D uTexB;
      uniform float uWipe;
      varying vec2 vUv;
      void main() {
        // Vertical crisp directional wipe from bottom -> top with subtle champagne edge line
        float edge = uWipe * 1.12 - 0.06;
        float mask = smoothstep(edge - 0.012, edge + 0.012, 1.0 - vUv.y);
        vec4 colA = texture2D(uTexA, vUv);
        vec4 colB = texture2D(uTexB, vUv);
        vec3 col = mix(colB.rgb, colA.rgb, mask);
        float line = smoothstep(0.014, 0.0, abs((1.0 - vUv.y) - edge)) * step(0.02, uWipe) * step(uWipe, 0.98);
        col = mix(col, vec3(0.85, 0.74, 0.56), line * 0.85);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  const phoneScreen = new THREE.Mesh(phScrGeo, phoneScreenMat);
  phoneScreen.position.z = PH_D / 2 + 0.0245;
  phoneGroup.add(phoneScreen);

  // Subtle glass reflection sheen over smartphone display
  const phSheen = new THREE.Mesh(
    phScrGeo,
    new THREE.MeshBasicMaterial({ map: sheenTex, transparent: true, opacity: 0.22, depthWrite: false })
  );
  phSheen.position.z = PH_D / 2 + 0.026;
  phoneGroup.add(phSheen);

  // Slim elevated Dynamic Island capsule (clears Arabic header text completely!)
  const island = new THREE.Mesh(
    new THREE.ShapeGeometry(roundedRectShape(0.32, 0.076, 0.038)),
    new THREE.MeshBasicMaterial({ color: 0x050605 })
  );
  island.position.set(0, PH_H / 2 - 0.125, PH_D / 2 + 0.0275);
  phoneGroup.add(island);

  // Load CLEAN RAW edge-to-edge Wazakkir screenshots with generous safe-area inset (ZERO cropping!)
  const phAspect = PH_SCR_W / PH_SCR_H;
  textureLoader.load(
    '/projects/raw/wazakkir-home-raw.png?v=1',
    (tex) => {
      phoneScreenMat.uniforms.uTexA.value = makePhoneScreenTexture(tex.image, phAspect, '#E5DFD7', 0.024, 0.068, 0.018);
      phoneScreenMat.needsUpdate = true;
      markDirty();
    },
    undefined,
    () => console.warn('[7P Texture Load Warning]: /projects/raw/wazakkir-home-raw.png?v=1')
  );
  textureLoader.load(
    '/projects/raw/wazakkir-quran-raw.png?v=1',
    (tex) => {
      phoneScreenMat.uniforms.uTexB.value = makePhoneScreenTexture(tex.image, phAspect, '#F2EBD8', 0.014, 0.062, 0.016);
      phoneScreenMat.needsUpdate = true;
      markDirty();
    },
    undefined,
    () => console.warn('[7P Texture Load Warning]: /projects/raw/wazakkir-quran-raw.png?v=1')
  );

  // Elegant thin champagne orbit halo
  const phOrbit = new THREE.Mesh(
    new THREE.TorusGeometry(2.02, 0.007, 12, 160),
    new THREE.MeshStandardMaterial({
      color: 0xd9bc90,
      metalness: 0.92,
      roughness: 0.20,
      transparent: true,
      opacity: 0.44
    })
  );
  phOrbit.rotation.set(1.18, 0.26, 0.18);
  phoneGroup.add(phOrbit);

  const phoneShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 2.2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.36, depthWrite: false })
  );
  phoneShadow.rotation.x = -Math.PI / 2;
  phoneShadow.position.set(0, -1.86, 0);
  phoneGroup.add(phoneShadow);

  // =========================================================================
  // STATE, RESIZE, IDLE-SKIP LOOP
  // =========================================================================
  const state = {
    heroP: 0,
    elaraP: -1,
    wazakkirP: -1,
    ptrX: 0, ptrY: 0,
    curX: 0, curY: 0,
    introReveal: 0,
    stageActive: true,
    dirty: true,
    disposed: false
  };
  let rafId = null;
  let lastT = 0;
  let renderCount = 0;
  window.__7pRenderFrames = 0;

  function markDirty() {
    state.dirty = true;
    if (!rafId && !state.disposed && !document.hidden) rafId = requestAnimationFrame(tick);
  }

  function resize() {
    if (state.disposed) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const maxDpr = activeTier === 1 ? 1.5 : (isMobile() ? 1.15 : 1.25);
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    markDirty();
  }

  function updateScene(now) {
    const mobile = isMobile();
    const isRtl = document.documentElement.dir === 'rtl';

    state.curX = lerp(state.curX, state.ptrX, 0.09);
    state.curY = lerp(state.curY, state.ptrY, 0.09);
    const ptrActive = Math.abs(state.curX - state.ptrX) > 0.002 || Math.abs(state.curY - state.ptrY) > 0.002;

    const hp = clamp(state.heroP, 0, 1);
    const ep = state.elaraP;
    const wp = state.wazakkirP;

    const showHero = hp < 0.99 && ep < 0.14;
    // Instant crisp coin-flip swap at ep = 0.93 / wp = 0.04!
    const inPhonePhase = wp >= 0.04 || ep >= 0.93;
    const showElara = !inPhonePhase && ((hp > 0.68 && ep < 0) || (ep >= 0 && ep < 0.93));
    const showWaz = inPhonePhase && wp <= 1.08;
    const anyActive = showHero || showElara || showWaz;
    state.stageActive = anyActive;
    canvas.style.opacity = anyActive ? '1' : '0';
    canvas.style.visibility = anyActive ? 'visible' : 'hidden';
    if (!anyActive) {
      state.dirty = false;
      lastT = now;
      return;
    }

    emeraldBounce.intensity = 0;
    sphereLight.intensity = 0;
    burstRing.visible = false;
    let camZ = mobile ? 9.4 : 7.6;

    // Shared optical morph hub
    const hubX = 0;
    const hubY = mobile ? 0.56 : -0.32;
    const hubZ = 0.25;

    // ---- SCENE 1: HERO MONOGRAM → SPHERE BURSTS INTO LAPTOP (THEN DISAPPEARS!) ----
    heroGroup.visible = showHero;
    if (showHero) {
      const rev = easeOutCubic(state.introReveal);
      const exitT = smoothstep((hp - 0.10) / 0.72);
      const baseScale = mobile ? 0.62 : 0.90;
      const s = baseScale * lerp(0.92, 1.0, rev) * lerp(1.0, 1.48, exitT);
      heroGroup.scale.setScalar(s);
      heroGroup.position.set(0, mobile ? 0.72 : 0.42, lerp(0, 1.45, exitT));

      const px = reducedMotion ? 0 : state.curX * 0.24;
      const py = reducedMotion ? 0 : -state.curY * 0.14;
      heroGroup.rotation.set(
        lerp(py, -0.14, exitT),
        lerp(px, 0.30, exitT),
        lerp(0, -0.04, exitT)
      );

      // Fade monogram smoothly with ZERO mid-scroll shader recompilation!
      const alpha = rev * (1 - smoothstep((hp - 0.28) / 0.26));
      heroGroup.visible = alpha > 0.01;
      const writeDepth = alpha > 0.92;
      for (let i = 0; i < heroMaterials.length; i++) {
        const m = heroMaterials[i];
        m.depthWrite = writeDepth;
        m.opacity = alpha;
      }
      heroOrbitMain.scale.set(1.12 * lerp(1, 2.4, exitT), 0.84 * lerp(1, 2.4, exitT), 1);
      heroOrbitMain.rotation.z = -0.14 + hp * Math.PI * 0.65;
      heroOrbitMain.material.opacity = alpha * 0.46;
      heroOrbitHalo.rotation.z = 0.24 + hp * 1.1;
      heroOrbitHalo.material.opacity = alpha * 0.18;
      heroShadowDisc.material.opacity = alpha * 0.30;

      const restAngle = -0.34;
      const angle = restAngle + Math.pow(hp, 1.15) * Math.PI * 2.1 + (hp < 0.02 && !reducedMotion ? now * 0.00028 : 0);
      const rx = 1.48 * 1.05 * s * lerp(1, 1.15, exitT);
      const ry = 0.96 * s * lerp(1, 1.08, exitT);
      const oz = Math.sin(angle + 0.55) * 0.82 * s;
      const ox = heroGroup.position.x + Math.cos(angle) * rx;
      const oy = heroGroup.position.y + Math.sin(angle) * ry * 0.68;
      const ozPos = heroGroup.position.z + oz;

      // Sphere dives straight into center, swells brightly, bursts shockwave, and VANISHES as laptop forms!
      const diveT = easeInOutCubic(clamp((hp - 0.36) / 0.28));
      const burstT = clamp((hp - 0.56) / 0.26); // 0 -> 1 explosion pulse!
      const sphereGone = hp >= 0.78 || ep >= 0.04;
      const sphereFade = 1 - smoothstep((hp - 0.68) / 0.12);

      orbitSphere.position.set(
        lerp(ox, hubX, diveT),
        lerp(oy, hubY + 0.04, diveT),
        lerp(ozPos, hubZ + 0.12, diveT)
      );
      orbitSphere.scale.setScalar(lerp(mobile ? 0.88 : 1.06, 2.35, diveT) * Math.max(0.01, 1 - burstT * 0.55));
      orbitSphere.rotation.set(0, 0, 0);
      orbitSphere.visible = rev > 0.1 && !sphereGone && sphereFade > 0.02;
      if (sphereHalo?.material) sphereHalo.material.opacity = lerp(0.95, 1.0, diveT) * sphereFade;

      sphereLight.position.copy(orbitSphere.position);
      sphereLight.intensity = orbitSphere.visible ? lerp(1.35, 2.2, diveT) * rev * sphereFade : 0;

      if (burstT > 0.02 && burstT < 0.98) {
        burstRing.visible = true;
        burstRing.position.set(hubX, hubY + 0.04, hubZ + 0.15);
        burstRing.rotation.set(0.2, 0, 0);
        burstRing.scale.setScalar(lerp(0.6, mobile ? 4.4 : 6.2, easeOutCubic(burstT)));
        burstRingMat.color.setHex(0xd9bc90);
        burstRingMat.opacity = (1 - burstT) * 0.72;
      }

      camZ = lerp(mobile ? 9.4 : 7.6, mobile ? 8.6 : 7.0, diveT);
    }

    // ---- SCENE 2: ÉLARA COMMERCIAL 3D LAPTOP (NO lingering sphere — opens immediately!) ----
    laptopGroup.visible = showElara;
    if (showElara) {
      // Sphere stays completely gone once it burst into the laptop!
      orbitSphere.visible = false;

      const p = ep < 0 ? clamp((hp - 0.68) / 0.32) * 0.14 : clamp(ep, 0, 0.93);
      const bloomT = easeOutCubic(clamp(p / 0.18));
      // Open rapidly right from p=0.06 so there is zero waiting!
      const openT = easeInOutCubic(clamp((p - 0.06) / 0.34));
      const sideT = easeInOutCubic(clamp((p - 0.14) / 0.24));
      // Crisp snap flip directly into Phone at end of ÉLARA (0.78 -> 0.93)
      const flipT = easeInOutCubic(clamp((p - 0.78) / 0.15));
      const closeBack = easeInOutCubic(clamp((p - 0.78) / 0.12));

      const effectiveOpen = openT * (1 - closeBack);
      lidPivot.rotation.x = lerp(LID_CLOSED_X, LID_OPEN_X, effectiveOpen);

      const sideX = mobile ? 0 : -0.80;
      const baseLy = mobile ? 0.90 : -0.70;
      const lx = lerp(lerp(hubX, sideX, sideT), hubX, flipT);
      const ly = lerp(lerp(hubY, baseLy, bloomT) + lerp(0, mobile ? 0.14 : 0.0, sideT), hubY + 0.06, flipT);
      const lz = lerp(lerp(hubZ, 0.25, bloomT), hubZ + 0.12, flipT);
      laptopGroup.position.set(lx, ly, lz);

      const lsBase = (mobile ? 0.44 : 0.84) * lerp(0.18, 1.0, bloomT) * lerp(1.0, 0.92, sideT);
      const flipScale = lerp(1.0, 0.44, flipT);
      laptopGroup.scale.setScalar(lsBase * flipScale);

      laptopGroup.rotation.set(
        lerp(lerp(0.32, 0.22, effectiveOpen) + lerp(0, -0.02, sideT), 0.30, flipT) + (reducedMotion ? 0 : -state.curY * 0.03 * (1 - flipT)),
        lerp(lerp(-0.22, 0.28, sideT), isRtl ? Math.PI * 0.50 : -Math.PI * 0.50, flipT) + (reducedMotion ? 0 : state.curX * 0.05 * (1 - flipT)),
        0
      );

      laptopShadow.material.opacity = lerp(0, 0.52, bloomT) * (1 - flipT);

      // Emerald/champagne shockwave burst right at the Laptop → Phone snap!
      if (flipT > 0.22) {
        const ft = clamp((flipT - 0.22) / 0.78);
        burstRing.visible = true;
        burstRing.position.set(hubX, hubY + 0.06, hubZ + 0.22);
        burstRing.rotation.set(0, 0.2, 0);
        burstRing.scale.setScalar(lerp(0.5, mobile ? 3.8 : 5.2, easeOutCubic(ft)));
        burstRingMat.color.setHex(0x16b981);
        burstRingMat.opacity = ft * 0.65;
      }

      window.__7pLaptopOpen = Number(openT.toFixed(3));
      camZ = mobile ? 9.4 : lerp(7.3, 6.9, sideT);
    }

    // ---- SCENE 3: WAZAKKIR 3D SMARTPHONE (balanced optical framing + orbiting champagne sphere!) ----
    phoneGroup.visible = showWaz;
    if (showWaz) {
      const p = clamp(wp < 0 ? 0.04 : wp, 0, 1);
      // Fast snap-in (completes by wp=0.22, right as #scene-wazakkir starts!)
      const flipInT = easeOutCubic(clamp(p / 0.22));
      const settleT = easeInOutCubic(clamp(p / 0.22));
      const wipeT = smoothstep(clamp((p - 0.48) / 0.22)); // clean GLSL directional wipe!
      const exitT = easeInOutCubic(clamp((p - 0.89) / 0.11));

      emeraldBounce.intensity = 2.0 * flipInT * (1 - exitT);

      const targetX = mobile ? 0 : (isRtl ? -1.04 : 1.04);
      const targetY = mobile ? 1.05 : -0.10;
      const px = lerp(hubX, targetX, settleT) + lerp(0, isRtl ? -2.2 : 2.2, exitT);
      const py = lerp(hubY + 0.06, targetY, flipInT) + lerp(0, 0.65, exitT);
      const pz = lerp(hubZ + 0.12, 0.30, flipInT) + lerp(0, -1.2, exitT);
      phoneGroup.position.set(px, py, pz);

      const psTarget = mobile ? 0.39 : 0.83;
      const ps = lerp(psTarget * 0.62, psTarget, flipInT);
      phoneGroup.scale.setScalar(ps);

      phoneGroup.rotation.set(
        lerp(0.16, -0.04, settleT) + (reducedMotion ? 0 : -state.curY * 0.04),
        lerp(isRtl ? -Math.PI * 0.42 : Math.PI * 0.42, isRtl ? 0.24 : -0.24, flipInT) + lerp(0, isRtl ? -0.35 : 0.35, exitT) + (reducedMotion ? 0 : state.curX * 0.07),
        lerp(-0.06, 0.02, settleT)
      );

      // Keep signature champagne sphere gliding around the OUTER edge of the phone orbit (never blocking screen text!)
      const spAng = -0.35 + p * Math.PI * 1.45;
      const spR = 2.02 * ps;
      orbitSphere.position.set(
        px + Math.cos(spAng) * spR,
        py + Math.sin(spAng) * spR * 0.36,
        pz - Math.abs(Math.cos(spAng)) * 0.38 - 0.25
      );
      orbitSphere.scale.setScalar(mobile ? 0.56 : 0.78);
      orbitSphere.visible = flipInT > 0.3 && exitT < 0.85;
      if (sphereHalo?.material) sphereHalo.material.opacity = 0.72 * flipInT * (1 - exitT);

      phoneScreenMat.uniforms.uWipe.value = wipeT;

      phOrbit.rotation.z = 0.18 + p * 2.1;
      phOrbit.material.opacity = 0.48 * flipInT * (1 - exitT);
      phoneShadow.material.opacity = 0.34 * flipInT * (1 - exitT);

      // Finish dissipating shockwave ring cleanly right after snap-in
      if (p < 0.26) {
        const dt = p / 0.26;
        burstRing.visible = true;
        burstRing.position.set(px, py, pz + 0.18);
        burstRing.scale.setScalar(lerp(mobile ? 3.8 : 5.2, mobile ? 5.6 : 7.8, easeOutCubic(dt)));
        burstRingMat.color.setHex(0x16b981);
        burstRingMat.opacity = (1 - dt) * 0.42;
      }

      window.__7pPhoneSwap = Number(wipeT.toFixed(3));
      camZ = mobile ? 9.4 : lerp(7.0, 6.8, settleT);
    }

    const camParX = (reducedMotion || mobile) ? 0 : state.curX * 0.16;
    const camParY = (reducedMotion || mobile) ? 0 : -state.curY * 0.09;
    camera.position.set(camParX, 0.12 + camParY, camZ);
    camera.lookAt(0, 0, 0);

    window.__7pRenderFrames = ++renderCount;
    renderer.render(scene, camera);
    const keepSpinning = showHero && hp < 0.02 && !reducedMotion;
    state.dirty = ptrActive || keepSpinning;
    lastT = now;
  }

  function tick(now) {
    rafId = null;
    if (state.disposed || document.hidden) return;
    if (state.dirty || now - lastT > 100) updateScene(now);
    if (state.dirty && !document.hidden) rafId = requestAnimationFrame(tick);
  }

  const onPtr = (e) => {
    if (reducedMotion || isMobile() || !state.stageActive || document.hidden) return;
    state.ptrX = (e.clientX / window.innerWidth) * 2 - 1;
    state.ptrY = (e.clientY / window.innerHeight) * 2 - 1;
    markDirty();
  };
  const onVisibility = () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (state.stageActive) {
      markDirty();
    }
  };
  const onLost = (e) => {
    e.preventDefault();
    diag.tier = 3;
    diag.reason = 'webglcontextlost';
    window.__7pRenderDiag = diag;
    document.documentElement.classList.remove('render-tier-1', 'render-tier-2');
    document.documentElement.classList.add('render-tier-3', 'no-webgl');
  };
  const onRestored = () => {
    diag.tier = activeTier;
    diag.reason = 'webglcontextrestored';
    window.__7pRenderDiag = diag;
    document.documentElement.classList.remove('render-tier-3', 'no-webgl');
    document.documentElement.classList.add(activeTier === 1 ? 'render-tier-1' : 'render-tier-2');
    markDirty();
  };

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', onPtr, { passive: true });
  document.addEventListener('visibilitychange', onVisibility, false);
  canvas.addEventListener('webglcontextlost', onLost, false);
  canvas.addEventListener('webglcontextrestored', onRestored, false);

  // Pre-compile ALL scene shaders up front so scrolling into Laptop/Phone NEVER stalls!
  resize();
  const prevHero = heroGroup.visible;
  const prevLap = laptopGroup.visible;
  const prevPh = phoneGroup.visible;
  const prevBurst = burstRing.visible;
  const prevOrb = orbitSphere.visible;
  heroGroup.visible = true;
  laptopGroup.visible = true;
  phoneGroup.visible = true;
  burstRing.visible = true;
  orbitSphere.visible = true;
  try {
    renderer.compile(scene, camera);
  } catch (err) {
    diag.compileError = err?.message || 'compile_failed';
    console.warn('[7P Shader Compile Warning]:', err);
  }
  heroGroup.visible = prevHero;
  laptopGroup.visible = prevLap;
  phoneGroup.visible = prevPh;
  burstRing.visible = prevBurst;
  orbitSphere.visible = prevOrb;
  markDirty();

  return {
    setProgress({ heroP, elaraP, wazakkirP }) {
      if (typeof heroP === 'number') state.heroP = heroP;
      if (typeof elaraP === 'number') state.elaraP = elaraP;
      if (typeof wazakkirP === 'number') state.wazakkirP = wazakkirP;
      markDirty();
    },
    setIntroReveal(val) {
      state.introReveal = clamp(val, 0, 1);
      markDirty();
    },
    forceRender() {
      state.dirty = true;
      updateScene(performance.now());
    },
    dispose() {
      state.disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPtr);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextcreationerror', onCreationError);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      envMap?.dispose?.();
      brushedTex?.dispose?.();
      shadowTex?.dispose?.();
      sheenTex?.dispose?.();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => { m.map?.dispose?.(); m.emissiveMap?.dispose?.(); m.dispose(); });
        }
      });
      renderer.dispose();
    }
  };
}
