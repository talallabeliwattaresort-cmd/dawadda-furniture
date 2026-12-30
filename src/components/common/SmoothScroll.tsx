import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Lightweight native scroll manager.
 * Preserves 100% native hardware-accelerated compositor scrolling with zero
 * wheel hijacking, zero RAF loops, and zero forced layout reflows.
 */
export const SmoothScroll: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      if (!scrollToTarget()) {
        const timer = window.setTimeout(scrollToTarget, 80);
        return () => window.clearTimeout(timer);
      }
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};
