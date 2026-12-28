// ==========================================================================
// 7P STUDIO — RECOVERY CONCEPT HERO
// Interactive layered parallax on real project plates + scroll-linked
// wordmark transformation & transition into Selected Work.
// ==========================================================================

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initConceptHero({ onSelectProject } = {}) {
  const hero = document.getElementById('cx-hero');
  const wordmark = document.getElementById('cx-hero-wordmark');
  const plates = document.querySelectorAll('.cx-plate');
  if (!hero) return;

  // Clicking a hero project plate jumps smoothly to that showcase project
  plates.forEach(plate => {
    plate.addEventListener('click', () => {
      const id = plate.getAttribute('data-project-jump');
      if (id && onSelectProject) {
        onSelectProject(id);
        const work = document.getElementById('cx-work');
        if (work) work.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  // Gentle pointer-linked depth on desktop only
  if (window.matchMedia('(pointer: fine)').matches) {
    const depths = { main: 18, left: 32, right: 26, mini: 38 };
    const handlers = [...plates].map(el => ({
      el,
      d: depths[el.getAttribute('data-depth')] || 20,
      qx: gsap.quickTo(el, 'x', { duration: 0.75, ease: 'power3.out' }),
      qy: gsap.quickTo(el, 'y', { duration: 0.75, ease: 'power3.out' })
    }));

    hero.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth) - 0.5;
      const ny = (e.clientY / window.innerHeight) - 0.5;
      handlers.forEach(h => {
        h.qx(nx * -h.d);
        h.qy(ny * -h.d * 0.7);
      });
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      handlers.forEach(h => {
        h.qx(0);
        h.qy(0);
      });
    });
  }

  // Scroll choreography: wordmark settles/scales while plates separate cleanly
  gsap.to(wordmark, {
    yPercent: -24,
    scale: 0.92,
    opacity: 0.45,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.45
    }
  });

  const leftPlate = document.querySelector('.cx-plate-left');
  const rightPlate = document.querySelector('.cx-plate-right');
  const mainPlate = document.querySelector('.cx-plate-main');

  if (mainPlate) {
    gsap.to(mainPlate, {
      scale: 1.07,
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5
      }
    });
  }
  if (leftPlate) {
    gsap.to(leftPlate, {
      yPercent: -28,
      rotate: -6,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5
      }
    });
  }
  if (rightPlate) {
    gsap.to(rightPlate, {
      yPercent: -18,
      rotate: 5,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5
      }
    });
  }
}

export function revealConceptHero() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const plates = document.querySelectorAll('.cx-plate');
  const wordmark = document.getElementById('cx-hero-wordmark');
  const bottom = document.querySelector('.cx-hero-bottom');

  gsap.fromTo(plates,
    { scale: 0.94, opacity: 0.01 },
    { scale: 1, opacity: 1, duration: 0.9, stagger: 0.09, ease: 'power3.out', clearProps: 'opacity' }
  );

  if (wordmark) {
    gsap.fromTo(wordmark,
      { yPercent: 60, opacity: 0.01 },
      { yPercent: 0, opacity: 1, duration: 0.9, ease: 'power4.out', clearProps: 'opacity' }
    );
  }

  if (bottom) {
    gsap.fromTo(bottom,
      { y: 18, opacity: 0.01 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.15, clearProps: 'opacity,transform' }
    );
  }
}
