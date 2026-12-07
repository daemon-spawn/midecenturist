'use client';

import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

/**
 * Dot that follows the pointer.
 * It grows over links and buttons, grows fully over `data-cursor="view"`,
 * and shows "drag" over `data-cursor="drag"`.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;
    const el = dot.current!;
    gsap.set(el, { display: 'flex', xPercent: -50, yPercent: -50, scale: 0.17, opacity: 0 });
    let seen = false;
    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });

    const move = (e: MouseEvent) => {
      if (!seen) {
        // stay hidden until the pointer first moves, then appear where it is
        seen = true;
        gsap.set(el, { x: e.clientX, y: e.clientY, opacity: 1 });
      }
      x(e.clientX);
      y(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest) return;
      const mode = t.closest('[data-cursor]')?.getAttribute('data-cursor');
      const drag = mode === 'drag' && !t.closest('button');
      const interactive = !!t.closest('a,button,select,input,textarea');
      gsap.to(el, { scale: drag || mode === 'view' ? 1 : interactive ? 0.5 : 0.17, duration: 0.35 });
      gsap.to(label.current, { opacity: drag ? 1 : 0, duration: 0.25 });
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
    };
  });

  return (
    <div ref={dot} className="cursor" aria-hidden="true">
      <span ref={label}>drag</span>
    </div>
  );
}
