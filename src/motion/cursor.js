import gsap from 'gsap';

export function initCustomCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cursor = document.querySelector('.custom-cursor-ring');
  const labelEl = document.querySelector('.cursor-label-text');
  if (!cursor) return;

  let mouseX = -100;
  let mouseY = -100;
  let curX = -100;
  let curY = -100;
  let hasMoved = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!hasMoved) {
      hasMoved = true;
      cursor.classList.add('is-visible');
    }

    const labelTarget = e.target.closest('[data-cursor-label]');
    const hoverTarget = e.target.closest('a, button, input, textarea, [role="tab"]');

    if (labelTarget && labelEl) {
      labelEl.textContent = labelTarget.getAttribute('data-cursor-label');
      cursor.classList.add('is-label');
      cursor.classList.remove('is-hover');
    } else if (hoverTarget) {
      cursor.classList.remove('is-label');
      cursor.classList.add('is-hover');
    } else {
      cursor.classList.remove('is-label', 'is-hover');
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible');
  });

  const tick = () => {
    curX += (mouseX - curX) * 0.2;
    curY += (mouseY - curY) * 0.2;
    cursor.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // Subtle magnetic pull on primary buttons
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const rx = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const ry = (e.clientY - rect.top - rect.height / 2) * 0.22;
      gsap.to(el, { x: rx, y: ry, duration: 0.3, ease: 'power2.out' });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.45)' });
    });
  });
}
