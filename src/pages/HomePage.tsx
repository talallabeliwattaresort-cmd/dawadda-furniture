import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HeroSection } from '../components/home/HeroSection';
import { CategorySelection } from '../components/home/CategorySelection';
import { ShopBySpace } from '../components/home/ShopBySpace';
import { FeaturedCollections } from '../components/home/FeaturedCollections';
import { CustomInteriorsShowcase } from '../components/home/CustomInteriorsShowcase';
import { KandyanCraftsmanshipSection } from '../components/home/KandyanCraftsmanshipSection';
import { PowerToolsShowcase } from '../components/home/PowerToolsShowcase';
import { useSiteContent } from '../context/SiteContentContext';
import { ProductCard } from '../components/products/ProductCard';
import { LiyawelaDivider } from '../components/kandyan/KandyanArtwork';

export const HomePage: React.FC = () => {
  useDocumentMeta(
    'KADALLA — Luxury Sri Lankan Heritage Furniture, Interiors & Craftsmanship',
    'Discover KADALLA: luxury Sri Lankan wooden furniture, Kandyan heritage craftsmanship, complete room packages, orthopedic mattresses, bespoke interiors and precision woodworking tools.'
  );

  const { content } = useSiteContent();
  const signatureProducts = content.products.slice(0, 4);
  const featuredPackages = content.packages.slice(0, 3);

  return (
    <div id="top">
      {/* 1. Full-screen 100vh Cinematic Hero */}
      <HeroSection />

      {/* 2. Immediate 3-Category Selection (Furniture, Mattresses, Power Tools) */}
      <CategorySelection />

      {/* 3. Shop by Space — Editorial Alternating Room Cross-Sections */}
      <ShopBySpace />

      {/* 4. Featured Furniture Collections */}
      <FeaturedCollections />

      {/* 5. Curated Highlights from the Catalogue */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 border-t border-[#B28B68]/20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="label-editorial text-[#852E2A] mb-2">Atelier Selections</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#25211F]">
                Signature Pieces & Sleep Systems
              </h2>
            </div>
            <Link
              to="/catalogue"
              className="link-editorial text-[0.72rem] uppercase tracking-[0.22em] text-[#4B211A] hover:text-[#852E2A]"
            >
              Browse Full Catalogue <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Luxury Interior Design Cross-Section */}
      <CustomInteriorsShowcase />

      {/* 7. Signature Kandyan Craftsmanship Heritage Section */}
      <KandyanCraftsmanshipSection />

      {/* 8. Complete Room Packages Preview */}
      <section className="bg-[#F2EADF]/65 py-20 sm:py-28 border-t border-[#B28B68]/20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <p className="label-editorial text-[#852E2A] mb-3">
                Complete Room & Home Packages
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-[1.1]">
                Furnish Every Room in{' '}
                <span className="italic text-[#4B211A]">Unified Harmony</span>
              </h2>
            </div>
            <Link
              to="/packages"
              className="link-editorial text-[0.72rem] uppercase tracking-[0.22em] text-[#4B211A] hover:text-[#852E2A]"
            >
              Explore All 7 Packages <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <Link
                key={pkg.id}
                to="/packages"
                className="group bg-[#FAF8F3] border border-[#B28B68]/25 overflow-hidden flex flex-col hover:border-[#B49361] transition-all duration-500"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F2EADF]">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#75472F]">
                      {pkg.category}
                    </p>
                    <h3 className="font-serif text-2xl text-[#25211F] mt-1.5 group-hover:text-[#852E2A] transition-colors">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#75472F] mt-2 leading-relaxed">
                      {pkg.tagline}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#B28B68]/20 flex items-center justify-between text-xs">
                    <span className="text-[#4B211A] font-medium">{pkg.priceLabel}</span>
                    <span className="text-[0.66rem] uppercase tracking-[0.2em] text-[#852E2A] inline-flex items-center gap-1">
                      Details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Refined Power Tools Division Showcase */}
      <PowerToolsShowcase />

      {/* 10. Closing Bespoke Consultation Invitation */}
      <section className="bg-[#FAF8F3] py-20 sm:py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <LiyawelaDivider className="mb-12" />
          <p className="font-sinhala text-sm text-[#852E2A] mb-2">
            ගෘහයකට අලංකාරය
          </p>
          <p className="label-editorial text-[#75472F] mb-3">Private Consultations</p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-tight">
            Commission a Piece Crafted{' '}
            <span className="italic text-[#4B211A]">Exclusively for Your Home</span>
          </h2>
          <p className="text-sm text-[#75472F] mt-4 max-w-xl mx-auto leading-relaxed">
            Share architectural drawings, custom room dimensions, or preferred Sri Lankan hardwoods with our showroom team for a tailored quotation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact?type=custom"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#4B211A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.22em] hover:bg-[#852E2A] transition-colors"
            >
              Request Custom Quotation <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#4B211A]/35 text-[#4B211A] text-[0.7rem] uppercase tracking-[0.22em] hover:border-[#4B211A] transition-colors"
            >
              View Project Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
