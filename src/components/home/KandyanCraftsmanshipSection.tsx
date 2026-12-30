import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
    <section className="relative bg-[#FAF8F3] py-24 sm:py-32 overflow-hidden paper-grain">
      {/* Enormous, Ultra-Subtle Kandyan Floral SVG Watermark */}
      <div
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[680px] sm:w-[860px] opacity-[0.045]"
        aria-hidden="true"
      >
        <KandyanWatermark color="#4B211A" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        {/* Top Ornamental Scroll-Drawn Line */}
        <LiyawelaDivider className="mb-16 sm:mb-20" />

        {/* Flowing Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7">
            <p className="font-sinhala text-sm text-[#852E2A] mb-2">
              {craft.sinhala}
            </p>
            <p className="label-editorial text-[#75472F] mb-3">
              {craft.eyebrow}
            </p>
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

        {/* Flowing Asymmetric Museum Composition (Not a rigid grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Tall Portrait — Artisan Hands Carving */}
          <motion.figure
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-4"
          >
            <div className="aspect-[3/4] overflow-hidden kandyan-arch-soft bg-[#F2EADF] shadow-[0_20px_50px_rgba(75,33,26,0.09)]">
              <img
                src={craft.handsImage}
                alt="Master Sri Lankan woodcarver shaping mahogany with a traditional chisel"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.2em] text-[#75472F]">
              <span>01 — Hand Chiseled Relief</span>
              <span>Mahogany</span>
            </figcaption>
          </motion.figure>

          {/* Center Elevated Composition — Carved Pillar Detail + Floral Seal */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="lg:col-span-5 lg:mt-16 space-y-8"
          >
            <figure>
              <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#F2EADF] shadow-[0_20px_50px_rgba(75,33,26,0.09)]">
                <img
                  src={craft.detailImage}
                  alt="Traditional Kandyan palapethi lotus and curved foliage timber relief carving"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.2em] text-[#75472F]">
                <span>02 — Palapethi & Liyapatha Geometry</span>
                <span>Aged Teak</span>
              </figcaption>
            </figure>

            <div className="bg-[#FFFFFF]/80 backdrop-blur-sm border border-[#B28B68]/25 p-7 sm:p-8 flex items-center gap-6">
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
          </motion.div>

          {/* Right Vertical — Natural Timber Grain */}
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.22 }}
            className="lg:col-span-3 lg:mt-8"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-sm bg-[#F2EADF] shadow-[0_20px_50px_rgba(75,33,26,0.09)]">
              <img
                src={craft.grainImage}
                alt="Hand-planed Sri Lankan mahogany and Burma teak hardwood grain with brass plane"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.2em] text-[#75472F]">
              <span>03 — Satin Oil Grain</span>
              <span>Solid Timber</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
};
