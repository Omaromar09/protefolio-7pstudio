# DEVELOPMENT_LOG — 7P Studio 2.0 Complete Redesign

**Date:** 2026-12-28  
**Branch / Backup Checkpoint:** Original baseline preserved at Git tag `v1-baseline` and branch `backup/v1-baseline` (commit `437553f`).  
**Deployment Status:** Local production build verified (`dist/`). **Not pushed or deployed to production domain (`7pstudio.tech`) pending owner review.**

---

## 1. Phase 1 — Audit & Baseline Findings

- **Tech Stack:** Vite `8.3.4`, Vanilla JavaScript (ESM), Vanilla CSS, GSAP `3.15.0` + `ScrollTrigger`, Lenis `1.3.27`, Three.js `0.186.1`, `canvas-confetti`, `@supabase/supabase-js`, `@vercel/analytics`.
- **Multi-entry Build:** `index.html` (public studio site) + `admin/index.html` (Control Center). `admin/`, `api/`, and `supabase/` were left intact.
- **Baseline Production Build:** `npm run build` passed in `1.27s` (`main` CSS `169.35 kB` / gzip `25.07 kB`, `main` JS `130.69 kB` / gzip `42.09 kB`).
- **Audit Discrepancies Flagged for Owner Review:**
  1. **Privacy Policy vs. Actual Contact Flow:** The old privacy modal claimed no database/server storage existed, while `src/main.js` and `api/contact.js` actually post leads to `/api/contact`, Supabase REST (`leads` table), and `localStorage('7p_studio_leads_list')`. The Privacy Policy modal copy was updated to accurately reflect what the application actually does.
  2. **URL Drift (`admin/` vs. `src/data/projects.js`) — Resolved:**
     - `flowers` unified to `https://flowers-pi-two.vercel.app/` in `admin/src/services/projectsService.js`.
     - `festival` unified to `https://festival-fivestar.vercel.app/` in `admin/src/services/projectsService.js`.
     - `src/utils/realTracker.js` continues to track both active and legacy variants.
  3. **Demo Labeling:** `xops-preview.jpg` explicitly shows `ديمو تجريبي · DEMO` in its own header, so XO PS is labeled clearly as a Live Interactive Demo rather than claiming an unverified client launch. Rawnaq, ÉLARA, and Jardin Vivant are similarly presented honestly as interactive live showcases.
  4. **Testimonials vs. TikTok Comments:** Removed fabricated 5-star ratings from TikTok follower comments and separated verified client quotes from community feedback.

---

## 2. Phase 2 — New Visual Identity (Black × Beige × Soft Ivory)

Removed the previous orange/amber/liquid-glass identity completely and built a modular editorial design system:

- **Deep Black:** `#0C0C0C`
- **Charcoal Black:** `#222222` (elevated surface `#161616` / `#141414`)
- **Warm Sand:** `#C8BBA7`
- **Soft Ivory:** `#F2EDE4` (warm cream `#E8E1D5`)
- **Muted Gray:** `#92908A` (dark ivory variant `#5C5A55` for strong WCAG AA contrast)
- **Typography:**
  - Arabic Display: `Alexandria` (self-hosted WOFF2)
  - Arabic Body: `IBM Plex Sans Arabic` (self-hosted WOFF2)
  - English Display: `Space Grotesk` (with `Unbounded` local fallback)
  - English Body: `Manrope` (with local fallback)
  - Indices / Technical Meta: `JetBrains Mono` (self-hosted WOFF2)
- **Dynamic Contrast Rhythm:** Alternates Deep Black, Soft Ivory, Charcoal, and Warm Sand across sections in **both** Dark Theme (default) and Light Theme (inverted polarity), with adaptive header tone matching (`dark` / `light` / `sand`).
- **Logo Re-presentation:** Clean monochrome SVG vector abstraction of the original folded-ribbon circle emblem (`src/components/brandLogo.js`) adaptable via `currentColor`.

---

## 3. Phases 3–7 — Rebuilt Sections & Modules

| Module / File | Summary of Change |
| --- | --- |
| `src/styles/tokens.css` | Black × Beige × Soft Ivory tokens, Dark/Light dynamic band polarity, surface contexts (`black`, `charcoal`, `ivory`, `sand`, `wazakkir`). |
| `src/styles/base.css` | Reset, RTL/LTR typography rules, focus-visible rings, reduced-motion safeguards, `scroll-margin-top`, RTL bidi isolation for ratios/handles. |
| `src/styles/components.css` | Adaptive fixed header (`body.menu-is-open` stacking above menu), full-screen editorial menu, sharp buttons, hollow-ring custom cursor, Case Study drawer, Privacy modal, minimal floating dock, toasts. |
| `src/styles/sections.css` | Cinematic intro, full-screen hero + 3D canvas stage, About split, alternating editorial project spreads + sticky filter bar, Services index + sticky preview plate, 6-stage Process rail, Partners monoliths, Testimonials carousel, TikTok Social Feedback grid, 4-step Estimator workbench, Contact section, architectural footer with giant `7P STUDIO` wordmark. |
| `src/styles/responsive.css` | Responsive refinements across `360px` to `1920px`, hiding custom cursor on touch/narrow viewports, toast offset above floating dock. |
| `src/style.css` | Replaced legacy CSS imports (`liquid-glass.css`, `revamp.css`, old `variables.css`) with the new modular sheets. |
| `src/components/brandLogo.js` | Monochrome SVG brand mark faithful to original `logo-7p.png`. |
| `src/3d/heroSculpture.js` | Brand-driven Three.js folded-ribbon architectural sculpture with pointer/scroll inertia, dark/light material switching, off-screen `IntersectionObserver` pausing, dynamic `import('three')` code split (never loaded on mobile/reduced-motion). |
| `src/intro/cinematicIntro.js` | Skippable editorial brand intro (logo mark -> masked wordmark -> subtle project silhouette flashes -> Warm Sand curtain wipe), plays once per session (`7p_intro_seen_v2`), respects `prefers-reduced-motion`, includes Replay Intro trigger in footer. |
| `src/data/projects.js` | All 9 original projects preserved verbatim with layout metadata, secondary media, honest demo/charity labels, and factual Case Study copy. |
| `src/data/studioData.js` | Factual Services (6 items), 6-stage Process (`Discovery` -> `Support`), and Partners (`Omar Mohamed` with `https://engomar.tech/`, `Mostafa Gad` without invented links/bios). |
| `src/motion/projectShowcase.js` | Alternating full-width project spreads, Wazakkir serene Sadaqah Jariyah spread, sticky category filter bar + index jump, accessible Case Study overlay drawer. |
| `src/components/studioSections.js` | Interactive Services accordion + sticky preview plate, 6-stage Process, and typographic Partner monoliths. |
| `src/motion/estimator.js` | 4-step interactive configurator preserving all 5 project types, 6 features, 2 paces, session quote ID (`#7P-Qxxxx`), dynamic suggested stack, honest no-fake-price disclosure, WhatsApp message builder, clipboard copy, `.txt` download, and admin lead sync. |
| `src/utils/testimonials.js` | Separated Verified Client Reviews (editorial quote carousel with live project links) and TikTok Community Comments (clean grid with zero fake stars). |
| `src/motion/scroll.js` | Lenis smooth scroll (desktop only), ScrollTrigger sync, scroll progress hairline, adaptive header tone detection, scrollspy. |
| `src/motion/cursor.js` | Fine-pointer desktop cursor with contextual `OPEN` / `التفاصيل` pill and subtle magnetic button pull. |
| `src/motion/animations.js` | Safe `clearProps` reveals, scroll-linked plate scale, 6-stage process rail fill, ScrollTrigger refresh on language change. |
| `src/utils/i18n.js` | Complete rewritten natural AR/EN localization without cliché slogans or unverified guarantees; accurate Privacy Policy disclosures. |
| `src/utils/theme.js` / `toast.js` / `confetti.js` | Updated to Black × Warm Sand × Soft Ivory tokens and `prefers-reduced-motion`. |
| `src/utils/realTracker.js` | Preserved analytics; updated matchers for both `flowers-pi-two` / `demo-flowershop` and `festival-fivestar` / `festival-pastry`. |
| `index.html` / `src/main.js` / `public/sitemap.xml` | Complete semantic rebuild preserving `/api/contact`, Supabase REST insert, `localStorage('7p_studio_leads_list')`, `BroadcastChannel('7p_studio_sync_channel')`, `7p-notification`, copy buttons, and valid JSON-LD with both founders. |

**New npm dependencies added:** None. Reused existing `gsap`, `lenis`, `three`, `canvas-confetti`, `@supabase/supabase-js`, and `@vercel/analytics`.

---

## 4. Phase 8 — QA, Visual Fixes & Build Verification

### Automated Headless Chrome Audit (`puppeteer-core` + `/usr/bin/google-chrome`)
- **Pass 1 caught:**
  - `.editorial-menu` (`z-index: 950`) covered `#site-header` (`z-index: 900`), hiding the menu close button. **Fixed:** raised `#site-header` via `body.menu-is-open` (`z-index: 960`).
  - Hero 3D sculpture slightly brushed the left edge of the Arabic hero headline. **Fixed:** moved camera back (`z = 12.2`), shifted sculpture (`±3.2`), reduced scale (`0.58`–`0.84`).
  - Giant footer wordmark `7P STUDIO` clipped the left edge of `7` at 1440px. **Fixed:** adjusted `font-size: clamp(2.6rem, 11.4vw, 11.6rem)`.
  - Solid `44px` hover cursor disc obscured icons. **Fixed:** switched to hollow `38px` ring and hid contextual `OPEN` label when overlays/modals are open.
  - RTL bidi flipped `@7p__studio`, `01 / 09`, and `3–5 d`. **Fixed:** applied `direction: ltr; unicode-bidi: isolate;`.
  - Anchored jumps placed top metadata rows behind sticky header/filter bar. **Fixed:** added `scroll-margin-top`.
- **Pass 2 verified:**
  - `pageErrors`: `0`
  - `brokenImages`: `0` / `30` loaded
  - `failedRequests`: only `404 http://127.0.0.1:4173/api/track` (expected under static `vite preview`; endpoint exists in `api/track.js` and `vite dev` middleware)
  - Horizontal overflow across `360`, `390`, `430`, `768`, `1024`, `1440`, `1920`: **`0px` on all 7 viewports**
  - Intro show + Skip button: **Pass**
  - Project filters (`3d` = `3`, `all` = `9`): **Pass**
  - Case Study drawer: **Pass**
  - 4-step Estimator + Quote ID + WhatsApp URL (`wa.me/201515047449`): **Pass**
  - Contact inline validation (no test spam sent to backend): **Pass**
  - Privacy Policy Modal: **Pass**
  - Editorial Menu open & close via `#menu-toggle`: **Pass**
  - Language (`ar` ↔ `en`, `rtl` ↔ `ltr`) & Theme (`dark` ↔ `light`): **Pass**
  - Admin entry `/admin/`: **Pass (`7P STUDIO — Control Center`)**
- **Final Micro-Polish:**
  - Right-sized `html[lang="en"] .hero-headline` (`clamp(2.25rem, 1.35rem + 3.25vw, 4.25rem)`) so EN hero fits above the fold cleanly on `1440×900`.
  - Converted `.spread-index-num` to `display: inline-flex; direction: ltr;` so `01 / 09` renders strictly left-to-right on mobile and desktop.
  - Hidden `.custom-cursor-ring` below `1024px` as well as on coarse pointers, and lifted mobile toasts above the floating dock.

### Bundle Size Comparison (Before vs. After)
| Asset | Baseline (`v1-baseline`) | Redesign (`2.0`) |
| --- | --- | --- |
| `main.css` | `169.35 kB` (`25.07 kB` gzip) | `~81 kB` (`~13.4 kB` gzip) |
| `main.js` | `130.69 kB` (`42.09 kB` gzip) | `~132 kB` (`~43.4 kB` gzip) |
| `three-vendor.js` | bundled/unused | `736.47 kB` (`186.65 kB` gzip) — **lazy async chunk, desktop-only** |
| `admin/` | `199.58 kB` JS / `35.38 kB` CSS | unchanged |

*(Note: Lighthouse CLI score was not run in this environment; no fabricated Lighthouse numbers are reported.)*
