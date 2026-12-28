// ==========================================================================
// 7P STUDIO 2.0 — CINEMATIC EDITORIAL INTRO
// Brand mark stroke reveal -> wordmark mask -> subtle project flash-cuts
// -> Warm Sand curtain handoff into the Hero.
// Rules: plays once per session, skippable anytime, respects reduced motion,
// never blocks content if animations fail.
// ==========================================================================

import gsap from 'gsap';

const SESSION_KEY = '7p_intro_seen_v2';

export function setupCinematicIntro({ onComplete } = {}) {
  const stage = document.getElementById('intro-screen');
  const skipBtn = document.getElementById('intro-skip');
  const replayBtn = document.getElementById('replay-intro-btn');
  const progressBar = document.getElementById('intro-progress-bar');
  const progressNum = document.getElementById('intro-progress-num');
  const sandCurtain = document.getElementById('intro-curtain-sand');
  const wordmark = document.getElementById('intro-wordmark');
  const logoWrap = document.getElementById('intro-logo-wrap');
  const tagline = document.getElementById('intro-tagline');
  const flashImgs = document.querySelectorAll('.intro-flash-img');

  if (!stage) {
    onComplete?.();
    return;
  }

  let activeTimeline = null;
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch (e) {}

    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
    }

    document.body.style.overflow = '';
    gsap.to(stage, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.6,
      ease: 'power4.inOut',
      onComplete: () => {
        stage.classList.add('is-hidden');
        stage.style.clipPath = '';
        onComplete?.();
      }
    });
  };

  const play = () => {
    finished = false;
    stage.classList.remove('is-hidden');
    stage.style.clipPath = 'inset(0 0 0% 0)';
    document.body.style.overflow = 'hidden';

    if (sandCurtain) gsap.set(sandCurtain, { yPercent: 100 });
    if (progressBar) gsap.set(progressBar, { width: '0%' });
    if (progressNum) progressNum.textContent = '00%';
    gsap.set(flashImgs, { opacity: 0, scale: 1.06 });

    const counter = { val: 0 };
    const isLightDevice = window.innerWidth < 768;

    activeTimeline = gsap.timeline({
      onComplete: () => finish()
    });

    // Progress counter
    activeTimeline.to(counter, {
      val: 100,
      duration: isLightDevice ? 1.55 : 2.15,
      ease: 'power2.inOut',
      onUpdate: () => {
        const v = Math.round(counter.val);
        if (progressBar) progressBar.style.width = `${v}%`;
        if (progressNum) progressNum.textContent = `${String(v).padStart(2, '0')}%`;
      }
    }, 0);

    // Logo & wordmark reveal
    if (logoWrap) {
      activeTimeline.fromTo(logoWrap,
        { opacity: 0, scale: 0.85, rotate: -14 },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.65, ease: 'power3.out' },
        0.08
      );
    }

    if (wordmark) {
      activeTimeline.fromTo(wordmark,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.72, ease: 'power4.out' },
        0.22
      );
    }

    if (tagline) {
      activeTimeline.fromTo(tagline,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        0.48
      );
    }

    // Brief subtle monochrome project silhouette flashes on desktop
    if (!isLightDevice && flashImgs.length) {
      flashImgs.forEach((img, idx) => {
        const at = 0.72 + idx * 0.24;
        activeTimeline.to(img, { opacity: 0.22, scale: 1, duration: 0.16, ease: 'power1.out' }, at);
        activeTimeline.to(img, { opacity: 0, duration: 0.14, ease: 'power1.in' }, at + 0.18);
      });
    }

    // Warm Sand curtain wipe transition before handing off to Hero
    if (sandCurtain) {
      activeTimeline.to(sandCurtain, {
        yPercent: 0,
        duration: 0.48,
        ease: 'power4.inOut'
      }, isLightDevice ? 1.45 : 2.02);
    }
  };

  if (skipBtn) {
    skipBtn.addEventListener('click', (e) => {
      e.preventDefault();
      finish();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !stage.classList.contains('is-hidden')) {
      finish();
    }
  });

  if (replayBtn) {
    replayBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'auto' });
      play();
    });
  }

  // Decide whether to auto-play intro on load
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem(SESSION_KEY) === '1';
  } catch (e) {}

  if (reducedMotion || alreadySeen) {
    stage.classList.add('is-hidden');
    onComplete?.();
    return { replay: play, skip: finish };
  }

  play();
  return { replay: play, skip: finish };
}
