// ==========================================================================
// 7P STUDIO — OFFICIAL CALLIGRAPHIC & ORBITAL BRAND MARK
// Uses the official uploaded 7P Studio logo variants with automatic
// dark/light theme polarity switching via CSS classes.
// ==========================================================================

export function getBrandMarkSVG({ className = '', alt = '7P Studio' } = {}) {
  return `
    <span class="cx-brand-mark ${className}" aria-hidden="${alt ? 'false' : 'true'}">
      <img src="/brand-mark-dark.png?v=5" alt="${alt}" class="cx-mark-for-dark" decoding="async" />
      <img src="/brand-mark-light.png?v=5" alt="${alt}" class="cx-mark-for-light" decoding="async" />
    </span>
  `.trim();
}
