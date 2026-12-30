import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      if (!dotRef.current || !ringRef.current) return;
      gsap.to(dotRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.12,
        ease: 'power2.out',
      });
      gsap.to(ringRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.36,
        ease: 'power3.out',
      });
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || !ringRef.current) return;
      const interactive = target.closest('a, button, [role="button"], input, select, textarea');
      if (interactive) {
        gsap.to(ringRef.current, {
          scale: 1.55,
          borderColor: 'rgba(133, 46, 42, 0.55)',
          backgroundColor: 'rgba(180, 147, 97, 0.08)',
          duration: 0.3,
        });
      } else {
        gsap.to(ringRef.current, {
          scale: 1,
          borderColor: 'rgba(117, 71, 47, 0.35)',
          backgroundColor: 'transparent',
          duration: 0.3,
        });
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4B211A]/80 hidden lg:block"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[89] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#75472F]/35 hidden lg:block"
        aria-hidden="true"
      />
    </>
  );
};
