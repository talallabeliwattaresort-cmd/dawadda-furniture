import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface LogoProps {
  light?: boolean;
  className?: string;
}

/**
 * KADALLA Wordmark + Minimal Kandyan Lotus Rosette (Nelum Mala) Emblem
 */
export const KadallaLogo: React.FC<LogoProps> = ({ light = false, className = '' }) => {
  const strokeColor = light ? '#FAF8F3' : '#4B211A';
  const accentColor = '#B49361';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer fine ring */}
        <circle cx="24" cy="24" r="21" stroke={accentColor} strokeWidth="0.9" strokeOpacity="0.85" />
        {/* 4 primary Kandyan lotus petals (Nelum Mala) */}
        <path
          d="M24 5.5C26.8 14 34 21.2 42.5 24C34 26.8 26.8 34 24 42.5C21.2 34 14 26.8 5.5 24C14 21.2 21.2 14 24 5.5Z"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
        {/* 4 diagonal secondary petals */}
        <path
          d="M11.5 11.5C17.5 15.5 20.5 18.5 24 24C27.5 18.5 30.5 15.5 36.5 11.5C32.5 17.5 29.5 20.5 24 24C29.5 27.5 32.5 30.5 36.5 36.5C30.5 32.5 27.5 29.5 24 24C20.5 29.5 17.5 32.5 11.5 36.5C15.5 30.5 18.5 27.5 24 24C18.5 20.5 15.5 17.5 11.5 11.5Z"
          stroke={accentColor}
          strokeWidth="0.8"
          strokeOpacity="0.8"
        />
        {/* Center rosette dot */}
        <circle cx="24" cy="24" r="2.4" fill={accentColor} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.35rem] tracking-[0.28em] font-normal ${
            light ? 'text-[#FAF8F3]' : 'text-[#25211F]'
          }`}
        >
          KADALLA
        </span>
        <span
          className={`text-[0.52rem] tracking-[0.34em] uppercase mt-1 ${
            light ? 'text-[#FAF8F3]/70' : 'text-[#75472F]/80'
          }`}
        >
          Ceylon Craft
        </span>
      </span>
    </span>
  );
};

interface DividerProps {
  className?: string;
  animate?: boolean;
  color?: string;
}

/**
 * Liyawela & Liyapatha Inspired Fine Ornamental Section Divider
 * Features double-curved Kandyan vine scrollwork that draws on scroll.
 */
export const LiyawelaDivider: React.FC<DividerProps> = ({
  className = '',
  animate = true,
  color = '#B49361',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!animate || !svgRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const paths = svgRef.current.querySelectorAll('path, line');
    const ctx = gsap.context(() => {
      paths.forEach((p) => {
        const el = p as SVGGeometryElement;
        if (!el.getTotalLength) return;
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(el, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: svgRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, svgRef);

    return () => ctx.revert();
  }, [animate]);

  return (
    <div className={`w-full flex items-center justify-center ${className}`}>
      <svg
        ref={svgRef}
        viewBox="0 0 800 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-3xl h-auto overflow-visible"
        aria-hidden="true"
      >
        {/* Left extending hairline */}
        <line x1="0" y1="22" x2="292" y2="22" stroke={color} strokeWidth="0.75" strokeOpacity="0.65" />
        {/* Right extending hairline */}
        <line x1="508" y1="22" x2="800" y2="22" stroke={color} strokeWidth="0.75" strokeOpacity="0.65" />

        {/* Left Liyapatha double-curved scroll */}
        <path
          d="M292 22 C310 22 316 10 334 10 C346 10 352 17 346 23 C341 28 332 25 335 19"
          stroke={color}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M312 22 C328 22 338 34 358 32 C370 31 378 24 386 22"
          stroke={color}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M348 15 C360 11 374 14 386 22"
          stroke={color}
          strokeWidth="0.85"
          strokeLinecap="round"
        />

        {/* Central Embekke Lotus Bud / Diamond Rosette */}
        <path
          d="M400 7 C404 14 409 18 416 22 C409 26 404 30 400 37 C396 30 391 26 384 22 C391 18 396 14 400 7 Z"
          stroke={color}
          strokeWidth="1.05"
        />
        <circle cx="400" cy="22" r="2.2" fill={color} />

        {/* Right Liyapatha double-curved scroll (mirrored) */}
        <path
          d="M508 22 C490 22 484 10 466 10 C454 10 448 17 454 23 C459 28 468 25 465 19"
          stroke={color}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M488 22 C472 22 462 34 442 32 C430 31 422 24 414 22"
          stroke={color}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M452 15 C440 11 426 14 414 22"
          stroke={color}
          strokeWidth="0.85"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

/**
 * Palapethi (Kandyan Stylized Lotus Petal Border)
 * Finely etched continuous frieze for footer & heritage section borders.
 */
export const PalapethiBorder: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#B49361',
}) => {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} aria-hidden="true">
      <svg
        className="w-full h-7"
        preserveAspectRatio="none"
        viewBox="0 0 1200 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="palapethi-unit"
            x="0"
            y="0"
            width="48"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <line x1="0" y1="3" x2="48" y2="3" stroke={color} strokeWidth="0.7" strokeOpacity="0.55" />
            <line x1="0" y1="25" x2="48" y2="25" stroke={color} strokeWidth="0.7" strokeOpacity="0.55" />
            {/* Stylized Palapethi lotus petal */}
            <path
              d="M4 25 C8 14 16 7 24 5 C32 7 40 14 44 25"
              stroke={color}
              strokeWidth="0.9"
              strokeOpacity="0.75"
            />
            <path
              d="M12 25 C15 17 19 12 24 10 C29 12 33 17 36 25"
              stroke={color}
              strokeWidth="0.75"
              strokeOpacity="0.6"
            />
            <circle cx="24" cy="18" r="1.4" fill={color} fillOpacity="0.7" />
            <circle cx="0" cy="14" r="1.1" fill={color} fillOpacity="0.5" />
            <circle cx="48" cy="14" r="1.1" fill={color} fillOpacity="0.5" />
          </pattern>
        </defs>
        <rect width="1200" height="28" fill="url(#palapethi-unit)" />
      </svg>
    </div>
  );
};

/**
 * Corner Filigree inspired by Embekke Devalaya wooden bracket carvings
 */
export const KandyanCornerOrnament: React.FC<{
  className?: string;
  color?: string;
  flipX?: boolean;
  flipY?: boolean;
}> = ({ className = '', color = '#B49361', flipX = false, flipY = false }) => {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;

  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
      aria-hidden="true"
    >
      {/* Corner frame hairlines */}
      <path d="M6 98 V14 C6 9 9 6 14 6 H98" stroke={color} strokeWidth="0.9" strokeOpacity="0.7" />
      <path d="M13 84 V18 C13 15 15 13 18 13 H84" stroke={color} strokeWidth="0.6" strokeOpacity="0.45" />
      {/* Double-curved Liyapatha corner foliage */}
      <path
        d="M18 18 C34 18 42 28 38 38 C35 45 27 44 26 38 C25 33 30 30 33 33"
        stroke={color}
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        d="M18 18 C18 34 28 42 38 38"
        stroke={color}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M39 20 C52 14 66 16 74 22"
        stroke={color}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M20 39 C14 52 16 66 22 74"
        stroke={color}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      {/* Rosette bud */}
      <circle cx="18" cy="18" r="2.2" fill={color} />
    </svg>
  );
};

/**
 * Circular Kandyan Floral Seal (Embekke Wooden Pillar Rosette)
 */
export const KandyanFloralSeal: React.FC<{
  className?: string;
  size?: number;
  color?: string;
}> = ({ className = '', size = 112, color = '#75472F' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="70" cy="70" r="65" stroke={color} strokeWidth="0.75" strokeOpacity="0.55" />
      <circle
        cx="70"
        cy="70"
        r="58"
        stroke={color}
        strokeWidth="0.6"
        strokeDasharray="2 4"
        strokeOpacity="0.6"
      />
      <circle cx="70" cy="70" r="42" stroke={color} strokeWidth="0.8" strokeOpacity="0.65" />

      {/* 8-petal Kandyan lotus rosette */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 70 70)`}>
          <path
            d="M70 28 C75 40 77 52 70 64 C63 52 65 40 70 28 Z"
            stroke={color}
            strokeWidth="0.85"
            strokeOpacity="0.8"
          />
          <circle cx="70" cy="21" r="1.4" fill={color} fillOpacity="0.7" />
        </g>
      ))}
      <circle cx="70" cy="70" r="9" stroke={color} strokeWidth="0.9" />
      <circle cx="70" cy="70" r="3" fill={color} />
    </svg>
  );
};

/**
 * Giant Subtle Watermark inspired by Kandyan Carved Timber Medallions
 */
export const KandyanWatermark: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#4B211A',
}) => {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="300" cy="300" r="280" stroke={color} strokeWidth="1" />
      <circle cx="300" cy="300" r="248" stroke={color} strokeWidth="0.8" strokeDasharray="4 8" />
      <circle cx="300" cy="300" r="196" stroke={color} strokeWidth="1" />
      <circle cx="300" cy="300" r="118" stroke={color} strokeWidth="0.9" />

      {/* 12-fold Kandyan radial lotus & liyawela foliage */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = i * 30;
        return (
          <g key={angle} transform={`rotate(${angle} 300 300)`}>
            {/* Outer Palapethi petal */}
            <path
              d="M300 52 C322 108 326 164 300 212 C274 164 278 108 300 52 Z"
              stroke={color}
              strokeWidth="1"
            />
            {/* Inner curved Liyapatha vein */}
            <path
              d="M300 92 C311 124 312 154 300 184 C288 154 289 124 300 92 Z"
              stroke={color}
              strokeWidth="0.75"
            />
            {/* Scroll curl at tip */}
            <circle cx="300" cy="36" r="3.5" stroke={color} strokeWidth="0.9" />
            {/* Inner medallion petal */}
            <path
              d="M300 198 C310 226 310 256 300 282 C290 256 290 226 300 198 Z"
              stroke={color}
              strokeWidth="0.85"
            />
          </g>
        );
      })}

      <circle cx="300" cy="300" r="34" stroke={color} strokeWidth="1" />
      <circle cx="300" cy="300" r="12" fill={color} fillOpacity="0.4" />
    </svg>
  );
};

/**
 * Subtle Carved Arch Border Overlay for Editorial Cards
 */
export const KandyanArchOverlay: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#B49361',
}) => (
  <svg
    viewBox="0 0 320 420"
    fill="none"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M14 406 V164 C14 78 78 14 160 14 C242 14 306 78 306 164 V406 H14 Z"
      stroke={color}
      strokeWidth="0.9"
      strokeOpacity="0.65"
    />
    {/* Crown lotus finial */}
    <path
      d="M160 4 C163 9 166 12 170 14 C166 16 163 19 160 24 C157 19 154 16 150 14 C154 12 157 9 160 4 Z"
      fill={color}
      fillOpacity="0.8"
    />
  </svg>
);
