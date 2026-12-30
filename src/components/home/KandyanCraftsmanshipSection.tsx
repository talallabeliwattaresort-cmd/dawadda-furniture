import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  KandyanFloralSeal,
  KandyanWatermark,
  LiyawelaDivider,
} from '../kandyan/KandyanArtwork';
import { useSiteContent } from '../../context/SiteContentContext';

export const KandyanCraftsmanshipSection: React.FC = () => {
  const { content } = useSiteContent();
  const craft = content.siteText.craftsmanship;

  return (
    <section className="relative bg-[#FAF8F3] py-24 sm:py-32 overflow-hidden paper-grain cv-auto">
      <div
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[680px] sm:w-[860px] opacity-[0.045]"
        aria-hidden="true"
      >
        <KandyanWatermark color="#4B211A" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <LiyawelaDivider className="mb-16 sm:mb-20" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7">
            <p className="font-sinhala text-sm text-[#852E2A] mb-2">{craft.sinhala}</p>
            <p className="label-editorial text-[#75472F] mb-3">{craft.eyebrow}</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#25211F] leading-[1.06] tracking-[0.02em]">
              {craft.headingLine1}
              <br />
              <span className="italic text-[#4B211A]">{craft.headingLine2}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-6">
            <p className="text-sm text-[#25211F]/80 leading-relaxed max-w-md lg:text-right">
              {craft.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <figure className="lg:col-span-4">
            <div className="aspect-[3/4] overflow-hidden kandyan-arch-soft bg-[#F2EADF] shadow-[0_14px_32px_rgba(75,33,26,0.08)]">
              <img
                src={craft.handsImage}
                alt="Master Sri Lankan woodcarver shaping mahogany with a traditional chisel"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-103 transition-transform duration-300"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.2em] text-[#75472F]">
              <span>01 — Hand Chiseled Relief</span>
              <span>Mahogany</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-5 lg:mt-16 space-y-8">
            <figure>
              <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#F2EADF] shadow-[0_14px_32px_rgba(75,33,26,0.08)]">
                <img
                  src={craft.detailImage}
                  alt="Traditional Kandyan palapethi lotus and curved foliage timber relief carving"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-103 transition-transform duration-300"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.2em] text-[#75472F]">
                <span>02 — Palapethi &amp; Liyapatha Geometry</span>
                <span>Aged Teak</span>
              </figcaption>
            </figure>

            <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-7 sm:p-8 flex items-center gap-6">
              <KandyanFloralSeal size={84} color="#75472F" className="shrink-0" />
              <div>
                <p className="font-serif text-xl text-[#4B211A] leading-snug">
                  {craft.quote}
                </p>
                <Link
                  to="/about"
                  className="mt-3 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.22em] text-[#852E2A] hover:text-[#4B211A]"
                >
                  Read Our Craft Philosophy <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <figure className="lg:col-span-3 lg:mt-8">
            <div className="aspect-[3/4] overflow-hidden rounded-sm bg-[#F2EADF] shadow-[0_14px_32px_rgba(75,33,26,0.08)]">
              <img
                src={craft.grainImage}
                alt="Hand-planed Sri Lankan mahogany and teak hardwood grain"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-103 transition-transform duration-300"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.2em] text-[#75472F]">
              <span>03 — Satin Oil Grain</span>
              <span>Solid Timber</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
