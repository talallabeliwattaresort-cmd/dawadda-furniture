import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../../context/StoreContext';

gsap.registerPlugin(ScrollTrigger);

/**
 * Weighted Gyro-Style Momentum Scroll Engine
 *
 * Imparts physical velocity/inertia proportional to wheel scroll weight,
 * then decays smoothly with frame-rate-independent viscous friction (~500–800ms glide)
 * while staying locked in sync with GSAP ScrollTrigger.
 */
export const SmoothScroll: React.FC = () => {
  const { pathname, hash } = useLocation();
  const { isCartOpen, isWishlistOpen, isSearchOpen, activeProduct } = useStore();

  const overlayOpenRef = useRef(false);
  const stateRef = useRef({
    currentY: 0,
    targetY: 0,
    velocity: 0,
    isProgrammatic: false,
    lastTime: 0,
  });

  useEffect(() => {
    overlayOpenRef.current =
      isCartOpen || isWishlistOpen || isSearchOpen || activeProduct !== null;
    if (overlayOpenRef.current) {
      stateRef.current.velocity = 0;
    }
  }, [isCartOpen, isWishlistOpen, isSearchOpen, activeProduct]);

  useEffect(() => {
    const state = stateRef.current;
    state.currentY = window.scrollY;
    state.targetY = window.scrollY;
    state.velocity = 0;
    state.lastTime = performance.now();

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clamp = (val: number, min: number, max: number) =>
      Math.max(min, Math.min(max, val));

    const isInsidePreventedContainer = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      const prevented = target.closest('[data-lenis-prevent]');
      if (!prevented) return false;
      // Only let inner container scroll if it actually overflows vertically
      return prevented.scrollHeight > prevented.clientHeight;
    };

    const onWheel = (e: WheelEvent) => {
      if (overlayOpenRef.current) return;
      if (e.ctrlKey || e.metaKey) return; // preserve browser pinch-zoom
      if (isInsidePreventedContainer(e.target)) return;

      e.preventDefault();

      // Normalize delta across mouse wheel modes (pixel vs line vs page)
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 36;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      // Impart weighted gyroscopic velocity calibrated to ~3/4 (0.75x) of native wheel distance
      // With 0.88 friction: total glide = (delta * 0.09) / (1 - 0.88) = 0.75 * delta
      const impulse = delta * 0.09;
      state.velocity = clamp(state.velocity + impulse, -85, 85);
      state.isProgrammatic = true;
    };

    // Keep state synced if user drags scrollbar or uses keyboard navigation
    const onNativeScroll = () => {
      if (!state.isProgrammatic) {
        state.currentY = window.scrollY;
        state.targetY = window.scrollY;
        state.velocity = 0;
      }
      ScrollTrigger.update();
    };

    // Smooth anchor link clicks (e.g. #category-selection)
    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute('href')?.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;

      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      state.velocity = 0;
      state.targetY = clamp(top, 0, getMaxScroll());
      state.isProgrammatic = true;
    };

    const onTick = () => {
      const now = performance.now();
      const dt = Math.min((now - state.lastTime) / 1000, 0.05); // cap delta for tab-switch safety
      state.lastTime = now;

      const maxScroll = getMaxScroll();
      const frameScale = dt * 60;

      // Apply gyroscopic momentum velocity with smooth viscous friction (0.88 per 60fps frame)
      if (Math.abs(state.velocity) > 0.04) {
        state.targetY = clamp(state.targetY + state.velocity * frameScale, 0, maxScroll);
        state.velocity *= Math.pow(0.88, frameScale);

        // Stop momentum cleanly at document boundaries
        if (state.targetY <= 0 && state.velocity < 0) state.velocity = 0;
        if (state.targetY >= maxScroll && state.velocity > 0) state.velocity = 0;
      } else {
        state.velocity = 0;
      }

      // Exponentially damped follow toward targetY for buttery weight
      const diff = state.targetY - state.currentY;
      if (Math.abs(diff) > 0.15 || Math.abs(state.velocity) > 0.04) {
        const followFactor = 1 - Math.exp(-10.5 * dt);
        state.currentY += diff * followFactor;
        state.isProgrammatic = true;
        window.scrollTo(0, state.currentY);
        ScrollTrigger.update();
      } else if (state.isProgrammatic) {
        state.currentY = state.targetY;
        window.scrollTo(0, state.currentY);
        state.isProgrammatic = false;
        ScrollTrigger.update();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    document.addEventListener('click', onAnchorClick);

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      window.clearTimeout(refreshId);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      document.removeEventListener('click', onAnchorClick);
      gsap.ticker.remove(onTick);
    };
  }, []);

  // Reset scroll cleanly on route changes or glide to hash targets
  useEffect(() => {
    const state = stateRef.current;
    state.velocity = 0;

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        state.targetY = Math.max(0, top);
        state.isProgrammatic = true;
        return;
      }
    }

    state.currentY = 0;
    state.targetY = 0;
    state.isProgrammatic = false;
    window.scrollTo(0, 0);

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 450);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};
