// ==========================================================================
// 7P STUDIO — MONOCHROME BRAND EMBLEM (SVG)
// Faithful geometric abstraction of the original folded-7 / ribbon circle mark
// Supports: currentColor (monochrome), beige-on-black, black-on-beige
// ==========================================================================

export function getBrandMarkSVG({ className = '', strokeWidth = 1.6 } = {}) {
  return `
    <svg class="${className}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="46" stroke="currentColor" stroke-width="${strokeWidth}" stroke-opacity="0.88" />
      <path d="M31 24H65L74 37L48 53L32 45L51 35H36L31 24Z" fill="currentColor" />
      <path d="M68 44L78 51L56 79L47 71L49 62L33 54L41 44L68 44Z" fill="currentColor" fill-opacity="0.82" />
    </svg>
  `.trim();
}
