import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import type Lenis from 'lenis';
import { useStoreOverlays } from '../../context/StoreContext';
import { DEVICE_PROFILE } from '../../lib/deviceTier';

/**
 * Adaptive scroll controller:
 * - Low-end / touch / 2-4 GB RAM / 2-4 core / Save-Data devices: never download or run Lenis,
 *   letting the browser's hardware GPU compositor thread handle scrolling at full 60fps.
 * - Capable desktop devices: dynamically loads Lenis for silky momentum wheel scrolling.
 */
export const SmoothScroll: React.FC = () => {
  const { pathname, hash } = useLocation();
  const { isCartOpen, isWishlistOpen, isSearchOpen, activeProduct } = useStoreOverlays();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (DEVICE_PROFILE.isLowEnd) return;

    let cancelled = false;
    let instance: Lenis | null = null;
    let resizeTimer: number | null = null;

    const handleResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        instance?.resize();
      }, 180);
    };

    void import('lenis').then(({ default: LenisCtor }) => {
      if (cancelled) return;
      instance = new LenisCtor({
        autoRaf: true,
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
        autoResize: false,
        allowNestedScroll: false,
        stopInertiaOnNavigate: true,
        anchors: { offset: -80 },
      });
      lenisRef.current = instance;
      window.addEventListener('resize', handleResize, { passive: true });
    });

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      if (instance) {
        instance.destroy();
      }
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
          target.scrollIntoView({
            behavior: DEVICE_PROFILE.isLowEnd ? 'auto' : 'smooth',
            block: 'start',
          });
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
