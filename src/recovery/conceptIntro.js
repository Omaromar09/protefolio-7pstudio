// ==========================================================================
// 7P STUDIO — RECOVERY CONCEPT CONTINUOUS INTRO
// Fragments of original 7P mark -> 7P STUDIO wordmark -> real project mask strip
// -> seamless reveal straight into the living Hero centerpiece.
// ==========================================================================

import gsap from 'gsap';

const SESSION_KEY = '7p_recovery_intro_v1';

export function initConceptIntro({ onComplete } = {}) {
  const intro = document.getElementById('cx-intro');
  const skipBtn = document.getElementById('cx-intro-skip');
  const replayBtn = document.getElementById('cx-replay-intro');
  const word = document.getElementById('cx-intro-word');
  const fill = document.getElementById('cx-intro-fill');
  const pct = document.getElementById('cx-intro-pct');
  const frames = document.querySelectorAll('.cx-intro-frame');
  const markParts = document.querySelectorAll('#cx-intro-mark path, #cx-intro-mark circle');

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
      duration: 0.65,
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

    gsap.set(word, { yPercent: 110 });
    gsap.set(frames, { clipPath: 'inset(100% 0 0 0)', opacity: 0, y: 24 });
    gsap.set(markParts, { opacity: 0, scale: 0.72, transformOrigin: 'center center' });
    if (fill) gsap.set(fill, { width: '0%' });
    if (pct) pct.textContent = '00%';

    const counter = { v: 0 };
    tl = gsap.timeline({ onComplete: complete });

    tl.to(counter, {
      v: 100,
      duration: 2.0,
      ease: 'power2.inOut',
      onUpdate: () => {
        const n = Math.round(counter.v);
        if (fill) fill.style.width = `${n}%`;
        if (pct) pct.textContent = `${String(n).padStart(2, '0')}%`;
      }
    }, 0);

    // 1. Mark fragments assemble
    tl.to(markParts, {
      opacity: 1,
      scale: 1,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power3.out'
    }, 0.06);

    // 2. Wordmark masks upward
    tl.to(word, {
      yPercent: 0,
      duration: 0.68,
      ease: 'power4.out'
    }, 0.25);

    // 3. Real project plates slice into view
    tl.to(frames, {
      clipPath: 'inset(0% 0 0 0)',
      opacity: 0.92,
      y: 0,
      duration: 0.58,
      stagger: 0.09,
      ease: 'power3.out'
    }, 0.72);

    // Subtle lift before opening directly into Hero
    tl.to([word, '.cx-intro-mark'], {
      opacity: 0,
      y: -24,
      duration: 0.36,
      ease: 'power2.in'
    }, 1.62);

    tl.to(frames, {
      scale: 1.08,
      opacity: 0,
      duration: 0.42,
      stagger: 0.04,
      ease: 'power2.in'
    }, 1.62);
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
