import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { DEVICE_PROFILE } from '../../lib/deviceTier';

export const ShopBySpace: React.FC = React.memo(() => {
  const { content } = useSiteContent();
  const spaces = content.siteText.spaces;
  const [activeIndex, setActiveIndex] = useState(0);
  const featuredSpaces = spaces.slice(0, 3);
  const remainingSpaces = spaces.slice(3);
  const selectedRemaining = remainingSpaces[activeIndex] ?? remainingSpaces[0];

  return (
    <section className="bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-16">
          <p className="label-editorial text-[#75472F] mb-3">Shop by Space</p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-[1.1]">
            Complete Rooms,{' '}
            <span className="italic text-[#8E161A]">Thoughtfully Composed</span>
          </h2>
          <p className="mt-4 text-sm text-[#75472F] leading-relaxed">
            Explore full Sri Lankan residential interiors — each room styled with coordinated solid timber joinery, soft natural textiles and serene architectural light.
          </p>
        </div>

        <div className="space-y-20 sm:space-y-28">
          {featuredSpaces.map((space, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={space.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-7 overflow-hidden img-stage bg-[#F2EADF] ${
                    reversed ? 'lg:order-2 kandyan-corner-curve' : 'rounded-sm'
                  }`}
                >
                  <div className="aspect-[16/10] overflow-hidden group">
                    <img
                      src={space.image}
                      alt={space.name}
                      width={520}
                      height={325}
                      loading={DEVICE_PROFILE.imageLoading}
                      decoding="async"
                      fetchPriority="low"
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-103"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    reversed ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'
                  }`}
                >
                  <span className="font-sinhala text-xs text-[#B91C20]">
                    {space.sinhala}
                  </span>
                  <p className="label-editorial text-[#75472F] mt-2 mb-3">
                    0{idx + 1} — {space.itemCount}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#25211F] leading-tight">
                    {space.name}
                  </h3>
                  <p className="font-serif italic text-lg text-[#75472F] mt-2">
                    {space.tagline}
                  </p>
                  <p className="text-sm text-[#25211F]/75 leading-relaxed mt-4">
                    {space.description}
                  </p>
                  <div className="mt-7">
                    <Link
                      to={`/catalogue?tab=${encodeURIComponent(space.catalogueFilter)}`}
                      className="link-editorial text-[0.72rem] uppercase tracking-[0.22em] text-[#8E161A] hover:text-[#B91C20]"
                    >
                      Explore {space.name}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-24 pt-16 border-t border-[#B28B68]/25">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-2">
              <p className="label-editorial text-[#75472F] mb-5">More Spaces to Curate</p>
              {remainingSpaces.map((space, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left py-4 px-5 border-b border-[#B28B68]/20 transition-colors duration-200 flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-[#FAF8F3] border-l-2 border-l-[#B91C20]'
                        : 'hover:bg-[#FAF8F3]/60'
                    }`}
                  >
                    <div>
                      <h4
                        className={`font-serif text-2xl transition-colors ${
                          isActive ? 'text-[#8E161A]' : 'text-[#25211F]/70'
                        }`}
                      >
                        {space.name}
                      </h4>
                      <p className="text-[0.7rem] text-[#75472F] mt-0.5">{space.tagline}</p>
                    </div>
                    <span className="font-sinhala text-xs text-[#B49361] hidden sm:inline">
                      {space.sinhala}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div
                key={selectedRemaining.id}
                className="bg-[#FAF8F3] p-5 sm:p-7 border border-[#B28B68]/20"
              >
                <div className="aspect-[16/10] overflow-hidden img-stage bg-[#F2EADF] mb-6">
                  <img
                    src={selectedRemaining.image}
                    alt={selectedRemaining.name}
                    width={520}
                    height={325}
                    loading={DEVICE_PROFILE.imageLoading}
                    decoding="async"
                    fetchPriority="low"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="max-w-lg">
                    <p className="label-editorial text-[#B91C20] mb-1">
                      {selectedRemaining.itemCount}
                    </p>
                    <h4 className="font-serif text-2xl text-[#25211F]">
                      {selectedRemaining.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#25211F]/75 mt-2 leading-relaxed">
                      {selectedRemaining.description}
                    </p>
                  </div>
                  <Link
                    to={`/catalogue?tab=${encodeURIComponent(selectedRemaining.catalogueFilter)}`}
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-3 bg-[#8E161A] text-[#FAF8F3] text-[0.68rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] transition-colors"
                  >
                    View Pieces <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
