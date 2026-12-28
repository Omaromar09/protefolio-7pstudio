// ==========================================================================
// 7P STUDIO 2.0 — SERVICES, 6-STAGE PROCESS & PARTNERS RENDERERS
// ==========================================================================

import { SERVICES_DATA, PROCESS_STAGES, PARTNERS_DATA } from '../data/studioData.js';
import { getLanguage } from '../utils/i18n.js';

let activeServiceIdx = 0;

export function renderServices(lang = getLanguage()) {
  const listEl = document.getElementById('services-list-mount');
  const previewImg = document.getElementById('service-preview-img');
  const previewCaption = document.getElementById('service-preview-caption');
  const previewIdx = document.getElementById('service-preview-idx');
  if (!listEl) return;

  const isAr = lang === 'ar';

  listEl.innerHTML = SERVICES_DATA.map((svc, idx) => {
    const isActive = idx === activeServiceIdx;
    return `
      <div class="service-row ${isActive ? 'is-active' : ''}" data-svc-idx="${idx}">
        <button type="button"
                class="service-row-trigger"
                aria-expanded="${isActive ? 'true' : 'false'}"
                aria-controls="svc-panel-${svc.id}">
          <span class="service-idx">${svc.index}</span>
          <span class="service-name">${svc.title[lang] || svc.title.ar}</span>
          <span class="service-plus" aria-hidden="true">+</span>
        </button>
        <div class="service-row-panel" id="svc-panel-${svc.id}">
          <div class="service-row-panel-inner">
            <div class="service-row-content">
              <p>${svc.desc[lang] || svc.desc.ar}</p>
              <div class="service-detail-meta">
                <strong>${isAr ? 'نطاق التنفيذ: ' : 'Includes: '}</strong>
                <span>${svc.deliverables[lang] || svc.deliverables.ar}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const updatePreview = (idx) => {
    const svc = SERVICES_DATA[idx] || SERVICES_DATA[0];
    if (previewImg) {
      previewImg.style.opacity = '0.35';
      previewImg.src = svc.previewImg;
      previewImg.alt = svc.title[lang] || svc.title.ar;
      previewImg.onload = () => {
        previewImg.style.opacity = '1';
      };
      if (previewImg.complete) previewImg.style.opacity = '1';
    }
    if (previewCaption) previewCaption.textContent = svc.previewLabel[lang] || svc.previewLabel.ar;
    if (previewIdx) previewIdx.textContent = `${svc.index} / 0${SERVICES_DATA.length}`;
  };

  updatePreview(activeServiceIdx);

  listEl.querySelectorAll('.service-row').forEach(row => {
    const idx = Number(row.getAttribute('data-svc-idx'));
    const btn = row.querySelector('.service-row-trigger');

    row.addEventListener('mouseenter', () => updatePreview(idx));

    btn.addEventListener('click', () => {
      activeServiceIdx = idx;
      listEl.querySelectorAll('.service-row').forEach((r, rIdx) => {
        const active = rIdx === idx;
        r.classList.toggle('is-active', active);
        const tBtn = r.querySelector('.service-row-trigger');
        if (tBtn) tBtn.setAttribute('aria-expanded', active ? 'true' : 'false');
      });
      updatePreview(idx);
    });
  });
}

export function renderProcess(lang = getLanguage()) {
  const mount = document.getElementById('process-stages-mount');
  if (!mount) return;

  mount.innerHTML = PROCESS_STAGES.map((stage, idx) => `
    <div class="process-stage ${idx === 0 ? 'is-reached' : ''}" data-stage-idx="${idx}">
      <span class="stage-num">${stage.num}</span>
      <h3 class="stage-name">${stage.title[lang] || stage.title.ar}</h3>
      <p class="stage-desc">${stage.desc[lang] || stage.desc.ar}</p>
    </div>
  `).join('');
}

export function renderPartners(lang = getLanguage()) {
  const mount = document.getElementById('partners-grid-mount');
  if (!mount) return;

  const isAr = lang === 'ar';

  mount.innerHTML = PARTNERS_DATA.map((p, idx) => {
    const primaryName = isAr ? p.nameAr : p.nameEn;
    const secondaryName = isAr ? p.nameEn : p.nameAr;
    return `
      <article class="partner-monolith">
        <div class="partner-monolith-top">
          <span class="partner-initial-glyph" aria-hidden="true">${p.monogram}</span>
          <span class="partner-role-label">0${idx + 1} · ${p.role[lang] || p.role.ar}</span>
        </div>

        <div class="partner-monolith-bottom">
          <h3 class="partner-name-primary">${primaryName}</h3>
          <span class="partner-name-secondary">${secondaryName}</span>

          <div class="partner-link-row">
            ${p.portfolioUrl ? `
              <a href="${p.portfolioUrl}" target="_blank" rel="noopener noreferrer" class="link-ed">
                <span>${p.portfolioLabel[lang] || p.portfolioLabel.ar} — engomar.tech</span>
                <i class="fa-solid fa-arrow-up-right-from-square arrow-diag"></i>
              </a>
            ` : `
              <span class="partner-no-link">${isAr ? 'شريك في 7P Studio' : 'Partner at 7P Studio'}</span>
            `}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

export function initStudioSections() {
  const run = (lang) => {
    renderServices(lang);
    renderProcess(lang);
    renderPartners(lang);
  };

  run(getLanguage());
  window.addEventListener('languagechange', (e) => run(e.detail.lang));
}
