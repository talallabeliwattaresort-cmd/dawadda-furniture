import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { type RoomPackage } from '../data/kadallaData';
import { useSiteContent } from '../context/SiteContentContext';
import { LiyawelaDivider } from '../components/kandyan/KandyanArtwork';

const PACKAGE_CATEGORIES = [
  'All Packages',
  'Complete Bedroom Packages',
  'Complete Living Room Packages',
  'Complete Dining Room Packages',
  'Newly Married Couple Packages',
  'Complete House Furniture Packages',
  'Luxury Villa & Hotel Packages',
  'Custom Interior Packages',
] as const;

const ROOM_OPTIONS = [
  'Master Bedroom',
  'Guest Bedrooms',
  'Living Room',
  'Dining Room',
  'Home Office',
  'Pantry & Custom Cabinetry',
  'Verandah / Outdoor',
  'Boutique Villa / Hotel',
];

export const PackagesPage: React.FC = () => {
  useDocumentMeta(
    'Packages — Dewadda by Ivory Furnitures and Wood Workers',
    'Furnish your bedroom, living room, dining hall, or complete new home with Dewadda furniture & appliance packages by Ivory Furnitures and Wood Workers.'
  );

  const { content } = useSiteContent();
  const roomPackages = content.packages;
  const [selectedCategory, setSelectedCategory] = useState<string>('All Packages');
  const [expandedId, setExpandedId] = useState<string | null>(roomPackages[0]?.id ?? null);

  // Enquiry Form State
  const [selectedPackageName, setSelectedPackageName] = useState(
    roomPackages[0]?.name ?? 'The Heritage Bedroom'
  );
  const [selectedRooms, setSelectedRooms] = useState<string[]>(['Master Bedroom']);
  const [woodType, setWoodType] = useState('Seasoned Sri Lankan Mahogany');
  const [budget, setBudget] = useState('Rs. 500,000 – Rs. 1,200,000');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const visiblePackages =
    selectedCategory === 'All Packages'
      ? roomPackages
      : roomPackages.filter((p) => p.category === selectedCategory);

  const toggleRoom = (room: string) => {
    setSelectedRooms((prev) =>
      prev.includes(room) ? prev.filter((r) => r !== room) : [...prev, room]
    );
  };

  const handleRequestPackageQuote = (pkg: RoomPackage) => {
    setSelectedPackageName(pkg.name);
    setSubmitted(false);
    document.getElementById('package-enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF8F3] pt-28 sm:pt-36 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-sinhala text-xs text-[#852E2A] mb-2">
            සම්පූර්ණ නිවහන් සහ කාමර පැකේජ
          </p>
          <p className="label-editorial text-[#75472F] mb-3">
            Complete Room & Architectural Packages
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#25211F] leading-[1.06]">
            Coordinated Living,{' '}
            <span className="italic text-[#4B211A]">Crafted as One Story</span>
          </h1>
          <p className="text-sm text-[#75472F] mt-4 leading-relaxed max-w-2xl">
            Whether furnishing a newlywed home, a serene master bedroom, or a boutique Sri Lankan villa, our packages ensure matched timber grain, cohesive finishes and effortless installation.
          </p>
        </div>

        <LiyawelaDivider animate={false} className="my-10" />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-14">
          {PACKAGE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-[0.68rem] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'border-[#4B211A] bg-[#4B211A] text-[#FAF8F3]'
                  : 'border-[#B28B68]/30 bg-[#FFFFFF] text-[#25211F]/80 hover:border-[#4B211A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cinematic Package Showcases */}
        <div id="custom-interiors" className="space-y-14">
          {visiblePackages.map((pkg, idx) => {
            const isExpanded = expandedId === pkg.id;
            const reversed = idx % 2 === 1;

            return (
              <article
                key={pkg.id}
                className="bg-[#FFFFFF] border border-[#B28B68]/25 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-6 aspect-[16/11] lg:aspect-auto overflow-hidden bg-[#F2EADF] ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className={`lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between ${
                    reversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <p className="label-editorial text-[#852E2A] mb-2">{pkg.category}</p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#25211F] leading-tight">
                      {pkg.name}
                    </h2>
                    <p className="font-serif italic text-lg text-[#75472F] mt-1">
                      {pkg.tagline}
                    </p>
                    <p className="text-sm text-[#25211F]/80 leading-relaxed mt-4">
                      {pkg.description}
                    </p>

                    {/* Expandable Package Inclusions */}
                    <div className="mt-6 border-t border-b border-[#B28B68]/25 py-4">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : pkg.id)}
                        className="w-full flex items-center justify-between text-left cursor-pointer"
                      >
                        <span className="text-[0.7rem] uppercase tracking-[0.22em] text-[#4B211A] font-medium">
                          Package Inclusions ({pkg.includes.length} Elements)
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#75472F] transition-transform duration-300 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35 }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-4 space-y-2 text-xs text-[#25211F]/85">
                              {pkg.includes.map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                  <Check className="w-3.5 h-3.5 text-[#852E2A] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-4 pt-3 border-t border-[#F2EADF] flex flex-wrap gap-x-6 gap-y-1 text-[0.7rem] text-[#75472F]">
                              <span>
                                <strong>Timber:</strong> {pkg.recommendedTimber.join(', ')}
                              </span>
                              <span>
                                <strong>Schedule:</strong> {pkg.leadTime}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#75472F]">
                        Investment Guide
                      </p>
                      <p className="font-serif text-2xl text-[#4B211A] mt-0.5">
                        {pkg.priceLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRequestPackageQuote(pkg)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#4B211A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.22em] hover:bg-[#852E2A] transition-colors cursor-pointer"
                    >
                      Request a Custom Quote
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Package Enquiry Form */}
        <section
          id="package-enquiry-form"
          className="mt-24 bg-[#F2EADF] border border-[#B28B68]/30 p-8 sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="label-editorial text-[#852E2A] mb-3">
                Tailored Package Consultation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#25211F] leading-tight">
                Request Your Custom{' '}
                <span className="italic text-[#4B211A]">Room or Home Quote</span>
              </h2>
              <p className="text-sm text-[#25211F]/80 mt-4 leading-relaxed">
                Select the rooms you wish to furnish, preferred Sri Lankan hardwood and approximate budget. Our interior consultants will prepare a detailed itemized proposal.
              </p>
              <div className="mt-8 p-5 bg-[#FAF8F3] border border-[#B28B68]/25 text-xs text-[#75472F] space-y-2">
                <p className="uppercase tracking-[0.2em] text-[#4B211A] font-medium">
                  Architects & Hospitality Partners
                </p>
                <p className="leading-relaxed">
                  Working on a multi-room villa or hotel? Mention your architectural drawings and target handover date for volume manufacturing schedules.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="bg-[#FAF8F3] p-8 sm:p-10 border border-[#B49361] text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#4B211A] text-[#FAF8F3] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#25211F]">
                    Package Enquiry Received
                  </h3>
                  <p className="text-sm text-[#75472F] max-w-md mx-auto leading-relaxed">
                    Thank you, {name || 'valued guest'}. Your custom quotation request for{' '}
                    <strong className="text-[#4B211A]">{selectedPackageName}</strong> in{' '}
                    <strong className="text-[#4B211A]">{woodType}</strong> has been prepared (frontend demonstration).
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 border border-[#4B211A] text-[#4B211A] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#4B211A] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                      />
                    </div>
                    <div>
                      <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                        Telephone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+94 7X XXX XXXX"
                        className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                        Package of Interest
                      </label>
                      <select
                        value={selectedPackageName}
                        onChange={(e) => setSelectedPackageName(e.target.value)}
                        className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                      >
                        {roomPackages.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                        Preferred Wood Type
                      </label>
                      <select
                        value={woodType}
                        onChange={(e) => setWoodType(e.target.value)}
                        className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                      >
                        <option>Seasoned Sri Lankan Mahogany</option>
                        <option>Plantation Grade-A Teak</option>
                        <option>Burma-Tone Teak</option>
                        <option>Nadun / Custom Hardwood Pairing</option>
                        <option>Open to Consultant Recommendation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                      Rooms to Furnish
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ROOM_OPTIONS.map((room) => {
                        const checked = selectedRooms.includes(room);
                        return (
                          <button
                            key={room}
                            type="button"
                            onClick={() => toggleRoom(room)}
                            className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                              checked
                                ? 'border-[#4B211A] bg-[#4B211A] text-[#FAF8F3]'
                                : 'border-[#B28B68]/35 bg-[#FAF8F3] text-[#25211F] hover:border-[#4B211A]'
                            }`}
                          >
                            {room}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                      Approximate Budget (LKR)
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                    >
                      <option>Rs. 350,000 – Rs. 600,000</option>
                      <option>Rs. 500,000 – Rs. 1,200,000</option>
                      <option>Rs. 1,200,000 – Rs. 2,500,000</option>
                      <option>Rs. 2,500,000+ (Complete Home / Villa)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                      Additional Requirements
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share room dimensions, upholstery shades, delivery location or desired completion timeline..."
                      className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#4B211A] text-[#FAF8F3] text-[0.72rem] uppercase tracking-[0.22em] hover:bg-[#852E2A] transition-colors cursor-pointer"
                  >
                    Submit Package Enquiry
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
