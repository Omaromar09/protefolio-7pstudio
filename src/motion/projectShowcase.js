// ==========================================================================
// 7P STUDIO 2.0 — SELECTED WORK SHOWCASE & CASE STUDY DRAWER
// Alternating full-width editorial spreads for all 9 projects + sticky filter bar
// + accessible Case Study overlay drawer with full bilingual support.
// ==========================================================================

import { PROJECTS_DATA } from '../data/projects.js';
import { getLanguage, t } from '../utils/i18n.js';

let activeFilter = 'all';
let lastFocusedBeforeDrawer = null;

function buildSimilarWaUrl(project, lang) {
  const name = project.title[lang] || project.title.ar;
  const msg = project.isApp
    ? (lang === 'ar'
      ? `مساء الخير، شوفت "${name}" في أعمال 7P Studio وحابب أستفسر عن تنفيذ تطبيق مشابه.`
      : `Hello 7P Studio, I saw "${name}" in your portfolio and would like to discuss a similar mobile app.`)
    : (lang === 'ar'
      ? `مساء الخير، شوفت مشروع "${name}" في أعمال 7P Studio وحابب أعمل موقع مشابه.`
      : `Hello 7P Studio, I saw "${name}" in your portfolio and would like to build a similar website.`);
  return `https://wa.me/201515047449?text=${encodeURIComponent(msg)}`;
}

function renderVisualHTML(project, lang) {
  const title = project.title[lang] || project.title.ar;
  const cursorLabel = lang === 'ar' ? 'التفاصيل' : 'OPEN';

  if (project.isApp && Array.isArray(project.appScreenshots) && project.appScreenshots.length >= 2) {
    return `
      <div class="spread-dual-app" data-open-cs="${project.id}" data-cursor-label="${cursorLabel}">
        <div class="app-shot-frame">
          <img src="${project.appScreenshots[0]}" alt="${title} — Home" loading="lazy" />
        </div>
        <div class="app-shot-frame">
          <img src="${project.appScreenshots[1]}" alt="${title} — Quran" loading="lazy" />
        </div>
      </div>
    `;
  }

  if (project.mobileImg) {
    return `
      <div class="spread-desktop-mobile">
        <div class="spread-frame spread-frame-landscape" data-open-cs="${project.id}" data-cursor-label="${cursorLabel}">
          <img src="${project.previewImg}" alt="${title}" loading="lazy" />
        </div>
        <div class="spread-mobile-inset">
          <img src="${project.mobileImg}" alt="${title} mobile view" loading="lazy" />
        </div>
      </div>
    `;
  }

  if (project.secondaryImg) {
    return `
      <div class="spread-desktop-mobile">
        <div class="spread-frame ${project.id === 'aya' ? 'spread-frame-portrait' : 'spread-frame-landscape'}" data-open-cs="${project.id}" data-cursor-label="${cursorLabel}">
          <img src="${project.previewImg}" alt="${title}" loading="lazy" />
        </div>
        <div class="spread-mobile-inset">
          <img src="${project.secondaryImg}" alt="${title} detail" loading="lazy" />
        </div>
      </div>
    `;
  }

  const frameClass = project.portraitFrame ? 'spread-frame-portrait' : 'spread-frame-landscape';
  return `
    <div class="spread-frame ${frameClass}" data-open-cs="${project.id}" data-cursor-label="${cursorLabel}">
      <img src="${project.previewImg}" alt="${title}" loading="lazy" />
    </div>
  `;
}

function renderSpreadHTML(project, idx, lang) {
  const isAr = lang === 'ar';
  const title = project.title[lang] || project.title.ar;
  const cat = project.category[lang] || project.category.ar;
  const desc = project.short[lang] || project.short.ar;
  const tags = project.tags[lang] || project.tags.ar;
  const badge = project.badgeType ? (project.badgeType[lang] || project.badgeType.ar) : (project.status[lang] || project.status.ar);
  const ctaLabel = project.ctaText ? (project.ctaText[lang] || project.ctaText.ar) : (isAr ? 'فتح الموقع الحي' : 'Open Live Website');
  const ctaIcon = project.ctaIcon || 'fa-solid fa-arrow-up-right-from-square';
  const waHref = buildSimilarWaUrl(project, lang);
  const totalStr = String(PROJECTS_DATA.length).padStart(2, '0');
  const layoutClass = project.layout === 'wide' ? 'layout-wide' : (project.layout === 'reverse' ? 'layout-reverse' : 'layout-split');
  const navTone = (project.surface === 'ivory' || project.surface === 'sand') ? 'light' : 'dark';
  const isFilteredOut = activeFilter !== 'all' && project.filterGroup !== activeFilter;

  const actionsHTML = `
    <div class="spread-actions">
      <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn-ed btn-primary">
        <span>${ctaLabel}</span>
        <i class="${ctaIcon}"></i>
      </a>
      <button type="button" class="btn-ed btn-outline" data-open-cs="${project.id}">
        <span>${t('csViewCase')}</span>
      </button>
      ${!project.isNonCommercial ? `
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="link-ed">
          <i class="fa-brands fa-whatsapp"></i>
          <span>${t('csRequestSimilar')}</span>
        </a>
      ` : ''}
    </div>
  `;

  if (project.layout === 'wide') {
    return `
      <article id="project-${project.id}"
               class="project-spread ${layoutClass} ${isFilteredOut ? 'is-filtered-out' : ''}"
               data-surface="${project.surface}"
               data-header-theme="${navTone}"
               data-filter-group="${project.filterGroup}">
        <div class="container-wide">
          <div class="spread-grid">
            <div class="spread-meta-top">
              <span class="spread-index-num"><strong>${project.index}</strong> / ${totalStr}</span>
              <span class="spread-status-line">
                <span class="spread-accent-swatch" style="background:${project.accentColor}"></span>
                ${badge}
              </span>
            </div>

            <div class="spread-visual">
              ${renderVisualHTML(project, lang)}
            </div>

            <div class="spread-info-row">
              <div class="spread-info">
                <span class="spread-category">${cat}</span>
                <h3 class="spread-title">${title}</h3>
              </div>
              <div class="spread-info">
                <p class="spread-desc">${desc}</p>
                <div class="spread-features">
                  ${tags.map(tag => `<span>${tag}</span>`).join('')}
                </div>
                ${actionsHTML}
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  return `
    <article id="project-${project.id}"
             class="project-spread ${layoutClass} ${isFilteredOut ? 'is-filtered-out' : ''}"
             data-surface="${project.surface}"
             data-header-theme="${navTone}"
             data-filter-group="${project.filterGroup}">
      <div class="container-wide">
        <div class="spread-grid">
          <div class="spread-visual">
            ${renderVisualHTML(project, lang)}
          </div>
          <div class="spread-info">
            <div class="spread-meta-top">
              <span class="spread-index-num"><strong>${project.index}</strong> / ${totalStr}</span>
              <span class="spread-status-line">
                <span class="spread-accent-swatch" style="background:${project.accentColor}"></span>
                ${badge}
              </span>
            </div>
            <span class="spread-category">${cat}</span>
            <h3 class="spread-title">${title}</h3>
            <p class="spread-desc">${desc}</p>
            <div class="spread-features">
              ${tags.map(tag => `<span>${tag}</span>`).join('')}
            </div>
            ${actionsHTML}
          </div>
        </div>
      </div>
    </article>
  `;
}

export function renderProjectSpreads(lang = getLanguage()) {
  const mount = document.getElementById('project-spreads-mount');
  if (!mount) return;

  mount.innerHTML = PROJECTS_DATA.map((p, i) => renderSpreadHTML(p, i, lang)).join('');

  // Wire case study openers
  mount.querySelectorAll('[data-open-cs]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-open-cs');
      openCaseStudy(id);
    });
  });

  // Quick-jump links in sticky bar
  const jumpEl = document.getElementById('work-quick-jump');
  if (jumpEl) {
    jumpEl.innerHTML = PROJECTS_DATA.map(p => `<a href="#project-${p.id}" title="${p.title[lang] || p.title.ar}">${p.index}</a>`).join('');
  }
}

export function initProjectShowcase() {
  renderProjectSpreads(getLanguage());

  // Filter tabs
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activeFilter = tab.getAttribute('data-filter') || 'all';
      tabs.forEach(btn => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      document.querySelectorAll('.project-spread').forEach(spread => {
        const group = spread.getAttribute('data-filter-group');
        const show = activeFilter === 'all' || group === activeFilter;
        spread.classList.toggle('is-filtered-out', !show);
      });

      // Notify ScrollTrigger of height change
      window.dispatchEvent(new Event('resize'));
    });
  });

  // Case Study drawer close events
  const backdrop = document.getElementById('case-study-backdrop');
  const closeBtn = document.getElementById('cs-close-btn');
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeCaseStudy();
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', closeCaseStudy);
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop?.classList.contains('is-open')) {
      closeCaseStudy();
    }
  });

  window.addEventListener('languagechange', (e) => {
    renderProjectSpreads(e.detail.lang);
  });
}

export function openCaseStudy(projectId) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  const backdrop = document.getElementById('case-study-backdrop');
  const body = document.getElementById('cs-body-mount');
  const titleHead = document.getElementById('cs-header-label');
  if (!project || !backdrop || !body) return;

  const lang = getLanguage();
  const isAr = lang === 'ar';
  const title = project.title[lang] || project.title.ar;
  const cat = project.category[lang] || project.category.ar;
  const status = project.status[lang] || project.status.ar;
  const tags = project.tags[lang] || project.tags.ar;
  const ctaLabel = project.ctaText ? (project.ctaText[lang] || project.ctaText.ar) : t('csOpenLive');
  const ctaIcon = project.ctaIcon || 'fa-solid fa-arrow-up-right-from-square';
  const cs = project.caseStudy || {};

  if (titleHead) titleHead.textContent = `${project.index} / ${String(PROJECTS_DATA.length).padStart(2, '0')} — ${project.client}`;

  const extraShots = [];
  if (project.isApp && Array.isArray(project.appScreenshots)) {
    extraShots.push(...project.appScreenshots);
  } else {
    if (project.mobileImg) extraShots.push(project.mobileImg);
    if (project.secondaryImg) extraShots.push(project.secondaryImg);
  }

  body.innerHTML = `
    <h3 class="cs-title" id="cs-modal-title">${title}</h3>

    <dl class="cs-meta-grid">
      <div class="cs-meta-item">
        <dt>${t('csLabelClient')}</dt>
        <dd>${project.client}</dd>
      </div>
      <div class="cs-meta-item">
        <dt>${t('csLabelCategory')}</dt>
        <dd>${cat}</dd>
      </div>
      <div class="cs-meta-item">
        <dt>${t('csLabelStatus')}</dt>
        <dd>${status}</dd>
      </div>
    </dl>

    <div class="cs-gallery">
      ${!project.isApp ? `
        <div class="cs-gallery-main">
          <img src="${project.previewImg}" alt="${title}" />
        </div>
      ` : ''}
      ${extraShots.length ? `
        <div class="cs-gallery-split">
          ${extraShots.map((src, i) => `<img src="${src}" alt="${title} preview ${i + 1}" />`).join('')}
        </div>
      ` : ''}
    </div>

    ${cs.idea ? `
      <div class="cs-section-block">
        <h4>${t('csLabelIdea')}</h4>
        <p>${cs.idea[lang] || cs.idea.ar}</p>
      </div>
    ` : ''}

    ${cs.solution ? `
      <div class="cs-section-block">
        <h4>${t('csLabelSolution')}</h4>
        <p>${cs.solution[lang] || cs.solution.ar}</p>
      </div>
    ` : ''}

    ${cs.note ? `
      <div class="cs-section-block" style="padding:1.15rem;border:1px solid rgba(200,187,167,0.35);">
        <p>${cs.note[lang] || cs.note.ar}</p>
      </div>
    ` : ''}

    <div class="cs-section-block">
      <h4>${t('csLabelFeatures')}</h4>
      <div class="cs-feature-list">
        ${tags.map((tag, i) => `
          <div class="cs-feature-item">
            <span>0${i + 1}</span>
            ${tag}
          </div>
        `).join('')}
      </div>
    </div>

    ${cs.verifiedStack ? `
      <div class="cs-section-block">
        <h4>${t('csLabelTech')}</h4>
        <p>${cs.verifiedStack[lang] || cs.verifiedStack.ar}</p>
      </div>
    ` : ''}

    <div class="cs-actions">
      <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn-ed btn-primary">
        <span>${ctaLabel}</span>
        <i class="${ctaIcon}"></i>
      </a>
      ${!project.isNonCommercial ? `
        <a href="${buildSimilarWaUrl(project, lang)}" target="_blank" rel="noopener noreferrer" class="btn-ed btn-outline">
          <i class="fa-brands fa-whatsapp"></i>
          <span>${t('csRequestSimilar')}</span>
        </a>
      ` : ''}
      <button type="button" class="link-ed" id="cs-inline-close">${isAr ? 'العودة للأعمال' : 'Back to Work'}</button>
    </div>
  `;

  const inlineClose = document.getElementById('cs-inline-close');
  if (inlineClose) inlineClose.addEventListener('click', closeCaseStudy);

  lastFocusedBeforeDrawer = document.activeElement;
  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-is-open');
  document.body.style.overflow = 'hidden';

  const closeBtn = document.getElementById('cs-close-btn');
  if (closeBtn) closeBtn.focus();
}

export function closeCaseStudy() {
  const backdrop = document.getElementById('case-study-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-is-open');
  document.body.style.overflow = '';
  if (lastFocusedBeforeDrawer && typeof lastFocusedBeforeDrawer.focus === 'function') {
    lastFocusedBeforeDrawer.focus();
  }
}
