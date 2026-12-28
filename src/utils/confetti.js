import confetti from 'canvas-confetti';

export function fireSuccessConfetti(originX = 0.5, originY = 0.7) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const count = 90;
  const defaults = {
    origin: { x: originX, y: originY },
    zIndex: 1350,
    colors: ['#F2EDE4', '#C8BBA7', '#92908A', '#222222']
  };

  confetti({ ...defaults, particleCount: Math.floor(count * 0.45), spread: 50, startVelocity: 40 });
  confetti({ ...defaults, particleCount: Math.floor(count * 0.55), spread: 85, decay: 0.92, scalar: 0.85 });
}
