// ==========================================================================
// 7P STUDIO — RECOVERY CONCEPT ENTRY (PHASE 1 APPROVAL GATE)
// Connects: Floating Nav, Continuous Intro, Layered Hero, Pinned Work Sample.
// Preserves localStorage keys `7p_portfolio_lang` & `7p_theme` across phases.
// ==========================================================================

import '../styles/fonts.css';
import '../styles/recovery/concept.css';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getBrandMarkSVG } from '../components/brandLogo.js';
import { initConceptIntro } from './conceptIntro.js';
import { initConceptHero, revealConceptHero } from './conceptHero.js';
import { initConceptShowcase } from './conceptShowcase.js';

gsap.registerPlugin(ScrollTrigger);

const COPY = {
  ar: {
    pageTitle: '7P Studio — التصوّر البصري الجديد (المرحلة الأولى)',
    skipIntro: 'تخطي',
    navWork: 'الأعمال',
    navHero: 'الرئيسية',
    navContact: 'تواصل معنا',
    navCta: 'ابدأ مشروعك',
    heroHeadline: 'نصمم ونطور المواقع والتجارب الرقمية.',
    heroSub: 'استوديو مستقل · عمر محمد & مصطفى جاد',
    ctaWork: 'استعرض الأعمال',
    ctaStart: 'تواصل واتساب',
    scrollHint: 'مرّر للأسفل',
    bridgeKicker: 'نماذج مختارة · عرض تجريبي للمرحلة الأولى',
    bridgeTitle: 'مساحة واحدة تُظهر العمل<br />بدون إطالة.',
    bridgeNote: '4 مشاريع تمثيلية داخل عرض مثبّت ومتفاعل بالتمرير مع انتقالات Masking، بينما تبقى جميع المشاريع الـ9 والوظائف محفوظة بالكامل في الكود للمرحلة الثانية.',
    footNote: '<strong>معاينة المرحلة الأولى — Direction Concept:</strong> تضم الهيدر الجديد، الانترو المتصل، الهيرو المعتمد على الأعمال الحقيقية، ونموذج معرض المشاريع المثبّت. لم يتم نشر هذه النسخة على الدومين الحي بانتظار موافقتك قبل استكمال باقي الأقسام.',
    replayIntro: 'إعادة الإنترو',
    prevAria: 'المشروع السابق',
    nextAria: 'المشروع التالي',
    menuNote: '7P Studio — مصر'
  },
  en: {
    pageTitle: '7P Studio — Visual Direction Concept (Phase 1)',
    skipIntro: 'Skip',
    navWork: 'Work',
    navHero: 'Home',
    navContact: 'Contact',
    navCta: 'Start a Project',
    heroHeadline: 'Independent digital design & development studio.',
    heroSub: 'Omar Mohamed & Mostafa Gad · Egypt',
    ctaWork: 'Explore Work',
    ctaStart: 'WhatsApp Us',
    scrollHint: 'Scroll to explore',
    bridgeKicker: 'Selected Sample · Phase 1 Concept',
    bridgeTitle: 'One focused stage.<br />Zero clutter.',
    bridgeNote: 'Four representative live builds inside a viewport-pinned masked showcase. All 9 projects, the 4-step estimator, and all features stay untouched in source for Phase 2.',
    footNote: '<strong>Phase 1 Preview — Direction Concept:</strong> Includes the new floating navigation, continuous intro sequence, image-led hero, and pinned project showcase sample. Kept separate from production pending your approval.',
    replayIntro: 'Replay Intro',
    prevAria: 'Previous project',
    nextAria: 'Next project',
    menuNote: '7P Studio — Egypt'
  }
};

let currentLang = 'ar';
let currentTheme = 'dark';

function applyLang(lang, persist = true) {
  currentLang = lang === 'en' ? 'en' : 'ar';
  if (persist) {
    try { localStorage.setItem('7p_portfolio_lang', currentLang); } catch (e) {}
  }

  document.documentElement.setAttribute('lang', currentLang);
  document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

  const dict = COPY[currentLang];
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-cx-i18n]').forEach(el => {
    const k = el.getAttribute('data-cx-i18n');
    if (dict[k]) el.innerHTML = dict[k];
  });

  // Update double-span rolling button labels cleanly
  document.querySelectorAll('[data-cx-roll]').forEach(el => {
    const k = el.getAttribute('data-cx-roll');
    if (dict[k]) {
      el.innerHTML = `<span>${dict[k]}</span><span>${dict[k]}</span>`;
    }
  });

  document.querySelectorAll('.cx-lang-btn').forEach(btn => {
    const active = btn.getAttribute('data-lang') === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  const waMsg = currentLang === 'ar'
    ? 'مساء الخير 7P Studio، تصفحت الموقع وحابب أستفسر عن تنفيذ مشروع.'
    : 'Hello 7P Studio, I would like to discuss a new project.';
  document.querySelectorAll('.cx-wa-link').forEach(a => {
    a.href = `https://wa.me/201515047449?text=${encodeURIComponent(waMsg)}`;
  });

  const prevBtn = document.getElementById('cx-prev-btn');
  const nextBtn = document.getElementById('cx-next-btn');
  if (prevBtn) {
    prevBtn.setAttribute('aria-label', dict.prevAria);
    prevBtn.innerHTML = `<i class="fa-solid ${currentLang === 'ar' ? 'fa-arrow-right' : 'fa-arrow-left'}"></i>`;
  }
  if (nextBtn) {
    nextBtn.setAttribute('aria-label', dict.nextAria);
    nextBtn.innerHTML = `<i class="fa-solid ${currentLang === 'ar' ? 'fa-arrow-left' : 'fa-arrow-right'}"></i>`;
  }

  window.dispatchEvent(new CustomEvent('cx-langchange', { detail: { lang: currentLang } }));
  setTimeout(() => ScrollTrigger.refresh(), 100);
}

function applyTheme(theme, persist = true) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  if (persist) {
    try { localStorage.setItem('7p_theme', currentTheme); } catch (e) {}
  }
  document.documentElement.setAttribute('data-theme', currentTheme);
  const icon = document.getElementById('cx-theme-icon');
  if (icon) {
    icon.className = currentTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', currentTheme === 'dark' ? '#0C0C0C' : '#F2EDE4');
}

function initScrollAndNav() {
  const header = document.getElementById('cx-header');
  const progress = document.getElementById('cx-progress');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fineDesktop = window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024;

  const updateChrome = (scrollY) => {
    if (header) header.classList.toggle('is-scrolled', scrollY > 40);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? Math.min(100, (scrollY / max) * 100) : 0}%`;
    }
  };

  let lenis = null;
  if (fineDesktop && !reduced) {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 0
    });
    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      updateChrome(e.scroll);
    });
    gsap.ticker.add((t) => lenis && lenis.raf(t * 1000));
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
      if (lenis) lenis.scrollTo(target, { duration: 1 });
      else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  });

  // Menu drawer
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

  updateChrome(window.scrollY);
}

document.addEventListener('DOMContentLoaded', () => {
  // Inject brand emblem SVGs
  document.querySelectorAll('[data-cx-mark]').forEach(slot => {
    slot.innerHTML = getBrandMarkSVG({ strokeWidth: 2 });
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
  applyLang(savedLang, false);

  document.querySelectorAll('.cx-lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang'), true));
  });

  const themeBtn = document.getElementById('cx-theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true));
  }

  const showcaseApi = initConceptShowcase();
  initConceptHero({
    onSelectProject: (id) => showcaseApi?.jumpToId(id)
  });
  initScrollAndNav();

  initConceptIntro({
    onComplete: () => revealConceptHero()
  });
});
