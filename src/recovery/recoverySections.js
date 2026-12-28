// ==========================================================================
// 7P STUDIO 2.0 — RECOVERY SECTIONS CONTROLLER
// Handles:
// - Interactive 2-part Services preview (with mobile accordion)
// - Compact interactive 6-stage Process sequence
// - Refined typographic Partners (Omar Mohamed & Mostafa Gad — zero fake data)
// - Single-featured authentic Client Testimonials carousel (zero fake stars)
// - Separated compact TikTok Community feedback strip (zero fake stars)
// ==========================================================================

import { SERVICES_DATA, PROCESS_STAGES, PARTNERS_DATA } from '../data/studioData.js';
import { VERIFIED_CLIENT_REVIEWS, TIKTOK_SOCIAL_FEEDBACK } from '../utils/testimonials.js';

const PROCESS_VISUALS = [
  { img: '/projects/elvaranda-full-preview.jpg', label: { ar: 'تحديد النطاق والأهداف', en: 'Scoping & Objectives' } },
  { img: '/projects/elara-preview.jpg', label: { ar: 'الهوية البصرية والتكوين', en: 'Visual Direction' } },
  { img: '/projects/kayan-preview.jpg', label: { ar: 'تطوير الواجهة والكود', en: 'Frontend & Code' } },
  { img: '/projects/festival-preview.jpg', label: { ar: 'اختبار الموبايل والأداء', en: 'Mobile & QA Testing' } },
  { img: '/projects/flowers-preview.jpg', label: { ar: 'النشر وربط الدومين', en: 'Live Deployment' } },
  { img: '/projects/aya-preview.jpg', label: { ar: 'المتابعة والدعم', en: 'Ongoing Support' } }
];

let activeServiceIdx = 0;
let activeProcessIdx = 0;
let activeReviewIdx = 0;

function renderServices(lang) {
  const listMount = document.getElementById('cx-services-list');
  const previewImg = document.getElementById('cx-srv-preview-img');
  const previewCaption = document.getElementById('cx-srv-preview-caption');
  const previewIdx = document.getElementById('cx-srv-preview-idx');
  if (!listMount) return;

  const isAr = lang === 'ar';

  listMount.innerHTML = SERVICES_DATA.map((srv, idx) => {
    const active = idx === activeServiceIdx;
    return `
      <div class="cx-srv-item ${active ? 'is-active' : ''}" data-srv-idx="${idx}">
        <button type="button"
                class="cx-srv-trigger"
                aria-expanded="${active ? 'true' : 'false'}"
                aria-controls="cx-srv-panel-${idx}">
          <span class="cx-srv-num">${srv.index}</span>
          <span class="cx-srv-title">${isAr ? srv.title.ar : srv.title.en}</span>
          <span class="cx-srv-toggle-icon" aria-hidden="true"></span>
        </button>
        <div class="cx-srv-panel" id="cx-srv-panel-${idx}">
          <div class="cx-srv-panel-inner">
            <p class="cx-srv-desc">${isAr ? srv.desc.ar : srv.desc.en}</p>
            <p class="cx-srv-deliv">${isAr ? srv.deliverables.ar : srv.deliverables.en}</p>
            <div class="cx-srv-mobile-img">
              <img src="${srv.previewImg}" alt="${isAr ? srv.previewLabel.ar : srv.previewLabel.en}" loading="lazy" decoding="async" />
              <span>${isAr ? srv.previewLabel.ar : srv.previewLabel.en}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const updatePreview = (idx) => {
    const srv = SERVICES_DATA[idx];
    if (!srv) return;
    if (previewImg) {
      previewImg.style.opacity = '0.25';
      previewImg.style.transform = 'scale(1.04)';
      setTimeout(() => {
        previewImg.src = srv.previewImg;
        previewImg.alt = isAr ? srv.previewLabel.ar : srv.previewLabel.en;
        previewImg.style.opacity = '1';
        previewImg.style.transform = 'scale(1)';
      }, 140);
    }
    if (previewCaption) previewCaption.textContent = isAr ? srv.previewLabel.ar : srv.previewLabel.en;
    if (previewIdx) previewIdx.textContent = `${srv.index} / ${String(SERVICES_DATA.length).padStart(2, '0')}`;
  };

  const setActive = (idx) => {
    if (idx === activeServiceIdx) return;
    activeServiceIdx = idx;
    listMount.querySelectorAll('.cx-srv-item').forEach((el, i) => {
      const isAct = i === activeServiceIdx;
      el.classList.toggle('is-active', isAct);
      const btn = el.querySelector('.cx-srv-trigger');
      if (btn) btn.setAttribute('aria-expanded', isAct ? 'true' : 'false');
    });
    updatePreview(activeServiceIdx);
  };

  listMount.querySelectorAll('.cx-srv-item').forEach((item, idx) => {
    const btn = item.querySelector('.cx-srv-trigger');
    if (btn) {
      btn.addEventListener('click', () => setActive(idx));
      btn.addEventListener('focus', () => {
        if (window.innerWidth > 1024) setActive(idx);
      });
    }
    item.addEventListener('mouseenter', () => {
      if (window.innerWidth > 1024 && window.matchMedia('(pointer: fine)').matches) {
        setActive(idx);
      }
    });
  });

  // Initial sync
  const initSrv = SERVICES_DATA[activeServiceIdx] || SERVICES_DATA[0];
  if (previewImg) {
    previewImg.src = initSrv.previewImg;
    previewImg.alt = isAr ? initSrv.previewLabel.ar : initSrv.previewLabel.en;
  }
  if (previewCaption) previewCaption.textContent = isAr ? initSrv.previewLabel.ar : initSrv.previewLabel.en;
  if (previewIdx) previewIdx.textContent = `${initSrv.index} / ${String(SERVICES_DATA.length).padStart(2, '0')}`;
}

function renderProcess(lang) {
  const tabsMount = document.getElementById('cx-process-tabs');
  const stageMount = document.getElementById('cx-process-stage');
  const fillEl = document.getElementById('cx-process-fill');
  if (!tabsMount || !stageMount) return;

  const isAr = lang === 'ar';
  const total = PROCESS_STAGES.length;

  const paintStage = () => {
    const st = PROCESS_STAGES[activeProcessIdx] || PROCESS_STAGES[0];
    const vis = PROCESS_VISUALS[activeProcessIdx] || PROCESS_VISUALS[0];

    tabsMount.querySelectorAll('.cx-proc-tab').forEach((btn, i) => {
      const active = i === activeProcessIdx;
      btn.classList.toggle('is-active', active);
      btn.classList.toggle('is-done', i < activeProcessIdx);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (fillEl) {
      fillEl.style.width = `${((activeProcessIdx + 1) / total) * 100}%`;
    }

    stageMount.classList.add('is-swapping');
    setTimeout(() => {
      stageMount.innerHTML = `
        <div class="cx-proc-copy">
          <span class="cx-proc-counter" dir="ltr">${st.num} / ${String(total).padStart(2, '0')}</span>
          <h3 class="cx-proc-title">${isAr ? st.title.ar : st.title.en}</h3>
          <p class="cx-proc-desc">${isAr ? st.desc.ar : st.desc.en}</p>
          <div class="cx-proc-nav">
            <button type="button" class="cx-icon-btn" id="cx-proc-prev" aria-label="${isAr ? 'المرحلة السابقة' : 'Previous stage'}">
              <i class="fa-solid ${isAr ? 'fa-arrow-right' : 'fa-arrow-left'}"></i>
            </button>
            <button type="button" class="cx-icon-btn" id="cx-proc-next" aria-label="${isAr ? 'المرحلة التالية' : 'Next stage'}">
              <i class="fa-solid ${isAr ? 'fa-arrow-left' : 'fa-arrow-right'}"></i>
            </button>
          </div>
        </div>
        <div class="cx-proc-media">
          <img src="${vis.img}" alt="${isAr ? vis.label.ar : vis.label.en}" loading="lazy" decoding="async" />
          <span class="cx-proc-media-cap">${isAr ? vis.label.ar : vis.label.en}</span>
        </div>
      `;
      stageMount.classList.remove('is-swapping');

      const prevBtn = document.getElementById('cx-proc-prev');
      const nextBtn = document.getElementById('cx-proc-next');
      if (prevBtn) prevBtn.addEventListener('click', () => {
        activeProcessIdx = (activeProcessIdx - 1 + total) % total;
        paintStage();
      });
      if (nextBtn) nextBtn.addEventListener('click', () => {
        activeProcessIdx = (activeProcessIdx + 1) % total;
        paintStage();
      });
    }, 120);
  };

  tabsMount.innerHTML = PROCESS_STAGES.map((st, idx) => `
    <button type="button"
            class="cx-proc-tab ${idx === activeProcessIdx ? 'is-active' : ''}"
            data-proc-idx="${idx}"
            role="tab"
            aria-selected="${idx === activeProcessIdx ? 'true' : 'false'}">
      <span class="cx-proc-tab-num">${st.num}</span>
      <span class="cx-proc-tab-label">${isAr ? st.title.ar : st.title.en}</span>
    </button>
  `).join('');

  tabsMount.querySelectorAll('.cx-proc-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      activeProcessIdx = Number(btn.getAttribute('data-proc-idx'));
      paintStage();
    });
  });

  paintStage();
}

function renderPartners(lang) {
  const mount = document.getElementById('cx-partners-grid');
  if (!mount) return;
  const isAr = lang === 'ar';

  mount.innerHTML = PARTNERS_DATA.map((p, i) => {
    const primaryName = isAr ? p.nameAr : p.nameEn;
    const secondaryName = isAr ? p.nameEn : p.nameAr;
    const actionHTML = p.portfolioUrl
      ? `<a href="${p.portfolioUrl}" target="_blank" rel="noopener noreferrer" class="cx-btn cx-btn-ghost cx-partner-link">
           <span class="cx-btn-label"><span>${isAr ? p.portfolioLabel.ar : p.portfolioLabel.en}</span><span>${isAr ? p.portfolioLabel.ar : p.portfolioLabel.en}</span></span>
           <i class="fa-solid fa-arrow-up-right-from-square cx-arr-out" aria-hidden="true"></i>
         </a>`
      : `<span class="cx-partner-status">${isAr ? 'شريك مؤسّس · 7P Studio' : 'Partner · 7P Studio'}</span>`;

    return `
      <article class="cx-partner-card" data-partner="${p.id}">
        <div class="cx-partner-top">
          <span class="cx-partner-idx">0${i + 1}</span>
          <span class="cx-partner-role">${isAr ? p.role.ar : p.role.en}</span>
        </div>
        <div class="cx-partner-monument" aria-hidden="true">${p.monogram}</div>
        <div class="cx-partner-body">
          <h3 class="cx-partner-name">${primaryName}</h3>
          <p class="cx-partner-alt">${secondaryName}</p>
          <div class="cx-partner-foot">${actionHTML}</div>
        </div>
      </article>
    `;
  }).join('');
}

function renderTestimonials(lang) {
  const stage = document.getElementById('cx-testimonial-stage');
  if (!stage) return;

  const isAr = lang === 'ar';
  const total = VERIFIED_CLIENT_REVIEWS.length;
  activeReviewIdx = ((activeReviewIdx % total) + total) % total;
  const r = VERIFIED_CLIENT_REVIEWS[activeReviewIdx];

  const quote = isAr ? r.quote_ar : r.quote_en;
  const name = isAr ? r.name_ar : r.name_en;
  const biz = isAr ? r.business_ar : r.business_en;
  const role = isAr ? r.role_ar : r.role_en;
  const sourceLabel = isAr ? r.source_ar : r.source_en;
  const initials = name.slice(0, 2);

  stage.innerHTML = `
    <div class="cx-rev-top-row">
      <div class="cx-rev-tabs" role="tablist" aria-label="${isAr ? 'اختر رأي عميل' : 'Select client testimonial'}">
        ${VERIFIED_CLIENT_REVIEWS.map((item, idx) => `
          <button type="button"
                  class="cx-rev-tab ${idx === activeReviewIdx ? 'is-active' : ''}"
                  data-rev-idx="${idx}"
                  role="tab"
                  aria-selected="${idx === activeReviewIdx ? 'true' : 'false'}">
            ${isAr ? item.business_ar : item.business_en}
          </button>
        `).join('')}
      </div>
      <span class="cx-rev-counter" dir="ltr">${String(activeReviewIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span>
    </div>

    <blockquote class="cx-rev-quote">“${quote}”</blockquote>

    <div class="cx-rev-bottom">
      <div class="cx-rev-author">
        <div class="cx-rev-avatar">
          ${r.avatar ? `<img src="${r.avatar}" alt="${name}" loading="lazy" decoding="async" />` : `<span>${initials}</span>`}
        </div>
        <div>
          <div class="cx-rev-name">${name}</div>
          <div class="cx-rev-role">${role} — ${biz} · ${sourceLabel}</div>
        </div>
      </div>

      <div class="cx-rev-controls">
        ${r.link ? `
          <a href="${r.link}" target="_blank" rel="noopener noreferrer" class="cx-btn cx-btn-ghost cx-btn-sm">
            <span>${isAr ? 'معاينة المشروع' : 'View Project'}</span>
            <i class="fa-solid fa-arrow-up-right-from-square cx-arr-out" aria-hidden="true"></i>
          </a>
        ` : ''}
        <div class="cx-arrow-pair">
          <button type="button" class="cx-icon-btn" id="cx-rev-prev" aria-label="${isAr ? 'التقييم السابق' : 'Previous review'}">
            <i class="fa-solid ${isAr ? 'fa-arrow-right' : 'fa-arrow-left'}"></i>
          </button>
          <button type="button" class="cx-icon-btn" id="cx-rev-next" aria-label="${isAr ? 'التقييم التالي' : 'Next review'}">
            <i class="fa-solid ${isAr ? 'fa-arrow-left' : 'fa-arrow-right'}"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  stage.querySelectorAll('.cx-rev-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      activeReviewIdx = Number(btn.getAttribute('data-rev-idx'));
      renderTestimonials(lang);
    });
  });

  const prev = document.getElementById('cx-rev-prev');
  const next = document.getElementById('cx-rev-next');
  if (prev) prev.addEventListener('click', () => {
    activeReviewIdx = (activeReviewIdx - 1 + total) % total;
    renderTestimonials(lang);
  });
  if (next) next.addEventListener('click', () => {
    activeReviewIdx = (activeReviewIdx + 1) % total;
    renderTestimonials(lang);
  });
}

function renderSocialFeedback(lang) {
  const grid = document.getElementById('cx-social-strip');
  if (!grid) return;
  const isAr = lang === 'ar';

  grid.innerHTML = TIKTOK_SOCIAL_FEEDBACK.map(item => `
    <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="cx-social-card">
      <p class="cx-social-quote">“${isAr ? item.quote_ar : item.quote_en}”</p>
      <div class="cx-social-author">
        <img src="${item.avatar}" alt="${isAr ? item.name_ar : item.name_en}" loading="lazy" decoding="async" />
        <div>
          <span class="cx-social-name">${isAr ? item.name_ar : item.name_en}</span>
          <span class="cx-social-meta">${isAr ? item.role_ar : item.role_en}</span>
        </div>
      </div>
    </a>
  `).join('');
}

export function initRecoverySections(initialLang = 'ar') {
  renderServices(initialLang);
  renderProcess(initialLang);
  renderPartners(initialLang);
  renderTestimonials(initialLang);
  renderSocialFeedback(initialLang);

  window.addEventListener('languagechange', (e) => {
    const lang = e.detail?.lang || 'ar';
    renderServices(lang);
    renderProcess(lang);
    renderPartners(lang);
    renderTestimonials(lang);
    renderSocialFeedback(lang);
  });
}
