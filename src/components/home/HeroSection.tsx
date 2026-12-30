import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { KandyanCornerOrnament } from '../kandyan/KandyanArtwork';

export const HeroSection: React.FC = () => {
  const { content } = useSiteContent();
  const slides = content.siteText.heroSlides;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 7500);
    return () => clearInterval(interval);
  }, [slides.length]);

  const slide = slides[activeSlide] ?? slides[0];

  return (
    <section className="relative h-screen min-h-[620px] max-h-[980px] w-full overflow-hidden bg-[#25211F]">
      {/* Pure GPU-Composited Opacity Crossfade (Zero Scroll Parallax Reflow) */}
      <div className="absolute inset-0">
        {slides.map((s, idx) => (
          <img
            key={s.id}
            src={s.image}
            alt={s.categoryLabel}
            loading={idx === 0 ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={idx === 0 ? 'high' : 'low'}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
              idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ))}
      </div>

      {/* Layered Left Gradient for Readability */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#25211F]/78 via-[#25211F]/38 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#25211F]/55 via-transparent to-[#25211F]/30"
        aria-hidden="true"
      />

      {/* Corner Ornaments */}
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
          <div key={slide.id} className="animate-[fadeInUp_0.45s_ease-out]">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-[1px] w-10 bg-[#B49361]" />
              <span className="font-sinhala text-xs sm:text-sm text-[#FAF8F3]/90 tracking-wide">
                {slide.sinhala}
              </span>
            </div>

            <p className="label-editorial text-[#B49361] mb-4">{slide.eyebrow}</p>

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
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#FAF8F3] text-[#25211F] text-[0.7rem] uppercase tracking-[0.22em] font-medium hover:bg-[#4B211A] hover:text-[#FAF8F3] transition-colors duration-200"
              >
                Explore Collection
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#FAF8F3]/45 text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.22em] hover:border-[#B49361] hover:bg-[#FAF8F3]/10 transition-colors duration-200"
              >
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Slide Selector & Scroll Indicator */}
        <div className="flex items-end justify-between gap-6 border-t border-[#FAF8F3]/15 pt-5">
          <div className="flex flex-wrap items-center gap-6">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`text-left transition-colors duration-200 cursor-pointer ${
                  activeSlide === idx
                    ? 'text-[#FAF8F3]'
                    : 'text-[#FAF8F3]/50 hover:text-[#FAF8F3]/80'
                }`}
              >
                <span className="block text-[0.65rem] uppercase tracking-[0.2em]">
                  {s.categoryLabel}
                </span>
                <span
                  className={`block h-[1px] mt-1.5 transition-all duration-300 ${
                    activeSlide === idx ? 'w-full bg-[#B49361]' : 'w-6 bg-[#FAF8F3]/25'
                  }`}
                />
              </button>
            ))}
          </div>

          <a
            href="#introduction"
            aria-label="Scroll to introduction"
            className="hidden md:flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.26em] text-[#FAF8F3]/75 hover:text-[#FAF8F3] transition-colors"
          >
            <span>Scroll</span>
            <span className="h-8 w-[1px] bg-[#B49361]" />
          </a>
        </div>
      </div>
    </section>
  );
};
