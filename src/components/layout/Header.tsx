import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { KadallaLogo, KandyanWatermark, LiyawelaDivider } from '../kandyan/KandyanArtwork';
import { useStoreActions, useStoreData } from '../../context/StoreContext';

const HOME_SUB_LINKS = [
  { label: 'Introduction', hash: '#introduction' },
  { label: 'Vision & Mission', hash: '#vision-mission' },
  { label: 'Co-Founder Message', hash: '#cofounder-message' },
  { label: 'Our History', hash: '#history' },
  { label: 'Careers', hash: '#careers' },
  { label: 'Contact Us', hash: '#contact-us' },
  { label: 'Queries / Order Placement', hash: '#order-placement' },
];

const NAV_LINKS = [
  { label: 'Home', to: '/', hasDropdown: true },
  { label: 'Furniture Items', to: '/furniture' },
  { label: 'Electrical & Appliances', to: '/electrical' },
  { label: 'Power Tools', to: '/power-tools' },
  { label: 'Workshop', to: '/workshop' },
  { label: 'Packages', to: '/packages' },
  { label: 'Gallery', to: '/gallery' },
];

export const Header: React.FC = React.memo(() => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const { cartCount, wishlist } = useStoreData();
  const { setCartOpen, setWishlistOpen, setSearchOpen } = useStoreActions();

  // Zero-per-frame scroll detection: fires only when crossing the 48px threshold
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') {
      const handleScroll = () => setScrolled(window.scrollY > 48);
      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleHomeSectionJump = (hash: string) => {
    setHomeDropdownOpen(false);
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
    } else {
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isTransparent = isHome && !scrolled && !mobileMenuOpen;

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-12 w-px"
      />
      <header
        className={`fixed top-0 left-0 right-0 z-50 gpu-layer transition-colors duration-200 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#181412]/60 via-[#181412]/20 to-transparent py-4'
            : 'bg-[#8E161A] py-3 shadow-[0_4px_16px_rgba(90,12,16,0.24)] border-b border-[#D4AF37]/45'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="Dewadda by Ivory Furnitures Home"
            onClick={() => setHomeDropdownOpen(false)}
            className="shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] rounded"
          >
            <KadallaLogo light />
          </Link>

          {/* Desktop 7-Tab Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5 2xl:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setHomeDropdownOpen(true)}
                    onMouseLeave={() => setHomeDropdownOpen(false)}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setHomeDropdownOpen(false)}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap text-[0.68rem] uppercase tracking-[0.16em] transition-colors duration-200 py-1.5 ${
                        active
                          ? 'text-[#FFFFFF] font-medium'
                          : 'text-[#FAF8F3]/85 hover:text-[#D4AF37]'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-3 h-3 opacity-80" />
                      {active && (
                        <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D4AF37]" />
                      )}
                    </Link>

                    {homeDropdownOpen && (
                      <div className="absolute left-0 top-full pt-2 w-60 z-50 animate-[fadeIn_0.15s_ease-out]">
                        <div className="bg-[#FAF8F3] border border-[#D4AF37]/60 shadow-xl py-2">
                          {HOME_SUB_LINKS.map((sub) => (
                            <button
                              key={sub.hash}
                              type="button"
                              onClick={() => handleHomeSectionJump(sub.hash)}
                              className="w-full text-left px-4 py-2 text-[0.68rem] uppercase tracking-[0.15em] text-[#25211F]/85 hover:bg-[#8E161A] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                            >
                              {sub.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setHomeDropdownOpen(false)}
                  className={`relative whitespace-nowrap text-[0.68rem] uppercase tracking-[0.16em] transition-colors duration-200 py-1.5 ${
                    active
                      ? 'text-[#FFFFFF] font-medium'
                      : 'text-[#FAF8F3]/85 hover:text-[#D4AF37]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D4AF37]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Catalogue"
              className="p-1.5 text-[#FAF8F3]/90 hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Open Wishlist"
              className="relative p-1.5 text-[#FAF8F3]/90 hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[0.6rem] font-semibold text-[#5A0C10]">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open Shopping Bag"
              className="relative p-1.5 text-[#FAF8F3]/90 hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[0.6rem] font-semibold text-[#5A0C10]">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="inline-flex items-center gap-1.5 pl-1 py-1 text-[0.68rem] uppercase tracking-[0.2em] text-[#FAF8F3]/90 hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer"
            >
              <span className="hidden sm:inline xl:hidden">Menu</span>
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile & Quick Navigation Menu (only mounted when open) */}
      {mobileMenuOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[70] bg-[#FAF8F3] text-[#25211F] flex flex-col justify-between overflow-y-auto animate-[fadeIn_0.2s_ease-out]"
        >
          <div className="pointer-events-none fixed inset-0 overflow-hidden flex items-center justify-center">
            <KandyanWatermark
              className="w-[640px] h-[640px] opacity-[0.045]"
              color="#8E161A"
            />
          </div>

          <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 py-5 border-b border-[#B28B68]/20">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              <KadallaLogo />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close Menu"
              className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-[#8E161A] hover:text-[#B91C20] cursor-pointer"
            >
              <span>Close</span>
              <X className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </div>

          <div className="relative z-10 mx-auto max-w-4xl w-full px-6 sm:px-10 py-8 flex flex-col items-center text-center">
            <p className="font-sinhala text-sm text-[#75472F]/85 mb-1">
              සියලුම ආකාරයේ ගෘහ භාණ්ඩ සහ ලී බඩු
            </p>
            <p className="label-editorial text-[#75472F] mb-6">
              Dewadda by Ivory Furnitures and Wood Workers
            </p>

            <nav className="flex flex-col gap-2.5 sm:gap-3 w-full items-center">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl sm:text-4xl font-light text-[#25211F] hover:text-[#B91C20] transition-colors tracking-[0.03em]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <LiyawelaDivider animate={false} className="my-7 max-w-md" />

            <p className="text-[0.65rem] uppercase tracking-[0.22em] text-[#B91C20] mb-3">
              Quick Home Sections
            </p>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.7rem] uppercase tracking-[0.16em] text-[#75472F]">
              {HOME_SUB_LINKS.map((sub) => (
                <button
                  key={sub.hash}
                  type="button"
                  onClick={() => handleHomeSectionJump(sub.hash)}
                  className="hover:text-[#8E161A] cursor-pointer"
                >
                  {sub.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 px-6 sm:px-10 py-4 border-t border-[#B28B68]/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[0.7rem] text-[#75472F]">
            <span>Showroom: No: 34, 11th Milepost, Malpana, Kengalle</span>
            <span className="tracking-[0.14em] uppercase">
              Visa &amp; Mastercard Accepted
            </span>
          </div>
        </div>
      )}
    </>
  );
});
