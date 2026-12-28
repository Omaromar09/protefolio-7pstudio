// ==========================================================================
// 7P STUDIO — RECOVERY CONCEPT SELECTED WORK SHOWCASE (SAMPLE)
// Viewport-pinned scroll-driven stacked mask deck (4 representative projects
// from the untouched single source of truth `src/data/projects.js`).
// All 9 projects remain preserved inside `src/data/projects.js`.
// ==========================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS_DATA } from '../data/projects.js';

gsap.registerPlugin(ScrollTrigger);

// Representative 4-project sample showcasing diversity of real work:
// Couture Luxury (ÉLARA), 3D Fragrance (Rawnaq), 3D Florals (Jardin Vivant), Free App (Wazakkir)
const SAMPLE_IDS = ['elara', 'rawnaq', 'flowers', 'wazakkir'];
const FEATURED = SAMPLE_IDS
  .map(id => PROJECTS_DATA.find(p => p.id === id))
  .filter(Boolean);

const SHORT_LABELS = {
  elara: 'ÉLARA',
  rawnaq: 'Rawnaq 3D',
  flowers: 'Jardin Vivant',
  wazakkir: 'Wazakkir'
};

let activeIdx = 0;
let currentLang = 'ar';
let lastFocus = null;
let jumpLockUntil = 0;

function renderSlides() {
  const deck = document.getElementById('cx-deck-visuals');
  const thumbs = document.getElementById('cx-deck-thumbs');
  if (!deck || !thumbs) return;

  deck.innerHTML = FEATURED.map((p, idx) => {
    const title = p.title[currentLang] || p.title.ar;
    const inner = p.isApp && Array.isArray(p.appScreenshots) && p.appScreenshots.length >= 2
      ? `<div class="cx-deck-dual">
           <img src="${p.appScreenshots[0]}" alt="${title} home" />
           <img src="${p.appScreenshots[1]}" alt="${title} quran" />
         </div>`
      : `<img src="${p.previewImg}" alt="${title}" />`;

    return `
      <div class="cx-deck-slide ${idx === activeIdx ? 'is-active' : (idx < activeIdx ? 'is-under' : '')}" data-slide-idx="${idx}">
        ${inner}
      </div>
    `;
  }).join('');

  thumbs.innerHTML = FEATURED.map((p, idx) => {
    const shortName = SHORT_LABELS[p.id] || p.client || (p.title[currentLang] || p.title.ar);
    const thumbSrc = p.isApp ? p.appScreenshots[0] : p.previewImg;
    return `
      <button type="button"
              class="cx-thumb-btn ${idx === activeIdx ? 'is-active' : ''}"
              data-jump-idx="${idx}"
              aria-pressed="${idx === activeIdx ? 'true' : 'false'}">
        <img src="${thumbSrc}" alt="" />
        <span>${shortName}</span>
      </button>
    `;
  }).join('');

  thumbs.querySelectorAll('.cx-thumb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-jump-idx'));
      setActiveSlide(idx, true);
    });
  });

  deck.onclick = () => {
    const p = FEATURED[activeIdx];
    if (p) openConceptCaseStudy(p.id);
  };
}

function updateInfo(instant = false) {
  const p = FEATURED[activeIdx] || FEATURED[0];
  if (!p) return;

  const isAr = currentLang === 'ar';
  const counterEl = document.getElementById('cx-deck-counter');
  const badgeTextEl = document.getElementById('cx-deck-badge-text');
  const swatchEl = document.getElementById('cx-deck-swatch');
  const titleEl = document.getElementById('cx-deck-title');
  const descEl = document.getElementById('cx-deck-desc');
  const textBlock = document.getElementById('cx-deck-text-block');
  const liveBtn = document.getElementById('cx-deck-live');
  const liveLabel = document.getElementById('cx-deck-live-label');
  const detailsBtn = document.getElementById('cx-deck-details');
  const railFill = document.getElementById('cx-deck-rail-fill');

  if (counterEl) {
    counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(FEATURED.length).padStart(2, '0')}`;
  }
  if (swatchEl) swatchEl.style.background = p.accentColor;
  if (badgeTextEl) {
    badgeTextEl.textContent = p.badgeType ? (p.badgeType[currentLang] || p.badgeType.ar) : (p.category[currentLang] || p.category.ar);
  }
  if (railFill) {
    railFill.style.width = `${((activeIdx + 1) / FEATURED.length) * 100}%`;
  }

  const applyCopy = () => {
    if (titleEl) titleEl.textContent = p.title[currentLang] || p.title.ar;
    if (descEl) {
      // Strictly one crisp short sentence for showcase cleanliness
      const full = p.short[currentLang] || p.short.ar;
      const firstSentence = full.split('\n')[0];
      descEl.textContent = firstSentence;
    }
    if (liveBtn) liveBtn.href = p.url;
    if (liveLabel) {
      const txt = p.ctaText ? (p.ctaText[currentLang] || p.ctaText.ar) : (isAr ? 'معاينة المشروع' : 'View Project');
      liveLabel.innerHTML = `<span>${txt}</span><span>${txt}</span>`;
    }
    if (detailsBtn) {
      const dTxt = isAr ? 'التفاصيل' : 'Details';
      const lbl = detailsBtn.querySelector('.cx-btn-label');
      if (lbl) lbl.innerHTML = `<span>${dTxt}</span><span>${dTxt}</span>`;
      detailsBtn.onclick = () => openConceptCaseStudy(p.id);
    }
    if (textBlock) textBlock.classList.remove('is-swapping');
  };

  if (instant || !textBlock) {
    applyCopy();
  } else {
    textBlock.classList.add('is-swapping');
    setTimeout(applyCopy, 180);
  }

  document.querySelectorAll('.cx-deck-slide').forEach((slide, i) => {
    slide.classList.toggle('is-active', i === activeIdx);
    slide.classList.toggle('is-under', i < activeIdx);
  });

  document.querySelectorAll('.cx-thumb-btn').forEach((btn, i) => {
    const active = i === activeIdx;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function setActiveSlide(idx, scrollTrack = false) {
  const clamped = ((idx % FEATURED.length) + FEATURED.length) % FEATURED.length;
  activeIdx = clamped;
  updateInfo(false);

  // Sync window scroll position on desktop pinned track without ScrollTrigger fighting it
  if (scrollTrack && window.innerWidth > 1024) {
    const track = document.getElementById('cx-work-track');
    if (track) {
      const top = track.offsetTop;
      const dist = track.offsetHeight - window.innerHeight;
      if (dist > 0) {
        jumpLockUntil = Date.now() + 950;
        const targetY = top + (dist * ((activeIdx + 0.15) / FEATURED.length));
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    }
  }
}

export function initConceptShowcase() {
  currentLang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';
  renderSlides();
  updateInfo(true);

  const prevBtn = document.getElementById('cx-prev-btn');
  const nextBtn = document.getElementById('cx-next-btn');
  if (prevBtn) prevBtn.addEventListener('click', () => setActiveSlide(activeIdx - 1, true));
  if (nextBtn) nextBtn.addEventListener('click', () => setActiveSlide(activeIdx + 1, true));

  // Scroll-driven slide progression inside the compact desktop track
  const track = document.getElementById('cx-work-track');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (track && window.innerWidth > 1024 && !reduced) {
    ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (Date.now() < jumpLockUntil) return;
        const raw = self.progress * FEATURED.length;
        const nextIdx = Math.min(FEATURED.length - 1, Math.max(0, Math.floor(raw)));
        if (nextIdx !== activeIdx) {
          activeIdx = nextIdx;
          updateInfo(false);
        }
      }
    });
  }

  // Contextual hover pill ONLY over the live project canvas
  const hoverPill = document.getElementById('cx-stage-hover-pill');
  const deckEl = document.getElementById('cx-deck-visuals');
  if (hoverPill && deckEl && window.matchMedia('(pointer: fine)').matches) {
    let px = -100, py = -100, cx = -100, cy = -100, inside = false;
    const raf = () => {
      if (inside) {
        cx += (px - cx) * 0.22;
        cy += (py - cy) * 0.22;
        hoverPill.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
        requestAnimationFrame(raf);
      }
    };
    deckEl.addEventListener('mouseenter', (e) => {
      inside = true;
      px = cx = e.clientX;
      py = cy = e.clientY;
      hoverPill.textContent = currentLang === 'ar' ? 'التفاصيل' : 'OPEN';
      hoverPill.classList.add('is-visible');
      requestAnimationFrame(raf);
    });
    deckEl.addEventListener('mousemove', (e) => {
      px = e.clientX;
      py = e.clientY;
    }, { passive: true });
    deckEl.addEventListener('mouseleave', () => {
      inside = false;
      hoverPill.classList.remove('is-visible');
    });
  }

  // Mobile swipe support on the project canvas
  if (deckEl) {
    let sx = 0;
    deckEl.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) sx = e.touches[0].clientX;
    }, { passive: true });
    deckEl.addEventListener('touchend', (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) {
        const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
        if (dx < 0) setActiveSlide(isRTL ? activeIdx - 1 : activeIdx + 1, false);
        else setActiveSlide(isRTL ? activeIdx + 1 : activeIdx - 1, false);
      }
    }, { passive: true });
  }

  // Case Study drawer close events
  const backdrop = document.getElementById('cx-cs-backdrop');
  const closeBtn = document.getElementById('cx-cs-close');
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeConceptCaseStudy();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeConceptCaseStudy);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop?.classList.contains('is-open')) closeConceptCaseStudy();
  });

  window.addEventListener('cx-langchange', (e) => {
    currentLang = e.detail.lang;
    renderSlides();
    updateInfo(true);
  });

  return {
    jumpToId(id) {
      const idx = FEATURED.findIndex(p => p.id === id);
      if (idx >= 0) setActiveSlide(idx, false);
    }
  };
}

export function openConceptCaseStudy(projectId) {
  const p = PROJECTS_DATA.find(item => item.id === projectId);
  const backdrop = document.getElementById('cx-cs-backdrop');
  const body = document.getElementById('cx-cs-body');
  const label = document.getElementById('cx-cs-label');
  if (!p || !backdrop || !body) return;

  const isAr = currentLang === 'ar';
  const title = p.title[currentLang] || p.title.ar;
  const cat = p.category[currentLang] || p.category.ar;
  const status = p.status[currentLang] || p.status.ar;
  const tags = p.tags[currentLang] || p.tags.ar;
  const cs = p.caseStudy || {};

  if (label) label.textContent = `${p.index} / 09 — ${p.client}`;

  const waText = p.isApp
    ? (isAr ? `مساء الخير، شوفت "${title}" في أعمال 7P Studio.` : `Hello 7P Studio, I saw "${title}" in your showcase.`)
    : (isAr ? `مساء الخير، شوفت مشروع "${title}" في أعمال 7P Studio وحابب أعمل موقع مشابه.` : `Hello 7P Studio, I saw "${title}" and would like to discuss a similar project.`);

  const mediaHTML = p.isApp && Array.isArray(p.appScreenshots)
    ? `<div class="cx-cs-dual">${p.appScreenshots.map(s => `<img src="${s}" alt="${title}" />`).join('')}</div>`
    : `<div class="cx-cs-media"><img src="${p.previewImg}" alt="${title}" /></div>`;

  body.innerHTML = `
    <h3 class="cx-cs-title" id="cx-cs-title">${title}</h3>
    <dl class="cx-cs-meta">
      <div><dt>${isAr ? 'المشروع' : 'Client'}</dt><dd>${p.client}</dd></div>
      <div><dt>${isAr ? 'التصنيف' : 'Category'}</dt><dd>${cat}</dd></div>
      <div><dt>${isAr ? 'الحالة' : 'Status'}</dt><dd>${status}</dd></div>
    </dl>
    ${mediaHTML}
    <div class="cx-cs-block">
      <h4>${isAr ? 'نبذة المشروع' : 'Overview'}</h4>
      <p>${p.short[currentLang] || p.short.ar}</p>
    </div>
    ${cs.solution ? `<div class="cx-cs-block"><h4>${isAr ? 'التنفيذ' : 'Solution'}</h4><p>${cs.solution[currentLang] || cs.solution.ar}</p></div>` : ''}
    <div class="cx-cs-block">
      <h4>${isAr ? 'المميزات الفعلية' : 'Implemented Features'}</h4>
      <div class="cx-cs-tags">${tags.map(t => `<span>${t}</span>`).join('')}</div>
    </div>
    ${cs.verifiedStack ? `<div class="cx-cs-block"><h4>${isAr ? 'التقنيات المؤكدة' : 'Verified Environment'}</h4><p>${cs.verifiedStack[currentLang] || cs.verifiedStack.ar}</p></div>` : ''}
    <div class="cx-cs-actions">
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="cx-btn cx-btn-primary">
        <span class="cx-btn-label"><span>${p.ctaText ? (p.ctaText[currentLang] || p.ctaText.ar) : (isAr ? 'فتح الرابط الحي' : 'Open Live Site')}</span><span>${p.ctaText ? (p.ctaText[currentLang] || p.ctaText.ar) : (isAr ? 'فتح الرابط الحي' : 'Open Live Site')}</span></span>
        <i class="${p.ctaIcon || 'fa-solid fa-arrow-up-right-from-square'} cx-arr-out"></i>
      </a>
      ${!p.isNonCommercial ? `
        <a href="https://wa.me/201515047449?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer" class="cx-btn cx-btn-ghost">
          <i class="fa-brands fa-whatsapp"></i>
          <span>${isAr ? 'اطلب مشروعاً مشابهاً' : 'Request Similar'}</span>
        </a>
      ` : ''}
    </div>
  `;

  lastFocus = document.activeElement;
  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (document.getElementById('cx-cs-close')) document.getElementById('cx-cs-close').focus();
}

export function closeConceptCaseStudy() {
  const backdrop = document.getElementById('cx-cs-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}
