import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Wrench } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { ProductCard } from '../products/ProductCard';

const TOOL_CATEGORIES = [
  'Drilling & Fastening',
  'Cutting Tools',
  'Sanding & Finishing',
  'Woodworking Tools',
  'Cordless Tools',
  'Workshop Accessories',
];

export const PowerToolsShowcase: React.FC = React.memo(() => {
  const { content } = useSiteContent();
  const featuredTools = useMemo(
    () => content.products.filter((p) => p.mainCategory === 'Power Tools').slice(0, 4),
    [content.products]
  );

  return (
    <section className="bg-[#FFFFFF] py-20 sm:py-28 border-t border-[#B28B68]/20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        {/* Refined Header — Same Luxury Warm-Ivory & Charcoal Identity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[#75472F] mb-3">
              <Wrench className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="label-editorial">Humhon · SMT · Wipro Power Tools</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-[1.1]">
              Reliable Power Tools for{' '}
              <span className="italic text-[#8E161A]">Workshops &amp; Homes</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#75472F] leading-relaxed mb-4">
              Explore our genuine range of Humhon, SMT and Wipro cordless drills, sanders, circular saws, routers and workshop accessories.
            </p>
            <Link
              to="/power-tools"
              className="link-editorial text-[0.72rem] uppercase tracking-[0.22em] text-[#8E161A] hover:text-[#B91C20]"
            >
              Explore All Power Tools <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {TOOL_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/power-tools?tool=${encodeURIComponent(cat)}`}
              className="px-4 py-2 bg-[#FAF8F3] border border-[#B28B68]/30 text-[0.68rem] uppercase tracking-[0.18em] text-[#25211F] hover:border-[#8E161A] hover:bg-[#8E161A] hover:text-[#FAF8F3] transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredTools.map((tool) => (
            <ProductCard key={tool.id} product={tool} />
          ))}
        </div>
      </div>
    </section>
  );
});
