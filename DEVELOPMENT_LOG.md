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


---

## 7. Critical Design Recovery (`redesign/recovery-concept` — Approved Full Build)

Following the visual review of the initial v2.0 layout, a complete visual and experiential recovery was executed on the isolated branch `redesign/recovery-concept` while preserving **100% of business data, integrations, `/admin/`, and backups** (`v1-baseline` / `backup/v1-baseline` at `437553f`, `main` at `79eca6f`).

### Creative Direction & Key Recovery Changes
- **Agency Benchmarking:** Studied **Dogstudio**, **Obys**, **Studio Freight**, **++hellohello**, and **Blackbook** — shifting from a flat document layout to an image-led, kinetic, compact Black (`#0C0C0C`) × Charcoal (`#222222`) × Warm Sand (`#C8BBA7`) × Soft Ivory (`#F2EDE4`) experience.
- **Refined Typography:** Switched Arabic display headlines from heavy `Alexandria 700` to balanced `IBM Plex Sans Arabic 500–600`, paired with `Space Grotesk` / `Manrope` for Latin and `JetBrains Mono` for indices/technical metadata.
- **Continuous Intro → Hero:** Skippable ~2.0s session-based brand sequence (`src/recovery/conceptIntro.js`) assembling the folded-ribbon mark, `7P STUDIO` wordmark, and 4 real project plates straight into the layered Hero centerpiece (`src/recovery/conceptHero.js`) with pointer parallax and scroll-linked depth.
- **Floating Capsule Navigation:** Translucent pill header with scrolled top fade scrim, active section indicator via `IntersectionObserver`, `AR | EN` switcher, Dark/Light toggle, primary CTA, and fullscreen mobile menu drawer.
- **Full 9-Project Pinned Showcase (`src/recovery/conceptShowcase.js`):** Viewport-pinned `clip-path` mask deck on desktop (snappy dynamic track height recalculated per filter), clean non-overlapping filter bar (`All 9`, `Web & Stores`, `3D`, `Android App`, `Demo`), instant 9-item thumbnail jump bar (horizontal scroll on mobile), swipe support, unobstructed project screenshots, serene dual-phone framing for **Wazakkir** (kept explicitly free / Sadaqah Jariyah with no commercial pitch), honest demo badge for **XO PS**, and complete Case Study drawer preserving secondary screenshots (`aya.jpg`, `festival.jpg`, `elveranda.jpg`, `flowers-mobile.jpg`).
- **Complete Remaining Sections (`src/recovery/recoverySections.js`):**
  - Concise Studio Introduction split with dual parallax project plates (`Aya` + `Jardin Vivant` mobile).
  - Interactive two-part Services showcase (`SERVICES_DATA`, 6 services including Android Apps) with sticky live preview on desktop and accessible accordion on mobile.
  - Compact Warm Sand 6-stage interactive Process (`Discovery` → `Support`) with progress rail and stage visuals.
  - Refined typographic Partners plates preserving **Omar Mohamed — عمر محمد** (`https://engomar.tech/`) and **Mostafa Gad — مصطفى جاد** (no fabricated URL, portrait, or bio).
  - Single-featured Client Testimonials carousel (`VERIFIED_CLIENT_REVIEWS`) strictly separated from the compact 8-comment TikTok community strip (`TIKTOK_SOCIAL_FEEDBACK`) — **zero fake stars**.
  - Refined 4-step Project Estimator (`src/motion/estimator.js`) with live quote ID, dynamic summary, suggested stack, WhatsApp message builder, Copy, `.txt` export, and **zero fake pricing**.
  - Closing Contact experience preserving 3-field validation, `/api/contact`, Supabase REST (`leads`), `localStorage('7p_studio_leads_list')`, `BroadcastChannel('7p_studio_sync_channel')`, copy buttons, and Privacy Policy modal.
  - Architectural Footer with monumental `7P STUDIO` wordmark, Replay Intro, Back to Top, Privacy Policy, and partner links.
- **Floating Dock:** Fades in cleanly only after scrolling past the Hero fold so first-impression scroll hints remain unobstructed; mobile footer adds bottom clearance.

### Visual QA Fixes Applied & Verified
1. Fixed `.cx-band-contrast` missing `--c-bg`, `--c-bg-soft`, `--c-pill-bg`, `--c-pill-border` overrides that caused dark-on-dark active testimonial tabs and arrow buttons.
2. Removed corner overlay badges covering real screenshots (`ÉLARA` navbar / `Wazakkir` frame).
3. Fixed mobile CSS Grid `1fr` blowout on `.cx-work-stage` (`minmax(0, 1fr)` + `min-width: 0`) caused by the nowrap 9-thumbnail strip, restoring both Wazakkir phones side-by-side and crisp `350px` canvas width on `390px` viewports.
4. Verified LTR bidi visual X ordering on numeric counters (`01 / 09`: `x01=710.1`, `x09=751.5`).
5. Verified floating dock clears hero scroll hint and mobile footer cleanly.

### Production Build & Full Regression QA
- **Build:** `npm run build` passed in **1.08s** (`dist/index.html` `51.37 kB` / `10.96 kB` gzip, `main.css` `67.57 kB` / `11.06 kB` gzip, `main.js` `145.73 kB` / `47.12 kB` gzip, `gsap-vendor.js` `112.82 kB` / `44.35 kB` gzip, `/admin/` built cleanly).
- **Headless Chrome Suite (`qa_full_recovery.mjs`):** **17/17 checks PASSED**, **0 JS/console errors**, **0 broken images**, **0px horizontal overflow** across `360`, `390`, `430`, `768`, `1024`, `1440`, and `1920px`.
- **Canonical URLs:** All 9 original project URLs verified in production JS bundle (`wazakkir`, `aya`, `rawnaq`, `elara`, `flowers-pi-two.vercel.app`, `festival-fivestar.vercel.app`, `kayan`, `elvaranda`, `demoplaystaion`).
- **Backups:** `v1-baseline` / `backup/v1-baseline` (`437553f`) and `main` (`79eca6f` / `7pstudio.tech`) preserved untouched.


---

## 8. Liquid Glass (iOS 26), Sticky Stacked Deck & Official Brand Logo Rollout

- **Official Brand Logo Everywhere:** Processed the owner's uploaded official calligraphic & orbital logo (`شعار_7P_Studio__أناقة_الخط_والمدار.png`) into transparent anti-aliased dark/light variants (`public/brand-mark-dark.png`, `public/brand-mark-light.png`, `public/brand-logo-full-dark.png`, `public/brand-logo-full-light.png`) preserving the signature `#D2B183` champagne orbital dot. Updated `logo-7p.png`, `src/assets/logo-7p.png`, all favicons (`16–512`, `.ico`, `.svg`), `apple-touch-icon.png`, `og-image.jpg`, `admin/index.html`, and `src/components/brandLogo.js` (`?v=5`).
- **engomar.tech Sticky Stacked Projects Deck:** Rebuilt `src/recovery/conceptShowcase.js` into a vertical sticky stacked-card deck across all 9 canonical projects with alternating 2-column spreads (`is-reversed`), clamped top rim fan offsets, GSAP `ScrollTrigger` scale/opacity recession, pointer-tracked per-project spotlight (`--mx`, `--my`), magnetic pill CTAs, non-overlapping category filters, Wazakkir serene dual-phone framing, and full Case Study drawer.
- **iOS 26 Liquid Glass Material System:** Added ambient drifting Black × Warm Sand depth orbs, specular top-left bevel rims, `backdrop-filter: blur(26px) saturate(185%)`, translucent pills/nav/dock/inputs/drawers/modals, and pointer-tracked sheen across partner cards, social notes, services preview, and contact form — using solid smoked obsidian / frosted alabaster bases inside stacked cards so preceding cards never bleed through front typography.
- **Removed Sections:** Removed `#cx-process` (6 stages) and `#cx-estimator` (project estimator) per owner request; updated all nav links and CTAs directly to `#cx-contact`.
- **Elevated Opening Intro:** Orbital halo framing the new official calligraphic `7P` logo mark, blur-to-sharp reveal, `DESIGN · DEVELOPMENT · DIGITAL EXPERIENCES` subtitle, and real project plate sweep.
- **Verification:** `npm run build` passed in **1.03s** (`index.html` `35.23 kB` / `8.17 kB` gzip, `main.css` `61.86 kB` / `10.64 kB` gzip, `main.js` `126.84 kB` / `41.23 kB` gzip). Chrome QA: **8/8 PASS**, **0 errors**, **0 broken images**, **0px overflow across `360–1920px`**, `/admin/` OK, all 9 canonical URLs present.

---

## 7P Studio — Continuous Cinematic Scroll-Driven Rebuild (`feature/7p-cinematic-scroll`)

- **Branch:** `feature/7p-cinematic-scroll` (isolated from `main` `1148aa1` — NOT merged or deployed to production).
- **Shared WebGL Engine (`src/cinematic/webglStage.js`):**
  - Single Three.js `WebGLRenderer` with procedural studio softbox PMREM reflections, ACES Filmic tone mapping, adaptive DPR, idle-skip loop, `webglcontextlost` fallback, and clean resource disposal.
  - **Scene 1 (Hero):** Official calligraphic `7P` monogram separated cleanly from `شعار_7P_Studio__أناقة_الخط_والمدار.png` (dot-free alpha layer + real 3D metallic Torus orbit + independent physically shaded champagne sphere `#D9BC90`). Scroll accelerates sphere, pushes camera forward, expands Warm Ivory iris (`toneMapped: false`).
  - **Scene 2 (ÉLARA 3D Laptop):** Procedural Space Titanium aluminum laptop (extruded rounded base, procedural chiclet keyboard + trackpad canvas texture, rear hinge barrel, thin screen bezels, webcam notch, crisp 16:10 `elara-preview.jpg` display). True hinge rotation scrubbed deterministically `0% → 100%` (`0.00 / 0.156 / 0.50 / 0.844 / 1.00`, reverse back to `25%` = `0.156`).
  - **Scene 3 (Wazakkir 3D Smartphone):** Rounded anodized titanium smartphone with champagne side buttons, Dynamic Island pill, emerald ambient rim, halo orbit ring, and genuine `wazakkir-home.png` → `wazakkir-quran.png` crossfade scrubbed to scroll. Charity APK link preserved verbatim.
- **Scene 4 (`src/cinematic/gallery.js`):** Pinned vertical-to-horizontal 3D perspective carousel housing all 9 canonical projects (`PROJECTS_DATA`), synced filters, thumbnail rail, champagne rail sphere, prev/next buttons, keyboard arrows, touch swipe, and Case Study drawer restoring exact scroll position (`8820 → 8820`).
- **Scenes 5–8 (`src/cinematic/sections.js`, `src/cinematic/main.js`):**
  - 6 bespoke service visual schematics (no identical cards) paired with real reference project imagery.
  - Re-integrated 6-stage Process timeline (`PROCESS_STAGES`) with scroll-linked progression orb.
  - Equal-height (`405px / 405px`) Omar Mohamed (`https://engomar.tech/`) & Mostafa Gad partner split with central curved orbital axis & traveling champagne sphere.
  - Strictly separated Verified Client Reviews (3) vs. TikTok Community Comments (8, `@7p.studio6`, cleaned `200×200` avatars `?v=2`).
  - Re-integrated full 4-step Project Estimator (`src/motion/estimator.js`) — zero automated fake pricing, quote ID, timeline, suggested stack, WhatsApp builder, copy, and `.txt` export.
  - Final Orbit return + 3-field Contact Form preserving `/api/contact`, Supabase REST, `localStorage`, `BroadcastChannel`, privacy modal, and real analytics tracker.
- **QA & Visual Passes Verified:**
  - `vite build`: **1.48s** (`main.js` 53.56 kB gzip, `main.css` 10.66 kB gzip, `three-vendor` 144.47 kB gzip).
  - Real Chrome SwiftShader QA across 10 widths (`320`–`1920px`): **0 horizontal overflows**, **0 broken images (36/36)**, **7.3 MB JS heap**, `/admin/` HTTP `200`, `prefers-reduced-motion` verified (`elaraOp: 1`).
  - Recorded H.264 walkthrough videos: `desktop_walkthrough.mp4` (`1280×720`, 90 frames, 1767 KB) & `mobile_walkthrough.mp4` (`390×844`, 64 frames, 758 KB).
  - Passes 1–3 caught & fixed: z-index occlusion behind opaque section backgrounds, `ScrollTrigger` premature Gallery pin order (resolved via `initScrollScenes()` first + `ScrollTrigger.sort()` + `refreshPriority: -1`), mobile header polarity contrast, equal partner card heights, numeric counter LTR isolation, `@7p.studio6` bidi formatting, and mobile Wazakkir phone overlap.
- **Honest Notes:**
  - The 24s concept video and HTML prototype mentioned in the prompt were not present in `/home/antigravity/upload/`; the build follows Section 06 storyboard and the official uploaded calligraphic logo.
  - `/api/track` returns 404 inside static `vite preview` (live serverless route on Vercel).

---

## 9. Cinematic Experience — Final Quality Overhaul (`refinement/cinematic-premium-final`)

- **Branch:** `refinement/cinematic-premium-final` (isolated from `main` `e537a27` — **NOT merged or deployed to production `7pstudio.tech`**).
- **Live Site Root-Cause Investigation (`https://7pstudio.tech/`):**
  1. Confirmed live production ran real WebGL (`canvas 1440×900`, `no-webgl: false`), **but** external Google Fonts stylesheet triggered a CORS block under restricted environments — fixed by switching completely to self-hosted WOFF2 fonts in `public/fonts/` (`IBM Plex Sans Arabic`, `Unbounded`, `JetBrains Mono`, `Alexandria`).
  2. Discovered `public/projects/wazakkir-home.png` was a tilted marketing mockup with glowing bezel and stars (root cause of phone-inside-phone!), and `public/projects/wazakkir-quran.png` had uniform dark emerald side margins.
  3. Extracted genuine raw edge-to-edge UI screenshots into `public/projects/raw/`:
     - `wazakkir-home-raw.png` (`560×1080`, homography-dewarped via PIL `Image.PERSPECTIVE`, zero bezel/stars/fake pixels).
     - `wazakkir-quran-raw.png` (`406×883`, aspect `0.460 ≈ 19.5:9`, cropped dark emerald margins).
- **Visual & 3D Overhaul (`src/cinematic/webglStage.js`, `main.js`, `gallery.js`, `sections.js`, `cinematic.css`, `index.html`):**
  - **Scene 1 (Hero):** 14-slice extruded sculptural official `7P` monogram (`depthWrite: true` on rest so the champagne sphere genuinely occludes behind & shines in front; smooth opacity fade during `hp: 0.44→0.74` as the radial **Warm Ivory iris wipe** `#cine-ivory-wipe` opens straight into Scene 2). Tight centered `Unbounded` `7P Studio` lockup.
  - **Scene 2 (ÉLARA Commercial 3D Laptop):** Brushed satin silver/champagne aluminum texture + brighter studio softbox PMREM dome, **74 real 3D `InstancedMesh` graphite chiclet keys**, speaker perforations, glass trackpad cap, underside rubber feet, machined thumb notch, rear hinge barrel, engraved `7P` outer lid mark, diagonal glass sheen, exact `16:10` display. True hinge rotation (`0.00 / 0.062 / 0.501 / 0.937 / 1.00`, reverse `25% = 0.062`). Removed `"مرّر عشان اللاب توب يفتح"` and visible hinge percentage readout.
  - **Scene 2 → 3 Transition:** Smooth radial **Emerald iris wipe** (`#cine-emerald-wipe` `clip-path: circle(...)`) eliminating the straight horizontal seam; delayed incoming phone start & header polarity flip (`elaraP > 0.89`) so nothing overlaps `افتح الموقع الحي`.
  - **Scene 3 (Wazakkir `19.5:9` Titanium Smartphone):** Exact `19.5:9` proportions (`PH_W: 1.54, PH_H: 3.24, PH_D: 0.135`), titanium body + champagne trim + side buttons + Dynamic Island + **clean raw textures** with subtle safe-area framing (`makePhoneScreenTexture` — full `وذكر` logo unclipped & clear of Dynamic Island) + **custom GLSL vertical directional wipe shader with champagne hairline edge** (`0.00 → 0.501 → 1.00`, zero double exposure/ghosting).
  - **Scene 4 (Horizontal 9-Project Gallery):** Streamlined cards to pure image-led frames with single title caption bar (lower dock serves as single source of controls). Fixed filter scroll anchoring (`setFilter` snaps to `#scene-work` after `ScrollTrigger.refresh()` so `app → all` cleanly restores all `9` projects!).
  - **Scenes 5–8:** Added `"ما تستلمه:"` deliverable line to Process; removed `Three.js` / `GSAP` jargon from customer-facing service 05 and estimator feature 04 copy; fixed Arabic monospace squeezing on `.cine-srv-ref`; fixed CSS Grid `grid-row: 1` side-by-side alignment in `no-webgl` / `prefers-reduced-motion` fallback mode; added mobile `390px` framing tuning (`laptop ls: 0.58`, `phone targetY: 1.28, ps: 0.44`).
- **Build & QA Verification:**
  - `npm run build`: **1.46s** (`main.js` `168.43 kB` / `55.15 kB` gzip, `main.css` `64.51 kB` / `10.86 kB` gzip, `three-vendor` `578.08 kB` / `145.03 kB` gzip).
  - Responsive widths (`320, 360, 375, 390, 412, 430, 768, 1024, 1280, 1366, 1440, 1920`): **0 horizontal overflows**.
  - Functional checks: Filter sync (`9 → 3 → 1 → 9`), Case Study drawer scroll restore (`7794 → 7794`), Estimator zero fake pricing & live WhatsApp link (`#7P-Qxxxx`), Contact inline validation (`7` error states, no live spam), AR/EN + RTL/LTR, Dark/Light persistence, `/admin/` HTTP `200`, `prefers-reduced-motion` fallback visually verified.
  - Only expected console warning in static `vite preview`: `POST /api/track` `404`.
  - Recorded **5 real Chrome H.264 MP4 walkthrough videos** (`overhaul_qa/walkthrough_desktop_ar.mp4`, `walkthrough_reverse_scroll.mp4`, `walkthrough_desktop_en.mp4`, `walkthrough_light_theme.mp4`, `walkthrough_mobile_ar.mp4`).


---

## 10. Final Production Polish & Scroll Experience (`polish/final-production-scroll-experience`)

- **Branch:** `polish/final-production-scroll-experience` (recovery tag `checkpoint/pre-final-production-polish` at `13610db`; **`main` and production `https://7pstudio.tech/` remain untouched**).
- **WebGL Pipeline & Lighting (`src/cinematic/webglStage.js`):**
  - Lowered hardware Tier-2 demotion from `cores <= 4` to `cores <= 2` so 4-core hardware-GPU desktops/laptops receive Tier 1 (`antialias: true`, 9-slice monogram).
  - Added `webglcontextcreationerror` diagnostic capture (`diag.contextError`), `onError` callbacks on all 5 `textureLoader.load(...)` calls, and `try/catch` around `renderer.compile(scene, camera)`.
  - Upgraded champagne `orbitSphere` (`metalness: 0.90`, `roughness: 0.14`, `emissiveIntensity: 0.24`), added sphere-tracking `PointLight` bounce in Hero, subtle desktop camera parallax, and tighter laptop (`sideX: -0.80`, open pitch `0.22`) and phone (`targetX: ±1.04`) framing.
  - Added offscreen & hidden-tab render pause (`state.stageActive`, `visibilitychange`, `window.__7pRenderFrames`): verified `delta = 0` after scrolling past stage with pointer movement.
  - Fixed mobile WebGL vertical framing (`baseLy: 0.90`, `lsBase: 0.44`, phone `targetY: 1.05`, `psTarget: 0.39`).
- **Gallery Scroll Calibration (`src/cinematic/gallery.js`):**
  - Re-calibrated `perSlidePx` from `390px` (`2.31` slides/vh) to `clamp(680, 920, vh * 0.92)` (`828px` / **`1.09` slides/vh** on `1440×900`, `02 / 09 -> 03 / 09` on `+900px`, reversing back to `02 / 09`) and `clamp(460, 620, vh * 0.68)` on mobile.
  - Added horizontal thumbnail rail centering (`thumbsEl.scrollTo`) and velocity-aware gentle settle cancelled by wheel/touch/pointer/keydown.
  - Removed unused `{ getLenis }` parameter and `scrollTriggerInst`.
- **Transitions, Contrast & Leak Fixes (`src/cinematic/main.js`, `sections.js`, `src/styles/cinematic.css`):**
  - Replaced emerald circle collapse (`t = 0.92..1.00`) with full-viewport opacity crossfade into `#0C0C0C` + soft top emerald-to-obsidian gallery dissolve; added subtle top gradient crossfade bridges across alternating editorial bands.
  - Updated header polarity probe to exact `36px` vertical midpoint; guarded Tier-3 pointer listener offscreen; added restrained secondary Hero entrance keeping `h1.cine-hero-wordmark` immediately visible for LCP; routed initial hash deep links through `window.__cineScrollToId`.
  - Fixed `renderPartners()` ScrollTrigger leak on `languagechange` by killing previous `partnerTweens` before re-creating.
  - Boosted WCAG contrast across language switcher (light-header active pill `#0C0C0C` / `#FDF7EB` **`18.33:1`**, dark-header AR **`10.76:1`** / EN **`16.78:1`**), muted tokens (`0.76`), filter pills, gallery counter (`0.74`), footer bottom (`0.74`), and nav/icon borders.
  - Fixed mobile (`<= 900px`) WebGL ELARA/Wazakkir bottom copy placement (`align-content: end`), `320px` fallback phone width (`min(148px, 44vw)`), `100dvh` menu overlay, and `90dvh` modals.
- **Measured QA Summary (Headless Chromium + SwiftShader CPU):**
  - `npm run build`: **1.38s** (`main-Bi-e3j4N.js` `161.13 kB` / `53.81 kB` gzip, `main-CU_yFyQY.css` `75.28 kB` / `13.27 kB` gzip).
  - `LCP`: **`1148ms`** (`H1.cine-hero-wordmark`), `CLS`: **`0.001`**, `TTFB`: **`47ms`**, `0` console/page errors.
  - **12 exact viewport widths** (`320, 360, 375, 390, 393, 414, 430, 768, 1024, 1366, 1440, 1920`): **`0px` overflow** across all sections.
  - Gallery mobile `390px` slide `01`: pixel-centered (`left: 27, right: 363, width: 335`).
  - Dry-run Contact form intercepted both `/api/contact` and Supabase POST (zero real leads sent); Estimator 4-step flow (`#7P-Q3184`), Case Drawer scroll restore (`6102 -> 6102`), Privacy Modal, `/admin/` HTTP `200`, and both partners (`Omar Mohamed` `https://engomar.tech/` & `Mostafa Gad`) verified.
