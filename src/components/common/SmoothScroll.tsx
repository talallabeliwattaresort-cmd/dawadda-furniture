import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { useStoreOverlays } from '../../context/StoreContext';

/**
 * Silky-smooth Lenis momentum scroll engine.
 * - allowNestedScroll: false prevents getComputedStyle/scrollHeight forced layout on every wheel tick
 *   (overlays and modals use data-lenis-prevent explicitly instead)
 * - Uses Lenis autoRaf which automatically sleeps at 0% CPU when idle
 * - Keeps mobile touch scrolling 100% native (syncTouch: false)
 */
export const SmoothScroll: React.FC = () => {
  const { pathname, hash } = useLocation();
  const { isCartOpen, isWishlistOpen, isSearchOpen, activeProduct } = useStoreOverlays();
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
      allowNestedScroll: false,
      stopInertiaOnNavigate: true,
      anchors: { offset: -80 },
    });

    lenisRef.current = lenis;

    // Suppress DOM hover hit-testing & image scale(1.03) GPU layer storms while actively wheel-gliding.
    // Clears immediately on pointerdown or ~90ms after scroll settles so clicks & hovers stay instant.
    const root = document.documentElement;
    let isScrollingClass = false;
    let clearTimer: number | null = null;

    const clearScrolling = () => {
      if (clearTimer !== null) {
        window.clearTimeout(clearTimer);
        clearTimer = null;
      }
      if (isScrollingClass) {
        root.classList.remove('is-scrolling');
        isScrollingClass = false;
      }
    };

    const onLenisScroll = ({ velocity }: { velocity: number }) => {
      if (Math.abs(velocity) > 2.0) {
        if (!isScrollingClass) {
          root.classList.add('is-scrolling');
          isScrollingClass = true;
        }
        if (clearTimer !== null) window.clearTimeout(clearTimer);
        clearTimer = window.setTimeout(clearScrolling, 70);
      } else if (isScrollingClass) {
        clearScrolling();
      }
    };

    const unsubscribeScroll = lenis.on('scroll', onLenisScroll);
    window.addEventListener('pointerdown', clearScrolling, { passive: true, capture: true });

    return () => {
      unsubscribeScroll();
      window.removeEventListener('pointerdown', clearScrolling, true);
      clearScrolling();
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
