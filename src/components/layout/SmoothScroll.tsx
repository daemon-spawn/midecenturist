'use client';

import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import type LocomotiveScroll from 'locomotive-scroll';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';

type ScrollApi = { stop: () => void; start: () => void };
const ScrollContext = createContext<ScrollApi>({ stop: () => {}, start: () => {} });

/**
 * Smooth scrolling for the whole site.
 * Locomotive Scroll v5 runs on Lenis; it is driven by GSAP's ticker and keeps
 * ScrollTrigger in step. A fresh instance is made per route so `data-scroll`
 * elements on the new page are picked up.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const loco = useRef<LocomotiveScroll | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    (async () => {
      const { default: Locomotive } = await import('locomotive-scroll');
      if (cancelled) return;
      loco.current = new Locomotive({
        lenisOptions: { lerp: 0.09, anchors: true },
        scrollCallback: () => ScrollTrigger.update(),
        initCustomTicker: (render) => gsap.ticker.add(render),
        destroyCustomTicker: (render) => gsap.ticker.remove(render),
      });
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();
    })();
    return () => {
      cancelled = true;
      loco.current?.destroy();
      loco.current = null;
    };
  }, [pathname]);

  const api = useRef<ScrollApi>({
    stop: () => loco.current?.lenisInstance?.stop(),
    start: () => loco.current?.lenisInstance?.start(),
  });

  return <ScrollContext.Provider value={api.current}>{children}</ScrollContext.Provider>;
}

/** Pause page scrolling while an overlay (menu, cart, modal) is open. */
export function useLockScroll(locked: boolean) {
  const { stop, start } = useContext(ScrollContext);
  useEffect(() => {
    if (!locked) return;
    stop();
    return () => start();
  }, [locked, stop, start]);
}
