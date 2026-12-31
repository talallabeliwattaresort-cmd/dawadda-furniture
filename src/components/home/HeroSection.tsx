import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import {
  KandyanCornerOrnament,
  PeraheraProcessionBorder,
} from '../kandyan/KandyanArtwork';
import { DEVICE_PROFILE } from '../../lib/deviceTier';

export const HeroSection: React.FC = React.memo(() => {
  const { content } = useSiteContent();
  const slides = content.siteText.heroSlides;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [inView, setInView] = useState(true);
  // Track which slides have been visited so only Slide 0 decodes a full-HD bitmap on initial load (66% less initial Hero VRAM)
  const [loadedSlides, setLoadedSlides] = useState<Record<number, true>>({ 0: true });

  const goToSlide = (idx: number) => {
    setActiveSlide(idx);
    setLoadedSlides((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  };

  // Pause hero slide crossfades whenever scrolled past the hero so background timers never steal frames
  useEffect(() => {
    if (DEVICE_PROFILE.isLowEnd) return;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (DEVICE_PROFILE.isLowEnd || !inView || slides.length <= 1) return;
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => {
        const next = (prev + 1) % slides.length;
        setLoadedSlides((loaded) => (loaded[next] ? loaded : { ...loaded, [next]: true }));
        return next;
      });
    }, 7500);
    return () => window.clearInterval(interval);
  }, [inView, slides.length]);

  const slide = slides[activeSlide] ?? slides[0];

  return (
    <section ref={sectionRef} className="relative flex flex-col w-full bg-[#1C1816]">
      <div className="relative h-[92vh] min-h-[580px] max-h-[920px] w-full overflow-hidden img-stage bg-[#1C1816]">
        {/* On-Demand GPU-Composited Opacity Crossfade */}
        <div className="absolute inset-0">
          {slides.map((s, idx) =>
            loadedSlides[idx] ? (
              <img
                key={s.id}
                src={s.image}
                alt={s.categoryLabel}
                width={1040}
                height={585}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={idx === 0 ? 'high' : 'low'}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
                  idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            ) : null
          )}
        </div>

        {/* Single Combined Neutral Editorial Gradient for Crisp Photography & Text Contrast */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(24,20,18,0.72), rgba(24,20,18,0.28), transparent), linear-gradient(to top, rgba(24,20,18,0.55), transparent, rgba(24,20,18,0.25))',
          }}
          aria-hidden="true"
        />

        {/* Gold Kandyan Corner Ornaments */}
        <KandyanCornerOrnament
          color="#D4AF37"
          flipX
          className="pointer-events-none absolute top-24 right-6 sm:right-10 w-20 sm:w-28 opacity-70 hidden sm:block"
        />
        <KandyanCornerOrnament
          color="#D4AF37"
          flipX
          flipY
          className="pointer-events-none absolute bottom-10 right-6 sm:right-10 w-20 sm:w-28 opacity-60 hidden sm:block"
        />

        {/* Hero Editorial Content */}
        <div className="relative z-10 h-full mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 flex flex-col justify-between pt-28 pb-10">
          <div />

          <div className="max-w-2xl">
            <div key={slide.id} className="animate-[fadeInUp_0.45s_ease-out]">
              <div className="flex items-center gap-4 mb-5">
                <span className="h-[1.5px] w-10 bg-[#D4AF37]" />
                <span className="font-sinhala text-xs sm:text-sm text-[#FAF8F3]/95 tracking-wide">
                  {slide.sinhala}
                </span>
              </div>

              <p className="label-editorial text-[#D4AF37] mb-4">{slide.eyebrow}</p>

              <h1 className="font-serif text-[2.65rem] sm:text-[3.75rem] lg:text-[4.6rem] leading-[1.04] tracking-[0.04em] text-[#FAF8F3] font-light">
                {slide.titleLine1}
                <br />
                <span className="italic font-light text-[#F6E4B8]">{slide.titleLine2}</span>
              </h1>

              <p className="mt-6 text-sm sm:text-[0.95rem] text-[#FAF8F3]/90 max-w-lg leading-relaxed font-light">
                {slide.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
                <Link
                  to={slide.ctaLink}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#FAF8F3] text-[#8E161A] text-[0.7rem] uppercase tracking-[0.22em] font-semibold hover:bg-[#D4AF37] hover:text-[#4A090C] transition-colors duration-200"
                >
                  Explore Collection
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/workshop"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#D4AF37]/75 text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.22em] hover:bg-[#D4AF37]/20 transition-colors duration-200"
                >
                  Custom Workshop Order
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Slide Selector & Scroll Indicator */}
          <div className="flex items-end justify-between gap-6 border-t border-[#D4AF37]/30 pt-5">
            <div className="flex flex-wrap items-center gap-6">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`text-left transition-colors duration-200 cursor-pointer ${
                    activeSlide === idx
                      ? 'text-[#FAF8F3]'
                      : 'text-[#FAF8F3]/55 hover:text-[#FAF8F3]/85'
                  }`}
                >
                  <span className="block text-[0.65rem] uppercase tracking-[0.2em]">
                    {s.categoryLabel}
                  </span>
                  <span
                    className={`block h-[1.5px] mt-1.5 transition-all duration-300 ${
                      activeSlide === idx ? 'w-full bg-[#D4AF37]' : 'w-6 bg-[#FAF8F3]/30'
                    }`}
                  />
                </button>
              ))}
            </div>

            <a
              href="#introduction"
              aria-label="Scroll to introduction"
              className="hidden md:flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.26em] text-[#D4AF37] hover:text-[#FAF8F3] transition-colors"
            >
              <span>Scroll</span>
              <span className="h-8 w-[1px] bg-[#D4AF37]" />
            </a>
          </div>
        </div>
      </div>

      {/* Authentic Kandy Perahera Tusker, Sesatha & Torch Procession Frieze */}
      <PeraheraProcessionBorder />
    </section>
  );
});
