// ==========================================================================
// 7P STUDIO — APPLICATION BOOTSTRAP (LIQUID GLASS + STACKED DECK)
// Wires: Orbital Official-Logo Intro, Liquid Glass Floating Nav, Hero,
// engomar.tech-style Sticky Stacked 9-Project Deck, Studio Intro,
// Interactive Services, Partners, Testimonials, TikTok Social Strip,
// Contact Form (API + Supabase + LocalStorage + BroadcastChannel),
// Privacy Policy, AR/EN, Dark/Light, Real Analytics & Glass Sheen Tracking.
// (6-stage Process & Project Estimator removed per owner instruction.)
// ==========================================================================

import '../styles/fonts.css';
import '../styles/recovery/concept.css';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getBrandMarkSVG } from '../components/brandLogo.js';
import { setLanguage, getLanguage } from '../utils/i18n.js';
import { initRealTracker } from '../utils/realTracker.js';
import { showToast } from '../utils/toast.js';
import { fireSuccessConfetti } from '../utils/confetti.js';
import { initConceptIntro } from './conceptIntro.js';
import { initConceptHero, revealConceptHero } from './conceptHero.js';
import { initConceptShowcase } from './conceptShowcase.js';
import { initRecoverySections } from './recoverySections.js';

gsap.registerPlugin(ScrollTrigger);

const RECOVERY_COPY = {
  ar: {
    pageTitle: '7P Studio | تصميم وتطوير المواقع والتجارب الرقمية',
    pageDesc: '7P Studio — استوديو مستقل لتصميم وتطوير المواقع والمتاجر الإلكترونية والتجارب التفاعلية ثلاثية الأبعاد مع ربط واتساب مباشر.',
    skipIntro: 'تخطي',
    skipToContent: 'انتقل إلى المحتوى الرئيسي',
    navWork: 'الأعمال',
    navAbout: 'الاستوديو',
    navServices: 'الخدمات',
    navPartners: 'الشركاء',
    navReviews: 'الآراء',
    navContact: 'تواصل',
    navCta: 'ابدأ مشروعك',
    menuNote: '7P Studio — مصر',
    heroEyebrow: 'استوديو تصميم وتطوير رقمي مستقل · مصر',
    heroHeadline: 'نصمم ونطور المواقع والتجارب الرقمية.',
    heroSub: 'بقيادة عمر محمد & مصطفى جاد',
    ctaWork: 'استعرض الأعمال',
    ctaStart: 'ابدأ مشروعك',
    scrollHint: 'مرّر للاستكشاف',

    // Work
    workKicker: 'أعمال مختارة',
    workTitle: 'تسع تجارب ومشاريع حقيقية.',
    workSub: 'مرّر لتتصفح البطاقات المتتابعة، أو صفِّ حسب نوع المشروع.',
    filterAll: 'الكل (9)',
    filterWeb: 'مواقع ومتاجر',
    filter3d: 'تجارب 3D',
    filterApp: 'تطبيق أندرويد',
    filterDemo: 'ديمو تفاعلي',

    // About
    aboutKicker: 'عن الاستوديو',
    aboutTitle: 'نصنع مواقع واضحة، لكل مشروع شخصيته.',
    aboutDesc: 'نعمل مباشرة مع أصحاب المشاريع من الفكرة والتصميم حتى الإطلاق والمتابعة، باستخدام تقنيات ويب حديثة مثل HTML وCSS وJavaScript وVite وGSAP وThree.js عندما تضيف قيمة فعلية للتجربة.',
    aboutCtaServices: 'الخدمات',
    aboutCtaContact: 'تواصل معنا',

    // Services
    servicesKicker: 'الخدمات',
    servicesTitle: 'ما نقدّمه فعلياً.',
    servicesNote: 'نلتزم بنطاق عمل متفق عليه مسبقاً، وتواصل مباشر طوال فترة التنفيذ.',

    // Partners
    partnersKicker: 'خلف الاستوديو',
    partnersTitle: 'الشركاء.',
    partnersDesc: 'يتولى قيادة وتنفيذ مشاريع 7P Studio الشريكان مباشرةً.',

    // Testimonials
    testimonialsKicker: 'آراء العملاء',
    testimonialsTitle: 'من تعاملوا معنا فعلياً.',

    // Social Feedback
    socialKicker: 'تفاعل المجتمع',
    socialTitle: 'تعليقات من تيك توك.',
    socialNote: 'تعليقات حقيقية من متابعي @7p.studio6، منفصلة عن تقييمات العملاء.',
    socialCta: 'تابعنا على تيك توك',

    // Contact
    contactKicker: 'تواصل معنا',
    contactTitle: 'عندك مشروع؟ خلينا نبدأ.',
    contactDesc: 'راسلنا مباشرة على واتساب، أو أرسل التفاصيل عبر النموذج.',
    cWaLabel: 'واتساب / هاتف',
    cEmailLabel: 'البريد الإلكتروني',
    cInstaLabel: 'إنستجرام',
    cTiktokLabel: 'تيك توك',
    formNameLabel: 'الاسم',
    formNamePh: 'اسمك الكريم',
    formContactLabel: 'رقم واتساب أو البريد الإلكتروني',
    formContactPh: '01XXXXXXXXX أو name@example.com',
    formMsgLabel: 'تفاصيل المشروع',
    formMsgPh: 'اكتب باختصار نوع الموقع أو الفكرة المطلوبة...',
    formSubmitBtn: 'إرسال الطلب',
    formPrivacyNote: 'تُرسل البيانات فقط للتواصل معك بخصوص طلبك.',
    privacyLink: 'سياسة الخصوصية',

    // Privacy modal
    privacyTitle: 'سياسة الخصوصية واستخدام البيانات',
    privacyP1: 'نوضح لك بشفافية كيف تُعالج بياناتك عند استخدام موقع 7P Studio:',
    privacyItem1: '<strong>بيانات نموذج التواصل:</strong> عند إرسال طلبك من النموذج، تُرسل البيانات (الاسم، وسيلة التواصل، والتفاصيل) إلى واجهة الاستوديو الخاصة (/api/contact وقاعدة بيانات Supabase الخاصة بـ 7P Studio) حتى يتمكن الفريق من الرد عليك.',
    privacyItem2: '<strong>التواصل عبر واتساب:</strong> عند اختيار زر واتساب، يتم نقلك مباشرةً إلى تطبيق واتساب برسالة جاهزة لا تُرسل إلا بموافقتك.',
    privacyItem3: '<strong>التخزين المحلي والإحصاءات:</strong> نستخدم LocalStorage لحفظ تفضيل اللغة والمظهر وتسجيل عدادات استخدام أساسية لتحسين العرض. لا نستخدم كوكيز إعلانية ولا نبيع بياناتك لأي طرف ثالث.',
    privacyClose: 'إغلاق',

    // Footer
    footerBlurb: 'استوديو مستقل لتصميم وتطوير المواقع والتجارب الرقمية.',
    footerNavHead: 'الأقسام',
    footerSocialHead: 'التواصل',
    footerPartnersHead: 'الشركاء',
    footerCopy: '© 2026 7P Studio — جميع الحقوق محفوظة.',
    replayIntro: 'إعادة الإنترو',
    backToTop: 'للأعلى'
  },
  en: {
    pageTitle: '7P Studio | Web Design & Digital Experiences',
    pageDesc: '7P Studio — independent digital design and development studio crafting websites, e-commerce stores, and interactive 3D experiences.',
    skipIntro: 'Skip',
    skipToContent: 'Skip to main content',
    navWork: 'Work',
    navAbout: 'Studio',
    navServices: 'Services',
    navPartners: 'Partners',
    navReviews: 'Reviews',
    navContact: 'Contact',
    navCta: 'Start a Project',
    menuNote: '7P Studio — Egypt',
    heroEyebrow: 'Independent Digital Studio · Egypt',
    heroHeadline: 'Independent digital design & development studio.',
    heroSub: 'Led by Omar Mohamed & Mostafa Gad',
    ctaWork: 'Explore Work',
    ctaStart: 'Start a Project',
    scrollHint: 'Scroll to explore',

    workKicker: 'Selected Work',
    workTitle: 'Nine real builds & experiments.',
    workSub: 'Scroll through the stacked deck or filter by discipline.',
    filterAll: 'All (9)',
    filterWeb: 'Web & Stores',
    filter3d: '3D',
    filterApp: 'Android App',
    filterDemo: 'Demo',

    aboutKicker: 'About',
    aboutTitle: 'Clear websites. Every project keeps its identity.',
    aboutDesc: 'We work directly with clients from scope and visual direction to launch and ongoing support, using modern tools like HTML, CSS, JavaScript, Vite, GSAP, and Three.js when they add real value.',
    aboutCtaServices: 'Services',
    aboutCtaContact: 'Get in Touch',

    servicesKicker: 'Services',
    servicesTitle: 'What we actually build.',
    servicesNote: 'Agreed scope upfront, direct communication throughout delivery.',

    partnersKicker: 'Behind the Studio',
    partnersTitle: 'Partners.',
    partnersDesc: '7P Studio projects are led and built directly by both partners.',

    testimonialsKicker: 'Client Reviews',
    testimonialsTitle: 'From people we built for.',

    socialKicker: 'Community',
    socialTitle: 'Comments from TikTok.',
    socialNote: 'Real comments from @7p.studio6 followers, kept separate from client project reviews.',
    socialCta: 'Follow on TikTok',

    contactKicker: 'Contact',
    contactTitle: 'Have a project? Let’s talk.',
    contactDesc: 'Message us directly on WhatsApp, or send your brief using the form.',
    cWaLabel: 'WhatsApp / Phone',
    cEmailLabel: 'Email',
    cInstaLabel: 'Instagram',
    cTiktokLabel: 'TikTok',
    formNameLabel: 'Name',
    formNamePh: 'Your name',
    formContactLabel: 'WhatsApp number or email',
    formContactPh: '01XXXXXXXXX or name@example.com',
    formMsgLabel: 'Project details',
    formMsgPh: 'Briefly describe the website or idea you need...',
    formSubmitBtn: 'Send Inquiry',
    formPrivacyNote: 'Submitted details are only used to reply to your inquiry.',
    privacyLink: 'Privacy Policy',

    privacyTitle: 'Privacy Policy & Data Usage',
    privacyP1: 'Here is how your data is handled when using 7P Studio:',
    privacyItem1: '<strong>Contact Form Data:</strong> When submitting the form, your name, contact info, and project brief are sent to our private endpoints (/api/contact and the 7P Studio Supabase database) so our team can respond.',
    privacyItem2: '<strong>WhatsApp Links:</strong> Clicking WhatsApp opens a prepared draft that is only sent with your confirmation.',
    privacyItem3: '<strong>Local Storage & Analytics:</strong> LocalStorage saves your language/theme preferences and basic usage counters to improve the experience. We do not use ad cookies or sell your data.',
    privacyClose: 'Close',

    footerBlurb: 'Independent digital design & development studio.',
    footerNavHead: 'Sections',
    footerSocialHead: 'Connect',
    footerPartnersHead: 'Partners',
    footerCopy: '© 2026 7P Studio — All rights reserved.',
    replayIntro: 'Replay Intro',
    backToTop: 'Back to top'
  }
};

let currentTheme = 'dark';
let lenisInstance = null;

function applyRecoveryCopy(lang) {
  const dict = RECOVERY_COPY[lang] || RECOVERY_COPY.ar;
  document.title = dict.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict.pageDesc) metaDesc.setAttribute('content', dict.pageDesc);

  document.querySelectorAll('[data-cx-i18n]').forEach(el => {
    const k = el.getAttribute('data-cx-i18n');
    if (dict[k]) el.innerHTML = dict[k];
  });

  document.querySelectorAll('[data-cx-placeholder]').forEach(el => {
    const k = el.getAttribute('data-cx-placeholder');
    if (dict[k]) el.setAttribute('placeholder', dict[k]);
  });

  document.querySelectorAll('[data-cx-roll]').forEach(el => {
    const k = el.getAttribute('data-cx-roll');
    if (dict[k]) el.innerHTML = `<span>${dict[k]}</span><span>${dict[k]}</span>`;
  });

  document.querySelectorAll('.cx-lang-btn').forEach(btn => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  const waMsg = lang === 'ar'
    ? 'مساء الخير 7P Studio، تصفحت الموقع وحابب أستفسر عن تنفيذ مشروع.'
    : 'Hello 7P Studio, I visited your website and would like to inquire about a project.';
  document.querySelectorAll('.cx-wa-link').forEach(a => {
    a.href = `https://wa.me/201515047449?text=${encodeURIComponent(waMsg)}`;
  });
}

function applyTheme(theme, persist = true) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  if (persist) {
    try { localStorage.setItem('7p_theme', currentTheme); } catch (e) {}
  }
  document.documentElement.setAttribute('data-theme', currentTheme);
  const icon = document.getElementById('cx-theme-icon');
  if (icon) icon.className = currentTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', currentTheme === 'dark' ? '#0C0C0C' : '#F2EDE4');
}

function scrollToTop() {
  if (lenisInstance) lenisInstance.scrollTo(0, { duration: 0.9 });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initGlassSheenSystem() {
  // Pause drifting ambient orbs when tab is hidden
  document.addEventListener('visibilitychange', () => {
    document.documentElement.classList.toggle('cx-pause-orbs', document.hidden);
  });

  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Lightweight delegated sheen tracking for non-stack glass cards
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.cx-partner-card, .cx-social-card, .cx-contact-form, .cx-srv-preview-frame');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  }, { passive: true });
}

function initScrollAndNav() {
  const header = document.getElementById('cx-header');
  const progress = document.getElementById('cx-progress');
  const backTop = document.getElementById('floating-back-top');
  const dock = document.querySelector('.cx-float-dock');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fineDesktop = window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024;

  const updateChrome = (scrollY) => {
    if (header) header.classList.toggle('is-scrolled', scrollY > 40);
    if (backTop) backTop.classList.toggle('is-visible', scrollY > 550);
    if (dock) dock.classList.toggle('is-dock-shown', scrollY > 220);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? Math.min(100, (scrollY / max) * 100) : 0}%`;
    }
  };

  if (fineDesktop && !reduced) {
    lenisInstance = new Lenis({
      duration: 1.02,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.94,
      touchMultiplier: 0
    });
    lenisInstance.on('scroll', (e) => {
      ScrollTrigger.update();
      updateChrome(e.scroll);
    });
    gsap.ticker.add((t) => lenisInstance && lenisInstance.raf(t * 1000));
    gsap.ticker.lagSmoothing(500, 33);
  } else {
    window.addEventListener('scroll', () => updateChrome(window.scrollY), { passive: true });
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      if (lenisInstance) lenisInstance.scrollTo(target, { offset: -20, duration: 0.95 });
      else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  });

  // Active nav spy
  const navLinks = [...document.querySelectorAll('.cx-nav-link[href^="#"]')];
  const sections = navLinks.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const targetHref = `#${entry.target.id}`;
          navLinks.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === targetHref));
        }
      });
    }, { rootMargin: '-36% 0px -54% 0px' });
    sections.forEach(s => io.observe(s));
  }

  // Mobile menu drawer
  const menuBtn = document.getElementById('cx-menu-btn');
  const menuOverlay = document.getElementById('cx-menu-overlay');
  if (menuBtn && menuOverlay) {
    const setOpen = (open) => {
      menuBtn.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuOverlay.classList.toggle('is-open', open);
      menuOverlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.classList.toggle('cx-menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    menuBtn.addEventListener('click', () => setOpen(!menuOverlay.classList.contains('is-open')));
    menuOverlay.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuOverlay.classList.contains('is-open')) setOpen(false);
    });
  }

  document.querySelectorAll('#floating-back-top, #cx-back-top').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToTop();
    });
  });

  updateChrome(window.scrollY);
}

function initSectionChoreography() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const about = document.getElementById('cx-about');
  if (about) {
    const imgA = about.querySelector('.cx-about-img-a');
    const imgB = about.querySelector('.cx-about-img-b');
    if (imgA) {
      gsap.to(imgA, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: about, start: 'top bottom', end: 'bottom top', scrub: 0.5 }
      });
    }
    if (imgB) {
      gsap.to(imgB, {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: { trigger: about, start: 'top bottom', end: 'bottom top', scrub: 0.5 }
      });
    }
  }

  const partners = document.getElementById('cx-partners');
  if (partners) {
    const cards = partners.querySelectorAll('.cx-partner-card');
    gsap.fromTo(cards,
      { y: 26, opacity: 0.01 },
      {
        y: 0,
        opacity: 1,
        duration: 0.78,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: partners, start: 'top 80%', once: true }
      }
    );
  }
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
      banner.className = 'cx-form-banner';
      banner.textContent = '';
    }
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
        banner.className = 'cx-form-banner is-visible is-error';
        banner.textContent = isAr ? 'يرجى استكمال الحقول المطلوبة قبل الإرسال.' : 'Please complete all required fields.';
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
      fireSuccessConfetti(0.5, 0.72);
      const msg = isAr
        ? `شكراً يا ${name}، تم استلام طلبك بنجاح وسنتواصل معك عبر ${contact}.`
        : `Thank you ${name}, your inquiry was received. We will contact you via ${contact}.`;
      if (banner) {
        banner.className = 'cx-form-banner is-visible is-success';
        banner.textContent = msg;
      }
      showToast(msg, 'check');
      form.reset();
    } else {
      const msg = isAr
        ? 'تعذر الوصول للخادم حالياً. تم حفظ الطلب محلياً — يمكنك مراسلتنا مباشرة على واتساب 01515047449.'
        : 'Could not reach the server right now. Saved locally — please message us on WhatsApp 01515047449 for a fast reply.';
      if (banner) {
        banner.className = 'cx-form-banner is-visible is-error';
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

  openers.forEach(btn => btn.addEventListener('click', open));
  closers.forEach(btn => btn.addEventListener('click', close));
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-cx-mark]').forEach(slot => {
    slot.innerHTML = getBrandMarkSVG({ alt: '7P Studio' });
  });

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
    applyRecoveryCopy(e.detail.lang);
    setTimeout(() => ScrollTrigger.refresh(), 120);
  });
  setLanguage(savedLang, false);

  document.querySelectorAll('.cx-lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lang');
      if (target && target !== getLanguage()) setLanguage(target, true);
    });
  });

  document.getElementById('cx-theme-btn')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
  });

  initRealTracker();
  const showcaseApi = initConceptShowcase();
  initRecoverySections(savedLang);

  initConceptHero({
    onSelectProject: (id) => showcaseApi?.jumpToId(id)
  });

  initGlassSheenSystem();
  setupCopyButtons();
  setupContactForm();
  setupPrivacyModal();
  initScrollAndNav();
  initSectionChoreography();

  initConceptIntro({
    onComplete: () => revealConceptHero()
  });
});
