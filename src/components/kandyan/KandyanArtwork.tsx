import React from 'react';

interface LogoProps {
  light?: boolean;
  className?: string;
}

/**
 * Official Dewadda by Ivory Furniture Logo
 */
export const KadallaLogo: React.FC<LogoProps> = ({ light = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`inline-flex items-center overflow-hidden rounded-[3px] shadow-sm transition-all ${
          light
            ? 'ring-1 ring-[#D4AF37]/60 bg-[#E61E24]'
            : 'ring-1 ring-[#8E161A]/25 bg-[#E61E24]'
        }`}
      >
        <img
          src="/images/dewadda-logo-cropped.jpg"
          alt="Dewadda by Ivory Furniture"
          decoding="async"
          className="h-8 sm:h-9 w-auto object-contain block"
        />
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
 * Liyawela & Perahera Ceremonial Divider
 * Twin stylized Kandy Perahera tuskers & flaming Koppara Pandam torches flanking a lotus crest.
 */
export const LiyawelaDivider: React.FC<DividerProps> = ({
  className = '',
  color = '#D4AF37',
}) => {
  return (
    <div className={`w-full flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 800 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-3xl h-auto overflow-visible"
        aria-hidden="true"
      >
        {/* Outer fine double hairlines */}
        <line x1="0" y1="27" x2="270" y2="27" stroke={color} strokeWidth="0.9" strokeOpacity="0.7" />
        <line x1="530" y1="27" x2="800" y2="27" stroke={color} strokeWidth="0.9" strokeOpacity="0.7" />

        {/* Left Koppara Pandama (Perahera Fire Torch) */}
        <g transform="translate(284, 10)">
          <line x1="8" y1="16" x2="8" y2="34" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M4 16 H12 L10 21 H6 Z" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.25" />
          <path
            d="M8 2 C11 7 13 11 8 15 C3 11 5 7 8 2 Z"
            stroke={color}
            strokeWidth="1.05"
            fill={color}
            fillOpacity="0.3"
          />
        </g>

        {/* Left Liyapatha Vine Scroll */}
        <path
          d="M308 27 C324 27 330 14 346 14 C357 14 362 21 356 27 C351 31 344 28 347 23"
          stroke={color}
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M326 27 C340 27 350 39 368 36 C377 35 383 29 388 27"
          stroke={color}
          strokeWidth="0.95"
          strokeLinecap="round"
        />

        {/* Central Kandyan Ves / Perahera Lotus Crown */}
        <path
          d="M400 7 C405 16 411 21 420 27 C411 33 405 38 400 47 C395 38 389 33 380 27 C389 21 395 16 400 7 Z"
          stroke={color}
          strokeWidth="1.2"
          fill={color}
          fillOpacity="0.16"
        />
        <path
          d="M388 15 C393 12 397 10 400 4 C403 10 407 12 412 15"
          stroke={color}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="400" cy="27" r="3" fill={color} />

        {/* Right Liyapatha Vine Scroll (mirrored) */}
        <path
          d="M492 27 C476 27 470 14 454 14 C443 14 438 21 444 27 C449 31 456 28 453 23"
          stroke={color}
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M474 27 C460 27 450 39 432 36 C423 35 417 29 412 27"
          stroke={color}
          strokeWidth="0.95"
          strokeLinecap="round"
        />

        {/* Right Koppara Pandama (Perahera Fire Torch) */}
        <g transform="translate(500, 10)">
          <line x1="8" y1="16" x2="8" y2="34" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M4 16 H12 L10 21 H6 Z" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.25" />
          <path
            d="M8 2 C11 7 13 11 8 15 C3 11 5 7 8 2 Z"
            stroke={color}
            strokeWidth="1.05"
            fill={color}
            fillOpacity="0.3"
          />
        </g>
      </svg>
    </div>
  );
};

/**
 * Authentic Kandy Esala Perahera Procession Frieze
 * Repeating ceremonial caparisoned tusker (Eth Perahera), Sesatha fan & Koppara Pandama torch.
 */
export const PeraheraProcessionBorder: React.FC<{
  className?: string;
  color?: string;
  bgClass?: string;
}> = ({ className = '', color = '#D4AF37', bgClass = 'bg-[#6E0F13]' }) => {
  return (
    <div
      className={`w-full overflow-hidden leading-none border-y border-[#D4AF37]/40 ${bgClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-full h-11 sm:h-12"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1200 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="perahera-procession-unit"
            x="0"
            y="0"
            width="200"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            {/* Top & bottom lotus beading lines */}
            <line x1="0" y1="4" x2="200" y2="4" stroke={color} strokeWidth="0.65" strokeOpacity="0.55" />
            <line x1="0" y1="52" x2="200" y2="52" stroke={color} strokeWidth="0.65" strokeOpacity="0.55" />

            {/* Ceremonial Caparisoned Tusker (facing right) */}
            <g transform="translate(18, 5)">
              {/* Ransivige / Ceremonial canopy on back */}
              <path
                d="M28 11 L35 3 L42 11 Z"
                stroke={color}
                strokeWidth="1"
                fill={color}
                fillOpacity="0.22"
              />
              <circle cx="35" cy="2" r="1.4" fill={color} />
              <rect
                x="26"
                y="11"
                width="18"
                height="4"
                rx="1"
                stroke={color}
                strokeWidth="0.95"
                fill={color}
                fillOpacity="0.18"
              />
              {/* Tusker body & ceremonial blanket (Eth Hatte) */}
              <path
                d="M14 24 C14 16 22 14 35 14 C46 14 54 15 58 20 C62 21 66 24 66 29 C66 33 63 35 60 35 C58 35 57 32 58 30 C56 30 55 32 55 35 L55 40 L49 40 L49 33 L42 33 L42 40 L36 40 L36 33 L28 33 L28 40 L22 40 L22 33 L18 33 L18 40 L13 40 L13 28 C10 27 9 25 10 22"
                stroke={color}
                strokeWidth="1.25"
                strokeLinejoin="round"
                fill={color}
                fillOpacity="0.16"
              />
              {/* Curved Ivory Tusk */}
              <path
                d="M59 27 C64 28 69 27 72 24"
                stroke="#FAF8F3"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Neththi-malaya (ornate forehead cloth) & blanket border */}
              <path
                d="M23 16 H47 V28 C41 31 29 31 23 28 Z"
                stroke={color}
                strokeWidth="0.9"
                fill={color}
                fillOpacity="0.28"
              />
              <circle cx="35" cy="22" r="2.2" stroke="#FAF8F3" strokeWidth="0.8" />
              <circle cx="56" cy="21" r="1.2" fill="#FAF8F3" />
            </g>

            {/* Ceremonial Sesatha Fan */}
            <g transform="translate(115, 9)">
              <line x1="12" y1="22" x2="12" y2="39" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="12" cy="13" r="9.5" stroke={color} strokeWidth="1.1" fill={color} fillOpacity="0.18" />
              <circle cx="12" cy="13" r="5.5" stroke={color} strokeWidth="0.8" strokeDasharray="1.8 1.8" />
              <circle cx="12" cy="13" r="2.1" fill={color} />
            </g>

            {/* Flaming Koppara Pandama Torch */}
            <g transform="translate(154, 10)">
              <line x1="10" y1="18" x2="10" y2="38" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
              <path d="M6 18 H14 L12 23 H8 Z" stroke={color} strokeWidth="0.95" fill={color} fillOpacity="0.28" />
              <path
                d="M10 3 C14 9 15 14 10 18 C5 14 6 9 10 3 Z"
                stroke={color}
                strokeWidth="1.1"
                fill={color}
                fillOpacity="0.35"
              />
            </g>

            {/* Small divider rosette */}
            <circle cx="192" cy="28" r="2" fill={color} fillOpacity="0.7" />
          </pattern>
        </defs>
        <rect width="1200" height="56" fill="url(#perahera-procession-unit)" />
      </svg>
    </div>
  );
};

/**
 * Traditional Kandy Perahera Ralipalam (Festooned Ceremonial Canopy Bunting)
 * Scalloped red-and-gold ceremonial cloth border with lotus pendants.
 */
export const PeraheraRalipalamBorder: React.FC<{
  className?: string;
  color?: string;
  fillColor?: string;
}> = ({ className = '', color = '#D4AF37', fillColor = '#8E161A' }) => {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} aria-hidden="true">
      <svg
        className="w-full h-6"
        preserveAspectRatio="none"
        viewBox="0 0 1200 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="ralipalam-unit"
            x="0"
            y="0"
            width="60"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0 H60 V6 C50 18 40 20 30 20 C20 20 10 18 0 6 Z"
              fill={fillColor}
            />
            <path
              d="M0 6 C10 18 20 20 30 20 C40 20 50 18 60 6"
              stroke={color}
              strokeWidth="1.25"
            />
            <path
              d="M8 5 C15 13 22 15 30 15 C38 15 45 13 52 5"
              stroke={color}
              strokeWidth="0.65"
              strokeOpacity="0.65"
            />
            <circle cx="30" cy="20" r="2.2" fill={color} />
            <circle cx="0" cy="6" r="1.5" fill={color} />
            <circle cx="60" cy="6" r="1.5" fill={color} />
          </pattern>
        </defs>
        <rect width="1200" height="24" fill="url(#ralipalam-unit)" />
      </svg>
    </div>
  );
};

/**
 * Ceremonial Kandyan Sesatha Fan Emblem
 */
export const SesathaEmblem: React.FC<{
  className?: string;
  size?: number;
  color?: string;
}> = ({ className = '', size = 96, color = '#D4AF37' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ceremonial Handle */}
      <line x1="60" y1="100" x2="60" y2="136" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="60" cy="103" r="4" fill={color} />
      {/* Outer Sesatha Sun-Disc */}
      <circle cx="60" cy="54" r="46" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.08" />
      <circle cx="60" cy="54" r="39" stroke={color} strokeWidth="0.9" strokeDasharray="3 3" />
      <circle cx="60" cy="54" r="25" stroke={color} strokeWidth="1.1" />
      {/* 12 Radiating Kandyan Lotus Rays */}
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 60 54)`}>
          <path
            d="M60 12 C63.5 20 64 26 60 31 C56 26 56.5 20 60 12 Z"
            stroke={color}
            strokeWidth="1"
            fill={color}
            fillOpacity="0.22"
          />
          <circle cx="60" cy="8" r="1.4" fill={color} />
        </g>
      ))}
      {/* Inner Sun & Moon Crest */}
      <circle cx="60" cy="54" r="10" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.25" />
      <circle cx="60" cy="54" r="4" fill={color} />
    </svg>
  );
};

/**
 * Palapethi (Kandyan Stylized Lotus Petal Border)
 */
export const PalapethiBorder: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#D4AF37',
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
            <line x1="0" y1="3" x2="48" y2="3" stroke={color} strokeWidth="0.7" strokeOpacity="0.6" />
            <line x1="0" y1="25" x2="48" y2="25" stroke={color} strokeWidth="0.7" strokeOpacity="0.6" />
            <path
              d="M4 25 C8 14 16 7 24 5 C32 7 40 14 44 25"
              stroke={color}
              strokeWidth="0.95"
              strokeOpacity="0.8"
            />
            <path
              d="M12 25 C15 17 19 12 24 10 C29 12 33 17 36 25"
              stroke={color}
              strokeWidth="0.75"
              strokeOpacity="0.65"
            />
            <circle cx="24" cy="18" r="1.4" fill={color} fillOpacity="0.75" />
            <circle cx="0" cy="14" r="1.1" fill={color} fillOpacity="0.55" />
            <circle cx="48" cy="14" r="1.1" fill={color} fillOpacity="0.55" />
          </pattern>
        </defs>
        <rect width="1200" height="28" fill="url(#palapethi-unit)" />
      </svg>
    </div>
  );
};

/**
 * Corner Filigree inspired by Kandyan Perahera & Embekke bracket motifs
 */
export const KandyanCornerOrnament: React.FC<{
  className?: string;
  color?: string;
  flipX?: boolean;
  flipY?: boolean;
}> = ({ className = '', color = '#D4AF37', flipX = false, flipY = false }) => {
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
      <path d="M6 98 V14 C6 9 9 6 14 6 H98" stroke={color} strokeWidth="1" strokeOpacity="0.75" />
      <path d="M13 84 V18 C13 15 15 13 18 13 H84" stroke={color} strokeWidth="0.65" strokeOpacity="0.5" />
      <path
        d="M18 18 C34 18 42 28 38 38 C35 45 27 44 26 38 C25 33 30 30 33 33"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M18 18 C18 34 28 42 38 38"
        stroke={color}
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <path
        d="M39 20 C52 14 66 16 74 22"
        stroke={color}
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <path
        d="M20 39 C14 52 16 66 22 74"
        stroke={color}
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <circle cx="18" cy="18" r="2.4" fill={color} />
    </svg>
  );
};

/**
 * Circular Kandyan Floral Seal (Embekke & Sesatha Rosette)
 */
export const KandyanFloralSeal: React.FC<{
  className?: string;
  size?: number;
  color?: string;
}> = ({ className = '', size = 112, color = '#D4AF37' }) => {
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
      <circle cx="70" cy="70" r="65" stroke={color} strokeWidth="0.85" strokeOpacity="0.65" />
      <circle
        cx="70"
        cy="70"
        r="58"
        stroke={color}
        strokeWidth="0.65"
        strokeDasharray="2 4"
        strokeOpacity="0.7"
      />
      <circle cx="70" cy="70" r="42" stroke={color} strokeWidth="0.9" strokeOpacity="0.75" />

      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 70 70)`}>
          <path
            d="M70 28 C75 40 77 52 70 64 C63 52 65 40 70 28 Z"
            stroke={color}
            strokeWidth="0.9"
            strokeOpacity="0.85"
          />
          <circle cx="70" cy="21" r="1.5" fill={color} fillOpacity="0.8" />
        </g>
      ))}
      <circle cx="70" cy="70" r="9" stroke={color} strokeWidth="1" />
      <circle cx="70" cy="70" r="3.2" fill={color} />
    </svg>
  );
};

/**
 * Giant Subtle Perahera & Kandyan Medallion Watermark
 */
export const KandyanWatermark: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#D4AF37',
}) => {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="300" cy="300" r="280" stroke={color} strokeWidth="1.1" />
      <circle cx="300" cy="300" r="248" stroke={color} strokeWidth="0.85" strokeDasharray="4 8" />
      <circle cx="300" cy="300" r="196" stroke={color} strokeWidth="1.1" />
      <circle cx="300" cy="300" r="118" stroke={color} strokeWidth="0.95" />

      {Array.from({ length: 12 }).map((_, i) => {
        const angle = i * 30;
        return (
          <g key={angle} transform={`rotate(${angle} 300 300)`}>
            <path
              d="M300 52 C322 108 326 164 300 212 C274 164 278 108 300 52 Z"
              stroke={color}
              strokeWidth="1.05"
            />
            <path
              d="M300 92 C311 124 312 154 300 184 C288 154 289 124 300 92 Z"
              stroke={color}
              strokeWidth="0.8"
            />
            <circle cx="300" cy="36" r="3.5" stroke={color} strokeWidth="0.95" />
            <path
              d="M300 198 C310 226 310 256 300 282 C290 256 290 226 300 198 Z"
              stroke={color}
              strokeWidth="0.9"
            />
          </g>
        );
      })}

      <circle cx="300" cy="300" r="34" stroke={color} strokeWidth="1.1" />
      <circle cx="300" cy="300" r="12" fill={color} fillOpacity="0.45" />
    </svg>
  );
};

/**
 * Subtle Carved Arch Border Overlay for Editorial Cards
 */
export const KandyanArchOverlay: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#D4AF37',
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
      strokeWidth="0.95"
      strokeOpacity="0.7"
    />
    <path
      d="M160 4 C163 9 166 12 170 14 C166 16 163 19 160 24 C157 19 154 16 150 14 C154 12 157 9 160 4 Z"
      fill={color}
      fillOpacity="0.85"
    />
  </svg>
);
