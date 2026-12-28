// ==========================================================================
// 7P STUDIO — OFFICIAL CALLIGRAPHIC & ORBITAL INTRO SEQUENCE
// Sleek agency opening: orbital ring draws -> official 7P mark emerges ->
// 7P STUDIO typography -> real project plates sweep -> glass aperture open.
// ==========================================================================

import gsap from 'gsap';

const SESSION_KEY = '7p_official_intro_v3';

export function initConceptIntro({ onComplete } = {}) {
  const intro = document.getElementById('cx-intro');
  const skipBtn = document.getElementById('cx-intro-skip');
  const replayBtn = document.getElementById('cx-replay-intro');
  const word = document.getElementById('cx-intro-word');
  const sub = document.getElementById('cx-intro-sub');
  const fill = document.getElementById('cx-intro-fill');
  const pct = document.getElementById('cx-intro-pct');
  const frames = document.querySelectorAll('.cx-intro-frame');
  const markWrap = document.getElementById('cx-intro-mark-wrap');
  const orbitRing = document.getElementById('cx-intro-orbit');

  if (!intro) {
    onComplete?.();
    return;
  }

  let tl = null;
  let done = false;

  const complete = () => {
    if (done) return;
    done = true;
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) {}
    if (tl) { tl.kill(); tl = null; }
    document.body.style.overflow = '';

    gsap.to(intro, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.72,
      ease: 'power4.inOut',
      onComplete: () => {
        intro.classList.add('is-done');
        intro.style.clipPath = '';
        onComplete?.();
      }
    });
  };

  const play = () => {
    done = false;
    intro.classList.remove('is-done');
    intro.style.clipPath = 'inset(0 0 0% 0)';
    document.body.style.overflow = 'hidden';

    gsap.set(word, { yPercent: 112 });
    if (sub) gsap.set(sub, { opacity: 0, y: 12 });
    gsap.set(frames, { clipPath: 'inset(100% 0 0 0)', opacity: 0, y: 28, scale: 1.06 });
    if (markWrap) gsap.set(markWrap, { opacity: 0, scale: 0.78, filter: 'blur(10px)' });
    if (orbitRing) gsap.set(orbitRing, { opacity: 0, scale: 0.65, rotation: -65 });
    if (fill) gsap.set(fill, { width: '0%' });
    if (pct) pct.textContent = '00%';

    const counter = { v: 0 };
    tl = gsap.timeline({ onComplete: complete });

    tl.to(counter, {
      v: 100,
      duration: 2.15,
      ease: 'power2.inOut',
      onUpdate: () => {
        const n = Math.round(counter.v);
        if (fill) fill.style.width = `${n}%`;
        if (pct) pct.textContent = `${String(n).padStart(2, '0')}%`;
      }
    }, 0);

    // 1. Orbital glass halo spins & expands into focus
    if (orbitRing) {
      tl.to(orbitRing, {
        opacity: 1,
        scale: 1,
        rotation: 25,
        duration: 1.05,
        ease: 'power3.out'
      }, 0.04);
    }

    // 2. Official calligraphic 7P emblem emerges sharply from glass haze
    if (markWrap) {
      tl.to(markWrap, {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.78,
        ease: 'power3.out'
      }, 0.14);
    }

    // 3. Wordmark & descriptor mask up cleanly
    tl.to(word, {
      yPercent: 0,
      duration: 0.7,
      ease: 'power4.out'
    }, 0.34);

    if (sub) {
      tl.to(sub, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: 'power3.out'
      }, 0.5);
    }

    // 4. Real studio project plates sweep smoothly into view
    tl.to(frames, {
      clipPath: 'inset(0% 0 0 0)',
      opacity: 0.92,
      y: 0,
      scale: 1,
      duration: 0.62,
      stagger: 0.08,
      ease: 'power3.out'
    }, 0.78);

    // 5. Graceful lift directly into the live Liquid Glass Hero
    tl.to([word, sub, markWrap, orbitRing].filter(Boolean), {
      opacity: 0,
      y: -26,
      duration: 0.38,
      ease: 'power2.in'
    }, 1.78);

    tl.to(frames, {
      scale: 1.08,
      opacity: 0,
      duration: 0.42,
      stagger: 0.04,
      ease: 'power2.in'
    }, 1.76);
  };

  if (skipBtn) skipBtn.addEventListener('click', complete);
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      play();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !intro.classList.contains('is-done')) complete();
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false;
  try { seen = sessionStorage.getItem(SESSION_KEY) === '1'; } catch (e) {}

  if (reduced || seen) {
    intro.classList.add('is-done');
    onComplete?.();
    return { replay: play, skip: complete };
  }

  play();
  return { replay: play, skip: complete };
}
