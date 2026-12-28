// ==========================================================================
// 7P STUDIO 2.0 — BRAND-DRIVEN HERO 3D SCULPTURE (THREE.JS)
// Abstract folded-ribbon architectural geometry inspired by the 7P mark.
// Matte obsidian charcoal & brushed warm sand planes catching gallery light.
// Auto-pauses off-screen; gracefully skipped on reduced-motion / low-power.
// ==========================================================================

export async function initHeroSculpture() {
  const canvas = document.getElementById('hero-sculpture-canvas');
  const section = document.getElementById('hero');
  const fallback = document.querySelector('.hero-fallback-emblem');
  if (!canvas || !section) return null;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmallScreen = window.innerWidth < 768;

  // Keep lightweight static monochrome emblem on reduced motion or small mobile screens
  if (reducedMotion || isSmallScreen) {
    canvas.style.display = 'none';
    if (fallback) fallback.style.display = 'block';
    return null;
  }

  let THREE;
  try {
    THREE = await import('three');
  } catch (e) {
    canvas.style.display = 'none';
    if (fallback) fallback.style.display = 'block';
    return null;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'low-power'
    });
  } catch (e) {
    canvas.style.display = 'none';
    if (fallback) fallback.style.display = 'block';
    return null;
  }

  if (fallback) fallback.style.display = 'none';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 12.2);

  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  // Sculptural group positioned tastefully toward the end side (RTL/LTR aware)
  const sculpture = new THREE.Group();
  scene.add(sculpture);

  const updateHorizontalOffset = () => {
    const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
    sculpture.position.x = isRTL ? -3.2 : 3.2;
  };
  updateHorizontalOffset();

  // Build beveled folded-ribbon planes echoing the 7P mark geometry
  const makeSlab = (points, depth = 0.24, bevelSize = 0.04) => {
    const shape = new THREE.Shape();
    shape.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      shape.lineTo(points[i][0], points[i][1]);
    }
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize,
      bevelThickness: bevelSize
    });
  };

  // Top folded wing
  const upperGeo = makeSlab([
    [-1.45, 1.85],
    [1.05, 1.85],
    [1.72, 0.95],
    [-0.15, -0.18],
    [-1.32, 0.42],
    [0.08, 1.08],
    [-1.02, 1.08]
  ], 0.28, 0.05);
  upperGeo.center();

  // Lower folded wing
  const lowerGeo = makeSlab([
    [1.25, 0.45],
    [1.95, -0.08],
    [0.32, -2.02],
    [-0.35, -1.45],
    [-0.22, -0.78],
    [-1.35, -0.22],
    [-0.78, 0.48]
  ], 0.26, 0.05);
  lowerGeo.center();

  // Precision hairline architectural ring encircling the ribbon mark
  const ringGeo = new THREE.TorusGeometry(2.82, 0.022, 16, 128);
  const innerArcGeo = new THREE.TorusGeometry(2.42, 0.012, 12, 96, Math.PI * 1.15);

  const sandMat = new THREE.MeshStandardMaterial({
    color: 0xc8bba7,
    roughness: 0.34,
    metalness: 0.58
  });

  const charcoalMat = new THREE.MeshStandardMaterial({
    color: 0x222222,
    roughness: 0.48,
    metalness: 0.42
  });

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xc8bba7,
    roughness: 0.28,
    metalness: 0.65,
    transparent: true,
    opacity: 0.65
  });

  const upperMesh = new THREE.Mesh(upperGeo, sandMat);
  upperMesh.position.set(-0.08, 0.72, 0.2);
  upperMesh.rotation.set(0.08, -0.12, 0);

  const lowerMesh = new THREE.Mesh(lowerGeo, charcoalMat);
  lowerMesh.position.set(0.18, -0.72, -0.15);
  lowerMesh.rotation.set(-0.06, 0.14, 0);

  const outerRing = new THREE.Mesh(ringGeo, ringMat);
  const innerArc = new THREE.Mesh(innerArcGeo, ringMat);
  innerArc.rotation.z = 0.8;

  sculpture.add(upperMesh, lowerMesh, outerRing, innerArc);

  // Gallery directional lighting (no neon colors!)
  const ambientLight = new THREE.AmbientLight(0xf2ede4, 0.55);
  const keyLight = new THREE.DirectionalLight(0xf2ede4, 2.1);
  keyLight.position.set(5, 6, 7);
  const rimLight = new THREE.DirectionalLight(0xc8bba7, 1.35);
  rimLight.position.set(-6, -3, 4);
  const fillLight = new THREE.PointLight(0xf2ede4, 0.9, 24);
  fillLight.position.set(0, -4, 6);

  scene.add(ambientLight, keyLight, rimLight, fillLight);

  const applyThemeMaterials = (theme) => {
    if (theme === 'light') {
      sandMat.color.setHex(0x1f1e1c);
      sandMat.roughness = 0.42;
      sandMat.metalness = 0.48;
      charcoalMat.color.setHex(0xc8bba7);
      charcoalMat.roughness = 0.36;
      charcoalMat.metalness = 0.4;
      ringMat.color.setHex(0x0c0c0c);
      ringMat.opacity = 0.28;
    } else {
      sandMat.color.setHex(0xc8bba7);
      sandMat.roughness = 0.34;
      sandMat.metalness = 0.58;
      charcoalMat.color.setHex(0x262523);
      charcoalMat.roughness = 0.48;
      charcoalMat.metalness = 0.42;
      ringMat.color.setHex(0xc8bba7);
      ringMat.opacity = 0.55;
    }
  };

  applyThemeMaterials(document.documentElement.getAttribute('data-theme') || 'dark');

  const onThemeChange = (e) => applyThemeMaterials(e.detail.theme);
  const onLangChange = () => updateHorizontalOffset();
  window.addEventListener('themechange', onThemeChange);
  window.addEventListener('languagechange', onLangChange);

  const resize = () => {
    const w = section.clientWidth || window.innerWidth;
    const h = section.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    const scaleFactor = Math.min(0.84, Math.max(0.58, w / 1680));
    sculpture.scale.setScalar(scaleFactor);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Pointer & scroll subtle inertia
  let targetX = 0;
  let targetY = 0;
  let scrollProgress = 0;

  window.addEventListener('pointermove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const rect = section.getBoundingClientRect();
    scrollProgress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
  }, { passive: true });

  // Pause rendering when hero is scrolled out of view
  let isVisible = true;
  const observer = new IntersectionObserver((entries) => {
    isVisible = entries[0]?.isIntersecting ?? true;
    if (isVisible && !rafId) loop(performance.now());
  }, { threshold: 0.05 });
  observer.observe(section);

  let rafId = null;
  let currentRotX = 0;
  let currentRotY = 0;

  const loop = (now) => {
    if (!isVisible) {
      rafId = null;
      return;
    }

    const t = now * 0.0004;
    currentRotY += (targetX * 0.34 - currentRotY) * 0.05;
    currentRotX += (targetY * 0.22 - currentRotX) * 0.05;

    sculpture.rotation.y = currentRotY + Math.sin(t * 0.8) * 0.14;
    sculpture.rotation.x = currentRotX + scrollProgress * 0.55;
    sculpture.position.y = Math.sin(t * 1.1) * 0.14 - scrollProgress * 0.8;

    outerRing.rotation.z = t * 0.22;
    innerArc.rotation.z = 0.8 - t * 0.36;

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(loop);
  };

  rafId = requestAnimationFrame(loop);

  return {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('themechange', onThemeChange);
      window.removeEventListener('languagechange', onLangChange);
      renderer.dispose();
    }
  };
}
