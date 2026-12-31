import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import {
  KadallaLogo,
  PeraheraProcessionBorder,
  PeraheraRalipalamBorder,
} from '../kandyan/KandyanArtwork';
import { useSiteContent } from '../../context/SiteContentContext';
import { PaymentBadges } from '../common/PaymentBadges';

export const Footer: React.FC = () => {
  const { content } = useSiteContent();
  const contact = content.siteText.contact;
  const footerText = content.siteText.footer;
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#FAF8F3] text-[#25211F]">
      {/* Authentic Kandy Perahera Tusker & Torch Procession Frieze */}
      <PeraheraProcessionBorder />

      <div className="perahera-section perahera-pattern text-[#FAF8F3]">
        <PeraheraRalipalamBorder fillColor="#6E0F13" />
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 pt-14 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#D4AF37]/25">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <KadallaLogo light />
              <p className="text-xs text-[#FAF8F3]/85 leading-relaxed max-w-sm">
                {footerText.description}
              </p>
              <p className="font-sinhala text-xs text-[#D4AF37]">
                {footerText.sinhalaLine}
              </p>
              <div className="text-[0.68rem] text-[#FAF8F3]/80 space-y-1">
                <p>Reg. Nos: {contact.regNumbers.join(' · ')}</p>
                <p>Property Mark: {contact.propertyMark}</p>
              </div>
              <div className="pt-2">
                <PaymentBadges light compact />
              </div>
            </div>

            {/* Product Divisions */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="label-editorial text-[#B49361]">Products</h3>
              <ul className="space-y-2.5 text-xs text-[#FAF8F3]/80">
                <li>
                  <Link to="/furniture" className="hover:text-[#FAF8F3] transition-colors">
                    Furniture Items
                  </Link>
                </li>
                <li>
                  <Link
                    to="/catalogue?tab=Melamine+Furniture"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Piyestra &amp; Kingstar Melamine
                  </Link>
                </li>
                <li>
                  <Link to="/electrical" className="hover:text-[#FAF8F3] transition-colors">
                    Innovex Electrical &amp; Appliances
                  </Link>
                </li>
                <li>
                  <Link to="/power-tools" className="hover:text-[#FAF8F3] transition-colors">
                    Humhon, SMT &amp; Wipro Tools
                  </Link>
                </li>
                <li>
                  <Link to="/workshop" className="hover:text-[#FAF8F3] transition-colors">
                    Workshop Custom Orders
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company & Quick Links */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="label-editorial text-[#B49361]">Company</h3>
              <ul className="space-y-2.5 text-xs text-[#FAF8F3]/80">
                <li>
                  <Link to="/packages" className="hover:text-[#FAF8F3] transition-colors">
                    Packages
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-[#FAF8F3] transition-colors">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#FAF8F3] transition-colors">
                    Vision, Mission &amp; History
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#FAF8F3] transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <a
                    href={contact.googleProfileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#FAF8F3] transition-colors"
                  >
                    Google Profile <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Showroom, Workshop & Newsletter */}
            <div className="lg:col-span-4 space-y-5">
              <h3 className="label-editorial text-[#B49361]">Showroom &amp; Workshop</h3>
              <div className="text-xs text-[#FAF8F3]/80 space-y-1.5 leading-relaxed">
                <p>
                  <strong className="text-[#FAF8F3]">Showroom:</strong> {contact.showroomAddress}
                </p>
                <p>
                  <strong className="text-[#FAF8F3]">Workshop:</strong> {contact.workshopAddress}
                </p>
                <p>
                  <strong className="text-[#FAF8F3]">Tel:</strong> {contact.phones.join(' · ')}
                </p>
                <p>
                  <strong className="text-[#FAF8F3]">Email:</strong>{' '}
                  <a href={`mailto:${contact.email}`} className="hover:underline">
                    {contact.email}
                  </a>
                </p>
              </div>

              <div className="pt-2">
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#FAF8F3]/70 mb-2.5">
                  Receive New Arrivals &amp; Offers
                </p>
                {subscribed ? (
                  <p className="inline-flex items-center gap-2 text-xs text-[#B49361]">
                    <Check className="w-4 h-4" /> Thank you for subscribing to Dewadda updates.
                  </p>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex border-b border-[#FAF8F3]/35 pb-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      aria-label="Email address for newsletter"
                      className="flex-1 bg-transparent text-xs text-[#FAF8F3] placeholder:text-[#FAF8F3]/45 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="inline-flex items-center gap-1 text-[0.68rem] uppercase tracking-[0.2em] text-[#B49361] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                    >
                      Join <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Google Profile */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.7rem] text-[#FAF8F3]/65">
            <p>
              © {new Date().getFullYear()} Dewadda by Ivory Furnitures and Wood Workers. All rights reserved.
            </p>
            <div className="flex items-center gap-6 uppercase tracking-[0.18em]">
              <a
                href={contact.googleProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#FAF8F3] transition-colors"
              >
                Google Business Profile
              </a>
              <a
                href={`https://wa.me/${contact.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#FAF8F3] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
