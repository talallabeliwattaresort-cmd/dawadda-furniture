import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { KandyanCornerOrnament } from '../kandyan/KandyanArtwork';
import { useSiteContent } from '../../context/SiteContentContext';

export const CustomInteriorsShowcase: React.FC = () => {
  const { content } = useSiteContent();
  const data = content.siteText.customInteriors;

  return (
    <section className="relative bg-[#FFFFFF] py-16 sm:py-24 overflow-hidden cv-auto">
      <div className="mx-auto max-w-[1440px] px-0 sm:px-6 lg:px-10">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8 aspect-[16/10] lg:aspect-[16/11] overflow-hidden bg-[#25211F]">
            <img
              src={data.image}
              alt="Custom Sri Lankan wooden interiors — carved doors, timber partitions and pantry cabinetry"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 lg:col-span-5 lg:-ml-24 mx-5 sm:mx-8 lg:mx-0 -mt-14 lg:mt-0 bg-[#F2EADF] p-8 sm:p-12 lg:p-14 border border-[#B28B68]/30 shadow-[0_18px_40px_rgba(37,33,31,0.08)]">
            <KandyanCornerOrnament
              color="#75472F"
              flipX
              className="pointer-events-none absolute top-4 right-4 w-16 opacity-35"
            />

            <p className="label-editorial text-[#B91C20] mb-3">{data.eyebrow}</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-[#25211F] leading-[1.08] tracking-[0.02em]">
              {data.headingLine1}
              <br />
              <span className="italic text-[#8E161A]">{data.headingLine2}</span>
            </h2>

            <p className="text-sm text-[#25211F]/80 leading-relaxed mt-5">
              {data.description}
            </p>

            <div className="mt-6 pt-6 border-t border-[#B28B68]/30 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
              {data.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="text-xs text-[#8E161A] flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B49361] shrink-0" />
                  {cap}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/workshop"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#8E161A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.22em] hover:bg-[#B91C20] transition-colors"
              >
                {data.ctaLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
