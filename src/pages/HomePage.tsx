import React, { useState } from 'react';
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
import { PaymentBadges } from '../components/common/PaymentBadges';

const PARTNER_BRANDS = [
  { group: 'Furniture & Custom Woodwork', brands: 'Ivory Furnitures & Wood Workers' },
  { group: 'Melamine Products', brands: 'Piyestra · Kingstar' },
  { group: 'Electrical & Home Appliances', brands: 'Innovex' },
  { group: 'Power Tools', brands: 'Humhon · SMT · Wipro' },
];

export const HomePage: React.FC = () => {
  useDocumentMeta(
    'Dewadda by Ivory Furnitures and Wood Workers — Furniture, Appliances & Power Tools',
    'Dewadda by Ivory Furnitures and Wood Workers in Malpana, Kengalle: all types of furniture, customised workshop orders, Piyestra & Kingstar melamine, Innovex appliances, and Humhon, SMT & Wipro power tools.'
  );

  const { content } = useSiteContent();
  const company = content.siteText.company;
  const contact = content.siteText.contact;
  const signatureProducts = content.products.slice(0, 4);
  const featuredPackages = content.packages.slice(0, 3);

  // Quick Home Query / Order Placement Form state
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
    <div id="top">
      {/* 1. Full-screen Cinematic Hero */}
      <HeroSection />

      {/* 2. Home Sub-Section: Introduction & Brands Strip */}
      <section
        id="introduction"
        className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#B28B68]/20 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-sinhala text-xs text-[#852E2A] mb-2">
                සියලුම ආකාරයේ ගෘහ භාණ්ඩ සහ ලී බඩු · විශේෂ ඇණවුම් නිෂ්පාදනය
              </p>
              <p className="label-editorial text-[#75472F] mb-2">Introduction</p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-[1.1]">
                {company.introductionHeading}
              </h2>
              <p className="text-sm text-[#25211F]/80 leading-relaxed mt-4 max-w-2xl">
                {company.introductionBody}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to="/workshop"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#4B211A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#852E2A] transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Custom Workshop Order
                </Link>
                <PaymentBadges />
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PARTNER_BRANDS.map((item) => (
                <div
                  key={item.group}
                  className="bg-[#FAF8F3] border border-[#B28B68]/25 p-4"
                >
                  <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#852E2A]">
                    {item.group}
                  </p>
                  <p className="font-serif text-lg text-[#25211F] mt-1">
                    {item.brands}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Immediate 3-Category Selection (Furniture, Electrical & Appliances, Power Tools) */}
      <CategorySelection />

      {/* 4. Home Sub-Section: Vision & Mission */}
      <section
        id="vision-mission"
        className="bg-[#FFFFFF] py-20 sm:py-24 border-t border-[#B28B68]/20 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <p className="label-editorial text-[#852E2A] mb-2">
              Our Guiding Purpose
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-[1.1]">
              Vision &amp; <span className="italic text-[#4B211A]">Mission</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FAF8F3] border border-[#B28B68]/30 p-8 sm:p-10 relative">
              <div className="inline-flex items-center gap-2 text-[#852E2A] mb-4">
                <Compass className="w-5 h-5" strokeWidth={1.5} />
                <span className="label-editorial">Our Vision</span>
              </div>
              <p className="font-serif text-2xl sm:text-[1.75rem] text-[#25211F] leading-snug">
                “{company.vision}”
              </p>
            </div>

            <div className="bg-[#4B211A] text-[#FAF8F3] p-8 sm:p-10 relative">
              <div className="inline-flex items-center gap-2 text-[#B49361] mb-4">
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
        className="bg-[#F2EADF]/65 py-20 sm:py-24 border-t border-[#B28B68]/20 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 space-y-16">
          {/* Managing Partners / Co-Founder Message */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#FFFFFF] border border-[#B28B68]/25 p-8 sm:p-12">
            <div className="lg:col-span-4">
              <div className="aspect-[4/3] overflow-hidden bg-[#F2EADF] border border-[#B28B68]/20">
                <img
                  src="/images/craft-hands.jpg"
                  alt="Ivory Furnitures and Wood Workers leadership and craftsmanship"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#852E2A]">
                <Quote className="w-4 h-4" />
                <span className="label-editorial">{company.coFounderTitle}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#25211F] leading-tight">
                {company.coFounderSubtitle}
              </h2>
              <p className="text-sm text-[#25211F]/80 leading-relaxed whitespace-pre-line">
                {company.coFounderMessage}
              </p>
              <div className="pt-4 border-t border-[#B28B68]/20">
                <p className="font-serif text-xl text-[#4B211A]">
                  {company.coFounderAuthor}
                </p>
                <p className="text-xs text-[#75472F]">{company.coFounderRole}</p>
              </div>
            </div>
          </div>

          {/* Company History */}
          <div
            id="history"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center scroll-mt-28"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#852E2A]">
                <History className="w-4 h-4" />
                <span className="label-editorial">Our History</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#25211F] leading-tight">
                {company.historyHeading}
              </h2>
              <p className="text-sm text-[#25211F]/80 leading-relaxed whitespace-pre-line">
                {company.historyBody}
              </p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs text-[#4B211A]">
                {contact.regNumbers.map((reg) => (
                  <span
                    key={reg}
                    className="px-3 py-1.5 bg-[#FFFFFF] border border-[#B28B68]/30"
                  >
                    Reg. No: <strong>{reg}</strong>
                  </span>
                ))}
                <span className="px-3 py-1.5 bg-[#FFFFFF] border border-[#B28B68]/30">
                  Property Mark: <strong>{contact.propertyMark}</strong>
                </span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden bg-[#F2EADF] border border-[#B28B68]/25">
                <img
                  src="/images/craft-detail.jpg"
                  alt="Ivory Furnitures woodworking heritage"
                  loading="lazy"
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
      <section className="bg-[#FFFFFF] py-20 sm:py-24 border-t border-[#B28B68]/20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="label-editorial text-[#852E2A] mb-2">Showroom Selections</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#25211F]">
                Featured Furniture &amp; Home Essentials
              </h2>
            </div>
            <Link
              to="/furniture"
              className="link-editorial text-[0.72rem] uppercase tracking-[0.22em] text-[#4B211A] hover:text-[#852E2A]"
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

      {/* 10. Signature Craftsmanship Heritage Section */}
      <KandyanCraftsmanshipSection />

      {/* 11. Complete Room Packages Preview */}
      <section className="bg-[#F2EADF]/65 py-20 sm:py-28 border-t border-[#B28B68]/20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <p className="label-editorial text-[#852E2A] mb-3">
                Complete Room &amp; Home Packages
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
              Explore All Packages <ArrowRight className="w-3.5 h-3.5" />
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

      {/* 12. Power Tools Division Showcase (Humhon, SMT & Wipro) */}
      <PowerToolsShowcase />

      {/* 13. Home Sub-Section: Careers */}
      <section
        id="careers"
        className="bg-[#FAF8F3] py-20 border-t border-[#B28B68]/20 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#852E2A] mb-2">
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
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 border border-[#4B211A] text-[#4B211A] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#4B211A] hover:text-[#FAF8F3] transition-colors"
            >
              Apply via Email <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {company.careerOpenings.map((job) => (
              <div
                key={job.role}
                className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[0.64rem] uppercase tracking-[0.2em] text-[#852E2A]">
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
                  className="mt-5 inline-flex items-center gap-1.5 text-[0.68rem] uppercase tracking-[0.18em] text-[#4B211A] hover:text-[#852E2A]"
                >
                  Enquire on WhatsApp <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Home Sub-Section: Contact Us & Queries / Order Placement */}
      <section
        id="contact-us"
        className="bg-[#FFFFFF] py-20 sm:py-24 border-t border-[#B28B68]/20 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <LiyawelaDivider className="mb-14" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Us Details */}
            <div className="lg:col-span-5 bg-[#F2EADF] border border-[#B28B68]/30 p-7 sm:p-9 space-y-6">
              <div>
                <p className="label-editorial text-[#852E2A] mb-1">Contact Us</p>
                <h2 className="font-serif text-3xl text-[#25211F]">
                  Visit Our Showroom &amp; Workshop
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-[#25211F]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Showroom</p>
                    <p className="text-[#75472F] mt-0.5">{contact.showroomAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Workshop</p>
                    <p className="text-[#75472F] mt-0.5">{contact.workshopAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Telephone</p>
                    <div className="text-[#75472F] mt-0.5 flex flex-wrap gap-x-3 gap-y-1">
                      {contact.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, '')}`}
                          className="hover:text-[#4B211A]"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Email</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[#75472F] hover:text-[#4B211A] mt-0.5 block"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Registration &amp; Mark</p>
                    <p className="text-[#75472F] mt-0.5 text-xs">
                      Reg. Nos: {contact.regNumbers.join(' · ')}
                    </p>
                    <p className="text-[#75472F] text-xs">
                      Property Mark: {contact.propertyMark}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#B28B68]/30 space-y-3">
                <PaymentBadges compact />
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={contact.googleProfileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FFFFFF] border border-[#B28B68]/40 text-[0.68rem] uppercase tracking-[0.18em] text-[#4B211A] hover:border-[#4B211A] transition-colors"
                  >
                    Google Business Profile <ExternalLink className="w-3 h-3" />
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-[0.68rem] uppercase tracking-[0.18em] text-[#852E2A] hover:text-[#4B211A]"
                  >
                    Full Contact Page <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Queries / Order Placement Box */}
            <div
              id="order-placement"
              className="lg:col-span-7 bg-[#FAF8F3] border border-[#B28B68]/25 p-7 sm:p-10 scroll-mt-28"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <p className="label-editorial text-[#852E2A] mb-1">
                    Queries &amp; Order Placement
                  </p>
                  <h2 className="font-serif text-3xl text-[#25211F]">
                    Send a Query or Place an Order
                  </h2>
                </div>
                <Link
                  to="/workshop"
                  className="shrink-0 inline-flex items-center gap-1.5 text-[0.68rem] uppercase tracking-[0.18em] text-[#4B211A] hover:text-[#852E2A]"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload Photo Order
                </Link>
              </div>

              {querySubmitted ? (
                <div className="bg-[#FFFFFF] border border-[#B49361] p-7 text-center space-y-4">
                  <div className="w-11 h-11 rounded-full bg-[#4B211A] text-[#FAF8F3] flex items-center justify-center mx-auto">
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
                      href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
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
                      className="px-5 py-3 border border-[#4B211A] text-[#4B211A] text-[0.7rem] uppercase tracking-[0.18em] cursor-pointer"
                    >
                      New Query
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickOrderSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[0.66rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={queryName}
                        onChange={(e) => setQueryName(e.target.value)}
                        placeholder="Full name"
                        className="w-full bg-[#FFFFFF] border border-[#B28B68]/35 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#4B211A]"
                      />
                    </div>
                    <div>
                      <label className="block text-[0.66rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1.5">
                        Telephone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={queryPhone}
                        onChange={(e) => setQueryPhone(e.target.value)}
                        placeholder="+94 7X XXX XXXX"
                        className="w-full bg-[#FFFFFF] border border-[#B28B68]/35 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#4B211A]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[0.66rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1.5">
                      Enquiry / Order Category
                    </label>
                    <select
                      value={queryTopic}
                      onChange={(e) => setQueryTopic(e.target.value)}
                      className="w-full bg-[#FFFFFF] border border-[#B28B68]/35 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#4B211A]"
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
                    <label className="block text-[0.66rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1.5">
                      Your Message / Order Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={queryMessage}
                      onChange={(e) => setQueryMessage(e.target.value)}
                      placeholder="Write the product name, SKU, quantity, or custom dimensions..."
                      className="w-full bg-[#FFFFFF] border border-[#B28B68]/35 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#4B211A]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-7 py-3 bg-[#4B211A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#852E2A] transition-colors cursor-pointer"
                    >
                      Submit Query / Order <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      to="/workshop"
                      className="inline-flex items-center gap-2 px-5 py-3 border border-[#4B211A]/35 text-[#4B211A] text-[0.7rem] uppercase tracking-[0.18em] hover:border-[#4B211A]"
                    >
                      Need to Upload a Photo? Go to Workshop
                    </Link>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
