import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSiteContent } from '../context/SiteContentContext';
import {
  KandyanFloralSeal,
  KandyanWatermark,
  LiyawelaDivider,
} from '../components/kandyan/KandyanArtwork';

const MATERIALS = [
  {
    title: 'Seasoned Sri Lankan Mahogany',
    detail:
      'Prized for its rich reddish-brown luster, tight straight grain and sculptural carving stability across generations.',
  },
  {
    title: 'Plantation Grade-A Teak',
    detail:
      'Naturally rich in protective oils, ideal for dining tables, slatted consoles, architectural wall paneling and outdoor verandahs.',
  },
  {
    title: 'Hand-Woven Natural Cane & Linen',
    detail:
      'Breathable woven rattan and neutral ivory textiles chosen specifically for Sri Lanka’s warm tropical climate.',
  },
  {
    title: 'Satin Oil & Low-Sheen Finishes',
    detail:
      'Hand-rubbed finishes that protect against daily living while allowing the tactile honesty of natural timber to breathe.',
  },
];

export const AboutPage: React.FC = () => {
  useDocumentMeta(
    'About — Dewadda by Ivory Furnitures and Wood Workers',
    'Discover the vision, mission, history and craftsmanship of Dewadda by Ivory Furnitures and Wood Workers in Malpana, Kengalle.'
  );
  const { content } = useSiteContent();
  const about = content.siteText.about;
  const craft = content.siteText.craftsmanship;
  const company = content.siteText.company;

  return (
    <div className="bg-[#FAF8F3] pt-28 sm:pt-36 pb-24 min-h-screen overflow-hidden">
      {/* Intro Hero */}
      <section className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="font-sinhala text-sm text-[#B91C20] mb-2">
              {about.sinhala}
            </p>
            <p className="label-editorial text-[#75472F] mb-3">{about.eyebrow}</p>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#25211F] leading-[1.06]">
              {about.headingLine1}{' '}
              <span className="italic text-[#8E161A]">{about.headingLine2}</span>
            </h1>
            <p className="text-sm text-[#25211F]/80 leading-relaxed mt-6">
              {about.storyParagraph1}
            </p>
            <p className="text-sm text-[#25211F]/80 leading-relaxed mt-4">
              {about.storyParagraph2}
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] overflow-hidden img-stage kandyan-corner-curve bg-[#F2EADF] shadow-md">
              <img
                src={about.heroImage}
                alt="Dewadda by Ivory Furnitures Sri Lankan living room craftsmanship"
                width={680}
                height={510}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:flex items-center justify-center absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-[#FAF8F3] border border-[#B28B68]/30 shadow-md">
              <KandyanFloralSeal size={84} color="#75472F" />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <LiyawelaDivider className="my-20" />
      </div>

      {/* Vision, Mission, Co-Founder Message & History */}
      <section className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-7">
          <div>
            <p className="label-editorial text-[#B91C20] mb-2">Our Vision</p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#25211F] leading-snug">
              “{company.vision}”
            </h2>
          </div>

          <div className="pt-6 border-t border-[#B28B68]/25">
            <p className="label-editorial text-[#B91C20] mb-2">Our Mission</p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#25211F] leading-snug">
              “{company.mission}”
            </h3>
          </div>

          <div className="pt-6 border-t border-[#B28B68]/25">
            <p className="label-editorial text-[#B91C20] mb-2">
              {company.coFounderTitle}
            </p>
            <p className="text-sm text-[#25211F]/80 leading-relaxed whitespace-pre-line">
              {company.coFounderMessage}
            </p>
            <p className="text-xs font-medium text-[#8E161A] mt-3">
              — {company.coFounderAuthor}
            </p>
          </div>

          <div className="pt-6 border-t border-[#B28B68]/25">
            <p className="label-editorial text-[#B91C20] mb-2">Our History</p>
            <p className="text-sm text-[#25211F]/80 leading-relaxed whitespace-pre-line">
              {company.historyBody}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="aspect-[3/4] overflow-hidden img-stage kandyan-arch-soft bg-[#F2EADF]">
            <img
              src={craft.handsImage}
              alt="Artisan carving solid mahogany by hand"
              width={570}
              height={760}
              decoding="async"
              fetchPriority="low"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6 sm:mt-10">
            <div className="aspect-[4/3] overflow-hidden img-stage rounded-sm bg-[#F2EADF]">
              <img
                src={craft.detailImage}
                alt="Traditional Kandyan wood relief detail"
                width={760}
                height={570}
                decoding="async"
                fetchPriority="low"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden img-stage rounded-sm bg-[#F2EADF]">
              <img
                src={craft.grainImage}
                alt="Natural Sri Lankan hardwood grain"
                width={570}
                height={760}
                decoding="async"
                fetchPriority="low"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Materials & Finishes */}
      <section className="mt-24 bg-[#FFFFFF] py-20 border-y border-[#B28B68]/20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="label-editorial text-[#B91C20] mb-2">
              Materials & Finishes
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F]">
              Selected for Grain, Strength & Tropical Longevity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {MATERIALS.map((mat, idx) => (
              <div
                key={mat.title}
                className="p-6 bg-[#FAF8F3] border border-[#B28B68]/20"
              >
                <span className="text-[0.66rem] uppercase tracking-[0.22em] text-[#B49361]">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl text-[#8E161A] mt-2 leading-snug">
                  {mat.title}
                </h3>
                <p className="text-xs text-[#25211F]/75 leading-relaxed mt-3">
                  {mat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Journey Timeline: Raw Timber to Finished Furniture */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="pointer-events-none absolute -left-48 top-1/2 -translate-y-1/2 w-[620px] opacity-[0.04]"
          aria-hidden="true"
        >
          <KandyanWatermark color="#8E161A" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="label-editorial text-[#B91C20] mb-2">
              From Timber to Heirloom
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F]">
              Our Design & Craftsmanship Journey
            </h2>
          </div>

          <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-1/2 before:top-0 before:bottom-0 before:w-[1px] before:bg-[#B28B68]/35">
            {about.journeySteps.map((item, idx) => {
              const left = idx % 2 === 0;
              return (
                <div
                  key={item.step}
                  className="md:grid md:grid-cols-2 md:gap-12 items-center"
                >
                  <div
                    className={`bg-[#FFFFFF] border border-[#B28B68]/25 p-7 ${
                      left ? 'md:text-right' : 'md:col-start-2'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 mb-2 ${
                        left ? 'md:justify-end' : ''
                      }`}
                    >
                      <span className="text-[0.68rem] uppercase tracking-[0.24em] text-[#B91C20]">
                        Stage {item.step}
                      </span>
                      <span className="font-sinhala text-xs text-[#B49361]">
                        {item.sinhala}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#25211F]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#75472F] leading-relaxed mt-2.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Furniture & Design Approach CTA */}
      <section className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <div className="bg-[#8E161A] text-[#FAF8F3] p-10 sm:p-14 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="label-editorial text-[#B49361] mb-3">
              Custom Furniture & Architectural Collaboration
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight">
              Have a Custom Piece or Interior Vision in Mind?
            </h2>
            <p className="text-sm text-[#FAF8F3]/80 mt-3 max-w-2xl leading-relaxed">
              We work closely with Sri Lankan homeowners, architects, interior designers and hospitality owners to craft bespoke dimensions, custom wood stains and complete room packages.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/contact?type=custom"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#FAF8F3] text-[#25211F] text-[0.7rem] uppercase tracking-[0.22em] hover:bg-[#B49361] hover:text-[#FAF8F3] transition-colors"
            >
              Start a Conversation <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
