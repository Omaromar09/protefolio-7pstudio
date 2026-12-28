// ==========================================================================
// 7P STUDIO 2.0 — FULL 9-PROJECT MASKED SHOWCASE
// Uses ALL 9 canonical projects from `src/data/projects.js` with category
// filtering, viewport-pinned scroll progression on desktop, instant visual
// index jump pills, swipe fallback on mobile, and complete Case Study drawer.
// ==========================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS_DATA } from '../data/projects.js';

gsap.registerPlugin(ScrollTrigger);

const SHORT_LABELS = {
  wazakkir: { ar: 'وَذَكِّرْ', en: 'Wazakkir' },
  aya: { ar: 'آية للإكسسوارات', en: 'Aya' },
  rawnaq: { ar: 'رَوْنَـق 3D', en: 'Rawnaq 3D' },
  elara: { ar: 'ÉLARA', en: 'ÉLARA' },
  flowers: { ar: 'Jardin Vivant', en: 'Jardin Vivant' },
  festival: { ar: 'فيستيفال', en: 'Festival' },
  kayan: { ar: 'كيان', en: 'Kayan' },
  elveranda: { ar: 'الڤراندا', en: 'El Veranda' },
  xops: { ar: 'XO PS', en: 'XO PS' }
};

let activeFilter = 'all';
let visibleProjects = [...PROJECTS_DATA];
let activeIdx = 0;
let currentLang = 'ar';
let lastFocus = null;
let jumpLockUntil = 0;
let deckST = null;

function getFiltered(filter) {
  if (filter === 'all') return [...PROJECTS_DATA];
  return PROJECTS_DATA.filter(p => p.filterGroup === filter);
}

function getShortLabel(p) {
  const entry = SHORT_LABELS[p.id];
  if (entry) return entry[currentLang] || entry.ar;
  return p.client || p.title[currentLang] || p.title.ar;
}

function buildTrackHeight() {
  const track = document.getElementById('cx-work-track');
  if (!track) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.innerWidth > 1024;
  if (!isDesktop || reduced || visibleProjects.length <= 1) {
    track.style.height = 'auto';
    return;
  }
  // Balanced scroll distance: snappy ~52svh per project (capped cleanly)
  const vh = Math.min(520, Math.max(190, visibleProjects.length * 54));
  track.style.height = `${vh}svh`;
}

function bindScrollTrigger() {
  if (deckST) {
    deckST.kill();
    deckST = null;
  }
  const track = document.getElementById('cx-work-track');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!track || window.innerWidth <= 1024 || reduced || visibleProjects.length <= 1) {
    return;
  }

  deckST = ScrollTrigger.create({
    trigger: track,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      if (Date.now() < jumpLockUntil) return;
      const raw = self.progress * visibleProjects.length;
      const nextIdx = Math.min(visibleProjects.length - 1, Math.max(0, Math.floor(raw)));
      if (nextIdx !== activeIdx) {
        activeIdx = nextIdx;
        updateInfo(false);
      }
    }
  });
}

function renderSlides() {
  const deck = document.getElementById('cx-deck-visuals');
  const thumbs = document.getElementById('cx-deck-thumbs');
  if (!deck || !thumbs) return;

  deck.innerHTML = visibleProjects.map((p, idx) => {
    const title = p.title[currentLang] || p.title.ar;
    const isDual = p.isApp && Array.isArray(p.appScreenshots) && p.appScreenshots.length >= 2;
    const inner = isDual
      ? `<div class="cx-deck-dual">
           <img src="${p.appScreenshots[0]}" alt="${title} — home screen" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async" />
           <img src="${p.appScreenshots[1]}" alt="${title} — Quran screen" loading="lazy" decoding="async" />
         </div>`
      : `<img src="${p.previewImg}" alt="${title}" loading="${idx <= 1 ? 'eager' : 'lazy'}" decoding="async" />`;

    return `
      <div class="cx-deck-slide ${idx === activeIdx ? 'is-active' : (idx < activeIdx ? 'is-under' : '')}" data-slide-idx="${idx}" data-project-id="${p.id}">
        ${inner}
      </div>
    `;
  }).join('');

  thumbs.innerHTML = visibleProjects.map((p, idx) => {
    const shortName = getShortLabel(p);
    const thumbSrc = p.isApp ? p.appScreenshots[0] : p.previewImg;
    return `
      <button type="button"
              class="cx-thumb-btn ${idx === activeIdx ? 'is-active' : ''}"
              data-jump-idx="${idx}"
              aria-pressed="${idx === activeIdx ? 'true' : 'false'}">
        <img src="${thumbSrc}" alt="" loading="lazy" decoding="async" />
        <span class="cx-thumb-num">${p.index}</span>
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
    const p = visibleProjects[activeIdx];
    if (p) openConceptCaseStudy(p.id);
  };

  deck.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const p = visibleProjects[activeIdx];
      if (p) openConceptCaseStudy(p.id);
    }
  };
}

function updateInfo(instant = false) {
  const p = visibleProjects[activeIdx] || visibleProjects[0];
  if (!p) return;

  const isAr = currentLang === 'ar';
  const counterEl = document.getElementById('cx-deck-counter');
  const badgeTextEl = document.getElementById('cx-deck-badge-text');
  const swatchEl = document.getElementById('cx-deck-swatch');
  const titleEl = document.getElementById('cx-deck-title');
  const catEl = document.getElementById('cx-deck-cat');
  const descEl = document.getElementById('cx-deck-desc');
  const textBlock = document.getElementById('cx-deck-text-block');
  const liveBtn = document.getElementById('cx-deck-live');
  const liveLabel = document.getElementById('cx-deck-live-label');
  const liveIcon = document.getElementById('cx-deck-live-icon');
  const detailsBtn = document.getElementById('cx-deck-details');
  const railFill = document.getElementById('cx-deck-rail-fill');

  if (counterEl) {
    counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(visibleProjects.length).padStart(2, '0')}`;
  }
  if (swatchEl) swatchEl.style.background = p.accentColor;
  if (badgeTextEl) {
    badgeTextEl.textContent = p.badgeType
      ? (p.badgeType[currentLang] || p.badgeType.ar)
      : (p.category[currentLang] || p.category.ar);
  }
  if (railFill) {
    railFill.style.width = `${((activeIdx + 1) / visibleProjects.length) * 100}%`;
    railFill.style.background = p.accentColor || 'var(--c-sand)';
  }

  const applyCopy = () => {
    if (titleEl) titleEl.textContent = p.title[currentLang] || p.title.ar;
    if (catEl) catEl.textContent = p.category[currentLang] || p.category.ar;
    if (descEl) {
      const full = p.short[currentLang] || p.short.ar;
      descEl.textContent = full.split('\n')[0];
    }
    if (liveBtn) {
      liveBtn.href = p.url;
      liveBtn.setAttribute('aria-label', `${p.title[currentLang] || p.title.ar} — ${isAr ? 'فتح الرابط' : 'Open link'}`);
    }
    if (liveLabel) {
      const txt = p.ctaText
        ? (p.ctaText[currentLang] || p.ctaText.ar)
        : (isAr ? 'معاينة المشروع' : 'View Project');
      liveLabel.innerHTML = `<span>${txt}</span><span>${txt}</span>`;
    }
    if (liveIcon) {
      liveIcon.className = `${p.ctaIcon || 'fa-solid fa-arrow-up-right-from-square'} cx-arr-out`;
    }
    if (detailsBtn) {
      const dTxt = isAr ? 'التفاصيل' : 'Case Study';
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
    setTimeout(applyCopy, 150);
  }

  document.querySelectorAll('.cx-deck-slide').forEach((slide, i) => {
    slide.classList.toggle('is-active', i === activeIdx);
    slide.classList.toggle('is-under', i < activeIdx);
  });

  document.querySelectorAll('.cx-thumb-btn').forEach((btn, i) => {
    const active = i === activeIdx;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    if (active && window.innerWidth <= 1024) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
}

function setActiveSlide(idx, scrollTrack = false) {
  if (!visibleProjects.length) return;
  const clamped = ((idx % visibleProjects.length) + visibleProjects.length) % visibleProjects.length;
  activeIdx = clamped;
  updateInfo(false);

  if (scrollTrack && window.innerWidth > 1024 && visibleProjects.length > 1) {
    const track = document.getElementById('cx-work-track');
    if (track) {
      const top = track.offsetTop;
      const dist = track.offsetHeight - window.innerHeight;
      if (dist > 0) {
        jumpLockUntil = Date.now() + 950;
        const targetY = top + (dist * ((activeIdx + 0.25) / visibleProjects.length));
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    }
  }
}

function applyFilter(filter, shouldScrollToDeck = false) {
  activeFilter = filter;
  visibleProjects = getFiltered(filter);
  activeIdx = 0;

  document.querySelectorAll('.cx-filter-btn').forEach(btn => {
    const isAct = btn.getAttribute('data-filter') === filter;
    btn.classList.toggle('is-active', isAct);
    btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
  });

  buildTrackHeight();
  renderSlides();
  updateInfo(true);
  bindScrollTrigger();
  ScrollTrigger.refresh();

  if (shouldScrollToDeck) {
    const work = document.getElementById('cx-work-track');
    if (work) {
      jumpLockUntil = Date.now() + 800;
      work.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

export function initConceptShowcase() {
  currentLang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';

  // Filter buttons
  document.querySelectorAll('.cx-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter') || 'all';
      applyFilter(f, false);
    });
  });

  buildTrackHeight();
  renderSlides();
  updateInfo(true);
  bindScrollTrigger();

  const prevBtn = document.getElementById('cx-prev-btn');
  const nextBtn = document.getElementById('cx-next-btn');
  if (prevBtn) prevBtn.addEventListener('click', () => setActiveSlide(activeIdx - 1, true));
  if (nextBtn) nextBtn.addEventListener('click', () => setActiveSlide(activeIdx + 1, true));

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

  // Resize listener to toggle pinned track cleanly
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildTrackHeight();
      bindScrollTrigger();
      ScrollTrigger.refresh();
    }, 180);
  });

  window.addEventListener('languagechange', (e) => {
    currentLang = e.detail.lang;
    renderSlides();
    updateInfo(true);
  });

  return {
    jumpToId(id) {
      if (activeFilter !== 'all') applyFilter('all', false);
      const idx = visibleProjects.findIndex(p => p.id === id);
      if (idx >= 0) setActiveSlide(idx, true);
    },
    openCaseStudy: openConceptCaseStudy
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

  if (label) label.textContent = `${p.index} / ${String(PROJECTS_DATA.length).padStart(2, '0')} — ${p.client}`;

  const waText = isAr
    ? `مساء الخير، شوفت مشروع "${title}" في أعمال 7P Studio وحابب أعمل موقع مشابه.`
    : `Hello 7P Studio, I saw "${title}" and would like to discuss a similar project.`;

  let mediaHTML = '';
  if (p.isApp && Array.isArray(p.appScreenshots)) {
    mediaHTML = `<div class="cx-cs-dual">${p.appScreenshots.map(s => `<img src="${s}" alt="${title}" loading="lazy" />`).join('')}</div>`;
  } else if (p.mobileImg) {
    mediaHTML = `
      <div class="cx-cs-media-pair">
        <div class="cx-cs-media"><img src="${p.previewImg}" alt="${title} — desktop" loading="lazy" /></div>
        <div class="cx-cs-media cx-cs-mobile-shot"><img src="${p.mobileImg}" alt="${title} — mobile" loading="lazy" /></div>
      </div>`;
  } else if (p.secondaryImg) {
    mediaHTML = `
      <div class="cx-cs-media"><img src="${p.previewImg}" alt="${title}" loading="lazy" /></div>
      <div class="cx-cs-media"><img src="${p.secondaryImg}" alt="${title} — preview" loading="lazy" /></div>`;
  } else {
    mediaHTML = `<div class="cx-cs-media"><img src="${p.previewImg}" alt="${title}" loading="lazy" /></div>`;
  }

  const ctaTxt = p.ctaText
    ? (p.ctaText[currentLang] || p.ctaText.ar)
    : (isAr ? 'فتح الرابط الحي' : 'Open Live Site');

  body.innerHTML = `
    <div class="cx-cs-title-row">
      <span class="cx-deck-badge">
        <span class="cx-deck-swatch" style="background:${p.accentColor}"></span>
        <span>${p.badgeType ? (p.badgeType[currentLang] || p.badgeType.ar) : cat}</span>
      </span>
      <h3 class="cx-cs-title" id="cx-cs-title">${title}</h3>
    </div>
    <dl class="cx-cs-meta">
      <div><dt>${isAr ? 'العميل / المشروع' : 'Project'}</dt><dd>${p.client}</dd></div>
      <div><dt>${isAr ? 'التصنيف' : 'Category'}</dt><dd>${cat}</dd></div>
      <div><dt>${isAr ? 'الحالة' : 'Status'}</dt><dd>${status}</dd></div>
    </dl>
    ${mediaHTML}
    <div class="cx-cs-block">
      <h4>${isAr ? 'نبذة المشروع' : 'Overview'}</h4>
      <p>${p.short[currentLang] || p.short.ar}</p>
    </div>
    ${cs.idea ? `<div class="cx-cs-block"><h4>${isAr ? 'الفكرة والهدف' : 'Concept'}</h4><p>${cs.idea[currentLang] || cs.idea.ar}</p></div>` : ''}
    ${cs.solution ? `<div class="cx-cs-block"><h4>${isAr ? 'التنفيذ' : 'Execution'}</h4><p>${cs.solution[currentLang] || cs.solution.ar}</p></div>` : ''}
    ${cs.note ? `<div class="cx-cs-note">${cs.note[currentLang] || cs.note.ar}</div>` : ''}
    <div class="cx-cs-block">
      <h4>${isAr ? 'المميزات الفعلية' : 'Implemented Features'}</h4>
      <div class="cx-cs-tags">${tags.map(t => `<span>${t}</span>`).join('')}</div>
    </div>
    ${cs.verifiedStack ? `<div class="cx-cs-block"><h4>${isAr ? 'البيئة والتقنيات المؤكدة' : 'Verified Environment'}</h4><p>${cs.verifiedStack[currentLang] || cs.verifiedStack.ar}</p></div>` : ''}
    <div class="cx-cs-actions">
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="cx-btn cx-btn-primary">
        <span class="cx-btn-label"><span>${ctaTxt}</span><span>${ctaTxt}</span></span>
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
  const closeEl = document.getElementById('cx-cs-close');
  if (closeEl) closeEl.focus();
}

export function closeConceptCaseStudy() {
  const backdrop = document.getElementById('cx-cs-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}
