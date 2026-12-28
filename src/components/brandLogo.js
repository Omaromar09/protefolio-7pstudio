// ==========================================================================
// 7P STUDIO — OFFICIAL CALLIGRAPHIC & ORBITAL BRAND MARK
// Extracted faithfully from official brand artwork (شعار_7P_Studio__أناقة_الخط_والمدار.png)
// Normalized dot coordinates: cx=0.9153, cy=0.6410, r=0.0392, ringR=0.4415
// ==========================================================================

export const BRAND_ORBIT_META = {
  dotX: 0.9153,
  dotY: 0.641,
  dotR: 0.0392,
  ringR: 0.4415,
  dotAngleDeg: 18.83
};

export function getBrandMarkSVG({ className = '', alt = '7P Studio', variant = 'auto' } = {}) {
  if (variant === 'dark') {
    return `<span class="cine-brand-mark ${className}"><img src="/brand/emblem-full-dark.png?v=6" alt="${alt}" decoding="async" /></span>`;
  }
  if (variant === 'light') {
    return `<span class="cine-brand-mark ${className}"><img src="/brand/emblem-full-light.png?v=6" alt="${alt}" decoding="async" /></span>`;
  }
  return `
    <span class="cine-brand-mark ${className}" aria-hidden="${alt ? 'false' : 'true'}">
      <img src="/brand/emblem-full-dark.png?v=6" alt="${alt}" class="cine-mark-for-dark" decoding="async" />
      <img src="/brand/emblem-full-light.png?v=6" alt="${alt}" class="cine-mark-for-light" decoding="async" />
    </span>
  `.trim();
}

export function getBrandMonogramNoDot({ className = '', alt = '7P Studio' } = {}) {
  return `
    <span class="cine-brand-mark cine-brand-monogram ${className}">
      <img src="/brand/monogram-orbit-ivory.png?v=6" alt="${alt}" class="cine-mark-for-dark" decoding="async" />
      <img src="/brand/monogram-orbit-black.png?v=6" alt="${alt}" class="cine-mark-for-light" decoding="async" />
    </span>
  `.trim();
}
