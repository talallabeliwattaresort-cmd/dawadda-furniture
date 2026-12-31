import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { DEVICE_PROFILE } from '../../lib/deviceTier';

export const FeaturedCollections: React.FC = React.memo(() => {
  const { content } = useSiteContent();
  const collections = content.siteText.collections;
  return (
    <section className="bg-[#FAF8F3] py-20 sm:py-28 border-t border-[#B28B68]/20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <p className="label-editorial text-[#B91C20] mb-3">Signature Collections</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-[1.1]">
              Curated Chapters of{' '}
              <span className="italic text-[#8E161A]">Sri Lankan Design</span>
            </h2>
          </div>
          <Link
            to="/furniture"
            className="link-editorial text-[0.72rem] uppercase tracking-[0.22em] text-[#8E161A] hover:text-[#B91C20]"
          >
            View Complete Catalogue <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {collections.map((col, idx) => (
            <article
              key={col.id}
              className={`group ${idx % 2 === 1 ? 'lg:mt-14' : ''}`}
            >
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden img-stage bg-[#F2EADF] rounded-sm">
                  <img
                    src={col.image}
                    alt={col.name}
                    width={520}
                    height={390}
                    loading={DEVICE_PROFILE.imageLoading}
                    decoding="async"
                    fetchPriority="low"
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-103"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-7 right-6 w-28 h-28 md:w-32 md:h-32 p-1.5 bg-[#FAF8F3] shadow-md border border-[#B28B68]/25 img-stage">
                  <img
                    src={col.accentImage}
                    alt={`${col.name} detail`}
                    width={128}
                    height={128}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-6 sm:mt-10 pr-4">
                <p className="text-[0.65rem] uppercase tracking-[0.22em] text-[#75472F]">
                  {col.timber}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#25211F] mt-1.5 group-hover:text-[#B91C20] transition-colors">
                  {col.name}
                </h3>
                <p className="font-serif italic text-base text-[#75472F] mt-1">
                  {col.atmosphere}
                </p>
                <p className="text-xs sm:text-sm text-[#25211F]/75 leading-relaxed mt-3 max-w-lg">
                  {col.description}
                </p>
                <Link
                  to="/furniture"
                  className="mt-5 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-[#8E161A] hover:text-[#B91C20] transition-colors"
                >
                  Discover Collection <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});
