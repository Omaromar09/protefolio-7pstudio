import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Gentle scroll-linked reveals (always keeping fallback visibility safe)
  document.querySelectorAll('.reveal-group').forEach(group => {
    const items = group.querySelectorAll('.reveal-item');
    if (!items.length) return;

    gsap.fromTo(items,
      { y: 28, opacity: 0.01 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true
        }
      }
    );
  });

  // Subtle parallax & scale on project visual plates (desktop only)
  if (window.innerWidth >= 1024) {
    document.querySelectorAll('.project-spread .spread-frame img, .project-spread .app-shot-frame img').forEach(img => {
      gsap.fromTo(img,
        { scale: 1.06 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('.project-spread'),
            start: 'top bottom',
            end: 'center center',
            scrub: 0.6
          }
        }
      );
    });
  }

  // 6-stage Process timeline vertical rail progression
  const processWrap = document.getElementById('process-timeline-wrap');
  const railFill = document.getElementById('process-rail-fill');
  if (processWrap && railFill) {
    gsap.to(railFill, {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: processWrap,
        start: 'top 72%',
        end: 'bottom 78%',
        scrub: 0.35
      }
    });

    processWrap.querySelectorAll('.process-stage').forEach(stage => {
      ScrollTrigger.create({
        trigger: stage,
        start: 'top 72%',
        onEnter: () => stage.classList.add('is-reached'),
        onLeaveBack: () => stage.classList.remove('is-reached')
      });
    });
  }

  // Giant footer wordmark subtle vertical settle
  const wordmark = document.querySelector('.footer-giant-wordmark');
  if (wordmark) {
    gsap.fromTo(wordmark,
      { y: 36, opacity: 0.45 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: wordmark,
          start: 'top 95%',
          once: true
        }
      }
    );
  }

  // Refresh trigger measurements after dynamic language or filter changes
  window.addEventListener('languagechange', () => {
    setTimeout(() => ScrollTrigger.refresh(), 80);
  });
}

export function revealHeroEntrance() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll('.hero-reveal');
  if (!targets.length) return;
  gsap.fromTo(targets,
    { y: 30, opacity: 0.01 },
    {
      y: 0,
      opacity: 1,
      duration: 0.85,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    }
  );
}
