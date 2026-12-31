import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Check,
  Compass,
  ExternalLink,
  History,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Target,
  Upload,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { warmDecodeImages } from '../lib/imagePreloader';
import { DEVICE_PROFILE } from '../lib/deviceTier';
import { HeroSection } from '../components/home/HeroSection';
import { CategorySelection } from '../components/home/CategorySelection';
import { ShopBySpace } from '../components/home/ShopBySpace';
import { FeaturedCollections } from '../components/home/FeaturedCollections';
import { CustomInteriorsShowcase } from '../components/home/CustomInteriorsShowcase';
import { KandyanCraftsmanshipSection } from '../components/home/KandyanCraftsmanshipSection';
import { PowerToolsShowcase } from '../components/home/PowerToolsShowcase';
import { useSiteContent } from '../context/SiteContentContext';
import { ProductCard } from '../components/products/ProductCard';
import {
  KandyanCornerOrnament,
  KandyanWatermark,
  LiyawelaDivider,
  PeraheraProcessionBorder,
  PeraheraRalipalamBorder,
  SesathaEmblem,
} from '../components/kandyan/KandyanArtwork';
import { PaymentBadges } from '../components/common/PaymentBadges';

const PARTNER_BRANDS = [
  { group: 'Furniture & Custom Woodwork', brands: 'Ivory Furnitures & Wood Workers' },
  { group: 'Melamine Products', brands: 'Piyestra · Kingstar' },
  { group: 'Electrical & Home Appliances', brands: 'Innovex' },
  { group: 'Power Tools', brands: 'Humhon · SMT · Wipro' },
];

/**
 * Isolated Query / Order form component so keystrokes NEVER re-render the
 * 14 sections of HomePage above it.
 */
const HomeOrderForm: React.FC<{ whatsappNumber: string }> = React.memo(({ whatsappNumber }) => {
  const [queryName, setQueryName] = useState('');
  const [queryPhone, setQueryPhone] = useState('');
  const [queryTopic, setQueryTopic] = useState('Furniture / Product Enquiry');
  const [queryMessage, setQueryMessage] = useState('');
  const [querySubmitted, setQuerySubmitted] = useState(false);

  const handleQuickOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuerySubmitted(true);
  };

  return (
    <div
      id="order-placement"
      className="lg:col-span-7 bg-[#FAF8F3] border border-[#D4AF37]/40 border-t-4 border-t-[#8E161A] p-7 sm:p-10 scroll-mt-28"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <p className="label-editorial text-[#B91C20] mb-1">
            Queries &amp; Order Placement
          </p>
          <h2 className="font-serif text-3xl text-[#25211F]">
            Send a Query or Place an Order
          </h2>
        </div>
        <Link
          to="/workshop"
          className="shrink-0 inline-flex items-center gap-1.5 text-[0.68rem] uppercase tracking-[0.18em] text-[#8E161A] hover:text-[#B91C20]"
        >
          <Upload className="w-3.5 h-3.5" />
          Upload Photo Order
        </Link>
      </div>

      {querySubmitted ? (
        <div className="bg-[#FFFFFF] border border-[#D4AF37] p-7 text-center space-y-4">
          <div className="w-11 h-11 rounded-full bg-[#8E161A] text-[#FAF8F3] flex items-center justify-center mx-auto">
            <Check className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-2xl text-[#25211F]">
            Thank You, {queryName}!
          </h3>
          <p className="text-xs sm:text-sm text-[#75472F] max-w-md mx-auto">
            Your {queryTopic.toLowerCase()} is ready. Click below to send it directly to our WhatsApp desk for the fastest reply.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                `Hello Dewadda by Ivory Furnitures,\nTopic: ${queryTopic}\nName: ${queryName}\nPhone: ${queryPhone}\nDetails: ${queryMessage}`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] text-white text-[0.7rem] uppercase tracking-[0.18em] hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="w-4 h-4" />
              Send via WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setQuerySubmitted(false);
                setQueryMessage('');
              }}
              className="px-5 py-3 border border-[#8E161A] text-[#8E161A] text-[0.7rem] uppercase tracking-[0.18em] cursor-pointer"
            >
              New Query
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleQuickOrderSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[0.66rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={queryName}
                onChange={(e) => setQueryName(e.target.value)}
                placeholder="Full name"
                className="w-full bg-[#FFFFFF] border border-[#B28B68]/35 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#8E161A]"
              />
            </div>
            <div>
              <label className="block text-[0.66rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Telephone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={queryPhone}
                onChange={(e) => setQueryPhone(e.target.value)}
                placeholder="+94 7X XXX XXXX"
                className="w-full bg-[#FFFFFF] border border-[#B28B68]/35 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#8E161A]"
              />
            </div>
          </div>
          <div>
            <label className="block text-[0.66rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
              Enquiry / Order Category
            </label>
            <select
              value={queryTopic}
              onChange={(e) => setQueryTopic(e.target.value)}
              className="w-full bg-[#FFFFFF] border border-[#B28B68]/35 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#8E161A]"
            >
              <option>Furniture / Product Enquiry</option>
              <option>Customised Order Placement</option>
              <option>Piyestra / Kingstar Melamine Order</option>
              <option>Innovex Electrical &amp; Home Appliances</option>
              <option>Humhon / SMT / Wipro Power Tools</option>
              <option>Complete Room / Dewadda Package</option>
            </select>
          </div>
          <div>
            <label className="block text-[0.66rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
              Your Message / Order Details *
            </label>
            <textarea
              rows={4}
              required
              value={queryMessage}
              onChange={(e) => setQueryMessage(e.target.value)}
              placeholder="Write the product name, SKU, quantity, or custom dimensions..."
              className="w-full bg-[#FFFFFF] border border-[#B28B68]/35 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#8E161A]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-7 py-3 bg-[#8E161A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] transition-colors cursor-pointer"
            >
              Submit Query / Order <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <Link
              to="/workshop"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#8E161A]/40 text-[#8E161A] text-[0.7rem] uppercase tracking-[0.18em] hover:border-[#8E161A]"
            >
              Need to Upload a Photo? Go to Workshop
            </Link>
          </div>
        </form>
      )}
    </div>
  );
});

export const HomePage: React.FC = () => {
  useDocumentMeta(
    'Dewadda by Ivory Furnitures and Wood Workers — Furniture, Appliances & Power Tools',
    'Dewadda by Ivory Furnitures and Wood Workers in Malpana, Kengalle: all types of furniture, customised workshop orders, Piyestra & Kingstar melamine, Innovex appliances, and Humhon, SMT & Wipro power tools.'
  );

  const { content } = useSiteContent();
  const company = content.siteText.company;
  const contact = content.siteText.contact;
  const signatureProducts = useMemo(() => content.products.slice(0, 4), [content.products]);
  const featuredPackages = useMemo(() => content.packages.slice(0, 3), [content.packages]);

  // Quietly decode below-fold WebP bitmaps one-by-one during idle frames so scrolling never stalls
  useEffect(() => {
    const urls: string[] = [
      ...content.siteText.mainCategories.map((c) => c.image),
      '/images/craft-hands.png',
      '/images/craft-detail.png',
      ...content.siteText.spaces.slice(0, 4).map((s) => s.image),
      ...content.siteText.collections.flatMap((c) => [c.image, c.accentImage]),
      ...signatureProducts.map((p) => p.image),
      content.siteText.customInteriors.image,
      content.siteText.craftsmanship.handsImage,
      content.siteText.craftsmanship.detailImage,
      content.siteText.craftsmanship.grainImage,
      ...featuredPackages.map((p) => p.image),
    ];
    return warmDecodeImages(urls);
  }, [content.siteText, featuredPackages, signatureProducts]);

  return (
    <div id="top">
      {/* 1. Full-screen Hero + Perahera Tusker Procession Frieze */}
      <HeroSection />

      {/* 2. Primary Red Section: Introduction & Partner Brands */}
      <section
        id="introduction"
        className="relative perahera-section perahera-pattern overflow-hidden scroll-mt-20"
      >
        <div
          className="perf-watermark pointer-events-none absolute -right-24 -top-24 w-[420px] opacity-[0.07]"
          aria-hidden="true"
        >
          <KandyanWatermark color="#D4AF37" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-sinhala text-xs text-[#F6E4B8] mb-2">
                සියලුම ආකාරයේ ගෘහ භාණ්ඩ සහ ලී බඩු · විශේෂ ඇණවුම් නිෂ්පාදනය
              </p>
              <p className="label-editorial text-[#D4AF37] mb-2">Introduction</p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F3] leading-[1.1]">
                {company.introductionHeading}
              </h2>
              <p className="text-sm text-[#FAF8F3]/85 leading-relaxed mt-4 max-w-2xl">
                {company.introductionBody}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to="/workshop"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#FAF8F3] text-[#8E161A] text-[0.7rem] uppercase tracking-[0.2em] font-semibold hover:bg-[#D4AF37] hover:text-[#4A090C] transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Custom Workshop Order
                </Link>
                <PaymentBadges light />
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PARTNER_BRANDS.map((item) => (
                <div
                  key={item.group}
                  className="bg-[#6E0F13]/80 border border-[#D4AF37]/40 p-4"
                >
                  <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#D4AF37]">
                    {item.group}
                  </p>
                  <p className="font-serif text-lg text-[#FAF8F3] mt-1">
                    {item.brands}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Traditional Perahera Ralipalam Canopy Edge */}
        <PeraheraRalipalamBorder fillColor="#7A1115" className="bg-[#FAF8F3]" />
      </section>

      {/* 3. Immediate 3-Category Selection (Furniture, Electrical & Appliances, Power Tools) */}
      <CategorySelection />

      {/* 4. Home Sub-Section: Vision & Mission */}
      <section
        id="vision-mission"
        className="bg-[#FFFFFF] py-20 sm:py-24 border-t border-[#D4AF37]/30 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="label-editorial text-[#B91C20] mb-2">
                Our Guiding Purpose
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-[1.1]">
                Vision &amp; <span className="italic text-[#8E161A]">Mission</span>
              </h2>
            </div>
            <SesathaEmblem size={64} color="#8E161A" className="hidden sm:block opacity-75" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FAF8F3] border-t-4 border-t-[#8E161A] border border-[#D4AF37]/40 p-8 sm:p-10 relative">
              <KandyanCornerOrnament
                color="#8E161A"
                flipX
                className="pointer-events-none absolute top-3 right-3 w-12 opacity-25"
              />
              <div className="inline-flex items-center gap-2 text-[#B91C20] mb-4">
                <Compass className="w-5 h-5" strokeWidth={1.5} />
                <span className="label-editorial">Our Vision</span>
              </div>
              <p className="font-serif text-2xl sm:text-[1.75rem] text-[#25211F] leading-snug">
                “{company.vision}”
              </p>
            </div>

            <div className="perahera-section perahera-pattern border border-[#D4AF37]/45 p-8 sm:p-10 relative">
              <KandyanCornerOrnament
                color="#D4AF37"
                flipX
                className="pointer-events-none absolute top-3 right-3 w-12 opacity-50"
              />
              <div className="inline-flex items-center gap-2 text-[#D4AF37] mb-4">
                <Target className="w-5 h-5" strokeWidth={1.5} />
                <span className="label-editorial">Our Mission</span>
              </div>
              <p className="font-serif text-2xl sm:text-[1.75rem] text-[#FAF8F3] leading-snug">
                “{company.mission}”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Home Sub-Section: Managing Partners / Co-Founder Message & History */}
      <section
        id="cofounder-message"
        className="bg-[#F6EFE6] border-t border-[#D4AF37]/30 scroll-mt-24"
      >
        <PeraheraProcessionBorder />

        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 py-20 sm:py-24 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#FFFFFF] border border-[#D4AF37]/40 border-l-4 border-l-[#8E161A] p-8 sm:p-12 shadow-[0_6px_18px_rgba(142,22,26,0.06)]">
            <div className="lg:col-span-4">
              <div className="aspect-[4/3] overflow-hidden img-stage bg-[#F2EADF] border border-[#D4AF37]/35">
                <img
                  src="/images/craft-hands.png"
                  alt="Ivory Furnitures and Wood Workers leadership and craftsmanship"
                  width={390}
                  height={520}
                  loading={DEVICE_PROFILE.imageLoading}
                  decoding="async"
                  fetchPriority="low"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#B91C20]">
                <Quote className="w-4 h-4" />
                <span className="label-editorial">{company.coFounderTitle}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#25211F] leading-tight">
                {company.coFounderSubtitle}
              </h2>
              <p className="text-sm text-[#25211F]/80 leading-relaxed whitespace-pre-line">
                {company.coFounderMessage}
              </p>
              <div className="pt-4 border-t border-[#D4AF37]/30">
                <p className="font-serif text-xl text-[#8E161A]">
                  {company.coFounderAuthor}
                </p>
                <p className="text-xs text-[#75472F]">{company.coFounderRole}</p>
              </div>
            </div>
          </div>

          <div
            id="history"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center scroll-mt-28"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#B91C20]">
                <History className="w-4 h-4" />
                <span className="label-editorial">Our History</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#25211F] leading-tight">
                {company.historyHeading}
              </h2>
              <p className="text-sm text-[#25211F]/80 leading-relaxed whitespace-pre-line">
                {company.historyBody}
              </p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs text-[#8E161A]">
                {contact.regNumbers.map((reg) => (
                  <span
                    key={reg}
                    className="px-3 py-1.5 bg-[#FFFFFF] border border-[#8E161A]/25"
                  >
                    Reg. No: <strong>{reg}</strong>
                  </span>
                ))}
                <span className="px-3 py-1.5 bg-[#8E161A] text-[#FAF8F3]">
                  Property Mark: <strong>{contact.propertyMark}</strong>
                </span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden img-stage bg-[#F2EADF] border border-[#D4AF37]/45">
                <img
                  src="/images/craft-detail.png"
                  alt="Ivory Furnitures woodworking heritage"
                  width={520}
                  height={390}
                  loading={DEVICE_PROFILE.imageLoading}
                  decoding="async"
                  fetchPriority="low"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Shop by Space */}
      <ShopBySpace />

      {/* 7. Featured Collections */}
      <FeaturedCollections />

      {/* 8. Curated Highlights from the Catalogue */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 border-t border-[#D4AF37]/30">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="label-editorial text-[#B91C20] mb-2">Showroom Selections</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#25211F]">
                Featured Furniture &amp; Home Essentials
              </h2>
            </div>
            <Link
              to="/furniture"
              className="link-editorial text-[0.72rem] uppercase tracking-[0.22em] text-[#8E161A] hover:text-[#B91C20]"
            >
              Browse Furniture Items <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {signatureProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Custom Workshop & Interiors Showcase */}
      <CustomInteriorsShowcase />

      {/* 10. Signature Craftsmanship & Perahera Heritage Primary Red Section */}
      <KandyanCraftsmanshipSection />

      {/* 11. Primary Red Section: Complete Room Packages Preview */}
      <section className="relative perahera-section perahera-pattern overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 py-20 sm:py-26">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <p className="label-editorial text-[#D4AF37] mb-3">
                Complete Room &amp; Home Packages
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F3] leading-[1.1]">
                Furnish Every Room in{' '}
                <span className="italic text-[#F6E4B8]">Unified Harmony</span>
              </h2>
            </div>
            <Link
              to="/packages"
              className="link-editorial text-[0.72rem] uppercase tracking-[0.22em] text-[#D4AF37] hover:text-[#FAF8F3]"
            >
              Explore All Packages <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <Link
                key={pkg.id}
                to="/packages"
                className="group bg-[#FAF8F3] text-[#25211F] border border-[#D4AF37]/45 overflow-hidden flex flex-col hover:border-[#D4AF37] transition-colors duration-200"
              >
                <div className="aspect-[16/10] overflow-hidden img-stage bg-[#F2EADF]">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    width={520}
                    height={325}
                    loading={DEVICE_PROFILE.imageLoading}
                    decoding="async"
                    fetchPriority="low"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#75472F]">
                      {pkg.category}
                    </p>
                    <h3 className="font-serif text-2xl text-[#25211F] mt-1.5 group-hover:text-[#8E161A] transition-colors">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#75472F] mt-2 leading-relaxed">
                      {pkg.tagline}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#D4AF37]/30 flex items-center justify-between text-xs">
                    <span className="text-[#8E161A] font-semibold">{pkg.priceLabel}</span>
                    <span className="text-[0.66rem] uppercase tracking-[0.2em] text-[#B91C20] inline-flex items-center gap-1">
                      Details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <PeraheraRalipalamBorder fillColor="#7A1115" className="bg-[#FFFFFF]" />
      </section>

      {/* 12. Power Tools Division Showcase (Humhon, SMT & Wipro) */}
      <PowerToolsShowcase />

      {/* 13. Home Sub-Section: Careers */}
      <section
        id="careers"
        className="bg-[#FAF8F3] py-20 border-t border-[#D4AF37]/30 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#B91C20] mb-2">
                <Briefcase className="w-4 h-4" />
                <span className="label-editorial">Careers</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#25211F]">
                {company.careersHeading}
              </h2>
              <p className="text-sm text-[#75472F] mt-3 leading-relaxed">
                {company.careersBody}
              </p>
            </div>
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent(
                'Career Application — Ivory Furnitures and Wood Workers'
              )}`}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-[#8E161A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] transition-colors"
            >
              Apply via Email <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {company.careerOpenings.map((job) => (
              <div
                key={job.role}
                className="bg-[#FFFFFF] border border-[#D4AF37]/35 border-t-2 border-t-[#8E161A] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[0.64rem] uppercase tracking-[0.2em] text-[#B91C20]">
                    {job.type}
                  </span>
                  <h3 className="font-serif text-2xl text-[#25211F] mt-1.5">
                    {job.role}
                  </h3>
                  <p className="text-xs text-[#75472F] mt-2">{job.location}</p>
                </div>
                <a
                  href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Ivory Furnitures, I am interested in applying for the ${job.role} position.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-[0.68rem] uppercase tracking-[0.18em] text-[#8E161A] hover:text-[#B91C20]"
                >
                  Enquire on WhatsApp <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Home Sub-Section: Contact Us (Perahera Red Card) & Isolated Queries / Order Placement */}
      <section
        id="contact-us"
        className="bg-[#FFFFFF] py-20 sm:py-24 border-t border-[#D4AF37]/30 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <LiyawelaDivider color="#8E161A" className="mb-14" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 relative perahera-section perahera-pattern border border-[#D4AF37]/50 p-7 sm:p-9 space-y-6 overflow-hidden">
              <KandyanCornerOrnament
                color="#D4AF37"
                flipX
                className="pointer-events-none absolute top-3 right-3 w-14 opacity-45"
              />
              <div>
                <p className="label-editorial text-[#D4AF37] mb-1">Contact Us</p>
                <h2 className="font-serif text-3xl text-[#FAF8F3]">
                  Visit Our Showroom &amp; Workshop
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-[#FAF8F3]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F3]">Showroom</p>
                    <p className="text-[#FAF8F3]/80 mt-0.5">{contact.showroomAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F3]">Workshop</p>
                    <p className="text-[#FAF8F3]/80 mt-0.5">{contact.workshopAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F3]">Telephone</p>
                    <div className="text-[#FAF8F3]/85 mt-0.5 flex flex-wrap gap-x-3 gap-y-1">
                      {contact.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, '')}`}
                          className="hover:text-[#D4AF37]"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F3]">Email</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[#FAF8F3]/85 hover:text-[#D4AF37] mt-0.5 block"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#FAF8F3]">Registration &amp; Mark</p>
                    <p className="text-[#FAF8F3]/80 mt-0.5 text-xs">
                      Reg. Nos: {contact.regNumbers.join(' · ')}
                    </p>
                    <p className="text-[#FAF8F3]/80 text-xs">
                      Property Mark: {contact.propertyMark}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/30 space-y-3">
                <PaymentBadges light compact />
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={contact.googleProfileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FAF8F3] text-[#8E161A] text-[0.68rem] uppercase tracking-[0.18em] font-medium hover:bg-[#D4AF37] hover:text-[#4A090C] transition-colors"
                  >
                    Google Business Profile <ExternalLink className="w-3 h-3" />
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-[0.68rem] uppercase tracking-[0.18em] text-[#D4AF37] hover:text-[#FAF8F3]"
                  >
                    Full Contact Page <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>

            <HomeOrderForm whatsappNumber={contact.whatsappNumber} />
          </div>
        </div>
      </section>
    </div>
  );
};
