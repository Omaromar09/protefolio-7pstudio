// ==========================================================================
// 7P STUDIO — STICKY STACKED LIQUID-GLASS PROJECTS DECK
// Inspired directly by the smooth vertical sticky card-stacking scroll
// mechanics on engomar.tech, upgraded with iOS 26 Liquid Glass materials,
// alternating 2-column spreads, pointer-tracked per-project spotlight sheen,
// magnetic pill CTAs, category filters, and full Case Study drawer.
// Preserves ALL 9 canonical projects verbatim from `src/data/projects.js`.
// ==========================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS_DATA } from '../data/projects.js';

gsap.registerPlugin(ScrollTrigger);

let activeFilter = 'all';
let currentLang = 'ar';
let lastFocus = null;
let deckTriggers = [];

function getFiltered(filter) {
  if (filter === 'all') return [...PROJECTS_DATA];
  return PROJECTS_DATA.filter(p => p.filterGroup === filter);
}

function killDeckTriggers() {
  deckTriggers.forEach(st => st.kill());
  deckTriggers = [];
}

function bindCardEffects(container) {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Pointer-tracked Liquid Glass spotlight (--mx, --my) on hovered card ONLY
  container.querySelectorAll('.cx-stack-card').forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      card.style.setProperty('--mx', `${x.toFixed(1)}%`);
      card.style.setProperty('--my', `${y.toFixed(1)}%`);
    }, { passive: true });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--mx');
      card.style.removeProperty('--my');
    });
  });

  // Subtle magnetic pull on primary card CTA buttons
  container.querySelectorAll('.cx-magnetic').forEach(btn => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

function bindStackScroll() {
  killDeckTriggers();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = [...document.querySelectorAll('#cx-stack-deck .cx-stack-item')];
  if (reduced || items.length <= 1 || window.innerWidth <= 820) {
    items.forEach(item => {
      const card = item.querySelector('.cx-stack-card');
      if (card) gsap.set(card, { clearProps: 'transform,opacity,filter' });
    });
    return;
  }

  // Exact engomar.tech sticky card-stacking cascade:
  // As each newer card scrolls up over the preceding card, the preceding card
  // smoothly recedes into depth (scale down + subtle fade), leaving its top
  // Liquid Glass rim fanned visibly behind the active front card.
  items.forEach((item, i) => {
    const nextItem = items[i + 1];
    const card = item.querySelector('.cx-stack-card');
    if (!nextItem || !card) return;

    const tween = gsap.to(card, {
      scale: 0.935,
      opacity: 0.72,
      ease: 'none',
      scrollTrigger: {
        trigger: nextItem,
        start: 'top 86%',
        end: 'top 18%',
        scrub: 0.35,
        invalidateOnRefresh: true
      }
    });
    if (tween.scrollTrigger) deckTriggers.push(tween.scrollTrigger);
  });
}

function renderDeck() {
  const deck = document.getElementById('cx-stack-deck');
  if (!deck) return;

  const isAr = currentLang === 'ar';
  const list = getFiltered(activeFilter);
  const total = list.length;

  deck.innerHTML = list.map((p, idx) => {
    const title = p.title[currentLang] || p.title.ar;
    const cat = p.category[currentLang] || p.category.ar;
    const badge = p.badgeType ? (p.badgeType[currentLang] || p.badgeType.ar) : cat;
    const tags = (p.tags[currentLang] || p.tags.ar).slice(0, 4);
    const shortFull = p.short[currentLang] || p.short.ar;
    const desc = shortFull.split('\n').slice(0, p.isNonCommercial ? 2 : 1).join(' ');
    const ctaTxt = p.ctaText
      ? (p.ctaText[currentLang] || p.ctaText.ar)
      : (isAr ? 'معاينة المشروع' : 'View Project');
    const detailsTxt = isAr ? 'التفاصيل' : 'Case Study';
    const isReversed = idx % 2 === 1;
    // Clamp rim offset slot so even 9 cards stack cleanly near the top without crowding
    const slot = Math.min(idx, 5);
    const counter = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

    const isDual = p.isApp && Array.isArray(p.appScreenshots) && p.appScreenshots.length >= 2;
    const mediaHTML = isDual
      ? `<div class="cx-stack-dual">
           <img src="${p.appScreenshots[0]}" alt="${title} — home screen" loading="${idx < 2 ? 'eager' : 'lazy'}" decoding="async" />
           <img src="${p.appScreenshots[1]}" alt="${title} — Quran screen" loading="lazy" decoding="async" />
         </div>`
      : `<img src="${p.previewImg}" alt="${title}" loading="${idx < 2 ? 'eager' : 'lazy'}" decoding="async" />`;

    const badgeClass = p.isNonCommercial ? 'cx-status-pill is-charity' : (p.isDemo ? 'cx-status-pill is-demo' : 'cx-status-pill');

    return `
      <div class="cx-stack-item" id="proj-${p.id}" data-project-id="${p.id}" style="--stack-i:${slot};--proj-accent:${p.accentColor}">
        <article class="cx-stack-card cx-glass-card">
          <div class="cx-stack-spotlight" aria-hidden="true"></div>
          <div class="cx-stack-spread ${isReversed ? 'is-reversed' : ''}">
            <div class="cx-stack-media" role="button" tabindex="0" data-open-cs="${p.id}" aria-label="${title} — ${detailsTxt}">
              ${mediaHTML}
              <span class="cx-media-open-pill">${isAr ? 'التفاصيل' : 'Details'}</span>
            </div>

            <div class="cx-stack-info">
              <div class="cx-stack-meta">
                <span class="cx-stack-counter" dir="ltr">${counter}</span>
                <span class="cx-meta-sep" aria-hidden="true">—</span>
                <span class="cx-stack-cat">${cat}</span>
                <span class="${badgeClass}">
                  <span class="cx-deck-swatch" style="background:${p.accentColor}"></span>
                  <span>${badge}</span>
                </span>
              </div>

              <h3 class="cx-stack-title">${title}</h3>
              <p class="cx-stack-desc">${desc}</p>

              <div class="cx-stack-tags">
                ${tags.map(t => `<span class="cx-glass-tag">${t}</span>`).join('')}
              </div>

              <div class="cx-stack-actions">
                <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="cx-btn cx-btn-primary cx-magnetic">
                  <span class="cx-btn-label"><span>${ctaTxt}</span><span>${ctaTxt}</span></span>
                  <i class="${p.ctaIcon || 'fa-solid fa-arrow-up-right-from-square'} cx-arr-out" aria-hidden="true"></i>
                </a>
                <button type="button" class="cx-btn cx-btn-ghost cx-glass-pill" data-open-cs="${p.id}">
                  <span class="cx-btn-label"><span>${detailsTxt}</span><span>${detailsTxt}</span></span>
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    `;
  }).join('');

  deck.querySelectorAll('[data-open-cs]').forEach(el => {
    const id = el.getAttribute('data-open-cs');
    el.addEventListener('click', () => openConceptCaseStudy(id));
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openConceptCaseStudy(id);
        }
      });
    }
  });

  bindCardEffects(deck);
  requestAnimationFrame(() => {
    bindStackScroll();
    ScrollTrigger.refresh();
  });
}

function applyFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.cx-filter-btn').forEach(btn => {
    const isAct = btn.getAttribute('data-filter') === filter;
    btn.classList.toggle('is-active', isAct);
    btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
  });
  renderDeck();
}

export function initConceptShowcase() {
  currentLang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';

  document.querySelectorAll('.cx-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-filter') || 'all'));
  });

  renderDeck();

  // Case Study drawer close handlers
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

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      bindStackScroll();
      ScrollTrigger.refresh();
    }, 200);
  });

  window.addEventListener('languagechange', (e) => {
    currentLang = e.detail.lang;
    renderDeck();
  });

  return {
    jumpToId(id) {
      if (activeFilter !== 'all') applyFilter('all');
      requestAnimationFrame(() => {
        const target = document.getElementById(`proj-${id}`);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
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
      <span class="cx-status-pill ${p.isNonCommercial ? 'is-charity' : (p.isDemo ? 'is-demo' : '')}">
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
        <a href="https://wa.me/201515047449?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer" class="cx-btn cx-btn-ghost cx-glass-pill">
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
  document.getElementById('cx-cs-close')?.focus();
}

export function closeConceptCaseStudy() {
  const backdrop = document.getElementById('cx-cs-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}
