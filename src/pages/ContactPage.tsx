import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSiteContent } from '../context/SiteContentContext';
import { LiyawelaDivider } from '../components/kandyan/KandyanArtwork';
import { PaymentBadges } from '../components/common/PaymentBadges';

type EnquiryType = 'general' | 'furniture' | 'electrical' | 'tools';

const ENQUIRY_TABS: { id: EnquiryType; label: string; subtitle: string }[] = [
  {
    id: 'general',
    label: 'General Contact',
    subtitle: 'Showroom visits, consultations & general questions',
  },
  {
    id: 'furniture',
    label: 'Furniture & Custom Orders',
    subtitle: 'Solid wood furniture, Piyestra & Kingstar melamine, bespoke sizing',
  },
  {
    id: 'electrical',
    label: 'Electrical & Appliances',
    subtitle: 'Innovex kitchen appliances, washing machines & home appliances',
  },
  {
    id: 'tools',
    label: 'Power Tools Enquiry',
    subtitle: 'Humhon, SMT & Wipro power tools and workshop orders',
  },
];

export const ContactPage: React.FC = () => {
  useDocumentMeta(
    'Contact Us — Dewadda by Ivory Furnitures and Wood Workers',
    'Visit our Showroom (No: 34, 11th Milepost, Malpana, Kengalle) or Workshop (No: 67, Ahaspokuna Mawatha, Malpana, Kengalle). Call, WhatsApp, or send your custom order.'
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
    if (type === 'electrical' || type === 'interior') setActiveTab('electrical');
    if (type === 'tools') setActiveTab('tools');
  }, [searchParams]);

  const currentTab = ENQUIRY_TABS.find((t) => t.id === activeTab) ?? ENQUIRY_TABS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappSummary = `Hello Dewadda by Ivory Furnitures,\nCategory: ${currentTab.label}\nName: ${name}\nPhone: ${phone}${
    email ? `\nEmail: ${email}` : ''
  }${woodOrScope ? `\nItem / Brand: ${woodOrScope}` : ''}\nMessage: ${message}`;

  return (
    <div className="bg-[#FAF8F3] pt-28 sm:pt-36 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-sinhala text-xs text-[#852E2A] mb-2">
            අප හා සම්බන්ධ වන්න — මල්පන, කෙංගල්ල
          </p>
          <p className="label-editorial text-[#75472F] mb-3">
            Showroom, Workshop &amp; Enquiries
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#25211F] leading-[1.06]">
            Contact{' '}
            <span className="italic text-[#4B211A]">Ivory Furnitures</span>
          </h1>
          <p className="text-sm text-[#75472F] mt-4 leading-relaxed max-w-2xl">
            Visit our showroom or woodworking workshop in Malpana, Kengalle, message us directly on WhatsApp, or send your product inquiry below.
          </p>
        </div>

        <LiyawelaDivider animate={false} className="my-10" />

        {/* Custom Workshop Order & WhatsApp Banner */}
        <div className="mb-14 bg-[#4B211A] text-[#FAF8F3] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="label-editorial text-[#B49361] mb-2">
              Customised Manufacturing &amp; Direct Support
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl">
              Have a Reference Photo for a Customised Order?
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF8F3]/80 mt-2 leading-relaxed">
              Use our Workshop Order page to upload a photo and write your measurements, or message our desk directly on WhatsApp ({contact.whatsappDisplay}).
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/workshop"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#FAF8F3] text-[#25211F] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#B49361] hover:text-[#FAF8F3] transition-colors"
            >
              <Upload className="w-4 h-4" />
              Workshop Photo Order
            </Link>
            <a
              href={`https://wa.me/${contact.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#25D366] text-white text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#1ebe5d] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {contact.whatsappDisplay}
            </a>
          </div>
        </div>

        {/* Main Two-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Tabbed Enquiry Form */}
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
                  className={`px-4 py-2 text-[0.68rem] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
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
                  <strong className="text-[#4B211A]">{name || 'Guest'}</strong> is ready. Send it immediately via WhatsApp or Email for the quickest response from our showroom team.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
                      whatsappSummary
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white text-[0.7rem] uppercase tracking-[0.18em] hover:bg-[#1ebe5d]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <a
                    href={`mailto:${contact.email}?subject=${encodeURIComponent(
                      `${currentTab.label} — ${name}`
                    )}&body=${encodeURIComponent(whatsappSummary)}`}
                    className="px-5 py-2.5 bg-[#4B211A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.18em] hover:bg-[#852E2A]"
                  >
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="px-5 py-2.5 border border-[#4B211A] text-[#4B211A] text-[0.7rem] uppercase tracking-[0.18em] cursor-pointer"
                  >
                    New Message
                  </button>
                </div>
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
                        ? 'Power Tool Brand / Model (Humhon / SMT / Wipro)'
                        : activeTab === 'electrical'
                          ? 'Innovex Appliance / SKU'
                          : 'Preferred Item / Brand / Timber'}
                    </label>
                    <input
                      type="text"
                      value={woodOrScope}
                      onChange={(e) => setWoodOrScope(e.target.value)}
                      placeholder={
                        activeTab === 'tools'
                          ? 'e.g., Humhon Drill, Wipro Circular Saw'
                          : activeTab === 'electrical'
                            ? 'e.g., Innovex Rice Cooker IRC1810, Washing Machine'
                            : 'e.g., Mahogany Bed, Piyestra Wardrobe'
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
                    placeholder="Share the product, quantity, custom dimensions or delivery location..."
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

          {/* Right: Official Showroom, Workshop & Google Business Profile */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F2EADF] border border-[#B28B68]/30 p-7 sm:p-9 space-y-6">
              <div>
                <p className="label-editorial text-[#852E2A] mb-1">
                  Ivory Furnitures and Wood Workers
                </p>
                <h2 className="font-serif text-3xl text-[#25211F]">
                  Showroom &amp; Workshop
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-[#25211F]/85">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Showroom</p>
                    <p className="text-[#75472F] mt-0.5 leading-relaxed">
                      {contact.showroomAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Workshop</p>
                    <p className="text-[#75472F] mt-0.5 leading-relaxed">
                      {contact.workshopAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Telephone</p>
                    <div className="text-[#75472F] mt-0.5 space-y-0.5">
                      {contact.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, '')}`}
                          className="block hover:text-[#4B211A]"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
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
                  <ShieldCheck className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Business Registrations</p>
                    {contact.regNumbers.map((reg) => (
                      <p key={reg} className="text-[#75472F] mt-0.5 text-xs">
                        Reg. No: {reg}
                      </p>
                    ))}
                    <p className="text-[#75472F] mt-0.5 text-xs">
                      Property Mark: {contact.propertyMark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#852E2A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#4B211A]">Opening Hours</p>
                    {contact.hours.map((h) => (
                      <p key={h.days} className="text-[#75472F] mt-0.5 text-xs">
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#B28B68]/30">
                <PaymentBadges compact />
              </div>
            </div>

            {/* Google Business Profile & Map Card */}
            <div className="bg-[#FFFFFF] border border-[#B28B68]/30 overflow-hidden">
              <div className="aspect-[16/9] w-full bg-[#F2EADF]">
                <iframe
                  title="Dewadda by Ivory Furnitures — Malpana, Kengalle Map"
                  src="https://www.google.com/maps?q=Malpana,+Kengalle,+Sri+Lanka&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-lg text-[#25211F]">
                    Malpana, Kengalle Showroom
                  </p>
                  <p className="text-xs text-[#75472F]">
                    View directions, photos &amp; customer reviews on Google
                  </p>
                </div>
                <a
                  href={contact.googleProfileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#4B211A] text-[#FAF8F3] text-[0.68rem] uppercase tracking-[0.18em] hover:bg-[#852E2A] transition-colors"
                >
                  Open Google Profile <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
