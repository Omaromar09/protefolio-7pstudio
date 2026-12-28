// ==========================================================================
// 7P STUDIO — SCENES 5, 6, 7: SERVICES, 6-STEP PROCESS, PARTNERS, PROOF
// Distinct bespoke visual states per real service, scroll-driven process
// timeline, equal Omar/Mostafa split with central orbital arc, strictly
// separated verified client reviews vs. TikTok community comments.
// ==========================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES_DATA, PROCESS_STAGES, PARTNERS_DATA } from '../data/studioData.js';
import { VERIFIED_CLIENT_REVIEWS, TIKTOK_SOCIAL_FEEDBACK } from '../utils/testimonials.js';
import { getLanguage } from '../utils/i18n.js';

// Bespoke architectural visual schematic per real service (NOT identical cards!)
function getServiceSchematic(srv, isAr) {
  switch (srv.id) {
    case 'websites-ecommerce':
      return `
        <div class="srv-viz srv-viz-browser">
          <div class="srv-viz-chrome"><span></span><span></span><span></span><i>7pstudio.tech</i></div>
          <div class="srv-viz-screen">
            <img src="${srv.previewImg}" alt="${isAr ? srv.title.ar : srv.title.en}" loading="lazy" />
            <div class="srv-viz-grid-lines" aria-hidden="true"></div>
          </div>
        </div>`;
    case 'ui-ux-redesign':
      return `
        <div class="srv-viz srv-viz-layers">
          <div class="srv-layer srv-layer-wire" aria-hidden="true">
            <div class="wire-bar"></div><div class="wire-cols"><span></span><span></span></div>
          </div>
          <div class="srv-layer srv-layer-ui">
            <img src="${srv.previewImg}" alt="${isAr ? srv.title.ar : srv.title.en}" loading="lazy" />
          </div>
        </div>`;
    case 'maintenance-bugfix':
      return `
        <div class="srv-viz srv-viz-diag">
          <div class="srv-diag-media">
            <img src="${srv.previewImg}" alt="${isAr ? srv.title.ar : srv.title.en}" loading="lazy" />
          </div>
          <div class="srv-diag-panel" aria-hidden="true">
            <div class="srv-diag-row"><span>Layout</span><b style="width:94%"></b></div>
            <div class="srv-diag-row"><span>Mobile</span><b style="width:88%"></b></div>
            <div class="srv-diag-row"><span>Assets</span><b style="width:91%"></b></div>
          </div>
        </div>`;
    case 'whatsapp-menus':
      return `
        <div class="srv-viz srv-viz-wa">
          <div class="srv-wa-media">
            <img src="${srv.previewImg}" alt="${isAr ? srv.title.ar : srv.title.en}" loading="lazy" />
          </div>
          <div class="srv-wa-bubble" aria-hidden="true">
            <i class="fa-brands fa-whatsapp"></i>
            <div>
              <strong>${isAr ? 'ملخص طلب جديد' : 'New Order Draft'}</strong>
              <span>${isAr ? 'المنتج · الكمية · الإجمالي' : 'Item · Qty · Total'}</span>
            </div>
          </div>
        </div>`;
    case 'interactive-3d':
      return `
        <div class="srv-viz srv-viz-3d">
          <div class="srv-3d-frame">
            <img src="${srv.previewImg}" alt="${isAr ? srv.title.ar : srv.title.en}" loading="lazy" />
          </div>
          <div class="srv-3d-ring srv-3d-ring-a" aria-hidden="true"></div>
          <div class="srv-3d-ring srv-3d-ring-b" aria-hidden="true"></div>
          <span class="srv-3d-orb" aria-hidden="true"></span>
        </div>`;
    case 'android-apps':
    default:
      return `
        <div class="srv-viz srv-viz-app">
          <div class="srv-app-phone srv-app-back" aria-hidden="true">
            <img src="/projects/raw/wazakkir-quran-raw.png?v=2" alt="" loading="lazy" />
          </div>
          <div class="srv-app-phone srv-app-front">
            <img src="${srv.previewImg}" alt="${isAr ? srv.title.ar : srv.title.en}" loading="lazy" />
          </div>
        </div>`;
  }
}

export function initCinematicSections() {
  let activeServiceIdx = 0;
  let activeProcessIdx = 0;
  let activeReviewIdx = 0;
  let partnerTweens = [];

  function renderServices() {
    const listEl = document.getElementById('cine-srv-list');
    const stageEl = document.getElementById('cine-srv-stage');
    if (!listEl || !stageEl) return;

    const isAr = getLanguage() === 'ar';

    listEl.innerHTML = SERVICES_DATA.map((srv, idx) => `
      <button type="button"
              class="cine-srv-row ${idx === activeServiceIdx ? 'is-active' : ''}"
              data-srv-idx="${idx}"
              aria-expanded="${idx === activeServiceIdx ? 'true' : 'false'}">
        <span class="cine-srv-idx">${srv.index}</span>
        <span class="cine-srv-main">
          <strong>${isAr ? srv.title.ar : srv.title.en}</strong>
          <span class="cine-srv-inline-desc">${isAr ? srv.desc.ar : srv.desc.en}</span>
        </span>
        <span class="cine-srv-arrow" aria-hidden="true">
          <i class="fa-solid ${isAr ? 'fa-arrow-left' : 'fa-arrow-right'}"></i>
        </span>
      </button>
    `).join('');

    const updateStage = (idx) => {
      activeServiceIdx = idx;
      const srv = SERVICES_DATA[idx] || SERVICES_DATA[0];
      listEl.querySelectorAll('.cine-srv-row').forEach((btn, i) => {
        const act = i === idx;
        btn.classList.toggle('is-active', act);
        btn.setAttribute('aria-expanded', act ? 'true' : 'false');
      });

      stageEl.innerHTML = `
        <div class="cine-srv-viz-wrap" key="${srv.id}">
          ${getServiceSchematic(srv, isAr)}
          <div class="cine-srv-caption">
            <span class="cine-srv-ref">${isAr ? srv.previewLabel.ar : srv.previewLabel.en}</span>
            <p>${isAr ? srv.deliverables.ar : srv.deliverables.en}</p>
          </div>
        </div>
      `;
    };

    listEl.querySelectorAll('.cine-srv-row').forEach((btn) => {
      const idx = Number(btn.getAttribute('data-srv-idx'));
      btn.addEventListener('click', () => updateStage(idx));
      btn.addEventListener('mouseenter', () => {
        if (window.matchMedia('(pointer: fine)').matches) updateStage(idx);
      });
      btn.addEventListener('focus', () => updateStage(idx));
    });

    updateStage(activeServiceIdx);
  }

  function renderProcess() {
    const railEl = document.getElementById('cine-proc-rail');
    const detailEl = document.getElementById('cine-proc-detail');
    const fillEl = document.getElementById('cine-proc-fill');
    const orbEl = document.getElementById('cine-proc-orb');
    const sec = document.getElementById('scene-process');
    if (!railEl || !detailEl) return;

    const isAr = getLanguage() === 'ar';
    const stageVisualIcons = [
      'fa-compass', 'fa-bezier-curve', 'fa-code', 'fa-sliders', 'fa-rocket', 'fa-life-ring'
    ];

    railEl.innerHTML = PROCESS_STAGES.map((st, idx) => `
      <button type="button"
              class="cine-proc-step ${idx === activeProcessIdx ? 'is-active' : (idx < activeProcessIdx ? 'is-done' : '')}"
              data-proc-idx="${idx}"
              aria-pressed="${idx === activeProcessIdx ? 'true' : 'false'}">
        <span class="cine-proc-num">${st.num}</span>
        <span class="cine-proc-name">${isAr ? st.title.ar : st.title.en}</span>
      </button>
    `).join('');

    const stageOutputs = isAr
      ? [
          'ملخص واضح للنطاق والأقسام والجدول الزمني',
          'اتجاه بصري وتصميم شاشات رئيسية للمراجعة',
          'نسخة تفاعلية تعمل فعلياً على الموبايل والكمبيوتر',
          'مراجعة الأداء والروابط والتجاوب على المقاسات المختلفة',
          'موقع حي مربوط بالدومين والاستضافة وجاهز للاستخدام',
          'متابعة وصيانة وتعديلات حسب الاتفاق بعد الإطلاق'
        ]
      : [
          'Clear scope summary, sitemap, and timeline',
          'Visual direction and core screens for review',
          'Working interactive build across mobile & desktop',
          'Verified links, layout responsiveness, and loading',
          'Live deployed site connected to your domain',
          'Post-launch updates and support as agreed'
        ];

    // Create detail DOM ONCE (zero innerHTML thrashing on scroll!)
    detailEl.innerHTML = `
      <div class="cine-proc-visual" aria-hidden="true">
        <div class="cine-proc-orbit-disc">
          <span class="cine-proc-ring" id="cine-proc-ring"></span>
          <span class="cine-proc-big-num" id="cine-proc-big-num"></span>
          <i id="cine-proc-icon" class="fa-solid fa-compass"></i>
        </div>
      </div>
      <div class="cine-proc-copy" id="cine-proc-copy">
        <span class="cine-proc-meta" id="cine-proc-meta" dir="ltr"></span>
        <h3 id="cine-proc-h3"></h3>
        <p id="cine-proc-desc"></p>
        <div class="cine-proc-output">
          <strong>${isAr ? 'ما تستلمه:' : 'What you receive:'}</strong>
          <span id="cine-proc-out"></span>
        </div>
      </div>
    `;

    const bigNumEl = document.getElementById('cine-proc-big-num');
    const iconEl = document.getElementById('cine-proc-icon');
    const metaEl = document.getElementById('cine-proc-meta');
    const h3El = document.getElementById('cine-proc-h3');
    const descEl = document.getElementById('cine-proc-desc');
    const outEl = document.getElementById('cine-proc-out');
    const ringEl = document.getElementById('cine-proc-ring');
    const copyEl = document.getElementById('cine-proc-copy');
    const stepBtns = [...railEl.querySelectorAll('.cine-proc-step')];

    const updateProgressRail = (progress01) => {
      const clamped = Math.max(0, Math.min(1, progress01));
      if (fillEl) fillEl.style.transform = `scaleX(${Math.max(0.04, clamped).toFixed(4)})`;
      if (orbEl) orbEl.style.insetInlineStart = `${(clamped * 100).toFixed(2)}%`;
      if (ringEl) ringEl.style.transform = `rotate(${(clamped * 360).toFixed(1)}deg)`;
    };

    const applyActive = (idx, animate = true) => {
      activeProcessIdx = Math.max(0, Math.min(PROCESS_STAGES.length - 1, idx));
      const st = PROCESS_STAGES[activeProcessIdx];

      stepBtns.forEach((b, i) => {
        b.classList.toggle('is-active', i === activeProcessIdx);
        b.classList.toggle('is-done', i < activeProcessIdx);
        b.setAttribute('aria-pressed', i === activeProcessIdx ? 'true' : 'false');
      });

      if (bigNumEl) bigNumEl.textContent = st.num;
      if (iconEl) iconEl.className = `fa-solid ${stageVisualIcons[activeProcessIdx] || 'fa-circle'}`;
      if (metaEl) metaEl.textContent = `${st.num} / 06`;
      if (h3El) h3El.textContent = isAr ? st.title.ar : st.title.en;
      if (descEl) descEl.textContent = isAr ? st.desc.ar : st.desc.en;
      if (outEl) outEl.textContent = stageOutputs[activeProcessIdx];

      if (animate && copyEl && copyEl.animate) {
        copyEl.animate(
          [
            { opacity: 0.35, transform: 'translate3d(0, 10px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' }
          ],
          { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
    };

    const procOuter = document.getElementById('cine-proc-track-outer');
    let pTop = 0;
    let pLen = 1;
    const cacheProcBounds = () => {
      if (!procOuter) return;
      const r = procOuter.getBoundingClientRect();
      pTop = r.top + window.scrollY;
      pLen = Math.max(1, r.height - window.innerHeight);
    };

    stepBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-proc-idx'));
        const targetP = idx / Math.max(1, PROCESS_STAGES.length - 1);
        if (procOuter && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          cacheProcBounds();
          window.scrollTo({ top: Math.round(pTop + targetP * pLen), behavior: 'smooth' });
        } else {
          applyActive(idx);
          updateProgressRail(targetP);
        }
      });
    });

    applyActive(activeProcessIdx, false);
    updateProgressRail(activeProcessIdx / Math.max(1, PROCESS_STAGES.length - 1));
    cacheProcBounds();

    window.__cineProcScroll = (scrollY) => {
      if (!procOuter || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (scrollY < pTop - window.innerHeight || scrollY > pTop + pLen + window.innerHeight) return;
      const p = Math.max(0, Math.min(1, (scrollY - pTop) / pLen));
      updateProgressRail(p);
      const mapped = Math.min(PROCESS_STAGES.length - 1, Math.floor(p * PROCESS_STAGES.length));
      if (mapped !== activeProcessIdx) applyActive(mapped, true);
    };
    window.__cineProcResize = cacheProcBounds;
  }

  function renderPartners() {
    partnerTweens.forEach((tw) => {
      tw.scrollTrigger?.kill();
      tw.kill();
    });
    partnerTweens = [];

    const mount = document.getElementById('cine-partners-stage');
    if (!mount) return;
    const isAr = getLanguage() === 'ar';
    const omar = PARTNERS_DATA[0];
    const mostafa = PARTNERS_DATA[1];

    mount.innerHTML = `
      <div class="cine-partner-side cine-partner-left" id="cine-partner-omar">
        <div class="cine-partner-mono" aria-hidden="true">${omar.monogram}</div>
        <div class="cine-partner-info">
          <span class="cine-partner-role">${isAr ? omar.role.ar : omar.role.en}</span>
          <h3>${isAr ? omar.nameAr : omar.nameEn}</h3>
          <p class="cine-partner-alt">${isAr ? omar.nameEn : omar.nameAr}</p>
          <a href="${omar.portfolioUrl}" target="_blank" rel="noopener noreferrer" class="cine-btn is-outline-dark">
            <span>${isAr ? 'زيارة البورتفوليو' : 'Visit Portfolio'}</span>
            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </div>
      </div>

      <div class="cine-partners-axis" aria-hidden="true">
        <svg viewBox="0 0 80 360" preserveAspectRatio="none">
          <path d="M40 0 C 8 90, 72 270, 40 360" fill="none" stroke="rgba(217,188,144,0.45)" stroke-width="1.2" />
        </svg>
        <span class="cine-partner-sphere" id="cine-partner-sphere"></span>
      </div>

      <div class="cine-partner-side cine-partner-right" id="cine-partner-mostafa">
        <div class="cine-partner-mono" aria-hidden="true">${mostafa.monogram}</div>
        <div class="cine-partner-info">
          <span class="cine-partner-role">${isAr ? mostafa.role.ar : mostafa.role.en}</span>
          <h3>${isAr ? mostafa.nameAr : mostafa.nameEn}</h3>
          <p class="cine-partner-alt">${isAr ? mostafa.nameEn : mostafa.nameAr}</p>
        </div>
      </div>
    `;

    // Scroll-driven opposing entrance & champagne sphere travel between both partners!
    const sec = document.getElementById('scene-partners');
    if (sec && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const omarEl = document.getElementById('cine-partner-omar');
      const mostafaEl = document.getElementById('cine-partner-mostafa');
      const sphereEl = document.getElementById('cine-partner-sphere');
      const isRtl = document.documentElement.dir === 'rtl';
      const xShift = window.innerWidth <= 860 ? 22 : 64;

      partnerTweens.push(
        gsap.fromTo(omarEl,
          { x: isRtl ? xShift : -xShift, opacity: 0.35 },
          {
            x: 0, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: sec, start: 'top 85%', end: 'center 52%', scrub: 0.5 }
          }
        )
      );
      partnerTweens.push(
        gsap.fromTo(mostafaEl,
          { x: isRtl ? -xShift : xShift, opacity: 0.35 },
          {
            x: 0, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: sec, start: 'top 85%', end: 'center 52%', scrub: 0.5 }
          }
        )
      );
      if (sphereEl) {
        partnerTweens.push(
          gsap.fromTo(sphereEl,
            { top: '6%', scale: 0.85 },
            {
              top: '92%', scale: 1.15, ease: 'none',
              scrollTrigger: { trigger: sec, start: 'top 80%', end: 'bottom 25%', scrub: 0.45 }
            }
          )
        );
      }
    }
  }

  function renderProof() {
    const revStage = document.getElementById('cine-client-review-stage');
    const tikGrid = document.getElementById('cine-tiktok-grid');
    const isAr = getLanguage() === 'ar';

    if (revStage) {
      const total = VERIFIED_CLIENT_REVIEWS.length;
      activeReviewIdx = ((activeReviewIdx % total) + total) % total;
      const r = VERIFIED_CLIENT_REVIEWS[activeReviewIdx];
      const name = isAr ? r.name_ar : r.name_en;
      const biz = isAr ? r.business_ar : r.business_en;
      const role = isAr ? r.role_ar : r.role_en;
      const quote = isAr ? r.quote_ar : r.quote_en;
      const initials = name.slice(0, 2);

      revStage.innerHTML = `
        <div class="cine-rev-tabs" role="tablist" aria-label="${isAr ? 'اختر رأي عميل' : 'Select client review'}">
          ${VERIFIED_CLIENT_REVIEWS.map((item, i) => `
            <button type="button"
                    class="cine-rev-tab ${i === activeReviewIdx ? 'is-active' : ''}"
                    data-rev-idx="${i}"
                    role="tab"
                    aria-selected="${i === activeReviewIdx}">
              ${isAr ? item.business_ar : item.business_en}
            </button>
          `).join('')}
        </div>

        <article class="cine-rev-card">
          <div class="cine-rev-meta">
            <span>${isAr ? r.source_ar : r.source_en}</span>
            <span class="cine-rev-count" dir="ltr">${String(activeReviewIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span>
          </div>
          <blockquote class="cine-rev-quote">“${quote}”</blockquote>
          <div class="cine-rev-foot">
            <div class="cine-rev-author">
              <span class="cine-rev-avatar">
                ${r.avatar ? `<img src="${r.avatar}" alt="${name}" loading="lazy" />` : `<b>${initials}</b>`}
              </span>
              <div>
                <strong>${name}</strong>
                <span>${role} — ${biz}</span>
              </div>
            </div>
            <div class="cine-rev-controls">
              <a href="${r.link}" target="_blank" rel="noopener noreferrer" class="cine-btn-mini">
                <span>${isAr ? 'المشروع' : 'Project'}</span>
                <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              </a>
              <button type="button" class="cine-icon-round" id="cine-rev-prev" aria-label="${isAr ? 'السابق' : 'Previous'}">
                <i class="fa-solid ${isAr ? 'fa-arrow-right' : 'fa-arrow-left'}"></i>
              </button>
              <button type="button" class="cine-icon-round" id="cine-rev-next" aria-label="${isAr ? 'التالي' : 'Next'}">
                <i class="fa-solid ${isAr ? 'fa-arrow-left' : 'fa-arrow-right'}"></i>
              </button>
            </div>
          </div>
        </article>
      `;

      revStage.querySelectorAll('.cine-rev-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeReviewIdx = Number(btn.getAttribute('data-rev-idx'));
          renderProof();
        });
      });
      document.getElementById('cine-rev-prev')?.addEventListener('click', () => {
        activeReviewIdx = (activeReviewIdx - 1 + total) % total;
        renderProof();
      });
      document.getElementById('cine-rev-next')?.addEventListener('click', () => {
        activeReviewIdx = (activeReviewIdx + 1) % total;
        renderProof();
      });
    }

    if (tikGrid) {
      tikGrid.innerHTML = TIKTOK_SOCIAL_FEEDBACK.map((item) => `
        <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="cine-tik-card">
          <p class="cine-tik-quote">“${isAr ? item.quote_ar : item.quote_en}”</p>
          <div class="cine-tik-author">
            <span class="cine-tik-avatar">
              <img src="${item.avatar}?v=2" alt="${isAr ? item.name_ar : item.name_en}" loading="lazy" />
            </span>
            <div>
              <strong>${isAr ? item.name_ar : item.name_en}</strong>
              <span>${isAr ? item.role_ar : item.role_en}</span>
            </div>
          </div>
        </a>
      `).join('');
    }
  }

  function renderAll() {
    renderServices();
    renderProcess();
    renderPartners();
    renderProof();
  }

  window.addEventListener('languagechange', () => {
    renderAll();
    setTimeout(() => {
      window.__cineRefreshLayout?.();
      ScrollTrigger.refresh();
    }, 100);
  });

  renderAll();
}
