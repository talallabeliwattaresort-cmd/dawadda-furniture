import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { useStore } from '../../context/StoreContext';

/**
 * Silky-smooth Lenis momentum scroll engine.
 * - Uses ResizeObserver (zero per-frame scrollHeight layout thrashing)
 * - Runs on a single lightweight RAF loop (no GSAP / ScrollTrigger overhead)
 * - Keeps mobile touch scrolling 100% native (syncTouch: false)
 * - Pauses cleanly when modals or drawers are open
 */
export const SmoothScroll: React.FC = () => {
  const { pathname, hash } = useLocation();
  const { isCartOpen, isWishlistOpen, isSearchOpen, activeProduct } = useStore();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.095,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      autoResize: true,
      allowNestedScroll: true,
      anchors: { offset: -80 },
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const overlayOpen =
      isCartOpen || isWishlistOpen || isSearchOpen || activeProduct !== null;
    if (overlayOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isCartOpen, isWishlistOpen, isSearchOpen, activeProduct]);

  useEffect(() => {
    const lenis = lenisRef.current;

    if (hash) {
      const id = hash.slice(1);
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (!target) return false;
        if (lenis) {
          lenis.scrollTo(target, { offset: -80 });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return true;
      };
      if (!scrollToTarget()) {
        const timer = window.setTimeout(scrollToTarget, 80);
        return () => window.clearTimeout(timer);
      }
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
};
