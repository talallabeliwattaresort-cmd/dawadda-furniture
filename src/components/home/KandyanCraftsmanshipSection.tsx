import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  KandyanWatermark,
  LiyawelaDivider,
  PeraheraProcessionBorder,
  PeraheraRalipalamBorder,
  SesathaEmblem,
} from '../kandyan/KandyanArtwork';
import { useSiteContent } from '../../context/SiteContentContext';
import { DEVICE_PROFILE } from '../../lib/deviceTier';

export const KandyanCraftsmanshipSection: React.FC = React.memo(() => {
  const { content } = useSiteContent();
  const craft = content.siteText.craftsmanship;

  return (
    <section className="relative perahera-section perahera-pattern overflow-hidden">
      {/* Top Perahera Procession Frieze */}
      <PeraheraProcessionBorder />

      {/* Enormous Ultra-Subtle Gold Perahera Medallion Watermark */}
      <div
        className="perf-watermark pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[680px] sm:w-[860px] opacity-[0.07]"
        aria-hidden="true"
      >
        <KandyanWatermark color="#D4AF37" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 py-20 sm:py-28">
        <LiyawelaDivider color="#D4AF37" className="mb-14 sm:mb-18" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
          <div className="lg:col-span-7">
            <p className="font-sinhala text-sm text-[#F6E4B8] mb-2">{craft.sinhala}</p>
            <p className="label-editorial text-[#D4AF37] mb-3">{craft.eyebrow}</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#FAF8F3] leading-[1.06] tracking-[0.02em]">
              {craft.headingLine1}
              <br />
              <span className="italic text-[#F6E4B8]">{craft.headingLine2}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-6">
            <p className="text-sm text-[#FAF8F3]/85 leading-relaxed max-w-md lg:text-right">
              {craft.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <figure className="lg:col-span-4">
            <div className="aspect-[3/4] overflow-hidden img-stage kandyan-arch-soft bg-[#6E0F13] ring-1 ring-[#D4AF37]/40 shadow-[0_8px_18px_rgba(37,10,12,0.3)]">
              <img
                src={craft.handsImage}
                alt="Master Sri Lankan woodcarver shaping mahogany with a traditional chisel"
                width={390}
                height={520}
                loading={DEVICE_PROFILE.imageLoading}
                decoding="async"
                fetchPriority="low"
                className="w-full h-full object-cover hover:scale-103 transition-transform duration-300"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.2em] text-[#F6E4B8]">
              <span>01 — Hand Chiseled Relief</span>
              <span className="text-[#D4AF37]">Mahogany</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-5 lg:mt-14 space-y-8">
            <figure>
              <div className="aspect-[4/3] overflow-hidden img-stage rounded-sm bg-[#6E0F13] ring-1 ring-[#D4AF37]/40 shadow-[0_8px_18px_rgba(37,10,12,0.3)]">
                <img
                  src={craft.detailImage}
                  alt="Traditional Kandyan palapethi lotus and curved foliage timber relief carving"
                  width={520}
                  height={390}
                  loading={DEVICE_PROFILE.imageLoading}
                  decoding="async"
                  fetchPriority="low"
                  className="w-full h-full object-cover hover:scale-103 transition-transform duration-300"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.2em] text-[#F6E4B8]">
                <span>02 — Kandyan Perahera Heritage</span>
                <span className="text-[#D4AF37]">Aged Teak</span>
              </figcaption>
            </figure>

            <div className="bg-[#6E0F13]/85 border border-[#D4AF37]/45 p-7 sm:p-8 flex items-center gap-6">
              <SesathaEmblem size={82} color="#D4AF37" className="shrink-0" />
              <div>
                <p className="font-serif text-xl text-[#FAF8F3] leading-snug">
                  {craft.quote}
                </p>
                <Link
                  to="/about"
                  className="mt-3 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.22em] text-[#D4AF37] hover:text-[#FAF8F3]"
                >
                  Read Our Craft Philosophy <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <figure className="lg:col-span-3 lg:mt-8">
            <div className="aspect-[3/4] overflow-hidden img-stage rounded-sm bg-[#6E0F13] ring-1 ring-[#D4AF37]/40 shadow-[0_8px_18px_rgba(37,10,12,0.3)]">
              <img
                src={craft.grainImage}
                alt="Hand-planed Sri Lankan mahogany and teak hardwood grain"
                width={390}
                height={520}
                loading={DEVICE_PROFILE.imageLoading}
                decoding="async"
                fetchPriority="low"
                className="w-full h-full object-cover hover:scale-103 transition-transform duration-300"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.2em] text-[#F6E4B8]">
              <span>03 — Satin Oil Grain</span>
              <span className="text-[#D4AF37]">Solid Timber</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Bottom Perahera Ralipalam Canopy Festoon */}
      <PeraheraRalipalamBorder fillColor="#7A1115" className="bg-[#FAF8F3]" />
    </section>
  );
});
