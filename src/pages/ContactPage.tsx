import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSiteContent } from '../context/SiteContentContext';
import { LiyawelaDivider } from '../components/kandyan/KandyanArtwork';

type EnquiryType = 'general' | 'furniture' | 'interior' | 'tools';

const ENQUIRY_TABS: { id: EnquiryType; label: string; subtitle: string }[] = [
  {
    id: 'general',
    label: 'General Contact',
    subtitle: 'Showroom visits, consultations & general questions',
  },
  {
    id: 'furniture',
    label: 'Furniture Enquiry',
    subtitle: 'Custom dimensions, wood finishes & room sets',
  },
  {
    id: 'interior',
    label: 'Interior Project',
    subtitle: 'Wall paneling, pantry cabinetry, hotels & villas',
  },
  {
    id: 'tools',
    label: 'Power Tools Enquiry',
    subtitle: 'Workshop tools, bulk carpenter orders & specifications',
  },
];

export const ContactPage: React.FC = () => {
  useDocumentMeta(
    'Contact KADALLA — Showroom Enquiries & Custom Furniture Quotations',
    'Connect with KADALLA for bespoke Sri Lankan furniture quotations, custom interior projects, room packages and woodworking power tools.'
  );

  const { content } = useSiteContent();
  const contact = content.siteText.contact;
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<EnquiryType>('general');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [woodOrScope, setWoodOrScope] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const type = searchParams.get('type');
    if (type === 'furniture' || type === 'custom') setActiveTab('furniture');
    if (type === 'interior') setActiveTab('interior');
    if (type === 'tools') setActiveTab('tools');
  }, [searchParams]);

  const currentTab = ENQUIRY_TABS.find((t) => t.id === activeTab) ?? ENQUIRY_TABS[0];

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
            අප හා සම්බන්ධ වන්න
          </p>
          <p className="label-editorial text-[#75472F] mb-3">
            Showroom & Bespoke Enquiries
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#25211F] leading-[1.06]">
            Begin a Conversation{' '}
            <span className="italic text-[#4B211A]">With Our Atelier</span>
          </h1>
          <p className="text-sm text-[#75472F] mt-4 leading-relaxed max-w-2xl">
            Whether commissioning a single hand-carved mahogany bed, furnishing a boutique villa, or sourcing precision woodworking tools, our team is ready to assist.
          </p>
        </div>

        <LiyawelaDivider animate={false} className="my-10" />

        {/* Prominent Custom Furniture Quotation Banner */}
        <div className="mb-14 bg-[#4B211A] text-[#FAF8F3] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="label-editorial text-[#B49361] mb-2">
              Bespoke Manufacturing
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl">
              Request a Custom Furniture Quotation
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF8F3]/80 mt-2 leading-relaxed">
              Have specific room measurements, an architect’s sketch, or a preferred Sri Lankan timber? Select the Furniture or Interior Project tab below, or message our showroom desk directly on WhatsApp.
            </p>
          </div>
          <a
            href={`https://wa.me/${contact.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#FAF8F3] text-[#25211F] text-[0.7rem] uppercase tracking-[0.22em] hover:bg-[#B49361] hover:text-[#FAF8F3] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Showroom (Placeholder)
          </a>
        </div>

        {/* Main Two-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Tabbed Enquiry Forms */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#B28B68]/25 p-6 sm:p-10">
            <div className="flex flex-wrap gap-2 pb-6 border-b border-[#B28B68]/20">
              {ENQUIRY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSubmitted(false);
                  }}
                  className={`px-4 py-2 text-[0.68rem] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-[#4B211A] bg-[#4B211A] text-[#FAF8F3]'
                      : 'border-[#B28B68]/30 bg-[#FAF8F3] text-[#25211F]/80 hover:border-[#4B211A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-6 mb-7">
              <h2 className="font-serif text-3xl text-[#25211F]">
                {currentTab.label}
              </h2>
              <p className="text-xs text-[#75472F] mt-1">{currentTab.subtitle}</p>
            </div>

            {submitted ? (
              <div className="bg-[#FAF8F3] border border-[#B49361] p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#4B211A] text-[#FAF8F3] flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-3xl text-[#25211F]">
                  Thank You for Reaching Out
                </h3>
                <p className="text-sm text-[#75472F] max-w-md mx-auto leading-relaxed">
                  Your {currentTab.label.toLowerCase()} from{' '}
                  <strong className="text-[#4B211A]">{name || 'Guest'}</strong> has been logged (frontend demonstration). Connect this form to your email or CRM when launching live.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-6 py-2.5 border border-[#4B211A] text-[#4B211A] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#4B211A] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-[#FAF8F3] border border-[#B28B68]/30 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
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
                      className="w-full bg-[#FAF8F3] border border-[#B28B68]/30 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-[#FAF8F3] border border-[#B28B68]/30 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                    />
                  </div>
                  <div>
                    <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                      {activeTab === 'tools'
                        ? 'Tool Category / Model'
                        : activeTab === 'interior'
                          ? 'Project Type (Home / Villa / Hotel)'
                          : 'Preferred Timber / Subject'}
                    </label>
                    <input
                      type="text"
                      value={woodOrScope}
                      onChange={(e) => setWoodOrScope(e.target.value)}
                      placeholder={
                        activeTab === 'tools'
                          ? 'e.g., Cordless Drill, Circular Saw'
                          : activeTab === 'interior'
                            ? 'e.g., Pantry, Wall Paneling, Villa'
                            : 'e.g., Mahogany Bedroom Set'
                      }
                      className="w-full bg-[#FAF8F3] border border-[#B28B68]/30 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] mb-2">
                    Project Details / Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your space, dimensions, desired finish, or equipment needs..."
                    className="w-full bg-[#FAF8F3] border border-[#B28B68]/30 px-4 py-3 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#4B211A] text-[#FAF8F3] text-[0.72rem] uppercase tracking-[0.22em] hover:bg-[#852E2A] transition-colors cursor-pointer"
                >
                  Send Enquiry <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Right: Replaceable Showroom Info & Stylized Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F2EADF] border border-[#B28B68]/30 p-7 sm:p-9 space-y-6">
              <div>
                <p className="label-editorial text-[#852E2A] mb-1">
                  Showroom Details (Replaceable Placeholders)
                </p>
                <h2 className="font-serif text-3xl text-[#25211F]">
                  Visit KADALLA
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-[#25211F]/85">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Showroom Location</p>
                    <p className="text-[#75472F] mt-0.5 leading-relaxed">
                      {contact.showroomAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Telephone</p>
                    <a
                      href={contact.phoneHref}
                      className="text-[#75472F] hover:text-[#4B211A] mt-0.5 block"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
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

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Business Hours</p>
                    {contact.hours.map((h) => (
                      <p key={h.days} className="text-[#75472F] mt-0.5">
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="relative aspect-[16/10] bg-[#FFFFFF] border border-[#B28B68]/30 overflow-hidden flex flex-col items-center justify-center text-center p-6 paper-grain">
              <div className="w-12 h-12 rounded-full bg-[#4B211A] text-[#FAF8F3] flex items-center justify-center mb-3 shadow-md">
                <MapPin className="w-5 h-5" />
              </div>
              <p className="font-serif text-2xl text-[#25211F]">
                Google Maps Embed Placeholder
              </p>
              <p className="text-xs text-[#75472F] max-w-xs mt-1.5 leading-relaxed">
                Replace this frame with your official KADALLA showroom Google Maps iframe once location coordinates are finalized.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
