// ==========================================================================
// 7P STUDIO — MASTER CINEMATIC SCROLL-DRIVEN APPLICATION
// Single source of truth: scroll position drives Three.js WebGL scenes
// (Hero Monogram → ÉLARA 3D Laptop → Wazakkir 3D Phone) + Pinned Horizontal
// 9-Project Gallery + Bespoke Services + 6-Stage Process + Split Partners +
// Verified Proof + Full 4-Step Estimator + Contact Form & Final Orbit.
// ==========================================================================

import '../styles/fonts.css';
import '../styles/cinematic.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { getBrandMarkSVG } from '../components/brandLogo.js';
import { setLanguage, getLanguage } from '../utils/i18n.js';
import { initRealTracker } from '../utils/realTracker.js';
import { showToast } from '../utils/toast.js';
import { fireSuccessConfetti } from '../utils/confetti.js';
import { initProjectEstimator } from '../motion/estimator.js';

import { CINE_COPY, SCENE_META } from './config.js';
import { createCinematicStage } from './webglStage.js';
import { initCinematicGallery } from './gallery.js';
import { initCinematicSections } from './sections.js';

gsap.registerPlugin(ScrollTrigger);

let currentTheme = 'dark';
let webglStage = null;

function applyCineCopy(lang) {
  const dict = CINE_COPY[lang] || CINE_COPY.ar;
  document.title = dict.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict.pageDesc) metaDesc.setAttribute('content', dict.pageDesc);

  document.querySelectorAll('[data-ci]').forEach((el) => {
    const k = el.getAttribute('data-ci');
    if (dict[k]) el.innerHTML = dict[k];
  });

  document.querySelectorAll('[data-ci-ph]').forEach((el) => {
    const k = el.getAttribute('data-ci-ph');
    if (dict[k]) el.setAttribute('placeholder', dict[k]);
  });

  document.querySelectorAll('.cine-lang-btn').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  // Update scene progress indicator tooltips
  document.querySelectorAll('[data-scene-dot]').forEach((dot) => {
    const id = dot.getAttribute('data-scene-dot');
    const meta = SCENE_META.find((m) => m.id === id);
    if (meta) {
      const label = lang === 'ar' ? meta.labelAr : meta.labelEn;
      dot.setAttribute('aria-label', label);
      dot.setAttribute('title', label);
    }
  });

  const waMsg = lang === 'ar'
    ? 'مساء الخير 7P Studio، تصفحت الموقع وحابب أستفسر عن مشروع.'
    : 'Hello 7P Studio, I explored your website and would like to discuss a project.';
  document.querySelectorAll('.cine-wa-link').forEach((a) => {
    a.href = `https://wa.me/201515047449?text=${encodeURIComponent(waMsg)}`;
  });

  webglStage?.forceRender?.();
}

function applyTheme(theme, persist = true) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  if (persist) {
    try { localStorage.setItem('7p_theme', currentTheme); } catch (e) {}
  }
  document.documentElement.setAttribute('data-theme', currentTheme);
  const icon = document.getElementById('cine-theme-icon');
  if (icon) icon.className = currentTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', currentTheme === 'dark' ? '#0C0C0C' : '#F2EDE4');
}

function setHeaderPolarity(mode) {
  const header = document.getElementById('cine-header');
  if (!header) return;
  header.classList.toggle('is-on-light', mode === 'light');
  header.classList.toggle('is-on-dark', mode !== 'light');
}

function initScrollScenes({ onScrollTick } = {}) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('cine-header');
  const progressBar = document.getElementById('cine-top-progress');
  const globalBg = document.getElementById('cine-global-scene-bg');
  const ivoryWipe = document.getElementById('cine-ivory-wipe');
  const emeraldWipe = document.getElementById('cine-emerald-wipe');
  const stageTrack = document.getElementById('cine-stage-track');
  const heroOverlay = document.getElementById('cine-hero-ui');
  const elaraCopy = document.getElementById('cine-elara-copy');
  const wazCopy = document.getElementById('cine-wazakkir-copy');
  const fallbackLaptopLid = document.getElementById('cine-fallback-lid');
  const fallbackPhoneHome = document.getElementById('cine-fallback-ph-home');
  const fallbackPhoneQuran = document.getElementById('cine-fallback-ph-quran');

  const stageProgress = { heroP: 0, elaraP: -1, wazakkirP: -1 };
  const LIGHT_SECTIONS = new Set(['scene-elara', 'scene-process', 'scene-proof', 'scene-contact']);
  const sceneDots = [...document.querySelectorAll('[data-scene-dot]')];
  const navLinks = [...document.querySelectorAll('.cine-nav-link[href^="#"]')];

  // Cached layout bounds (ZERO getBoundingClientRect() calls inside scroll ticks!)
  let cachedMaxScroll = 1;
  let cachedStage = { top: 0, len: 1 };
  let cachedBounds = [];
  let lastPolarity = '';
  let lastActiveId = '';
  let lastBg = '';

  const rebuildCache = () => {
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    if (stageTrack && !reduced) {
      const r = stageTrack.getBoundingClientRect();
      cachedStage = { top: r.top + scrollY, len: Math.max(1, r.height - vh) };
    } else {
      cachedStage = { top: 0, len: 1 };
    }

    cachedBounds = [];
    for (const meta of SCENE_META) {
      let target = document.getElementById(meta.id);
      if (!target) continue;
      if (meta.id === 'scene-work') target = document.getElementById('cine-work-track') || target;
      if (meta.id === 'scene-process') target = document.getElementById('cine-proc-track-outer') || target;
      const r = target.getBoundingClientRect();
      cachedBounds.push({ id: meta.id, top: r.top + scrollY, bottom: r.bottom + scrollY });
    }
  };

  const setGlobalBg = (color) => {
    if (globalBg && lastBg !== color) {
      lastBg = color;
      globalBg.style.setProperty('--global-bg', color);
    }
  };

  const setIvoryWipe = (frac) => {
    if (!ivoryWipe) return;
    const f = Math.max(0, Math.min(1, frac));
    if (f <= 0.005) {
      ivoryWipe.style.opacity = '0';
      ivoryWipe.style.transform = 'translate3d(-50%, -50%, 0) scale(0)';
    } else {
      ivoryWipe.style.opacity = '1';
      ivoryWipe.style.transform = `translate3d(-50%, -50%, 0) scale(${(f * 1.48).toFixed(4)})`;
    }
  };

  const setEmeraldWipe = (frac) => {
    if (!emeraldWipe) return;
    const f = Math.max(0, Math.min(1, frac));
    if (f <= 0.005) {
      emeraldWipe.style.opacity = '0';
      emeraldWipe.style.transform = 'translate3d(-50%, -50%, 0) scale(0)';
    } else {
      emeraldWipe.style.opacity = '1';
      emeraldWipe.style.transform = `translate3d(-50%, -50%, 0) scale(${(f * 1.55).toFixed(4)})`;
    }
  };

  const applyActiveNav = (activeId, polarity) => {
    if (polarity !== lastPolarity) {
      lastPolarity = polarity;
      setHeaderPolarity(polarity);
    }
    if (activeId !== lastActiveId) {
      lastActiveId = activeId;
      sceneDots.forEach((d) => d.classList.toggle('is-active', d.getAttribute('data-scene-dot') === activeId));
      navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${activeId}`));
    }
  };

  const updateFrame = () => {
    const scrollY = window.scrollY;
    header?.classList.toggle('is-scrolled', scrollY > 36);
    if (progressBar) {
      const pct = Math.min(1, Math.max(0, scrollY / cachedMaxScroll));
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    }

    let activeId = 'scene-hero';
    if (!reduced && stageTrack) {
      const rawT = (scrollY - cachedStage.top) / cachedStage.len;
      const t = Math.max(0, Math.min(1, rawT));

      if (rawT <= 1.02) {
        // Unified zero-gap timeline across Hero (0..0.28), ÉLARA (0.26..0.64), Wazakkir (0.62..1.00)
        const heroP = Math.max(0, Math.min(1, t / 0.28));
        const elaraP = t < 0.20 ? -1 : Math.max(0, Math.min(1.06, (t - 0.20) / 0.44));
        const wazakkirP = t < 0.60 ? -1 : Math.max(0, Math.min(1.06, (t - 0.60) / 0.40));

        stageProgress.heroP = heroP;
        stageProgress.elaraP = elaraP;
        stageProgress.wazakkirP = wazakkirP;
        webglStage?.setProgress?.(stageProgress);

        // Hero UI fade
        if (heroOverlay) {
          const hFade = 1 - Math.min(1, heroP / 0.42);
          heroOverlay.style.opacity = hFade.toFixed(3);
          heroOverlay.style.transform = `translate3d(0, ${(-heroP * 44).toFixed(1)}px, 0)`;
          heroOverlay.style.pointerEvents = hFade > 0.25 ? 'auto' : 'none';
        }

        // ÉLARA copy (crisp & visible through heart of laptop stage!)
        if (elaraCopy) {
          const eRev = Math.max(0, Math.min(1, (t - 0.30) / 0.08));
          const eExit = Math.max(0, Math.min(1, (t - 0.54) / 0.06));
          const eOp = eRev * (1 - eExit);
          elaraCopy.style.opacity = eOp.toFixed(3);
          elaraCopy.style.transform = `translate3d(0, ${((1 - eRev) * 16 - eExit * 14).toFixed(1)}px, 0)`;
          elaraCopy.style.pointerEvents = eOp > 0.35 ? 'auto' : 'none';
        }

        // Wazakkir copy (instant crisp entry right as phone lands!)
        if (wazCopy) {
          const wRev = Math.max(0, Math.min(1, (t - 0.65) / 0.06));
          const wExit = Math.max(0, Math.min(1, (t - 0.94) / 0.06));
          const wOp = wRev * (1 - wExit);
          wazCopy.style.opacity = wOp.toFixed(3);
          wazCopy.style.transform = `translate3d(0, ${((1 - wRev) * 12 - wExit * 12).toFixed(1)}px, 0)`;
          wazCopy.style.pointerEvents = wOp > 0.35 ? 'auto' : 'none';
        }

        // Pure GPU circular wipes (zero clip-path rasterization!)
        const ivoryF = Math.max(0, Math.min(1, (t - 0.12) / 0.14));
        const emeraldF = Math.max(0, Math.min(1, (t - 0.55) / 0.10));
        setGlobalBg(t > 0.94 ? '#0C0C0C' : '#0C0C0C');
        setIvoryWipe(t > 0.68 ? 0 : ivoryF);
        setEmeraldWipe(t > 0.92 ? 1 - (t - 0.92) / 0.08 : emeraldF);

        if (t < 0.25) activeId = 'scene-hero';
        else if (t < 0.62) activeId = 'scene-elara';
        else activeId = 'scene-wazakkir';

        const polarity = (t >= 0.20 && t < 0.59) ? 'light' : 'dark';
        applyActiveNav(activeId, polarity);
      } else {
        // Past opening sticky stage -> hide WebGL canvas cleanly!
        if (stageProgress.wazakkirP !== 1.12) {
          stageProgress.heroP = 1;
          stageProgress.elaraP = 1.1;
          stageProgress.wazakkirP = 1.12;
          webglStage?.setProgress?.(stageProgress);
          setIvoryWipe(0);
          setEmeraldWipe(0);
          setGlobalBg('#0C0C0C');
        }
        const probe = scrollY + 64;
        for (let i = cachedBounds.length - 1; i >= 0; i--) {
          if (probe >= cachedBounds[i].top) {
            activeId = cachedBounds[i].id;
            break;
          }
        }
        applyActiveNav(activeId, LIGHT_SECTIONS.has(activeId) ? 'light' : 'dark');
      }
    } else {
      // Fallback / reduced-motion static reveal
      if (elaraCopy) { elaraCopy.style.opacity = '1'; elaraCopy.style.transform = 'none'; }
      if (wazCopy) { wazCopy.style.opacity = '1'; wazCopy.style.transform = 'none'; }
      if (fallbackLaptopLid) fallbackLaptopLid.style.transform = 'none';
      if (fallbackPhoneQuran) { fallbackPhoneQuran.style.opacity = '1'; fallbackPhoneQuran.style.clipPath = 'inset(0 0 0 0)'; }
      if (fallbackPhoneHome) fallbackPhoneHome.style.opacity = '1';
      const probe = scrollY + 64;
      for (let i = cachedBounds.length - 1; i >= 0; i--) {
        if (probe >= cachedBounds[i].top) {
          activeId = cachedBounds[i].id;
          break;
        }
      }
      applyActiveNav(activeId, LIGHT_SECTIONS.has(activeId) ? 'light' : 'dark');
    }

    // Drive native sticky Gallery & Process directly inside this SAME single rAF tick!
    onScrollTick?.(scrollY);
  };

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        updateFrame();
      });
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    window.__cineBeforeLayoutCache?.();
    rebuildCache();
    window.__cineProcResize?.();
    updateFrame();
  }, { passive: true });

  // Expose helper so Gallery filters refresh cached offsets cleanly
  window.__cineRefreshLayout = () => {
    rebuildCache();
    window.__cineProcResize?.();
    updateFrame();
  };

  // Smart anchor navigation (including virtual stops inside unified #cine-stage-track!)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    e.preventDefault();
    if (history.pushState) history.pushState(null, '', href);

    const id = href.slice(1);
    if (!reduced && stageTrack && (id === 'scene-hero' || id === 'scene-elara' || id === 'scene-wazakkir')) {
      const frac = id === 'scene-hero' ? 0 : (id === 'scene-elara' ? 0.39 : 0.76);
      window.scrollTo({ top: Math.round(cachedStage.top + cachedStage.len * frac), behavior: 'smooth' });
      return;
    }
    const target = id === 'scene-work'
      ? (document.getElementById('cine-work-track') || document.getElementById(id))
      : id === 'scene-process'
        ? (document.getElementById('cine-proc-track-outer') || document.getElementById(id))
        : document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  });

  // -------------------------------------------------------------------------
  // SCENE 8 — FINAL ORBIT RETURN ANIMATION
  // -------------------------------------------------------------------------
  const contactSec = document.getElementById('scene-contact');
  if (contactSec && !reduced) {
    const finalDot = document.getElementById('cine-final-orbit-dot');
    const finalRing = document.getElementById('cine-final-orbit-ring');
    if (finalDot && finalRing) {
      gsap.fromTo(finalRing,
        { rotation: -35, scale: 0.9, opacity: 0.35 },
        {
          rotation: 12, scale: 1, opacity: 0.9, ease: 'none',
          scrollTrigger: { trigger: contactSec, start: 'top 90%', end: 'top 25%', scrub: 0.5 }
        }
      );
      gsap.fromTo(finalDot,
        { rotation: -120 },
        {
          rotation: 0, ease: 'none',
          scrollTrigger: { trigger: contactSec, start: 'top 90%', end: 'top 28%', scrub: 0.5 }
        }
      );
    }
  }

  // Back to top / replay
  document.querySelectorAll('#cine-back-top, #cine-replay-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Mobile menu
  const menuBtn = document.getElementById('cine-menu-btn');
  const menuDrawer = document.getElementById('cine-menu-overlay');
  if (menuBtn && menuDrawer) {
    const toggle = (open) => {
      menuBtn.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuDrawer.classList.toggle('is-open', open);
      menuDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    menuBtn.addEventListener('click', () => toggle(!menuDrawer.classList.contains('is-open')));
    menuDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false)));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuDrawer.classList.contains('is-open')) toggle(false);
    });
  }

  // Initial layout cache & render
  rebuildCache();
  window.__cineProcResize?.();
  updateFrame();
}

function setupCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      const isAr = getLanguage() === 'ar';
      showToast(isAr ? `تم نسخ "${value}" بنجاح.` : `Copied "${value}".`, 'check');
    });
  });
}

function setupContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  if (!form) return;

  const nameInput = document.getElementById('form-name');
  const contactInput = document.getElementById('form-contact');
  const msgInput = document.getElementById('form-message');
  const submitBtn = document.getElementById('form-submit-btn');
  const banner = document.getElementById('form-feedback-banner');
  const errName = document.getElementById('err-name');
  const errContact = document.getElementById('err-contact');
  const errMsg = document.getElementById('err-message');

  const clearErrors = () => {
    [nameInput, contactInput, msgInput].forEach((el) => el?.classList.remove('is-error'));
    [errName, errContact, errMsg].forEach((el) => { if (el) el.textContent = ''; });
    if (banner) { banner.className = 'cine-form-banner'; banner.textContent = ''; }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const isAr = getLanguage() === 'ar';
    const name = nameInput.value.trim();
    const contact = contactInput.value.trim();
    const message = msgInput.value.trim();

    let hasErr = false;
    if (!name) {
      nameInput.classList.add('is-error');
      if (errName) errName.textContent = isAr ? 'من فضلك اكتب اسمك.' : 'Please enter your name.';
      hasErr = true;
    }
    if (!contact) {
      contactInput.classList.add('is-error');
      if (errContact) errContact.textContent = isAr ? 'اكتب رقم واتساب أو بريد إلكتروني.' : 'Please enter a WhatsApp number or email.';
      hasErr = true;
    }
    if (!message) {
      msgInput.classList.add('is-error');
      if (errMsg) errMsg.textContent = isAr ? 'اكتب نبذة قصيرة عن فكرة المشروع.' : 'Please describe your project briefly.';
      hasErr = true;
    }
    if (hasErr) {
      if (banner) {
        banner.className = 'cine-form-banner is-visible is-error';
        banner.textContent = isAr ? 'كمّل الحقول المطلوبة الأول.' : 'Please complete all required fields.';
      }
      return;
    }

    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> <span>${isAr ? 'جاري الإرسال...' : 'Sending...'}</span>`;

    const leadPayload = {
      name,
      contact,
      email: contact.includes('@') ? contact : null,
      phone: contact.includes('@') ? null : contact,
      message,
      projectType: 'Website Project Inquiry',
      sourceUrl: window.location.href,
      formName: 'portfolio-contact',
      createdAt: new Date().toISOString()
    };

    let remoteDelivered = false;
    try {
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload)
      });
      if (apiRes.ok) remoteDelivered = true;
    } catch (err) {
      console.warn('[7P Lead API Warning]:', err);
    }

    try {
      const sbRes = await fetch('https://fvsvlajnngwdptosvfat.supabase.co/rest/v1/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': 'sb_publishable_37c7ysGfzAC7pPYbtHMVCA_xrebnczT',
          'Authorization': 'Bearer sb_publishable_37c7ysGfzAC7pPYbtHMVCA_xrebnczT',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          name,
          phone: contact.includes('@') ? null : contact,
          email: contact.includes('@') ? contact : null,
          message,
          project_type: 'Website Project Inquiry',
          form_name: 'portfolio-contact',
          source_url: window.location.href,
          status: 'new',
          is_read: false
        })
      });
      if (sbRes.ok) remoteDelivered = true;
    } catch (err) {
      console.warn('[Supabase Direct Post Error]:', err);
    }

    try {
      const stored = JSON.parse(localStorage.getItem('7p_studio_leads_list') || '[]');
      const localLead = {
        id: 'lead_' + Date.now(),
        name,
        phone: contact.includes('@') ? null : contact,
        email: contact.includes('@') ? contact : null,
        message,
        project_type: 'Website Project Inquiry',
        status: 'new',
        priority: 'urgent',
        is_read: false,
        is_starred: false,
        form_name: 'portfolio-contact',
        source_url: window.location.href,
        created_at: new Date().toISOString(),
        notes: []
      };
      stored.unshift(localLead);
      localStorage.setItem('7p_studio_leads_list', JSON.stringify(stored));
      localStorage.setItem('7p_studio_last_lead_ping', String(Date.now()));
      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel('7p_studio_sync_channel');
        ch.postMessage({ type: 'NEW_LEAD', lead: localLead });
        ch.close();
      }
      window.dispatchEvent(new CustomEvent('7p-notification', { detail: localLead }));
    } catch (e) {}

    if (remoteDelivered) {
      fireSuccessConfetti(0.5, 0.7);
      const msg = isAr
        ? `شكراً يا ${name}، وصلنا طلبك وهنتواصل معاك على ${contact}.`
        : `Thank you ${name}, your inquiry was received. We will contact you via ${contact}.`;
      if (banner) { banner.className = 'cine-form-banner is-visible is-success'; banner.textContent = msg; }
      showToast(msg, 'check');
      form.reset();
    } else {
      const msg = isAr
        ? 'السيرفر مش متاح دلوقتي — حفظنا الطلب محلياً. ابعتلنا على واتساب 01515047449 للرد السريع.'
        : 'Server unavailable right now — saved locally. Message us on WhatsApp 01515047449 for a fast reply.';
      if (banner) { banner.className = 'cine-form-banner is-visible is-error'; banner.textContent = msg; }
      showToast(msg, 'warning');
    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = originalHTML;
  });
}

function setupPrivacyModal() {
  const modal = document.getElementById('privacy-modal');
  const openers = [document.getElementById('open-privacy-btn'), document.getElementById('footer-privacy-btn')].filter(Boolean);
  const closers = [document.getElementById('close-privacy-btn'), document.getElementById('confirm-privacy-btn')].filter(Boolean);
  if (!modal || !openers.length) return;

  let prevFocus = null;
  const open = () => {
    prevFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('close-privacy-btn')?.focus();
  };
  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
  };

  openers.forEach((b) => b.addEventListener('click', open));
  closers.forEach((b) => b.addEventListener('click', close));
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Mount official new calligraphic logo marks
  document.querySelectorAll('[data-cine-mark]').forEach((slot) => {
    slot.innerHTML = getBrandMarkSVG({ alt: '7P Studio', variant: slot.getAttribute('data-variant') || 'auto' });
  });

  // Restore saved language & theme
  let savedLang = 'ar';
  let savedTheme = 'dark';
  try {
    const l = localStorage.getItem('7p_portfolio_lang');
    if (l === 'ar' || l === 'en') savedLang = l;
    const th = localStorage.getItem('7p_theme');
    if (th === 'light' || th === 'dark') savedTheme = th;
  } catch (e) {}

  applyTheme(savedTheme, false);

  window.addEventListener('languagechange', (e) => {
    applyCineCopy(e.detail.lang);
    setTimeout(() => {
      window.__cineBeforeLayoutCache?.();
      window.__cineRefreshLayout?.();
      ScrollTrigger.refresh();
    }, 120);
  });
  setLanguage(savedLang, false);

  document.querySelectorAll('.cine-lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lang');
      if (target && target !== getLanguage()) setLanguage(target, true);
    });
  });

  document.getElementById('cine-theme-btn')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
  });

  // Respect prefers-reduced-motion cleanly
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) document.documentElement.classList.add('reduced-motion');

  // Initialize shared WebGL stage (Hero + ÉLARA 3D Laptop + Wazakkir 3D Phone)
  const canvas = document.getElementById('cinematic-webgl-canvas');
  if (!reduced && canvas) {
    webglStage = createCinematicStage(canvas);
    if (webglStage) {
      // Smooth opening reveal of official 7P monogram immediately on load (no blocking splash!)
      const revealObj = { v: 0 };
      gsap.to(revealObj, {
        v: 1,
        duration: 1.05,
        ease: 'power3.out',
        onUpdate: () => webglStage?.setIntroReveal(revealObj.v)
      });
    }
  } else {
    document.documentElement.classList.add('no-webgl');
  }

  initRealTracker();
  const galleryApi = initCinematicGallery();
  initCinematicSections();
  initProjectEstimator();
  setupCopyButtons();
  setupContactForm();
  setupPrivacyModal();

  window.__cineBeforeLayoutCache = () => {
    galleryApi?.refresh?.();
  };

  initScrollScenes({
    onScrollTick: (scrollY) => {
      galleryApi?.onScroll?.(scrollY);
      window.__cineProcScroll?.(scrollY);
    }
  });

  // Refresh cached offsets & non-pinning triggers once webfonts & images settle
  window.addEventListener('load', () => {
    setTimeout(() => {
      galleryApi?.refresh?.();
      window.__cineRefreshLayout?.();
      ScrollTrigger.refresh();
    }, 220);
  });

  // Clean up WebGL resources when page unloads
  window.addEventListener('beforeunload', () => {
    webglStage?.dispose?.();
  });

  // Honor initial hash deep links
  if (window.location.hash) {
    setTimeout(() => {
      const target = document.querySelector(window.location.hash);
      if (target) target.scrollIntoView({ behavior: 'auto' });
    }, 350);
  }
});
