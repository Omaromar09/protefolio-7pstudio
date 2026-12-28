import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

function updateScrollUI(scrollY) {
  const header = document.getElementById('site-header');
  const progressEl = document.getElementById('scroll-progress');
  const backTop = document.getElementById('floating-back-top');

  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progressEl) {
    const pct = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollY / scrollHeight) * 100)) : 0;
    progressEl.style.width = `${pct}%`;
  }

  if (header) {
    header.classList.toggle('is-scrolled', scrollY > 40);

    // Sample element at header midpoint to match adaptive dark/light/sand tone
    const probeY = Math.min(window.innerHeight - 10, 42);
    const probeX = window.innerWidth / 2;
    const hitSections = document.querySelectorAll('[data-header-theme]');
    let detectedTone = null;
    for (let i = hitSections.length - 1; i >= 0; i--) {
      const s = hitSections[i];
      if (s.offsetParent === null) continue;
      const r = s.getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= probeY) {
        detectedTone = s.getAttribute('data-header-theme');
        break;
      }
    }
    if (detectedTone && probeX > 0) {
      header.setAttribute('data-nav-tone', detectedTone);
    }
  }

  if (backTop) {
    backTop.classList.toggle('is-visible', scrollY > 480);
  }

  // Active nav scrollspy
  const sections = document.querySelectorAll('section[id]');
  let activeId = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 160;
    if (scrollY >= top && scrollY < top + sec.offsetHeight) {
      activeId = sec.id;
    }
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
  });
}

export function initSmoothScroll() {
  const isTouchOrSmall = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 1024;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const wireAnchorLinks = (scrollToTarget) => {
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        scrollToTarget(target);
      }
    });
  };

  if (isTouchOrSmall || reducedMotion) {
    window.addEventListener('scroll', () => updateScrollUI(window.scrollY), { passive: true });
    wireAnchorLinks((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
    updateScrollUI(window.scrollY);
    window.addEventListener('themechange', () => requestAnimationFrame(() => updateScrollUI(window.scrollY)));
    return null;
  }

  lenisInstance = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 0,
    infinite: false
  });

  lenisInstance.on('scroll', (e) => {
    ScrollTrigger.update();
    updateScrollUI(e.scroll);
  });

  gsap.ticker.add((time) => {
    if (lenisInstance) lenisInstance.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(500, 33);

  wireAnchorLinks((el) => {
    lenisInstance.scrollTo(el, { offset: -68, duration: 1.05 });
  });

  updateScrollUI(window.scrollY);
  window.addEventListener('themechange', () => requestAnimationFrame(() => updateScrollUI(window.scrollY)));
  return lenisInstance;
}

export function scrollPageToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.05 });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function syncHeaderTone() {
  updateScrollUI(window.scrollY);
}
