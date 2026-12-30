import React from 'react';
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

export const PowerToolsShowcase: React.FC = () => {
  const { content } = useSiteContent();
  const featuredTools = content.products
    .filter((p) => p.mainCategory === 'Power Tools')
    .slice(0, 4);

  return (
    <section className="bg-[#FFFFFF] py-20 sm:py-28 border-t border-[#B28B68]/20">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        {/* Refined Header — Same Luxury Warm-Ivory & Charcoal Identity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[#75472F] mb-3">
              <Wrench className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="label-editorial">KADALLA Workshop Division</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-[1.1]">
              Precision Instruments for{' '}
              <span className="italic text-[#4B211A]">Master Woodworkers</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#75472F] leading-relaxed mb-4">
              Fine furniture begins with dependable tools. Explore our curated collection of cordless drills, sanders, circular saws and routers trusted by professional carpenters across Sri Lanka.
            </p>
            <Link
              to="/catalogue?tab=Power+Tools"
              className="link-editorial text-[0.72rem] uppercase tracking-[0.22em] text-[#4B211A] hover:text-[#852E2A]"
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
              to={`/catalogue?tab=Power+Tools&tool=${encodeURIComponent(cat)}`}
              className="px-4 py-2 bg-[#FAF8F3] border border-[#B28B68]/30 text-[0.68rem] uppercase tracking-[0.18em] text-[#25211F] hover:border-[#4B211A] hover:bg-[#4B211A] hover:text-[#FAF8F3] transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* Clean Warm-Ivory Tool Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTools.map((tool) => (
            <ProductCard key={tool.id} product={tool} />
          ))}
        </div>
      </div>
    </section>
  );
};
