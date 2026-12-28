// ==========================================================================
// 7P STUDIO — SHARED CINEMATIC THREE.JS WEBGL STAGE
// One renderer powering:
//   - Scene 1: Official 7P Calligraphic Monogram + 3D Orbit + Champagne Sphere
//   - Scene 2: Procedural MacBook-grade 3D Laptop with real hinge (ÉLARA 16:10)
//   - Scene 3: Procedural Titanium 3D Smartphone (Wazakkir real app screens)
// Features: studio softbox PMREM env, idle-skip loop, adaptive DPR,
//           100% deterministic scroll-scrubbing (fully reversible), WebGL fallback.
// ==========================================================================

import * as THREE from 'three';

function clamp(v, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(t) {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
}

function easeOutCubic(t) {
  const x = clamp(t);
  return 1 - Math.pow(1 - x, 3);
}

// Create a rounded rectangle THREE.Shape centered at (0,0)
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

// Generate an HDRI-like procedural studio softbox environment texture (zero external fetch)
function createStudioEnvMap(renderer) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#3a342c');
  grad.addColorStop(0.38, '#1e1b17');
  grad.addColorStop(0.5, '#0c0c0c');
  grad.addColorStop(0.65, '#171512');
  grad.addColorStop(1, '#26211b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Overhead warm ivory softbox
  const drawSoftbox = (x, y, rw, rh, col) => {
    const g = ctx.createRadialGradient(x, y, 4, x, y, Math.max(rw, rh));
    g.addColorStop(0, col);
    g.addColorStop(0.55, col.replace(/[\d.]+\)$/, '0.28)'));
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rw / Math.max(rw, rh), rh / Math.max(rw, rh));
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(rw, rh), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  drawSoftbox(256, 36, 170, 52, 'rgba(255, 248, 232, 0.95)');
  drawSoftbox(95, 108, 70, 95, 'rgba(217, 188, 144, 0.72)');
  drawSoftbox(425, 118, 66, 88, 'rgba(242, 237, 228, 0.65)');
  drawSoftbox(256, 228, 140, 35, 'rgba(200, 187, 167, 0.35)');

  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  return envRT.texture;
}

// High-res procedural keyboard + trackpad canvas texture
function createKeyboardTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 640;
  const ctx = c.getContext('2d');

  // Anodized dark champagne-slate aluminum deck
  const deckGrad = ctx.createLinearGradient(0, 0, 0, 640);
  deckGrad.addColorStop(0, '#2a2826');
  deckGrad.addColorStop(0.5, '#242220');
  deckGrad.addColorStop(1, '#1e1c1a');
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle speaker grilles left & right
  ctx.fillStyle = 'rgba(10,10,10,0.45)';
  for (let side = 0; side < 2; side++) {
    const startX = side === 0 ? 34 : 922;
    for (let y = 70; y < 380; y += 9) {
      for (let x = 0; x < 64; x += 9) {
        ctx.beginPath();
        ctx.arc(startX + x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Recessed dark keyboard well
  const wellX = 118, wellY = 48, wellW = 788, wellH = 342;
  ctx.fillStyle = '#0f0f10';
  ctx.beginPath();
  ctx.roundRect(wellX, wellY, wellW, wellH, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Key rows (6 crisp rows including fn row & spacebar row)
  const rows = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1.15], // fn
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1.55], // num
    [1.45,1,1,1,1,1,1,1,1,1,1,1,1,1.1], // qwerty
    [1.75,1,1,1,1,1,1,1,1,1,1,1,1.8], // home
    [2.25,1,1,1,1,1,1,1,1,1,1,2.3], // shift
    [1.05,1.05,1.05,1.25,5.3,1.25,1.05,1.05,1.05] // space
  ];
  const padX = wellX + 14;
  const padY = wellY + 14;
  const innerW = wellW - 28;
  const rowGap = 7;
  const rowHeights = [30, 50, 50, 50, 50, 52];
  let cy = padY;

  rows.forEach((row, rIdx) => {
    const sum = row.reduce((a, b) => a + b, 0);
    const gap = 7;
    const availW = innerW - gap * (row.length - 1);
    const rh = rowHeights[rIdx];
    let cx = padX;
    row.forEach((u) => {
      const kw = (u / sum) * availW;
      const kg = ctx.createLinearGradient(0, cy, 0, cy + rh);
      kg.addColorStop(0, '#1e1f22');
      kg.addColorStop(1, '#141517');
      ctx.fillStyle = kg;
      ctx.beginPath();
      ctx.roundRect(cx, cy, kw, rh, 6);
      ctx.fill();
      // Top bevel catchlight
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
      cx += kw + gap;
    });
    cy += rh + rowGap;
  });

  // Trackpad (large centered glass rectangle)
  const tpW = 340, tpH = 196;
  const tpX = (1024 - tpW) / 2;
  const tpY = 416;
  const tpGrad = ctx.createLinearGradient(tpX, tpY, tpX + tpW, tpY + tpH);
  tpGrad.addColorStop(0, '#272523');
  tpGrad.addColorStop(0.5, '#211f1d');
  tpGrad.addColorStop(1, '#1b1a18');
  ctx.fillStyle = tpGrad;
  ctx.beginPath();
  ctx.roundRect(tpX, tpY, tpW, tpH, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Soft radial shadow texture for studio contact shadows
function createShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 122);
  g.addColorStop(0, 'rgba(12,12,12,0.44)');
  g.addColorStop(0.45, 'rgba(12,12,12,0.22)');
  g.addColorStop(0.75, 'rgba(12,12,12,0.07)');
  g.addColorStop(1, 'rgba(12,12,12,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

// Build cover-cropped texture canvas so screenshots fit device screens cleanly without stretch
function makeCoverCanvasTexture(image, targetAspect) {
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
    sy = 0; // bias to top for web/app UIs so header is visible
  }
  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, cw, ch);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createCinematicStage(canvas) {
  if (!canvas) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('[7P WebGL Fallback]:', err);
    document.documentElement.classList.add('no-webgl');
    return null;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmallScreen = () => window.innerWidth <= 900;

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 60);
  camera.position.set(0, 0.1, 7.2);

  // Studio reflection environment
  const envMap = createStudioEnvMap(renderer);
  scene.environment = envMap;

  // Lighting rig (balanced warm studio key + cool fill + champagne rim so dark aluminum reveals keys & chamfers!)
  const ambientLight = new THREE.AmbientLight(0xfaf4ea, 0.92);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfff8eb, 2.55);
  keyLight.position.set(4.5, 6.2, 6.2);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdfd5c5, 1.35);
  fillLight.position.set(-4.2, 3.2, 4.8);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xd9bc90, 1.55);
  rimLight.position.set(-5.0, 2.5, -3.5);
  scene.add(rimLight);

  const emeraldLight = new THREE.PointLight(0x16a37a, 0, 14);
  emeraldLight.position.set(2.4, 1.6, 2.8);
  scene.add(emeraldLight);

  const textureLoader = new THREE.TextureLoader();

  // =========================================================================
  // GLOBAL SIGNATURE CHAMPAGNE SPHERE (Travels across Scenes 1 → 2 → 3)
  // =========================================================================
  const sphereGeo = new THREE.SphereGeometry(0.115, 48, 48);
  const sphereMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D9BC90'),
    metalness: 0.72,
    roughness: 0.18,
    clearcoat: 0.8,
    clearcoatRoughness: 0.14,
    emissive: new THREE.Color('#8c6d42'),
    emissiveIntensity: 0.22
  });
  const orbitSphere = new THREE.Mesh(sphereGeo, sphereMat);
  scene.add(orbitSphere);

  // Subtle glow sprite around sphere (very restrained warm aura, no neon)
  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = 128; haloCanvas.height = 128;
  const hctx = haloCanvas.getContext('2d');
  const hg = hctx.createRadialGradient(64, 64, 4, 64, 64, 60);
  hg.addColorStop(0, 'rgba(217, 188, 144, 0.42)');
  hg.addColorStop(0.45, 'rgba(217, 188, 144, 0.10)');
  hg.addColorStop(1, 'rgba(217, 188, 144, 0)');
  hctx.fillStyle = hg;
  hctx.fillRect(0, 0, 128, 128);
  const sphereHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(haloCanvas), transparent: true, depthWrite: false })
  );
  sphereHalo.scale.set(0.62, 0.62, 1);
  orbitSphere.add(sphereHalo);

  // =========================================================================
  // SCENE 1 — OFFICIAL 7P MONOGRAM & ORBITAL RING
  // =========================================================================
  const heroGroup = new THREE.Group();
  scene.add(heroGroup);

  const logoSize = 2.75;
  const logoPlaneGeo = new THREE.PlaneGeometry(logoSize, logoSize);
  const heroFrontMat = new THREE.MeshStandardMaterial({
    color: 0xf2ede4,
    metalness: 0.35,
    roughness: 0.32,
    transparent: true,
    opacity: 0.0,
    alphaTest: 0.02,
    depthWrite: false
  });
  const heroBackMat = new THREE.MeshStandardMaterial({
    color: 0xd9bc90,
    metalness: 0.85,
    roughness: 0.25,
    transparent: true,
    opacity: 0.0,
    alphaTest: 0.02,
    depthWrite: false
  });

  const heroFront = new THREE.Mesh(logoPlaneGeo, heroFrontMat);
  const heroDepthA = new THREE.Mesh(logoPlaneGeo, heroBackMat);
  heroDepthA.position.z = -0.045;
  const heroDepthB = new THREE.Mesh(logoPlaneGeo, heroBackMat);
  heroDepthB.position.z = -0.09;
  heroGroup.add(heroDepthB, heroDepthA, heroFront);

  // Load official dot-free monogram texture (so the real 3D champagne sphere fills its gap!)
  textureLoader.load('/brand/monogram-orbit-ivory.png?v=6', (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    heroFrontMat.map = tex;
    heroFrontMat.needsUpdate = true;
    heroBackMat.map = tex;
    heroBackMat.needsUpdate = true;
    markDirty();
  });

  // Thin outer metallic orbital ring for scroll expansion
  const orbitRingGeo = new THREE.TorusGeometry(1.52, 0.0085, 16, 128);
  const orbitRingMat = new THREE.MeshStandardMaterial({
    color: 0xd9bc90,
    metalness: 0.9,
    roughness: 0.22,
    transparent: true,
    opacity: 0.32
  });
  const heroOrbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
  heroOrbitRing.rotation.x = 0.22;
  heroOrbitRing.rotation.y = -0.14;
  heroGroup.add(heroOrbitRing);

  // Secondary delicate hair-thin tilted orbit ring
  const orbitRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.92, 0.004, 12, 128),
    new THREE.MeshStandardMaterial({
      color: 0xc8bba7,
      metalness: 0.75,
      roughness: 0.35,
      transparent: true,
      opacity: 0.14
    })
  );
  orbitRing2.rotation.set(-0.55, 0.35, 0.2);
  heroGroup.add(orbitRing2);

  // Warm ivory portal disc expanding from the orbit during Hero -> ÉLARA transition
  const ivoryDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.1, 64),
    new THREE.MeshBasicMaterial({ color: 0xfdf7eb, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })
  );
  ivoryDisc.position.z = -1.6;
  scene.add(ivoryDisc);

  // =========================================================================
  // SCENE 2 — ÉLARA PROCEDURAL 3D LAPTOP (True Hinge Rotation 0% → 100%)
  // =========================================================================
  const laptopGroup = new THREE.Group();
  laptopGroup.visible = false;
  scene.add(laptopGroup);

  const BASE_W = 3.24;
  const BASE_D = 2.18;
  const BASE_H = 0.095;
  const LID_H = 2.10;
  const LID_T = 0.055;

  const aluminumMat = new THREE.MeshStandardMaterial({
    color: 0x6c6761,
    metalness: 0.78,
    roughness: 0.30
  });
  const aluminumEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xd9bc90,
    metalness: 0.90,
    roughness: 0.20
  });
  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0x101012,
    metalness: 0.22,
    roughness: 0.24
  });

  // Lower chassis (extruded rounded plate, rotated flat onto XZ plane)
  const baseShape = roundedRectShape(BASE_W, BASE_D, 0.12);
  const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: BASE_H,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 4
  });
  baseGeo.rotateX(Math.PI / 2);
  const baseMesh = new THREE.Mesh(baseGeo, aluminumMat);
  baseMesh.position.y = BASE_H / 2;
  laptopGroup.add(baseMesh);

  // Front thumb-notch lip highlight
  const notchGeo = new THREE.BoxGeometry(0.68, 0.025, 0.04);
  const notchMesh = new THREE.Mesh(notchGeo, bezelMat);
  notchMesh.position.set(0, 0.042, BASE_D / 2 + 0.008);
  laptopGroup.add(notchMesh);

  // Keyboard & trackpad surface plate
  const kbPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(BASE_W - 0.12, BASE_D - 0.12),
    new THREE.MeshStandardMaterial({
      map: createKeyboardTexture(),
      metalness: 0.3,
      roughness: 0.52
    })
  );
  kbPlate.rotation.x = -Math.PI / 2;
  kbPlate.position.y = BASE_H / 2 + 0.0165;
  laptopGroup.add(kbPlate);

  // Rear precision hinge barrel
  const hingeBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.042, BASE_W * 0.72, 24),
    bezelMat
  );
  hingeBarrel.rotation.z = Math.PI / 2;
  hingeBarrel.position.set(0, BASE_H / 2 + 0.01, -BASE_D / 2 + 0.02);
  laptopGroup.add(hingeBarrel);

  // HINGE PIVOT — Lid rotates strictly around this exact axis!
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, BASE_H / 2 + 0.015, -BASE_D / 2 + 0.02);
  laptopGroup.add(lidPivot);

  // Lid outer metallic shell (extends upward +Y inside lidPivot local coords, z backward by -LID_T)
  const lidShape = roundedRectShape(BASE_W, LID_H, 0.12);
  const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
    depth: LID_T,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 4
  });
  lidGeo.translate(0, LID_H / 2, -LID_T);
  const lidShell = new THREE.Mesh(lidGeo, aluminumMat);
  lidPivot.add(lidShell);

  // Champagne accent edge on lid top
  const lidAccent = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.012, 0.018),
    aluminumEdgeMat
  );
  lidAccent.position.set(0, LID_H + 0.01, -LID_T / 2);
  lidPivot.add(lidAccent);

  // Subtle back-of-lid minimal 7P monogram mark (visible when laptop is closed!)
  const backMarkMat = new THREE.MeshStandardMaterial({
    color: 0xd9bc90,
    metalness: 0.9,
    roughness: 0.25,
    transparent: true,
    opacity: 0.78,
    alphaTest: 0.05
  });
  const backMark = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.78), backMarkMat);
  backMark.position.set(0, LID_H / 2, -LID_T - 0.014);
  backMark.rotation.y = Math.PI;
  lidPivot.add(backMark);
  textureLoader.load('/brand/emblem-full-dark.png?v=6', (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    backMarkMat.map = t;
    backMarkMat.needsUpdate = true;
    markDirty();
  });

  // Inner black glass bezel
  const bezelPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(BASE_W - 0.06, LID_H - 0.06),
    bezelMat
  );
  bezelPlane.position.set(0, LID_H / 2, 0.0135);
  lidPivot.add(bezelPlane);

  // Webcam notch
  const notch = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.055, 0.008),
    new THREE.MeshBasicMaterial({ color: 0x050505 })
  );
  notch.position.set(0, LID_H - 0.06, 0.015);
  lidPivot.add(notch);

  // Actual Display Screen (16:10 — matches elara-preview.jpg 1200x750 EXACTLY!)
  const SCR_W = BASE_W - 0.20;
  const SCR_H = SCR_W / 1.6;
  const elaraScreenMat = new THREE.MeshStandardMaterial({
    color: 0x161412,
    emissive: 0xffffff,
    emissiveIntensity: 0.85,
    roughness: 0.12,
    metalness: 0.05
  });
  const elaraScreen = new THREE.Mesh(new THREE.PlaneGeometry(SCR_W, SCR_H), elaraScreenMat);
  elaraScreen.position.set(0, LID_H / 2 - 0.025, 0.016);
  lidPivot.add(elaraScreen);

  textureLoader.load('/projects/elara-preview.jpg', (tex) => {
    const coverTex = makeCoverCanvasTexture(tex.image, 1.6);
    elaraScreenMat.map = coverTex;
    elaraScreenMat.emissiveMap = coverTex;
    elaraScreenMat.color.setHex(0xffffff);
    elaraScreenMat.needsUpdate = true;
    markDirty();
  });

  // Soft studio contact shadow underneath laptop
  const shadowTex = createShadowTexture();
  const laptopShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 3.0),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.55, depthWrite: false })
  );
  laptopShadow.rotation.x = -Math.PI / 2;
  laptopShadow.position.set(0, -0.06, 0.05);
  laptopGroup.add(laptopShadow);

  // Initialize lid CLOSED (positive X rotation tilts top +Y forward onto +Z keyboard deck!)
  // Wait: let's double check right-hand rule on X axis:
  // A point (0, +1, 0) rotated by +theta around +X becomes (0, cos(theta), sin(theta)).
  // Since the keyboard extends toward +Z, theta = +PI/2 lies FLAT on the keyboard (closed!).
  // Opening the lid tilts it UP toward theta = 0 (vertical 90°) and past to theta = -0.32 (~108° open!).
  const LID_CLOSED_X = Math.PI / 2 - 0.025; // virtually closed against chassis
  const LID_OPEN_X = -0.30;                 // ~107° natural studio viewing angle
  lidPivot.rotation.x = LID_CLOSED_X;

  // =========================================================================
  // SCENE 3 — WAZAKKIR PROCEDURAL 3D SMARTPHONE
  // =========================================================================
  const phoneGroup = new THREE.Group();
  phoneGroup.visible = false;
  scene.add(phoneGroup);

  const PH_W = 1.56;
  const PH_H = 3.16;
  const PH_D = 0.135;

  const phoneBodyMat = new THREE.MeshStandardMaterial({
    color: 0x262d2a,
    metalness: 0.90,
    roughness: 0.22
  });
  const phoneTrimMat = new THREE.MeshStandardMaterial({
    color: 0xd9bc90,
    metalness: 0.94,
    roughness: 0.18
  });

  const phShape = roundedRectShape(PH_W, PH_H, 0.24);
  const phGeo = new THREE.ExtrudeGeometry(phShape, {
    depth: PH_D,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.022,
    bevelSegments: 6
  });
  phGeo.translate(0, 0, -PH_D / 2);
  const phBody = new THREE.Mesh(phGeo, phoneBodyMat);
  phoneGroup.add(phBody);

  // Subtle champagne outer edge highlight frame
  const phTrimGeo = new THREE.ExtrudeGeometry(roundedRectShape(PH_W + 0.015, PH_H + 0.015, 0.25), {
    depth: PH_D * 0.65,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 3
  });
  phTrimGeo.translate(0, 0, -PH_D * 0.325);
  phoneGroup.add(new THREE.Mesh(phTrimGeo, phoneTrimMat));

  // Side hardware buttons
  const btnGeo = new THREE.BoxGeometry(0.035, 0.28, 0.038);
  const powerBtn = new THREE.Mesh(btnGeo, phoneTrimMat);
  powerBtn.position.set(PH_W / 2 + 0.022, 0.48, 0);
  const volUp = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.22, 0.035), phoneTrimMat);
  volUp.position.set(-PH_W / 2 - 0.022, 0.62, 0);
  const volDn = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.22, 0.035), phoneTrimMat);
  volDn.position.set(-PH_W / 2 - 0.022, 0.32, 0);
  phoneGroup.add(powerBtn, volUp, volDn);

  // Front glass bezel
  const frontGlass = new THREE.Mesh(
    new THREE.ShapeGeometry(roundedRectShape(PH_W - 0.04, PH_H - 0.04, 0.21)),
    new THREE.MeshStandardMaterial({ color: 0x050908, roughness: 0.14, metalness: 0.2 })
  );
  frontGlass.position.z = PH_D / 2 + 0.023;
  phoneGroup.add(frontGlass);

  // Screen mask planes (cross-fade genuine wazakkir-home.png -> wazakkir-quran.png on scroll)
  const PH_SCR_W = PH_W - 0.14;
  const PH_SCR_H = PH_H - 0.16;
  const phScrShape = roundedRectShape(PH_SCR_W, PH_SCR_H, 0.17);
  const phScrGeo = new THREE.ShapeGeometry(phScrShape, 16);
  // Normalize UVs [0..1] for ShapeGeometry
  const uvAttr = phScrGeo.attributes.uv;
  const posAttr = phScrGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    uvAttr.setXY(
      i,
      (posAttr.getX(i) + PH_SCR_W / 2) / PH_SCR_W,
      (posAttr.getY(i) + PH_SCR_H / 2) / PH_SCR_H
    );
  }
  uvAttr.needsUpdate = true;

  const wazHomeMat = new THREE.MeshBasicMaterial({ color: 0x0d2b24, transparent: true, opacity: 1 });
  const wazQuranMat = new THREE.MeshBasicMaterial({ color: 0x0d2b24, transparent: true, opacity: 0 });
  const wazHomeMesh = new THREE.Mesh(phScrGeo, wazHomeMat);
  wazHomeMesh.position.z = PH_D / 2 + 0.0245;
  const wazQuranMesh = new THREE.Mesh(phScrGeo, wazQuranMat);
  wazQuranMesh.position.z = PH_D / 2 + 0.0255;
  phoneGroup.add(wazHomeMesh, wazQuranMesh);

  const phAspect = PH_SCR_W / PH_SCR_H;
  textureLoader.load('/projects/wazakkir-home.png', (tex) => {
    const cover = makeCoverCanvasTexture(tex.image, phAspect);
    wazHomeMat.map = cover;
    wazHomeMat.color.setHex(0xffffff);
    wazHomeMat.needsUpdate = true;
    markDirty();
  });
  textureLoader.load('/projects/wazakkir-quran.png', (tex) => {
    const cover = makeCoverCanvasTexture(tex.image, phAspect);
    wazQuranMat.map = cover;
    wazQuranMat.color.setHex(0xffffff);
    wazQuranMat.needsUpdate = true;
    markDirty();
  });

  // Dynamic Island pill
  const island = new THREE.Mesh(
    new THREE.ShapeGeometry(roundedRectShape(0.38, 0.095, 0.047)),
    new THREE.MeshBasicMaterial({ color: 0x040504 })
  );
  island.position.set(0, PH_H / 2 - 0.165, PH_D / 2 + 0.027);
  phoneGroup.add(island);

  // Subtle emerald halo orbit ring around phone
  const phOrbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.008, 12, 128),
    new THREE.MeshStandardMaterial({
      color: 0xd9bc90,
      metalness: 0.9,
      roughness: 0.25,
      transparent: true,
      opacity: 0.42
    })
  );
  phOrbitRing.rotation.set(1.18, 0.28, 0.2);
  phoneGroup.add(phOrbitRing);

  // Phone contact shadow
  const phoneShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.38, depthWrite: false })
  );
  phoneShadow.rotation.x = -Math.PI / 2;
  phoneShadow.position.set(0, -1.85, 0);
  phoneGroup.add(phoneShadow);

  // =========================================================================
  // STATE & RESIZE / IDLE-SKIP LOOP
  // =========================================================================
  const state = {
    heroP: 0,       // 0..1 progress inside Scene 1
    elaraP: -1,     // -1 before, 0..1 inside, >1 after
    wazakkirP: -1,  // -1 before, 0..1 inside, >1 after
    pointerX: 0,
    pointerY: 0,
    curPtrX: 0,
    curPtrY: 0,
    introReveal: 0, // 0..1 fade in of hero monogram
    dirty: true,
    disposed: false,
    canvasActive: true
  };

  let rafId = null;
  let lastRenderTime = 0;

  function markDirty() {
    state.dirty = true;
    if (!rafId && !state.disposed) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function resize() {
    if (state.disposed) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, isSmallScreen() ? 1.5 : 1.8);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    markDirty();
  }

  // Deterministic frame computation from normalized scene progress values
  function updateScene(nowMs) {
    const t = nowMs * 0.001;
    const mobile = isSmallScreen();
    const isRtl = document.documentElement.dir === 'rtl';

    // Smooth pointer parallax damping
    state.curPtrX = lerp(state.curPtrX, state.pointerX, 0.08);
    state.curPtrY = lerp(state.curPtrY, state.pointerY, 0.08);
    const ptrMoving = Math.abs(state.curPtrX - state.pointerX) > 0.002 || Math.abs(state.curPtrY - state.pointerY) > 0.002;

    const hp = clamp(state.heroP, 0, 1);
    const ep = state.elaraP;
    const wp = state.wazakkirP;

    const showHero = hp < 0.99 && ep < 0.08;
    const showElara = ep >= -0.04 && ep <= 1.06;
    const showWaz = wp >= -0.04 && wp <= 1.08;

    // Hide WebGL canvas cleanly once past Scene 3 (Gallery+ uses crisp DOM/CSS)
    const anyActive = showHero || showElara || showWaz;
    state.canvasActive = anyActive;
    canvas.style.opacity = anyActive ? '1' : '0';

    // Reset default light intensities
    emeraldLight.intensity = 0;

    // Default camera
    let camX = 0, camY = 0.1, camZ = mobile ? 9.1 : 7.2;

    // ---- SCENE 1: HERO MONOGRAM ----
    heroGroup.visible = showHero;
    ivoryDisc.visible = showHero && hp > 0.42;
    if (showHero) {
      const reveal = easeOutCubic(state.introReveal);
      const exitT = smoothstep((hp - 0.12) / 0.85);
      const baseScale = mobile ? 0.56 : 0.96;
      const s = baseScale * lerp(0.92, 1.0, reveal) * lerp(1.0, 1.75, exitT);
      heroGroup.scale.setScalar(s);
      heroGroup.position.set(0, mobile ? 0.72 : 0.34, lerp(0, 1.8, exitT));

      const gentleSpinY = reducedMotion ? 0 : state.curPtrX * 0.22;
      const gentleSpinX = reducedMotion ? 0 : -state.curPtrY * 0.14;
      heroGroup.rotation.set(
        lerp(gentleSpinX, -0.20, exitT),
        lerp(gentleSpinY, 0.35, exitT),
        lerp(0, -0.08, exitT)
      );

      const alpha = reveal * (1 - smoothstep((hp - 0.52) / 0.32));
      heroFrontMat.opacity = alpha;
      heroBackMat.opacity = alpha * 0.42;

      // Expand outer orbit ring smoothly into scene transition
      heroOrbitRing.scale.setScalar(lerp(1.0, 3.6, exitT));
      heroOrbitRing.rotation.z = lerp(0, Math.PI * 0.85, exitT);
      orbitRingMat.opacity = reveal * lerp(0.45, 0.0, smoothstep((hp - 0.60) / 0.28));
      orbitRing2.rotation.z = 0.2 + hp * 1.4;
      orbitRing2.material.opacity = reveal * lerp(0.18, 0.0, smoothstep((hp - 0.50) / 0.26));

      // Expanding pure warm ivory iris reveals Scene 2 seamlessly
      const discT = smoothstep((hp - 0.48) / 0.46);
      ivoryDisc.scale.setScalar(lerp(0.05, 16.0, discT));
      ivoryDisc.material.opacity = clamp(discT * 1.35, 0, 1);

      // Signature champagne sphere sits in the official logo's lower-right gap at rest
      const restAngle = -0.33;
      const accelAngle = restAngle + Math.pow(hp, 1.25) * Math.PI * 2.4;
      const orbR = 1.21 * s * lerp(1.0, 1.22, exitT);
      const localX = Math.cos(accelAngle) * orbR;
      const localY = Math.sin(accelAngle) * orbR;
      const localZ = Math.sin(accelAngle * 0.9) * 0.25 + 0.08;
      orbitSphere.position.set(
        heroGroup.position.x + localX,
        heroGroup.position.y + localY,
        heroGroup.position.z + localZ
      );
      orbitSphere.scale.setScalar(lerp(mobile ? 0.88 : 1.05, 1.22, exitT));
      orbitSphere.visible = reveal > 0.1;

      camZ = lerp(mobile ? 9.1 : 7.2, mobile ? 8.2 : 5.8, exitT);
    }

    // ---- SCENE 2: ÉLARA 3D LAPTOP ----
    laptopGroup.visible = showElara;
    if (showElara) {
      const p = clamp(ep, 0, 1);
      const enterT = easeOutCubic(clamp(p / 0.16));
      const openT = smoothstep(clamp((p - 0.10) / 0.58)); // exact 0->1 hinge scrub!
      const sideT = smoothstep(clamp((p - 0.46) / 0.28));
      const exitT = smoothstep(clamp((p - 0.91) / 0.09));

      // True hinge angle: closed (PI/2 - 0.025) → fully open (-0.30 rad ≈ 107°)
      lidPivot.rotation.x = lerp(LID_CLOSED_X, LID_OPEN_X, openT);

      // Desktop: laptop settles cleanly on LEFT while copy appears on RIGHT (both AR & EN!)
      // Mobile: laptop frames cleanly in UPPER viewport above readable copy card
      const targetSideX = mobile ? 0 : -1.56;
      const curX = lerp(0, targetSideX, sideT) + lerp(0, -1.8, exitT);
      const curY = lerp(-1.85, mobile ? 0.72 : -0.78, enterT) + lerp(0, mobile ? 0.28 : -0.02, sideT) + lerp(0, -0.8, exitT);
      const curZ = lerp(-1.6, 0.25, enterT) + lerp(0, -1.2, exitT);

      laptopGroup.position.set(curX, curY, curZ);

      const laptopScale = (mobile ? 0.62 : 0.96) * lerp(0.88, 1.0, enterT) * lerp(1.0, 0.88, sideT);
      laptopGroup.scale.setScalar(laptopScale);

      // Dramatic perspective shift: starts angled showing lid monogram -> rotates to showcase screen
      const rotY = lerp(-0.52, 0.32, sideT) + (reducedMotion ? 0 : state.curPtrX * 0.05);
      const rotX = lerp(0.30, 0.12, openT) + lerp(0, -0.03, sideT) + (reducedMotion ? 0 : -state.curPtrY * 0.03);
      const rotZ = lerp(0.05, 0, enterT);
      laptopGroup.rotation.set(rotX, rotY, rotZ);

      laptopShadow.material.opacity = lerp(0, 0.45, enterT) * (1 - exitT);

      if (!showHero || hp > 0.85) {
        const sAng = lerp(-0.4, 2.35, p);
        orbitSphere.position.set(
          curX + Math.cos(sAng) * (mobile ? 1.2 : 2.1),
          curY + 1.05 + Math.sin(sAng) * 0.72,
          curZ + Math.sin(sAng * 1.1) * 0.65
        );
        orbitSphere.scale.setScalar(mobile ? 0.72 : 0.9);
        orbitSphere.visible = p > 0.02 && exitT < 0.92;
      }

      window.__7pLaptopOpen = Number(openT.toFixed(3));
      camZ = mobile ? 9.1 : lerp(7.0, 6.7, sideT);
    }

    // ---- SCENE 3: WAZAKKIR 3D SMARTPHONE ----
    phoneGroup.visible = showWaz;
    if (showWaz) {
      const p = clamp(wp, 0, 1);
      const enterT = easeOutCubic(clamp(p / 0.24));
      const settleT = smoothstep(clamp((p - 0.18) / 0.30));
      const screenSwapT = smoothstep(clamp((p - 0.48) / 0.24));
      const exitT = smoothstep(clamp((p - 0.84) / 0.16));

      emeraldLight.intensity = 1.9 * enterT * (1 - exitT);

      const targetX = mobile ? 0 : (isRtl ? -1.62 : 1.55);
      const targetY = mobile ? 1.58 : -0.05;
      const px = lerp(mobile ? 0 : 2.8, targetX, settleT) + lerp(0, isRtl ? -2.2 : 2.2, exitT);
      const py = lerp(-2.6, targetY, enterT) + lerp(0, 0.85, exitT);
      const pz = lerp(-1.8, 0.35, enterT) + lerp(0, -1.6, exitT);
      phoneGroup.position.set(px, py, pz);

      const phScale = (mobile ? 0.50 : 0.95) * lerp(0.84, 1.0, enterT);
      phoneGroup.scale.setScalar(phScale);

      // Sweeping arrival rotation -> clean readable frontal hero tilt
      const ry = lerp(isRtl ? 1.25 : -1.25, isRtl ? 0.28 : -0.28, settleT) + lerp(0, isRtl ? -0.4 : 0.4, exitT) + (reducedMotion ? 0 : state.curPtrX * 0.08);
      const rx = lerp(0.35, -0.06, settleT) + (reducedMotion ? 0 : -state.curPtrY * 0.05);
      const rz = lerp(-0.18, 0.02, settleT);
      phoneGroup.rotation.set(rx, ry, rz);

      // Genuine Wazakkir screen transition: Home Dashboard → Holy Quran Mushaf!
      wazHomeMat.opacity = 1 - screenSwapT;
      wazQuranMat.opacity = screenSwapT;

      // Rotating orbital ring halo
      phOrbitRing.rotation.z = 0.2 + p * 2.2;
      phOrbitRing.material.opacity = 0.42 * enterT * (1 - exitT);
      phoneShadow.material.opacity = 0.36 * enterT * (1 - exitT);

      // Champagne sphere orbits gracefully around the smartphone
      const oAng = p * Math.PI * 2.8 - 0.6;
      const or = mobile ? 1.28 : 1.92;
      orbitSphere.position.set(
        px + Math.cos(oAng) * or,
        py + Math.sin(oAng) * 0.72,
        pz + Math.sin(oAng) * 0.85
      );
      orbitSphere.scale.setScalar(mobile ? 0.78 : 0.92);
      orbitSphere.visible = enterT > 0.08 && exitT < 0.95;

      camZ = mobile ? 9.1 : lerp(7.0, 6.4, settleT);
      window.__7pPhoneSwap = Number(screenSwapT.toFixed(3));
    }

    camera.position.set(camX, camY, camZ);
    camera.lookAt(0, 0, 0);

    // Subtle idle ambient shimmer ONLY on Hero before scroll
    const idleHeroBreath = showHero && hp < 0.04 && !reducedMotion;
    if (idleHeroBreath) {
      heroOrbitRing.rotation.z += Math.sin(t * 0.5) * 0.0005;
    }

    renderer.render(scene, camera);
    state.dirty = ptrMoving || idleHeroBreath;
    lastRenderTime = nowMs;
  }

  function tick(nowMs) {
    rafId = null;
    if (state.disposed) return;
    if (state.dirty || nowMs - lastRenderTime > 120) {
      updateScene(nowMs);
    }
    if (state.dirty) {
      rafId = requestAnimationFrame(tick);
    }
  }

  // Handle pointer movement gently on desktop fine-pointer devices
  const onPointerMove = (e) => {
    if (reducedMotion || isSmallScreen()) return;
    state.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    state.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    markDirty();
  };

  const onContextLost = (e) => {
    e.preventDefault();
    document.documentElement.classList.add('no-webgl');
  };

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  canvas.addEventListener('webglcontextlost', onContextLost, false);

  resize();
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
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      envMap?.dispose?.();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            if (m.emissiveMap) m.emissiveMap.dispose();
            m.dispose();
          });
        }
      });
      renderer.dispose();
    }
  };
}
