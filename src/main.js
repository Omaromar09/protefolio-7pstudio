// ==========================================================================
// 7P STUDIO 2.0 — APPLICATION BOOTSTRAP
// Preserves all real analytics, Supabase + /api/contact lead submission,
// LocalStorage + BroadcastChannel admin sync, bilingual i18n, and themes.
// ==========================================================================

import './style.css';
import { getBrandMarkSVG } from './components/brandLogo.js';
import { initRealTracker } from './utils/realTracker.js';
import { initLanguage, getLanguage } from './utils/i18n.js';
import { initTheme, getTheme } from './utils/theme.js';
import { initSmoothScroll, scrollPageToTop, syncHeaderTone } from './motion/scroll.js';
import { initCustomCursor } from './motion/cursor.js';
import { initScrollAnimations, revealHeroEntrance } from './motion/animations.js';
import { initProjectShowcase } from './motion/projectShowcase.js';
import { initStudioSections } from './components/studioSections.js';
import { initProjectEstimator } from './motion/estimator.js';
import { renderTestimonials } from './utils/testimonials.js';
import { setupCinematicIntro } from './intro/cinematicIntro.js';
import { initHeroSculpture } from './3d/heroSculpture.js';
import { showToast } from './utils/toast.js';
import { fireSuccessConfetti } from './utils/confetti.js';

function injectBrandMarks() {
  document.querySelectorAll('[data-brand-mark]').forEach(slot => {
    slot.innerHTML = getBrandMarkSVG();
  });
}

function applyThemeBandPolarity(theme) {
  const isLight = theme === 'light';
  const map = isLight
    ? {
        hero: ['ivory', 'light'],
        about: ['black', 'dark'],
        work: ['ivory', 'light'],
        services: ['ivory', 'light'],
        process: ['black', 'dark'],
        partners: ['sand', 'sand'],
        testimonials: ['ivory', 'light'],
        social: ['charcoal', 'dark'],
        estimator: ['ivory', 'light'],
        contact: ['ivory', 'light']
      }
    : {
        hero: ['black', 'dark'],
        about: ['ivory', 'light'],
        work: ['black', 'dark'],
        services: ['black', 'dark'],
        process: ['ivory', 'light'],
        partners: ['black', 'dark'],
        testimonials: ['ivory', 'light'],
        social: ['sand', 'sand'],
        estimator: ['black', 'dark'],
        contact: ['charcoal', 'dark']
      };

  Object.entries(map).forEach(([band, [surface, navTone]]) => {
    const el = document.querySelector(`[data-theme-band="${band}"]`);
    if (!el) return;
    if (band !== 'hero') el.setAttribute('data-surface', surface);
    el.setAttribute('data-header-theme', navTone);
  });

  syncHeaderTone();
}

function updateGlobalWhatsAppLinks(lang) {
  const text = lang === 'ar'
    ? 'مساء الخير (7P Studio)، تصفحت موقعكم وحابب أستفسر عن تنفيذ مشروع.'
    : 'Hello 7P Studio, I visited your website and would like to inquire about a project.';
  const href = `https://wa.me/201515047449?text=${encodeURIComponent(text)}`;

  document.querySelectorAll('.whatsapp-floating-btn, .wa-global-link').forEach(link => {
    link.href = href;
  });
}

function setupEditorialMenu() {
  const toggleBtn = document.getElementById('menu-toggle');
  const menu = document.getElementById('editorial-menu');
  if (!toggleBtn || !menu) return;

  const setOpen = (open) => {
    toggleBtn.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('menu-is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', () => {
    setOpen(!menu.classList.contains('is-open'));
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) setOpen(false);
  });
}

function setupCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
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
    [nameInput, contactInput, msgInput].forEach(el => el.classList.remove('is-error'));
    [errName, errContact, errMsg].forEach(el => { if (el) el.textContent = ''; });
    if (banner) {
      banner.className = 'form-feedback-banner';
      banner.textContent = '';
    }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const lang = getLanguage();
    const isAr = lang === 'ar';
    const name = nameInput.value.trim();
    const contact = contactInput.value.trim();
    const message = msgInput.value.trim();

    let hasErr = false;
    if (!name) {
      nameInput.classList.add('is-error');
      if (errName) errName.textContent = isAr ? 'يرجى إدخال اسمك.' : 'Please enter your name.';
      hasErr = true;
    }
    if (!contact) {
      contactInput.classList.add('is-error');
      if (errContact) errContact.textContent = isAr ? 'يرجى إدخال رقم واتساب أو بريد إلكتروني.' : 'Please enter a WhatsApp number or email.';
      hasErr = true;
    }
    if (!message) {
      msgInput.classList.add('is-error');
      if (errMsg) errMsg.textContent = isAr ? 'يرجى كتابة نبذة عن مشروعك.' : 'Please describe your project briefly.';
      hasErr = true;
    }
    if (hasErr) {
      if (banner) {
        banner.className = 'form-feedback-banner is-visible is-error';
        banner.textContent = isAr ? 'يرجى استكمال الحقول المطلوبة قبل الإرسال.' : 'Please fill in all required fields before submitting.';
      }
      return;
    }

    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> <span>${isAr ? 'جاري إرسال طلبك...' : 'Sending inquiry...'}</span>`;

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

    // Preserve local admin dashboard sync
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
      fireSuccessConfetti(0.5, 0.72);
      const msg = isAr
        ? `شكراً يا ${name}، تم استلام طلبك بنجاح وسنتواصل معك عبر ${contact}.`
        : `Thank you ${name}, your inquiry has been received. We will contact you via ${contact}.`;
      if (banner) {
        banner.className = 'form-feedback-banner is-visible is-success';
        banner.textContent = msg;
      }
      showToast(msg, 'check');
      form.reset();
    } else {
      const msg = isAr
        ? 'تعذر الوصول للخادم حالياً. تم حفظ الطلب محلياً في متصفحك — يُفضّل مراسلتنا مباشرة على واتساب 01515047449 لضمان سرعة الرد.'
        : 'Could not reach the server right now. Your draft was saved locally — please message us on WhatsApp 01515047449 for an immediate reply.';
      if (banner) {
        banner.className = 'form-feedback-banner is-visible is-error';
        banner.textContent = msg;
      }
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
    modal.style.display = 'flex';
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.classList.add('modal-is-open');
    document.body.style.overflow = 'hidden';
    const closeBtn = document.getElementById('close-privacy-btn');
    if (closeBtn) closeBtn.focus();
  };

  const close = () => {
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-is-open');
    setTimeout(() => {
      modal.style.display = 'none';
      document.body.style.overflow = '';
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    }, 220);
  };

  openers.forEach(btn => btn.addEventListener('click', open));
  closers.forEach(btn => btn.addEventListener('click', close));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
}

function setupBackToTop() {
  document.querySelectorAll('#floating-back-top, .footer-back-to-top').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      scrollPageToTop();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  injectBrandMarks();
  initLanguage();
  initTheme();
  applyThemeBandPolarity(getTheme());
  window.addEventListener('themechange', (e) => applyThemeBandPolarity(e.detail.theme));

  updateGlobalWhatsAppLinks(getLanguage());
  window.addEventListener('languagechange', (e) => {
    updateGlobalWhatsAppLinks(e.detail.lang);
  });

  initRealTracker();
  initProjectShowcase();
  initStudioSections();
  renderTestimonials(getLanguage());
  initProjectEstimator();

  setupEditorialMenu();
  setupCopyButtons();
  setupContactForm();
  setupPrivacyModal();
  setupBackToTop();

  initSmoothScroll();
  initCustomCursor();
  initScrollAnimations();
  initHeroSculpture();

  setupCinematicIntro({
    onComplete: () => {
      revealHeroEntrance();
    }
  });
});
