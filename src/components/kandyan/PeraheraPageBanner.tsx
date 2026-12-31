import React from 'react';
import {
  KandyanCornerOrnament,
  PeraheraRalipalamBorder,
  SesathaEmblem,
} from './KandyanArtwork';

interface PeraheraPageBannerProps {
  breadcrumb?: React.ReactNode;
  sinhala?: string;
  eyebrow: string;
  titleStart: string;
  titleItalic: string;
  subtitle: string;
  rightSlot?: React.ReactNode;
}

export const PeraheraPageBanner: React.FC<PeraheraPageBannerProps> = React.memo(({
  breadcrumb,
  sinhala,
  eyebrow,
  titleStart,
  titleItalic,
  subtitle,
  rightSlot,
}) => {
  return (
    <div className="relative overflow-hidden">
      <div className="relative perahera-section perahera-pattern pt-26 sm:pt-32 pb-12 sm:pb-16">
        {/* Decorative Gold Perahera Corners & Subtle Sesatha */}
        <KandyanCornerOrnament
          color="#D4AF37"
          flipX
          className="pointer-events-none absolute top-20 right-5 sm:right-10 w-16 sm:w-24 opacity-40 hidden sm:block"
        />
        <div
          className="pointer-events-none absolute -right-8 bottom-2 opacity-[0.1] hidden lg:block"
          aria-hidden="true"
        >
          <SesathaEmblem size={170} color="#D4AF37" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          {breadcrumb && <div className="mb-5">{breadcrumb}</div>}

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              {sinhala && (
                <p className="font-sinhala text-xs text-[#F6E4B8] mb-2">{sinhala}</p>
              )}
              <p className="label-editorial text-[#D4AF37] mb-2">{eyebrow}</p>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] text-[#FAF8F3] leading-[1.08]">
                {titleStart}{' '}
                <span className="italic text-[#F6E4B8]">{titleItalic}</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#FAF8F3]/85 mt-3.5 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            </div>
            {rightSlot && <div className="shrink-0">{rightSlot}</div>}
          </div>
        </div>
      </div>

      {/* Traditional Kandy Perahera Ralipalam Canopy Festoon */}
      <PeraheraRalipalamBorder fillColor="#7A1115" className="bg-[#FAF8F3]" />
    </div>
  );
});
