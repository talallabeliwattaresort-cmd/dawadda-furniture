import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { KadallaLogo, PalapethiBorder } from '../kandyan/KandyanArtwork';
import { useSiteContent } from '../../context/SiteContentContext';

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
      {/* Authentic Kandyan Palapethi Lotus Border */}
      <PalapethiBorder color="#B49361" />

      {/* Main Ivory & Deep Mahogany Architectural Footer */}
      <div className="bg-[#4B211A] text-[#FAF8F3]">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#FAF8F3]/15">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <KadallaLogo light />
              <p className="text-xs text-[#FAF8F3]/75 leading-relaxed max-w-sm">
                {footerText.description}
              </p>
              <p className="font-sinhala text-xs text-[#B49361]">
                {footerText.sinhalaLine}
              </p>
              <p className="text-[0.68rem] uppercase tracking-[0.24em] text-[#B49361]">
                {footerText.heritagePhrase}
              </p>
            </div>

            {/* Catalogue Links */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="label-editorial text-[#B49361]">Catalogue</h3>
              <ul className="space-y-2.5 text-xs text-[#FAF8F3]/80">
                <li>
                  <Link to="/catalogue?tab=Furniture" className="hover:text-[#FAF8F3] transition-colors">
                    Luxury Furniture
                  </Link>
                </li>
                <li>
                  <Link to="/catalogue?tab=Living+Room+Sets" className="hover:text-[#FAF8F3] transition-colors">
                    Living Room Sets
                  </Link>
                </li>
                <li>
                  <Link to="/catalogue?tab=Bedroom+Sets" className="hover:text-[#FAF8F3] transition-colors">
                    Bedroom Sets
                  </Link>
                </li>
                <li>
                  <Link to="/catalogue?tab=Dining+Sets" className="hover:text-[#FAF8F3] transition-colors">
                    Dining Sets
                  </Link>
                </li>
                <li>
                  <Link to="/catalogue?tab=Mattresses" className="hover:text-[#FAF8F3] transition-colors">
                    Mattresses & Sleep
                  </Link>
                </li>
                <li>
                  <Link to="/catalogue?tab=Power+Tools" className="hover:text-[#FAF8F3] transition-colors">
                    Power Tools
                  </Link>
                </li>
              </ul>
            </div>

            {/* Packages & Studio */}
            <div className="lg:col-span-2 space-y-3.5">
              <h3 className="label-editorial text-[#B49361]">Packages & House</h3>
              <ul className="space-y-2.5 text-xs text-[#FAF8F3]/80">
                <li>
                  <Link to="/packages" className="hover:text-[#FAF8F3] transition-colors">
                    Complete Room Packages
                  </Link>
                </li>
                <li>
                  <Link to="/packages#custom-interiors" className="hover:text-[#FAF8F3] transition-colors">
                    Custom Interiors
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-[#FAF8F3] transition-colors">
                    Project Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#FAF8F3] transition-colors">
                    Our Story & Craft
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#FAF8F3] transition-colors">
                    Custom Quotations
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div className="lg:col-span-4 space-y-5">
              <h3 className="label-editorial text-[#B49361]">Showroom & Journal</h3>
              <div className="text-xs text-[#FAF8F3]/75 space-y-1.5 leading-relaxed">
                <p>{contact.showroomAddress}</p>
                <p>Tel: {contact.phoneDisplay}</p>
                <p>Email: {contact.email}</p>
              </div>

              <div className="pt-2">
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#FAF8F3]/70 mb-2.5">
                  Receive Seasonal Collections
                </p>
                {subscribed ? (
                  <p className="inline-flex items-center gap-2 text-xs text-[#B49361]">
                    <Check className="w-4 h-4" /> Thank you for joining the KADALLA journal.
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

          {/* Bottom Copyright & Social */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.7rem] text-[#FAF8F3]/60">
            <p>© {new Date().getFullYear()} KADALLA. All rights reserved. Demo pricing & placeholder contact details.</p>
            <div className="flex items-center gap-6 uppercase tracking-[0.2em]">
              <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#FAF8F3] transition-colors">
                Instagram
              </a>
              <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#FAF8F3] transition-colors">
                Pinterest
              </a>
              <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#FAF8F3] transition-colors">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
