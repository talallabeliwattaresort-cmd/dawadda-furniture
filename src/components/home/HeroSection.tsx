import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { KandyanCornerOrnament } from '../kandyan/KandyanArtwork';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const { content } = useSiteContent();
  const slides = content.siteText.heroSlides;
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 7500);
    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    if (!heroRef.current || !bgRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const slide = slides[activeSlide] ?? slides[0];

  return (
    <section
      ref={heroRef}
      className="relative h-screen min-h-[680px] max-h-[1080px] w-full overflow-hidden bg-[#25211F]"
    >
      {/* Parallax Cinematic Background Crossfade */}
      <div ref={bgRef} className="absolute inset-0 -top-10 -bottom-10">
        <AnimatePresence mode="sync">
          <motion.img
            key={slide.id}
            src={slide.image}
            alt={slide.categoryLabel}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      {/* Subtle Layered Left Gradient for Editorial Readability */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#25211F]/78 via-[#25211F]/38 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#25211F]/55 via-transparent to-[#25211F]/30"
        aria-hidden="true"
      />

      {/* Delicate Carved Kandyan Corner Ornament */}
      <KandyanCornerOrnament
        color="#B49361"
        flipX
        className="pointer-events-none absolute top-24 right-6 sm:right-10 w-20 sm:w-28 opacity-55 hidden sm:block"
      />
      <KandyanCornerOrnament
        color="#B49361"
        flipX
        flipY
        className="pointer-events-none absolute bottom-10 right-6 sm:right-10 w-20 sm:w-28 opacity-45 hidden sm:block"
      />

      {/* Hero Editorial Content */}
      <div className="relative z-10 h-full mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 flex flex-col justify-between pt-28 pb-10">
        <div />

        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Sinhala Cultural Accent & Fine Ornamental Line */}
              <div className="flex items-center gap-4 mb-5">
                <span className="h-[1px] w-10 bg-[#B49361]" />
                <span className="font-sinhala text-xs sm:text-sm text-[#FAF8F3]/90 tracking-wide">
                  {slide.sinhala}
                </span>
              </div>

              <p className="label-editorial text-[#B49361] mb-4">
                {slide.eyebrow}
              </p>

              <h1 className="font-serif text-[2.65rem] sm:text-[3.75rem] lg:text-[4.6rem] leading-[1.04] tracking-[0.04em] text-[#FAF8F3] font-light">
                {slide.titleLine1}
                <br />
                <span className="italic font-light text-[#F2EADF]">{slide.titleLine2}</span>
              </h1>

              <p className="mt-6 text-sm sm:text-[0.95rem] text-[#FAF8F3]/85 max-w-lg leading-relaxed font-light">
                {slide.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
                <Link
                  to={slide.ctaLink}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#FAF8F3] text-[#25211F] text-[0.7rem] uppercase tracking-[0.22em] font-medium hover:bg-[#4B211A] hover:text-[#FAF8F3] transition-colors duration-400"
                >
                  Explore Collection
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#FAF8F3]/45 text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.22em] hover:border-[#B49361] hover:bg-[#FAF8F3]/10 transition-colors duration-400"
                >
                  Discover Our Story
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Bar: Slide Selector & Scroll Indicator */}
        <div className="flex items-end justify-between gap-6 border-t border-[#FAF8F3]/15 pt-5">
          {/* Gentle 3-Slide Selector */}
          <div className="flex flex-wrap items-center gap-6">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`text-left transition-all duration-300 cursor-pointer ${
                  activeSlide === idx
                    ? 'text-[#FAF8F3]'
                    : 'text-[#FAF8F3]/45 hover:text-[#FAF8F3]/75'
                }`}
              >
                <span className="block text-[0.65rem] uppercase tracking-[0.2em]">
                  {s.categoryLabel}
                </span>
                <span
                  className={`block h-[1px] mt-1.5 transition-all duration-500 ${
                    activeSlide === idx ? 'w-full bg-[#B49361]' : 'w-6 bg-[#FAF8F3]/25'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Scroll Indicator */}
          <a
            href="#category-selection"
            aria-label="Scroll to categories"
            className="hidden md:flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.26em] text-[#FAF8F3]/75 hover:text-[#FAF8F3] transition-colors"
          >
            <span>Scroll</span>
            <span className="relative h-9 w-[1px] bg-[#FAF8F3]/30 overflow-hidden">
              <motion.span
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-x-0 top-0 h-1/2 bg-[#B49361]"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
