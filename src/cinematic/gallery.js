// ==========================================================================
// 7P STUDIO — SCENE 4: PINNED HORIZONTAL 9-PROJECT GALLERY & CASE STUDY
// Vertical scrolling scrubs horizontal 3D-perspective stage across all 9
// canonical projects from PROJECTS_DATA. Zero duplicates. 100% reversible.
// Fully synced: scroll <-> active card <-> thumb rail <-> counter <-> filters.
// ==========================================================================

import { PROJECTS_DATA } from '../data/projects.js';
import { getLanguage } from '../utils/i18n.js';
import { CINE_COPY } from './config.js';

function clamp(v, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

export function initCinematicGallery() {
  const section = document.getElementById('scene-work');
  const stage = document.getElementById('cine-gallery-stage');
  const track = document.getElementById('cine-gallery-track');
  const thumbsEl = document.getElementById('cine-gallery-thumbs');
  const counterEl = document.getElementById('cine-gallery-counter');
  const progressBar = document.getElementById('cine-gallery-progress-fill');
  const activeTitleEl = document.getElementById('cine-gal-active-title');
  const activeCatEl = document.getElementById('cine-gal-active-cat');
  const activeDescEl = document.getElementById('cine-gal-active-desc');
  const activeLiveEl = document.getElementById('cine-gal-active-live');
  const activeDetailsEl = document.getElementById('cine-gal-active-details');
  const filterBtns = [...document.querySelectorAll('.cine-filter-btn')];
  const prevBtn = document.getElementById('cine-gal-prev');
  const nextBtn = document.getElementById('cine-gal-next');
  const sphereRailEl = document.getElementById('cine-gal-orbit-dot');
  const drawer = document.getElementById('cine-case-drawer');
  const drawerBody = document.getElementById('cine-case-body');

  if (!section || !stage || !track) return null;

  let activeFilter = 'all';
  let filtered = [...PROJECTS_DATA];
  let activeIndex = 0;
  let galleryProgress = 0;
  let savedScrollBeforeDrawer = 0;
  let drawerPrevFocus = null;

  const isReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCompactMobile = () => window.innerWidth <= 860;

  function getFilteredList(filter) {
    if (filter === 'all') return [...PROJECTS_DATA];
    return PROJECTS_DATA.filter((p) => p.filterGroup === filter);
  }

  function renderSlides() {
    const lang = getLanguage();
    const isAr = lang === 'ar';
    const copy = CINE_COPY[lang] || CINE_COPY.ar;

    track.innerHTML = filtered.map((p, idx) => {
      const title = isAr ? p.title.ar : p.title.en;
      const badge = isAr ? p.badgeType.ar : p.badgeType.en;
      const badgeClass = p.isNonCommercial ? 'is-charity' : (p.isDemo ? 'is-demo' : 'is-live');
      const imgFit = p.id === 'wazakkir' ? 'is-portrait-app' : (p.portraitFrame ? 'is-portrait' : '');

      return `
        <article class="cine-gal-slide ${idx === activeIndex ? 'is-active' : ''}"
                 data-gal-idx="${idx}"
                 data-project-id="${p.id}"
                 style="--proj-accent: ${p.accentColor || '#D9BC90'}"
                 aria-label="${title}">
          <div class="cine-gal-media ${imgFit}">
            <img src="${p.previewImg}" alt="${title}" loading="eager" decoding="async" />
            <div class="cine-gal-media-vignette" aria-hidden="true"></div>
            <span class="cine-gal-index-pill">${String(idx + 1).padStart(2, '0')}</span>
            <span class="cine-gal-status ${badgeClass}">${badge}</span>
            <span class="cine-gal-caption-bar">${title}</span>
          </div>
        </article>
      `;
    }).join('');

    if (thumbsEl) {
      thumbsEl.innerHTML = filtered.map((p, idx) => `
        <button type="button"
                class="cine-gal-thumb ${idx === activeIndex ? 'is-active' : ''}"
                data-thumb-idx="${idx}"
                aria-label="${isAr ? p.title.ar : p.title.en}"
                title="${isAr ? p.title.ar : p.title.en}">
          <img src="${p.previewImg}" alt="" loading="eager" decoding="async" />
          <span class="cine-gal-thumb-num">${String(idx + 1).padStart(2, '0')}</span>
        </button>
      `).join('');

      thumbsEl.querySelectorAll('.cine-gal-thumb').forEach((btn) => {
        btn.addEventListener('click', () => {
          jumpToIndex(Number(btn.getAttribute('data-thumb-idx')));
        });
      });
    }

    track.querySelectorAll('[data-open-case]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openCaseStudy(btn.getAttribute('data-open-case'));
      });
    });

    track.querySelectorAll('.cine-gal-slide').forEach((slide) => {
      slide.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        const idx = Number(slide.getAttribute('data-gal-idx'));
        if (idx !== activeIndex) jumpToIndex(idx);
        else openCaseStudy(slide.getAttribute('data-project-id'));
      });
    });

    applyCarouselTransforms(galleryProgress);
    syncActiveReadout(activeIndex);
  }

  function syncActiveReadout(idx) {
    const clampedIdx = Math.max(0, Math.min(filtered.length - 1, idx));
    activeIndex = clampedIdx;
    const p = filtered[clampedIdx];
    if (!p) return;

    const lang = getLanguage();
    const isAr = lang === 'ar';
    const copy = CINE_COPY[lang] || CINE_COPY.ar;

    if (counterEl) {
      counterEl.innerHTML = `<strong>${String(clampedIdx + 1).padStart(2, '0')}</strong> <span>/ ${String(filtered.length).padStart(2, '0')}</span>`;
    }
    if (activeTitleEl) activeTitleEl.textContent = isAr ? p.title.ar : p.title.en;
    if (activeCatEl) activeCatEl.textContent = isAr ? `${p.badgeType.ar} · ${p.category.ar}` : `${p.badgeType.en} · ${p.category.en}`;
    if (activeDescEl) {
      const text = isAr ? p.short.ar : p.short.en;
      activeDescEl.textContent = text.split('\n')[0];
    }
    if (activeLiveEl) {
      activeLiveEl.href = p.url;
      activeLiveEl.querySelector('span').textContent = p.isApp
        ? (isAr ? 'تحميل التطبيق (APK)' : 'Download APK')
        : copy.galleryViewLive;
    }
    if (activeDetailsEl) {
      activeDetailsEl.setAttribute('data-open-case', p.id);
    }

    // Subtle per-project accent mood tint on gallery stage
    section.style.setProperty('--gal-accent', p.accentColor || '#D9BC90');

    track.querySelectorAll('.cine-gal-slide').forEach((el, i) => {
      el.classList.toggle('is-active', i === clampedIdx);
    });
    thumbsEl?.querySelectorAll('.cine-gal-thumb').forEach((el, i) => {
      el.classList.toggle('is-active', i === clampedIdx);
    });
    const activeThumb = thumbsEl?.querySelector(`.cine-gal-thumb[data-thumb-idx="${clampedIdx}"]`);
    if (thumbsEl && activeThumb && thumbsEl.scrollWidth > thumbsEl.clientWidth + 4) {
      const targetLeft = activeThumb.offsetLeft - (thumbsEl.clientWidth - activeThumb.offsetWidth) / 2;
      thumbsEl.scrollTo({ left: Math.max(0, targetLeft), behavior: isReduced() ? 'auto' : 'smooth' });
    }
  }

  // Deterministic 3D perspective carousel transform from normalized progress [0..1]
  function applyCarouselTransforms(progress) {
    const slides = [...track.querySelectorAll('.cine-gal-slide')];
    const n = slides.length;
    if (!n) return;

    const p = clamp(progress, 0, 1);
    galleryProgress = p;
    const isRtl = document.documentElement.dir === 'rtl';
    const mobile = isCompactMobile();
    const maxIdx = Math.max(0, n - 1);
    const floatIdx = p * maxIdx;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.max(0.06, p)})`;
    }
    if (sphereRailEl) {
      // Moves signature sphere cleanly along the bottom rail of the gallery
      const pct = p * 100;
      sphereRailEl.style.insetInlineStart = `${pct}%`;
    }

    const dirSign = isRtl ? 1 : -1;
    const spacingX = mobile ? Math.min(window.innerWidth * 0.86, 360) : Math.min(window.innerWidth * 0.44, 590);

    slides.forEach((slide, i) => {
      const dist = i - floatIdx;
      const absD = Math.abs(dist);

      if (absD > 2.8) {
        slide.style.visibility = 'hidden';
        slide.style.opacity = '0';
        return;
      }
      slide.style.visibility = 'visible';

      const x = dist * spacingX * dirSign;
      const z = -Math.min(absD, 2.2) * (mobile ? 110 : 175);
      const rotY = Math.max(-34, Math.min(34, dist * (mobile ? -12 : -22) * (isRtl ? -1 : 1)));
      const scale = Math.max(0.70, 1 - absD * (mobile ? 0.14 : 0.15));
      const opacity = absD < 0.15 ? 1 : Math.max(0.22, 1 - absD * 0.34);

      slide.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), -50%, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      slide.style.opacity = opacity.toFixed(3);
      slide.style.zIndex = String(100 - Math.round(absD * 10));
    });

    const nearest = Math.round(floatIdx);
    if (nearest !== activeIndex) {
      syncActiveReadout(nearest);
    }
  }

  const workTrack = document.getElementById('cine-work-track');
  let trackTop = 0;
  let trackLen = 1;

  function cacheTrackBounds() {
    if (!workTrack) return;
    const r = workTrack.getBoundingClientRect();
    trackTop = r.top + window.scrollY;
    trackLen = Math.max(1, r.height - window.innerHeight);
  }

  function setupScrollTrigger() {
    const n = filtered.length;
    if (!workTrack) return;
    if (n <= 1 || isReduced()) {
      workTrack.style.height = 'auto';
      cacheTrackBounds();
      applyCarouselTransforms(0);
      return;
    }

    const vh = window.innerHeight || 900;
    const perSlidePx = isCompactMobile()
      ? Math.round(Math.max(460, Math.min(620, vh * 0.68)))
      : Math.round(Math.max(680, Math.min(920, vh * 0.92)));
    const totalScroll = Math.max(vh * 0.8, (n - 1) * perSlidePx);
    workTrack.style.height = `${vh + totalScroll}px`;
    cacheTrackBounds();
    applyCarouselTransforms(galleryProgress);
  }

  let settleTimer = null;
  let userInteracting = false;
  let lastScrollY = window.scrollY;
  let lastScrollTs = performance.now();
  const cancelSettle = () => {
    if (settleTimer) {
      clearTimeout(settleTimer);
      settleTimer = null;
    }
  };
  window.addEventListener('wheel', cancelSettle, { passive: true });
  window.addEventListener('touchstart', () => { userInteracting = true; cancelSettle(); }, { passive: true });
  window.addEventListener('touchend', () => { userInteracting = false; }, { passive: true });
  window.addEventListener('pointerdown', cancelSettle, { passive: true });
  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', ' ', 'Home', 'End'].includes(e.key)) {
      cancelSettle();
    }
  }, { passive: true });

  function onScroll(scrollY) {
    const now = performance.now();
    const speed = Math.abs(scrollY - lastScrollY) / Math.max(16, now - lastScrollTs);
    lastScrollY = scrollY;
    lastScrollTs = now;

    if (filtered.length <= 1 || isReduced() || !workTrack) return;
    if (scrollY < trackTop - window.innerHeight * 0.5 || scrollY > trackTop + trackLen + window.innerHeight * 0.5) {
      cancelSettle();
      return;
    }
    const p = clamp((scrollY - trackTop) / trackLen, 0, 1);
    applyCarouselTransforms(p);

    // Gentle non-trapping settle toward nearest slide only when browsing slowly and stopped mid-card
    cancelSettle();
    if (!userInteracting && speed < 1.8 && scrollY >= trackTop + 16 && scrollY <= trackTop + trackLen - 16) {
      const floatIdx = p * (filtered.length - 1);
      const nearest = Math.round(floatIdx);
      const delta = Math.abs(floatIdx - nearest);
      if (delta > 0.12 && delta < 0.42) {
        settleTimer = setTimeout(() => {
          const targetY = Math.round(trackTop + (nearest / (filtered.length - 1)) * trackLen);
          if (Math.abs(window.scrollY - targetY) > 6) {
            window.scrollTo({ top: targetY, behavior: 'smooth' });
          }
        }, 340);
      }
    }
  }

  function jumpToIndex(targetIdx) {
    const n = filtered.length;
    if (!n) return;
    const idx = Math.max(0, Math.min(n - 1, targetIdx));
    const targetP = n > 1 ? idx / (n - 1) : 0;

    if (workTrack && n > 1 && !isReduced()) {
      cacheTrackBounds();
      const targetY = Math.round(trackTop + targetP * trackLen);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      applyCarouselTransforms(targetP);
      syncActiveReadout(idx);
    }
  }

  function jumpToProjectId(id) {
    let idx = filtered.findIndex((p) => p.id === id);
    if (idx === -1) {
      setFilter('all');
      idx = filtered.findIndex((p) => p.id === id);
    }
    if (idx !== -1) {
      setTimeout(() => jumpToIndex(idx), 40);
    }
  }

  function setFilter(filterKey, { scrollToSection = false } = {}) {
    activeFilter = filterKey;
    filtered = getFilteredList(filterKey);
    activeIndex = 0;
    galleryProgress = 0;

    filterBtns.forEach((b) => {
      const isAct = b.getAttribute('data-filter') === filterKey;
      b.classList.toggle('is-active', isAct);
      b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });

    renderSlides();
    setupScrollTrigger();
    window.__cineRefreshLayout?.();

    if (scrollToSection && workTrack) {
      cacheTrackBounds();
      window.scrollTo({ top: Math.round(trackTop), behavior: 'instant' });
    }
  }

  // Filter buttons
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setFilter(btn.getAttribute('data-filter'), { scrollToSection: true });
    });
  });

  // Prev / Next buttons
  prevBtn?.addEventListener('click', () => jumpToIndex(activeIndex - 1));
  nextBtn?.addEventListener('click', () => jumpToIndex(activeIndex + 1));
  activeDetailsEl?.addEventListener('click', () => {
    const id = activeDetailsEl.getAttribute('data-open-case');
    if (id) openCaseStudy(id);
  });

  // Horizontal touch swipe on the stage (doesn't block vertical page scrolling!)
  let txStart = 0, tyStart = 0;
  stage.addEventListener('touchstart', (e) => {
    if (!e.touches.length) return;
    txStart = e.touches[0].clientX;
    tyStart = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - txStart;
    const dy = e.changedTouches[0].clientY - tyStart;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      const isRtl = document.documentElement.dir === 'rtl';
      const step = (dx < 0 ? 1 : -1) * (isRtl ? -1 : 1);
      jumpToIndex(activeIndex + step);
    }
  }, { passive: true });

  // Keyboard arrows when gallery or its controls are focused
  section.addEventListener('keydown', (e) => {
    if (drawer?.classList.contains('is-open')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const isRtl = document.documentElement.dir === 'rtl';
      const dir = (e.key === 'ArrowRight' ? 1 : -1) * (isRtl ? -1 : 1);
      jumpToIndex(activeIndex + dir);
    }
  });

  // ---- CASE STUDY DRAWER (Restores exact scroll position on close!) ----
  function openCaseStudy(id) {
    const p = PROJECTS_DATA.find((x) => x.id === id);
    if (!p || !drawer || !drawerBody) return;

    savedScrollBeforeDrawer = window.scrollY;
    drawerPrevFocus = document.activeElement;

    const lang = getLanguage();
    const isAr = lang === 'ar';
    const copy = CINE_COPY[lang] || CINE_COPY.ar;
    const title = isAr ? p.title.ar : p.title.en;
    const badge = isAr ? p.badgeType.ar : p.badgeType.en;
    const cat = isAr ? p.category.ar : p.category.en;
    const desc = (isAr ? p.short.ar : p.short.en).replace(/\n/g, '<br />');
    const tags = isAr ? p.tags.ar : p.tags.en;
    const idea = isAr ? p.caseStudy?.idea?.ar : p.caseStudy?.idea?.en;
    const sol = isAr ? p.caseStudy?.solution?.ar : p.caseStudy?.solution?.en;
    const note = isAr ? p.caseStudy?.note?.ar : p.caseStudy?.note?.en;
    const stack = isAr ? p.caseStudy?.verifiedStack?.ar : p.caseStudy?.verifiedStack?.en;
    const status = isAr ? p.status.ar : p.status.en;

    const extraImgs = [];
    if (Array.isArray(p.appScreenshots)) {
      p.appScreenshots.forEach((src) => extraImgs.push(src));
    } else {
      extraImgs.push(p.previewImg);
      if (p.secondaryImg) extraImgs.push(p.secondaryImg);
      if (p.mobileImg) extraImgs.push(p.mobileImg);
    }

    const reqMsg = isAr
      ? `أهلاً 7P Studio، شوفت مشروع "${p.title.ar}" وحابب أستفسر عن تنفيذ مشروع مشابه.`
      : `Hello 7P Studio, I viewed "${p.title.en}" and would like to inquire about a similar build.`;

    drawerBody.innerHTML = `
      <div class="cine-case-head">
        <span class="cine-case-badge" style="--proj-accent:${p.accentColor}">${badge}</span>
        <h2>${title}</h2>
        <p class="cine-case-sub">${cat} · ${status}</p>
      </div>

      <div class="cine-case-gallery ${p.isApp ? 'is-app' : ''}">
        ${extraImgs.map((src) => `<figure class="cine-case-img"><img src="${src}" alt="${title}" loading="eager" /></figure>`).join('')}
      </div>

      <p class="cine-case-lead">${desc}</p>
      ${note ? `<p class="cine-case-note"><i class="fa-solid fa-heart" aria-hidden="true"></i> ${note}</p>` : ''}

      <div class="cine-case-grid">
        <div class="cine-case-block">
          <h3>${copy.csLabelIdea}</h3>
          <p>${idea || ''}</p>
        </div>
        <div class="cine-case-block">
          <h3>${copy.csLabelSolution}</h3>
          <p>${sol || ''}</p>
        </div>
      </div>

      <div class="cine-case-block">
        <h3>${copy.csLabelFeatures}</h3>
        <ul class="cine-case-tags">
          ${tags.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>

      ${stack ? `<div class="cine-case-block"><h3>${copy.csLabelTech}</h3><p class="cine-case-mono">${stack}</p></div>` : ''}

      <div class="cine-case-actions">
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="cine-btn is-solid">
          <span>${p.isApp ? (isAr ? 'تحميل التطبيق (APK)' : 'Download App (APK)') : copy.csOpenLive}</span>
          <i class="fa-solid ${p.isApp ? 'fa-download' : 'fa-arrow-up-right-from-square'}" aria-hidden="true"></i>
        </a>
        ${p.isNonCommercial ? '' : `
          <a href="https://wa.me/201515047449?text=${encodeURIComponent(reqMsg)}" target="_blank" rel="noopener noreferrer" class="cine-btn is-outline">
            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
            <span>${copy.csRequestSimilar}</span>
          </a>
        `}
      </div>
    `;

    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('cine-case-close')?.focus();
  }

  function closeCaseStudy() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Restore exact previous gallery scroll position!
    window.scrollTo({ top: savedScrollBeforeDrawer, behavior: 'instant' });
    if (drawerPrevFocus && typeof drawerPrevFocus.focus === 'function') {
      drawerPrevFocus.focus();
    }
  }

  document.getElementById('cine-case-close')?.addEventListener('click', closeCaseStudy);
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) closeCaseStudy();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('is-open')) closeCaseStudy();
  });

  // Expose Case Study triggers outside gallery (e.g., ÉLARA & Wazakkir dedicated scenes)
  document.addEventListener('click', (e) => {
    const trig = e.target.closest('[data-cine-case]');
    if (trig) {
      e.preventDefault();
      openCaseStudy(trig.getAttribute('data-cine-case'));
    }
  });

  window.addEventListener('languagechange', () => {
    renderSlides();
    setupScrollTrigger();
    window.__cineRefreshLayout?.();
  });

  renderSlides();
  setupScrollTrigger();

  return {
    onScroll,
    cacheTrackBounds,
    jumpToProjectId,
    openCaseStudy,
    refresh: () => setupScrollTrigger()
  };
}
