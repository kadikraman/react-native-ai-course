import { flushSync } from 'react-dom';

import { motion } from '@/theme';

export type Point = { x: number; y: number };

function canAnimate() {
  return (
    typeof document.startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

// Reveals the new theme as a circle that grows from the origin.
export function animateThemeChange(update: () => void, origin: Point) {
  if (!canAnimate()) {
    update();
    return;
  }

  ensureStyles();
  const root = document.documentElement;
  root.classList.add('vt-theme');
  const transition = document.startViewTransition(() => flushSync(update));

  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );

  transition.ready.then(() => {
    root.animate(
      {
        clipPath: [
          `circle(0px at ${origin.x}px ${origin.y}px)`,
          `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
        ],
      },
      {
        duration: motion.modeChange,
        easing: 'ease-in-out',
        pseudoElement: '::view-transition-new(root)',
      },
    );
  });
  transition.finished.finally(() => root.classList.remove('vt-theme'));
}

function ensureStyles() {
  if (document.getElementById('view-transitions')) {
    return;
  }
  const style = document.createElement('style');
  style.id = 'view-transitions';
  style.textContent = `
html.vt-theme::view-transition-old(root),
html.vt-theme::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
`;
  document.head.appendChild(style);
}
