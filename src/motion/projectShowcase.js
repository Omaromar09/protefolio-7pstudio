// ==========================================================================
// 7P STUDIO — INTERACTIVE PINNED PROJECT SHOWCASE
// Fast, preloaded, touch-swipe & responsive tabs showcasing 8 live projects
// ==========================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS_DATA } from '../data/projects.js';
import { getLanguage } from '../utils/i18n.js';

gsap.registerPlugin(ScrollTrigger);

let activeIndex = 0;
let currentSwitchToken = 0;
const preloadedImages = new Set();

/**
 * Preload all project preview images immediately into memory cache
 * Ensures 0ms instant tab switching with no lag or stale images
 */
export function preloadAllProjectImages() {
  if (typeof window === 'undefined') return;
  PROJECTS_DATA.forEach(p => {
    const imgs = [p.previewImg, ...(Array.isArray(p.appScreenshots) ? p.appScreenshots : [])];
    imgs.forEach(src => {
      if (!src || preloadedImages.has(src)) return;
      const img = new Image();
      img.onload = () => preloadedImages.add(src);
      img.src = src;
    });
  });
}

export function initProjectShowcase() {
  const showcaseContainer = document.getElementById('project-showcase-mount');
  if (!showcaseContainer) return;

  preloadAllProjectImages();
  renderShowcaseStructure(showcaseContainer);
  setupShowcaseInteractivity();
}

function renderTabsHTML(lang) {
  return PROJECTS_DATA.map((p, idx) => `
    <button type="button" 
            class="showcase-tab-btn ${idx === activeIndex ? 'is-active' : ''}" 
            data-idx="${idx}"
            role="tab"
            aria-selected="${idx === activeIndex}">
      <span class="tab-dot" style="background: ${p.accentColor}"></span>
      <span class="tab-title">${p.title[lang] || p.title.ar}</span>
    </button>
  `).join('');
}

function getPrimaryCtaLabel(project, lang) {
  if (project.ctaText) {
    return project.ctaText[lang] || project.ctaText.ar;
  }
  return lang === 'ar' ? 'افتح الموقع لايف' : 'Open Live Website';
}

function getPrimaryCtaIcon(project) {
  return project.ctaIcon || 'fa-solid fa-arrow-up-right-from-square';
}

function renderShowcaseStructure(container) {
  const lang = getLanguage();
  const currentProject = PROJECTS_DATA[activeIndex] || PROJECTS_DATA[0];
  const isApp = !!currentProject.isApp;
  const appShots = Array.isArray(currentProject.appScreenshots) && currentProject.appScreenshots.length >= 2
    ? currentProject.appScreenshots
    : [currentProject.previewImg, currentProject.previewImg];

  container.innerHTML = `
    <div class="showcase-shell" id="showcase-shell">
      <!-- Background Ambient Wipe -->
      <div class="showcase-ambient-wipe" id="showcase-ambient-wipe" style="--project-accent: ${currentProject.accentColor}"></div>

      <!-- Top Project Selector Tabs (Quick jump) -->
      <div class="showcase-tabs-nav" role="tablist" aria-label="Projects">
        ${renderTabsHTML(lang)}
      </div>

      <!-- Main Dual Panel Grid -->
      <div class="showcase-grid">
        <!-- Left / Start: 3D Device Mockup Stage -->
        <div class="showcase-mockup-stage ${isApp ? 'is-app-mode' : ''}" id="showcase-mockup-stage">
          <div class="web-mockup-wrap" id="web-mockup-wrap">
            <div class="device-laptop-frame" id="device-laptop-frame">
              <div class="laptop-screen-header">
                <span class="dot-red"></span>
                <span class="dot-yellow"></span>
                <span class="dot-green"></span>
                <div class="laptop-browser-bar">
                  <i class="fa-solid fa-lock"></i>
                  <span class="laptop-url-text" id="laptop-url-text">${currentProject.url.replace('https://', '')}</span>
                </div>
              </div>
              <div class="laptop-screen-inner" id="laptop-screen-inner">
                <img src="${currentProject.previewImg}" 
                     alt="${currentProject.title[lang] || currentProject.title.ar}" 
                     class="mockup-img active" 
                     id="mockup-screen-img" 
                     loading="eager" />
                <div class="screen-glare"></div>
              </div>
              <div class="laptop-base"></div>
            </div>

            <!-- Mobile Complement Mockup -->
            <div class="device-mobile-frame" id="device-mobile-frame">
              <div class="mobile-speaker"></div>
              <div class="mobile-screen-inner">
                <img src="${currentProject.previewImg}" 
                     alt="${currentProject.title[lang] || currentProject.title.ar}" 
                     class="mockup-mobile-img" 
                     id="mockup-mobile-img" 
                     loading="eager" />
              </div>
            </div>
          </div>

          <!-- Mobile App Dual-Screen Showcase (Shown for native mobile apps like Wazakkir) -->
          <div class="app-mockup-wrap" id="app-mockup-wrap">
            <div class="app-screens-grid">
              <div class="app-screen-card">
                <img src="${appShots[0]}" 
                     alt="${currentProject.title[lang] || currentProject.title.ar} - 1" 
                     id="app-screen-img-1" 
                     loading="eager" />
              </div>
              <div class="app-screen-card">
                <img src="${appShots[1]}" 
                     alt="${currentProject.title[lang] || currentProject.title.ar} - 2" 
                     id="app-screen-img-2" 
                     loading="eager" />
              </div>
            </div>

            <a href="${currentProject.url}"
               target="_blank"
               rel="noopener noreferrer"
               class="app-mockup-footer-bar"
               id="app-mockup-footer-link">
              <div class="app-footer-brand">
                <span class="app-footer-icon"><i class="fa-brands fa-android"></i></span>
                <div class="app-footer-meta">
                  <span class="app-footer-title" id="app-footer-title">${currentProject.title[lang] || currentProject.title.ar}</span>
                  <span class="app-footer-sub" id="app-footer-sub">${lang === 'ar' ? 'تطبيق أندرويد مجاني (APK)' : 'Free Android App (APK)'}</span>
                </div>
              </div>
              <span class="app-footer-dl-cta">
                <i class="fa-solid fa-download"></i>
                <span id="app-footer-dl-text">${getPrimaryCtaLabel(currentProject, lang)}</span>
              </span>
            </a>
          </div>
        </div>

        <!-- Right / End: Project Info & Features Panel -->
        <div class="showcase-info-panel chamfer-card" id="showcase-info-panel">
          <div class="panel-header">
            <div class="panel-header-tags" style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <div class="project-category-pill" id="project-category-pill" style="color: ${currentProject.accentColor}; border-color: ${currentProject.accentColor}33; background: ${currentProject.accentColor}12;">
                <span class="category-icon"><i class="fa-solid ${isApp ? 'fa-mobile-screen-button' : 'fa-bolt'}"></i></span>
                <span id="project-category-text">${currentProject.category[lang] || currentProject.category.ar}</span>
              </div>
              <div class="project-partnership-pill" id="project-partnership-pill" style="${currentProject.partnership ? 'display: inline-flex;' : 'display: none;'} align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; font-size: 0.75rem; font-weight: 700; color: #E0A96D; background: rgba(198, 146, 85, 0.15); border: 1px solid rgba(198, 146, 85, 0.35);">
                <i class="fa-solid fa-handshake"></i>
                <span id="project-partnership-text">${currentProject.partnership ? (currentProject.partnership[lang] || currentProject.partnership.ar) : ''}</span>
              </div>
            </div>
          </div>

          <h3 class="project-hero-title" id="project-hero-title">
            ${currentProject.title[lang] || currentProject.title.ar}
          </h3>

          <p class="project-desc" id="project-desc">${currentProject.short[lang] || currentProject.short.ar}</p>

          <div class="project-features-list">
            <span class="features-label" id="showcase-features-label">${lang === 'ar' ? 'أبرز الميزات المُنفّذة:' : 'Key Implemented Features:'}</span>
            <div class="features-chips-wrap" id="features-chips-wrap">
              ${(currentProject.tags[lang] || currentProject.tags.ar).map(tag => `
                <span class="feature-chip"><i class="fa-solid fa-check"></i> ${tag}</span>
              `).join('')}
            </div>
          </div>

          <div class="project-status-row">
            <span class="pulse-green"></span>
            <span class="status-label" id="project-status-label">${currentProject.status[lang] || currentProject.status.ar}</span>
          </div>

          <div class="project-actions-row">
            <a href="${currentProject.url}" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="btn btn-primary showcase-live-btn" 
               id="showcase-live-btn" 
               style="background: ${currentProject.accentColor}">
              <span id="showcase-live-text">${getPrimaryCtaLabel(currentProject, lang)}</span>
              <i class="${getPrimaryCtaIcon(currentProject)}" id="showcase-live-icon"></i>
            </a>

            <a href="#" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="btn btn-secondary showcase-similar-btn" 
               id="showcase-similar-btn">
              <i class="fa-brands fa-whatsapp"></i>
              <span id="showcase-similar-text">${lang === 'ar' ? 'اطلب زيه' : 'Request Similar'}</span>
            </a>
          </div>

          <!-- Quick Navigation Arrows -->
          <div class="showcase-arrows-nav">
            <button type="button" class="arrow-btn" id="showcase-prev-btn" aria-label="${lang === 'ar' ? 'المشروع السابق' : 'Previous Project'}">
              <i class="fa-solid ${lang === 'ar' ? 'fa-chevron-right' : 'fa-chevron-left'}"></i>
            </button>
            <button type="button" class="arrow-btn" id="showcase-next-btn" aria-label="${lang === 'ar' ? 'المشروع التالي' : 'Next Project'}">
              <i class="fa-solid ${lang === 'ar' ? 'fa-chevron-left' : 'fa-chevron-right'}"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  updateSimilarWhatsAppLink(currentProject);
}

function updateSimilarWhatsAppLink(project) {
  const similarBtn = document.getElementById('showcase-similar-btn');
  if (!similarBtn) return;

  const lang = getLanguage();
  const projectName = project.title[lang] || project.title.ar;
  const msg = project.isApp
    ? (lang === 'ar'
      ? `مساء الخير، شوفت "${projectName}" في أعمال 7P Studio وحابب أعمل تطبيق زيه لبيزنسي.`
      : `Hello 7P Studio, I saw "${projectName}" in your portfolio and I would like to build a similar mobile app.`)
    : (lang === 'ar'
      ? `مساء الخير، شوفت موقع "${projectName}" في أعمال 7P Studio وحابب أعمل موقع زيه لبيزنسي.`
      : `Hello 7P Studio, I saw "${projectName}" in your portfolio and I would like to build a similar website for my business.`);

  similarBtn.href = `https://wa.me/201515047449?text=${encodeURIComponent(msg)}`;
}

function bindTabEvents() {
  const tabBtns = document.querySelectorAll('.showcase-tab-btn');
  tabBtns.forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      switchProject(idx);
    };
  });
}

function setupShowcaseInteractivity() {
  bindTabEvents();

  const prevBtn = document.getElementById('showcase-prev-btn');
  const nextBtn = document.getElementById('showcase-next-btn');

  if (prevBtn) {
    prevBtn.onclick = () => {
      const newIdx = (activeIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
      switchProject(newIdx);
    };
  }

  if (nextBtn) {
    nextBtn.onclick = () => {
      const newIdx = (activeIndex + 1) % PROJECTS_DATA.length;
      switchProject(newIdx);
    };
  }

  // Desktop 3D Tilt on Laptop Frame
  const stage = document.getElementById('showcase-mockup-stage');
  const laptop = document.getElementById('device-laptop-frame');
  if (stage && laptop && !window.matchMedia('(pointer: coarse)').matches) {
    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(laptop, {
        rotateY: x * 14,
        rotateX: -y * 10,
        duration: 0.5,
        ease: 'power2.out',
        transformPerspective: 1000
      });
    });

    stage.addEventListener('mouseleave', () => {
      gsap.to(laptop, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.8,
        ease: 'power2.out'
      });
    });
  }

  // Mobile Touch Swipe Support on Showcase Shell
  const shell = document.getElementById('showcase-shell');
  if (shell) {
    let startX = 0;
    let startY = 0;

    shell.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
    }, { passive: true });

    shell.addEventListener('touchend', (e) => {
      if (e.changedTouches && e.changedTouches.length === 1) {
        const diffX = e.changedTouches[0].clientX - startX;
        const diffY = e.changedTouches[0].clientY - startY;

        // If swipe was horizontal and significant (> 45px)
        if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.4) {
          const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
          if (diffX < 0) {
            // Swiped Left
            const nextIdx = isRTL
              ? (activeIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length
              : (activeIndex + 1) % PROJECTS_DATA.length;
            switchProject(nextIdx);
          } else {
            // Swiped Right
            const prevIdx = isRTL
              ? (activeIndex + 1) % PROJECTS_DATA.length
              : (activeIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
            switchProject(prevIdx);
          }
        }
      }
    }, { passive: true });
  }

  // Listen for language switch
  window.addEventListener('languagechange', () => {
    const lang = getLanguage();
    const curr = PROJECTS_DATA[activeIndex] || PROJECTS_DATA[0];
    updateProjectUI(curr, lang);
  });
}

export function switchProject(newIdx) {
  if (newIdx < 0 || newIdx >= PROJECTS_DATA.length) return;
  activeIndex = newIdx;
  const project = PROJECTS_DATA[activeIndex];
  const lang = getLanguage();
  const token = ++currentSwitchToken;

  // 1. Update tabs active state immediately
  document.querySelectorAll('.showcase-tab-btn').forEach((btn, idx) => {
    const isActive = idx === activeIndex;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    if (isActive) {
      const tabsNav = btn.closest('.showcase-tabs-nav');
      if (tabsNav) {
        const navRect = tabsNav.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        const diff = (btnRect.left + btnRect.width / 2) - (navRect.left + navRect.width / 2);
        tabsNav.scrollBy({ left: diff, behavior: 'smooth' });
      }
    }
  });

  // Guarantee zero horizontal page displacement in RTL
  if (window.scrollX !== 0) {
    window.scrollTo({ left: 0, top: window.scrollY });
  }

  // 2. Color Wipe Animation
  const ambientWipe = document.getElementById('showcase-ambient-wipe');
  if (ambientWipe) {
    gsap.fromTo(ambientWipe, 
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
    );
    ambientWipe.style.setProperty('--project-accent', project.accentColor);
  }

  // 3. Guaranteed Image Switch (No Stale Bitmaps or Lag)
  const stageEl = document.getElementById('showcase-mockup-stage');
  const screenImg = document.getElementById('mockup-screen-img');
  const mobileImg = document.getElementById('mockup-mobile-img');
  const appImg1 = document.getElementById('app-screen-img-1');
  const appImg2 = document.getElementById('app-screen-img-2');
  const isApp = !!project.isApp;

  if (stageEl) {
    stageEl.classList.toggle('is-app-mode', isApp);
  }

  if (isApp && appImg1 && appImg2) {
    const shots = Array.isArray(project.appScreenshots) && project.appScreenshots.length >= 2
      ? project.appScreenshots
      : [project.previewImg, project.previewImg];
    appImg1.src = shots[0];
    appImg1.alt = `${project.title[lang] || project.title.ar} - 1`;
    appImg2.src = shots[1];
    appImg2.alt = `${project.title[lang] || project.title.ar} - 2`;

    const appWrap = document.getElementById('app-mockup-wrap');
    if (appWrap) {
      gsap.fromTo(appWrap,
        { opacity: 0.25, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' }
      );
    }
  } else if (screenImg) {
    // Quick fade down
    gsap.to(screenImg, {
      opacity: 0.2,
      scale: 0.98,
      duration: 0.15,
      ease: 'power2.out',
      onComplete: () => {
        const imgLoader = new Image();
        imgLoader.src = project.previewImg;

        const applyImage = () => {
          if (token !== currentSwitchToken) return; // Stale click
          screenImg.src = project.previewImg;
          screenImg.alt = project.title[lang] || project.title.ar;
          gsap.to(screenImg, {
            opacity: 1,
            scale: 1,
            duration: 0.25,
            ease: 'power2.out'
          });
        };

        if (imgLoader.complete) {
          applyImage();
        } else {
          imgLoader.onload = applyImage;
          imgLoader.onerror = () => {
            if (token !== currentSwitchToken) return;
            screenImg.src = project.previewImg;
            gsap.to(screenImg, { opacity: 1, scale: 1, duration: 0.25 });
          };
        }
      }
    });
  }

  if (!isApp && mobileImg) {
    const mobileLoader = new Image();
    mobileLoader.src = project.previewImg;

    const applyMobile = () => {
      if (token !== currentSwitchToken) return;
      mobileImg.src = project.previewImg;
      mobileImg.alt = project.title[lang] || project.title.ar;
    };

    if (mobileLoader.complete) {
      applyMobile();
    } else {
      mobileLoader.onload = applyMobile;
      mobileLoader.onerror = applyMobile;
    }
  }

  updateProjectUI(project, lang);
}

function updateProjectUI(project, lang) {
  const urlText = document.getElementById('laptop-url-text');
  const catText = document.getElementById('project-category-text');
  const catPill = document.getElementById('project-category-pill');
  const currNum = document.getElementById('project-curr-num');
  const heroTitle = document.getElementById('project-hero-title');
  const desc = document.getElementById('project-desc');
  const chipsWrap = document.getElementById('features-chips-wrap');
  const statusLabel = document.getElementById('project-status-label');
  const liveBtn = document.getElementById('showcase-live-btn');
  const liveText = document.getElementById('showcase-live-text');
  const liveIcon = document.getElementById('showcase-live-icon');
  const similarText = document.getElementById('showcase-similar-text');
  const featuresLabel = document.getElementById('showcase-features-label');
  const prevBtn = document.getElementById('showcase-prev-btn');
  const nextBtn = document.getElementById('showcase-next-btn');
  const appFooterLink = document.getElementById('app-mockup-footer-link');
  const appFooterTitle = document.getElementById('app-footer-title');
  const appFooterSub = document.getElementById('app-footer-sub');
  const appFooterDlText = document.getElementById('app-footer-dl-text');

  // Update tabs HTML on language change
  const tabsNav = document.querySelector('.showcase-tabs-nav');
  if (tabsNav) {
    tabsNav.innerHTML = renderTabsHTML(lang);
    bindTabEvents();
  }

  if (urlText) urlText.textContent = project.url.replace('https://', '');
  if (currNum) currNum.textContent = (activeIndex + 1).toString().padStart(2, '0');
  if (catText) catText.textContent = project.category[lang] || project.category.ar;

  if (featuresLabel) {
    featuresLabel.textContent = lang === 'ar' ? 'أبرز الميزات المُنفّذة:' : 'Key Implemented Features:';
  }
  if (liveText) {
    liveText.textContent = getPrimaryCtaLabel(project, lang);
  }
  if (liveIcon) {
    liveIcon.className = getPrimaryCtaIcon(project);
  }
  if (appFooterLink) {
    appFooterLink.href = project.url;
  }
  if (appFooterTitle) {
    appFooterTitle.textContent = project.title[lang] || project.title.ar;
  }
  if (appFooterSub) {
    appFooterSub.textContent = lang === 'ar' ? 'تطبيق أندرويد مجاني (APK)' : 'Free Android App (APK)';
  }
  if (appFooterDlText) {
    appFooterDlText.textContent = getPrimaryCtaLabel(project, lang);
  }
  if (similarText) {
    similarText.textContent = lang === 'ar' ? 'اطلب زيه' : 'Request Similar';
  }
  if (prevBtn) {
    prevBtn.setAttribute('aria-label', lang === 'ar' ? 'المشروع السابق' : 'Previous Project');
    prevBtn.innerHTML = `<i class="fa-solid ${lang === 'ar' ? 'fa-chevron-right' : 'fa-chevron-left'}"></i>`;
  }
  if (nextBtn) {
    nextBtn.setAttribute('aria-label', lang === 'ar' ? 'المشروع التالي' : 'Next Project');
    nextBtn.innerHTML = `<i class="fa-solid ${lang === 'ar' ? 'fa-chevron-left' : 'fa-chevron-right'}"></i>`;
  }

  const partPill = document.getElementById('project-partnership-pill');
  const partText = document.getElementById('project-partnership-text');
  if (partPill && partText) {
    if (project.partnership) {
      partPill.style.display = 'inline-flex';
      partText.textContent = project.partnership[lang] || project.partnership.ar;
    } else {
      partPill.style.display = 'none';
    }
  }
  if (catPill) {
    catPill.style.color = project.accentColor;
    catPill.style.borderColor = `${project.accentColor}33`;
    catPill.style.background = `${project.accentColor}12`;
    const catIcon = catPill.querySelector('.category-icon i');
    if (catIcon) {
      catIcon.className = `fa-solid ${project.isApp ? 'fa-mobile-screen-button' : 'fa-bolt'}`;
    }
  }
  if (heroTitle) heroTitle.textContent = project.title[lang] || project.title.ar;
  if (desc) desc.textContent = project.short[lang] || project.short.ar;
  if (statusLabel) statusLabel.textContent = project.status[lang] || project.status.ar;
  if (liveBtn) {
    liveBtn.href = project.url;
    liveBtn.style.background = project.accentColor;
  }

  if (chipsWrap) {
    chipsWrap.innerHTML = (project.tags[lang] || project.tags.ar).map(tag => `
      <span class="feature-chip"><i class="fa-solid fa-check"></i> ${tag}</span>
    `).join('');
  }

  updateSimilarWhatsAppLink(project);
}
