// ==========================================================================
// 7P STUDIO — MASTER CINEMATIC SCROLL-DRIVEN APPLICATION
// Single source of truth: scroll position drives Three.js WebGL scenes
// (Hero Monogram → ÉLARA 3D Laptop → Wazakkir 3D Phone) + Pinned Horizontal
// 9-Project Gallery + Bespoke Services + 6-Stage Process + Split Partners +
// Verified Proof + Full 4-Step Estimator + Contact Form & Final Orbit.
// ==========================================================================

import '../styles/fonts.css';
import '../styles/cinematic.css';

import Lenis from 'lenis';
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

let lenisInstance = null;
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

function initScrollScenes() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fineDesktop = window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024;
  const header = document.getElementById('cine-header');
  const progressBar = document.getElementById('cine-top-progress');
  const globalBg = document.getElementById('cine-global-scene-bg');
  const ivoryWipe = document.getElementById('cine-ivory-wipe');
  const emeraldWipe = document.getElementById('cine-emerald-wipe');
  const heroOverlay = document.getElementById('cine-hero-ui');
  const elaraCopy = document.getElementById('cine-elara-copy');
  const wazCopy = document.getElementById('cine-wazakkir-copy');
  const fallbackLaptopLid = document.getElementById('cine-fallback-lid');
  const fallbackPhoneHome = document.getElementById('cine-fallback-ph-home');
  const fallbackPhoneQuran = document.getElementById('cine-fallback-ph-quran');

  const stageProgress = { heroP: 0, elaraP: -1, wazakkirP: -1 };
  const pushStage = () => webglStage?.setProgress?.(stageProgress);

  const LIGHT_SECTIONS = new Set(['scene-elara', 'scene-process', 'scene-proof', 'scene-contact']);
  const sceneDots = [...document.querySelectorAll('[data-scene-dot]')];
  const navLinks = [...document.querySelectorAll('.cine-nav-link[href^="#"]')];

  const syncHeaderAndDots = () => {
    const probeY = 48;
    let activeId = 'scene-hero';
    for (const meta of SCENE_META) {
      const el = document.getElementById(meta.id);
      if (!el) continue;
      const target = el.parentElement?.classList?.contains('pin-spacer') ? el.parentElement : el;
      const r = target.getBoundingClientRect();
      if (r.top <= probeY && r.bottom > probeY) {
        activeId = meta.id;
        break;
      }
    }
    let polarity = LIGHT_SECTIONS.has(activeId) ? 'light' : 'dark';
    if (activeId === 'scene-hero' && stageProgress.heroP > 0.72) polarity = 'light';
    if (activeId === 'scene-elara' && stageProgress.elaraP > 0.89) polarity = 'dark';
    setHeaderPolarity(polarity);

    sceneDots.forEach((d) => d.classList.toggle('is-active', d.getAttribute('data-scene-dot') === activeId));
    navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${activeId}`));
  };

  const setGlobalBg = (color) => {
    if (globalBg) globalBg.style.setProperty('--global-bg', color);
  };
  const setIvoryWipe = (frac) => {
    if (!ivoryWipe) return;
    const f = Math.max(0, Math.min(1, frac));
    if (f <= 0.005) {
      ivoryWipe.style.opacity = '0';
      ivoryWipe.style.clipPath = 'circle(0% at 50% 44%)';
    } else {
      ivoryWipe.style.opacity = '1';
      ivoryWipe.style.clipPath = `circle(${(f * 135).toFixed(1)}% at 50% 44%)`;
    }
  };
  const setEmeraldWipe = (frac) => {
    if (!emeraldWipe) return;
    const f = Math.max(0, Math.min(1, frac));
    if (f <= 0.005) {
      emeraldWipe.style.opacity = '0';
      emeraldWipe.style.clipPath = 'circle(0% at 36% 52%)';
    } else {
      emeraldWipe.style.opacity = '1';
      emeraldWipe.style.clipPath = `circle(${(f * 145).toFixed(1)}% at 36% 52%)`;
    }
  };

  const updateGlobalChrome = (scrollY) => {
    header?.classList.toggle('is-scrolled', scrollY > 36);
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    }
    syncHeaderAndDots();
  };

  if (fineDesktop && !reduced) {
    lenisInstance = new Lenis({
      duration: 0.90,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.98,
      touchMultiplier: 0
    });
    window.__cineLenis = lenisInstance;
    lenisInstance.on('scroll', (e) => {
      ScrollTrigger.update();
      updateGlobalChrome(e.scroll);
    });
    gsap.ticker.add((time) => lenisInstance && lenisInstance.raf(time * 1000));
    gsap.ticker.lagSmoothing(500, 33);
  } else {
    window.addEventListener('scroll', () => updateGlobalChrome(window.scrollY), { passive: true });
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      if (history.pushState) history.pushState(null, '', href);
      const scrollDest = target.parentElement?.classList?.contains('pin-spacer') ? target.parentElement : target;
      if (lenisInstance) lenisInstance.scrollTo(scrollDest, { offset: 0, duration: 0.85 });
      else scrollDest.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  });

  // -------------------------------------------------------------------------
  // SCENE 1 — SCULPTURAL 3D HERO (radial ivory iris handoff into ÉLARA)
  // -------------------------------------------------------------------------
  const heroSec = document.getElementById('scene-hero');
  if (heroSec && !reduced) {
    const heroScrollLen = window.innerWidth <= 860 ? '+=82%' : '+=96%';
    ScrollTrigger.create({
      trigger: heroSec,
      start: 'top top',
      end: heroScrollLen,
      pin: true,
      scrub: 0.3,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        stageProgress.heroP = p;
        // Zero-gap handoff: laptop blooms right inside the expanded sphere!
        stageProgress.elaraP = p > 0.78 ? ((p - 0.78) / 0.22) * 0.10 : -1;
        pushStage();

        if (heroOverlay) {
          const fade = 1 - Math.min(1, p / 0.36);
          heroOverlay.style.opacity = String(fade.toFixed(3));
          heroOverlay.style.transform = `translate3d(0, ${(-p * 54).toFixed(1)}px, 0)`;
          heroOverlay.style.pointerEvents = fade > 0.25 ? 'auto' : 'none';
        }
        setEmeraldWipe(0);
        setGlobalBg('#0C0C0C');
        setIvoryWipe(Math.max(0, Math.min(1, (p - 0.42) / 0.46)));
        syncHeaderAndDots();
      },
      onLeave: () => {
        stageProgress.heroP = 1;
        stageProgress.elaraP = 0.10;
        pushStage();
        setIvoryWipe(1);
        setGlobalBg('#FDF7EB');
        if (heroOverlay) { heroOverlay.style.opacity = '0'; heroOverlay.style.pointerEvents = 'none'; }
      },
      onEnterBack: () => {
        stageProgress.elaraP = -1;
        setEmeraldWipe(0);
        setGlobalBg('#0C0C0C');
        pushStage();
      }
    });
  }

  // -------------------------------------------------------------------------
  // SCENE 2 — ÉLARA COMMERCIAL 3D LAPTOP (tight scroll, radial emerald wipe)
  // -------------------------------------------------------------------------
  const elaraSec = document.getElementById('scene-elara');
  if (elaraSec) {
    if (!reduced) {
      const elaraLen = window.innerWidth <= 860 ? '+=125%' : '+=148%';
      ScrollTrigger.create({
        trigger: elaraSec,
        start: 'top top',
        end: elaraLen,
        pin: true,
        scrub: 0.28,
        anticipatePin: 1,
        onEnter: () => { setIvoryWipe(1); setGlobalBg('#FDF7EB'); setHeaderPolarity('light'); },
        onEnterBack: () => {
          stageProgress.wazakkirP = -1;
          setIvoryWipe(1);
          setGlobalBg('#FDF7EB');
          setHeaderPolarity('light');
        },
        onUpdate: (self) => {
          const p = self.progress;
          // Start from 0.08 so leaving Hero immediately picks up smoothly!
          stageProgress.elaraP = 0.08 + p * 0.92;
          if (p > 0.02) stageProgress.heroP = 1;
          // Phone begins unfolding directly out of laptop's center during final 14%
          stageProgress.wazakkirP = p > 0.86 ? ((p - 0.86) / 0.14) * 0.12 : -1;
          pushStage();

          // Reveal project copy cleanly alongside settling laptop (shared optical midline)
          if (elaraCopy) {
            const reveal = Math.max(0, Math.min(1, (p - 0.36) / 0.16));
            const exit = Math.max(0, Math.min(1, (p - 0.72) / 0.09));
            const op = reveal * (1 - exit);
            elaraCopy.style.opacity = op.toFixed(3);
            elaraCopy.style.transform = `translate3d(0, ${((1 - reveal) * 22 - exit * 18).toFixed(1)}px, 0)`;
            elaraCopy.style.pointerEvents = op > 0.35 ? 'auto' : 'none';
          }

          if (fallbackLaptopLid) {
            const openRatio = Math.max(0, Math.min(1, (p - 0.08) / 0.50));
            const deg = (1 - openRatio) * 76;
            fallbackLaptopLid.style.transform = `perspective(1100px) rotateX(${deg.toFixed(1)}deg)`;
          }

          // Smooth radial emerald iris wipe (zero straight horizontal seam!)
          setIvoryWipe(1);
          setGlobalBg('#FDF7EB');
          const wipeFrac = Math.max(0, Math.min(1, (p - 0.80) / 0.19));
          setEmeraldWipe(wipeFrac);
          syncHeaderAndDots();
        },
        onLeave: () => {
          stageProgress.elaraP = 1.04;
          stageProgress.wazakkirP = 0.12;
          pushStage();
          setIvoryWipe(0);
          setEmeraldWipe(1);
          setGlobalBg('#071E18');
          setHeaderPolarity('dark');
        },
        onLeaveBack: () => {
          stageProgress.elaraP = -1;
          setEmeraldWipe(0);
          setIvoryWipe(0);
          pushStage();
          setGlobalBg('#0C0C0C');
        }
      });
    } else {
      if (elaraCopy) { elaraCopy.style.opacity = '1'; elaraCopy.style.transform = 'none'; }
      if (fallbackLaptopLid) fallbackLaptopLid.style.transform = 'none';
    }
  }

  // -------------------------------------------------------------------------
  // SCENE 3 — WAZAKKIR EXACT 19.5:9 3D SMARTPHONE (GLSL clean directional wipe)
  // -------------------------------------------------------------------------
  const wazSec = document.getElementById('scene-wazakkir');
  if (wazSec) {
    const wazLen = window.innerWidth <= 860 ? '+=116%' : '+=128%';
    if (!reduced) {
      ScrollTrigger.create({
        trigger: wazSec,
        start: 'top top',
        end: wazLen,
        pin: true,
        scrub: 0.28,
        anticipatePin: 1,
        onEnter: () => { setIvoryWipe(0); setEmeraldWipe(1); setGlobalBg('#071E18'); setHeaderPolarity('dark'); },
        onEnterBack: () => { setIvoryWipe(0); setEmeraldWipe(1); setGlobalBg('#071E18'); setHeaderPolarity('dark'); },
        onUpdate: (self) => {
          const p = self.progress;
          // Picks up seamlessly at 0.12 where Laptop→Phone morph landed!
          stageProgress.wazakkirP = 0.12 + p * 0.88;
          if (p > 0.04) stageProgress.elaraP = 1.1;
          pushStage();

          if (wazCopy) {
            const rev = Math.max(0, Math.min(1, (p - 0.14) / 0.20));
            const exit = Math.max(0, Math.min(1, (p - 0.87) / 0.13));
            const op = rev * (1 - exit);
            wazCopy.style.opacity = op.toFixed(3);
            wazCopy.style.transform = `translate3d(0, ${((1 - rev) * 22 - exit * 16).toFixed(1)}px, 0)`;
            wazCopy.style.pointerEvents = op > 0.35 ? 'auto' : 'none';
          }

          // Clean clip-path fallback wipe matching WebGL GLSL wipe
          const swap = Math.max(0, Math.min(1, (p - 0.54) / 0.22));
          if (fallbackPhoneQuran) {
            fallbackPhoneQuran.style.opacity = '1';
            fallbackPhoneQuran.style.clipPath = `inset(${((1 - swap) * 100).toFixed(1)}% 0 0 0)`;
          }
          if (fallbackPhoneHome) fallbackPhoneHome.style.opacity = '1';

          setIvoryWipe(0);
          setEmeraldWipe(p > 0.90 ? 1 - (p - 0.90) / 0.10 : 1);
          setGlobalBg(p > 0.88 ? '#0C0C0C' : '#071E18');
          syncHeaderAndDots();
        },
        onLeave: () => {
          stageProgress.wazakkirP = 1.12;
          setIvoryWipe(0);
          setEmeraldWipe(0);
          pushStage();
          setGlobalBg('#0C0C0C');
        },
        onLeaveBack: () => {
          stageProgress.wazakkirP = -1;
          setEmeraldWipe(0);
          setIvoryWipe(1);
          pushStage();
          setGlobalBg('#FDF7EB');
        }
      });
    } else if (wazCopy) {
      wazCopy.style.opacity = '1';
      wazCopy.style.transform = 'none';
    }
  }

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
      if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.0 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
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
      if (lenisInstance) { if (open) lenisInstance.stop(); else lenisInstance.start(); }
    };
    menuBtn.addEventListener('click', () => toggle(!menuDrawer.classList.contains('is-open')));
    menuDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false)));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuDrawer.classList.contains('is-open')) toggle(false);
    });
  }

  updateGlobalChrome(window.scrollY);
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
    setTimeout(() => ScrollTrigger.refresh(), 120);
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
  initScrollScenes();
  initCinematicGallery({ getLenis: () => lenisInstance });
  initCinematicSections();
  initProjectEstimator();
  setupCopyButtons();
  setupContactForm();
  setupPrivacyModal();

  // Guarantee exact top-to-bottom ScrollTrigger pin order!
  ScrollTrigger.sort();
  ScrollTrigger.refresh(true);

  // Refresh ScrollTrigger once webfonts & images settle
  window.addEventListener('load', () => {
    setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh(true);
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
