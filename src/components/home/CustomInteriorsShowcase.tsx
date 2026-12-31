import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Upload } from 'lucide-react';
import { KandyanCornerOrnament } from '../kandyan/KandyanArtwork';
import { useSiteContent } from '../../context/SiteContentContext';
import { DEVICE_PROFILE } from '../../lib/deviceTier';

export const CustomInteriorsShowcase: React.FC = React.memo(() => {
  const { content } = useSiteContent();
  const data = content.siteText.customInteriors;

  return (
    <section className="relative bg-[#FAF8F3] py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-0">
          {/* Architectural Photograph: columns 1–7 on row 1 */}
          <div className="lg:col-start-1 lg:col-end-8 lg:row-start-1 aspect-[16/10] lg:aspect-[16/11] overflow-hidden img-stage rounded-sm bg-[#25211F] border border-[#D4AF37]/30 shadow-[0_8px_18px_rgba(37,33,31,0.12)]">
            <img
              src={data.image}
              alt="Custom Sri Lankan wooden interiors — carved doors, timber partitions and pantry cabinetry"
              width={760}
              height={427}
              loading={DEVICE_PROFILE.imageLoading}
              decoding="async"
              fetchPriority="low"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Editorial Content Card: columns 7–12 on the exact same row (zero wrapping, zero overflow) */}
          <div className="relative z-10 lg:col-start-7 lg:col-end-13 lg:row-start-1 mx-3 sm:mx-6 lg:mx-0 -mt-10 sm:-mt-14 lg:mt-0 bg-[#FFFFFF] p-7 sm:p-10 lg:p-12 border border-[#D4AF37]/45 border-t-4 border-t-[#8E161A] shadow-[0_10px_22px_rgba(90,12,16,0.1)]">
            <KandyanCornerOrnament
              color="#8E161A"
              flipX
              className="pointer-events-none absolute top-3 right-3 w-14 opacity-25"
            />

            <p className="label-editorial text-[#B91C20] mb-2.5">{data.eyebrow}</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] text-[#25211F] leading-[1.08] tracking-[0.02em]">
              {data.headingLine1}
              <br />
              <span className="italic text-[#8E161A]">{data.headingLine2}</span>
            </h2>

            <p className="text-sm text-[#25211F]/80 leading-relaxed mt-4">
              {data.description}
            </p>

            <div className="mt-6 pt-5 border-t border-[#D4AF37]/30 grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4">
              {data.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="text-xs text-[#8E161A] font-medium flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                  {cap}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/workshop"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#8E161A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.22em] hover:bg-[#B91C20] transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                {data.ctaLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
