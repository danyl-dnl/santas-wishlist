import { useReducedMotion } from 'motion/react';
import confetti from 'canvas-confetti';

export function useEntrance(delay = 0) {
  const reduced = useReducedMotion();
  return {
    initial: reduced ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : .3, delay: reduced ? 0 : delay, ease: 'easeOut' }
  };
}

export function celebrate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  void confetti({
    particleCount: 90, spread: 75, startVelocity: 32, ticks: 130,
    origin: { x: .5, y: .55 }, zIndex: 2147483647,
    colors: ['#C62828', '#ffffff', '#9ca3af', '#2E7D32', '#eab308'],
    disableForReducedMotion: true
  });
}
