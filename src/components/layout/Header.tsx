import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { KadallaLogo, KandyanWatermark, LiyawelaDivider } from '../kandyan/KandyanArtwork';
import { useStore } from '../../context/StoreContext';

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

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [homeDropdownOpen, setHomeDropdownOpen] = useState(false);

  const {
    cartCount,
    wishlist,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
  } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setHomeDropdownOpen(false);
  }, [location.pathname, location.search, location.hash]);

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
      setTimeout(() => {
        const target = document.querySelector(hash);
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 320);
    } else {
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isTransparent = isHome && !scrolled && !mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#25211F]/65 via-[#25211F]/25 to-transparent py-4'
            : 'bg-[#FAF8F3]/96 backdrop-blur-md py-3 shadow-[0_6px_28px_rgba(37,33,31,0.06)] border-b border-[#B28B68]/20'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Official Dewadda Logo */}
          <Link
            to="/"
            aria-label="Dewadda by Ivory Furnitures Home"
            className="shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49361] rounded"
          >
            <KadallaLogo light={isTransparent} />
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
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap text-[0.68rem] uppercase tracking-[0.16em] font-normal transition-colors duration-300 py-1.5 ${
                        isTransparent
                          ? active
                            ? 'text-[#FAF8F3]'
                            : 'text-[#FAF8F3]/85 hover:text-[#FAF8F3]'
                          : active
                            ? 'text-[#4B211A] font-medium'
                            : 'text-[#25211F]/80 hover:text-[#4B211A]'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-3 h-3 opacity-75" />
                      {active && (
                        <motion.span
                          layoutId="nav-underline"
                          className={`absolute left-0 right-0 -bottom-0.5 h-[1px] ${
                            isTransparent ? 'bg-[#B49361]' : 'bg-[#852E2A]'
                          }`}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                    </Link>

                    <AnimatePresence>
                      {homeDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 top-full pt-2 w-60 z-50"
                        >
                          <div className="bg-[#FAF8F3] border border-[#B28B68]/30 shadow-xl py-2">
                            {HOME_SUB_LINKS.map((sub) => (
                              <button
                                key={sub.hash}
                                type="button"
                                onClick={() => handleHomeSectionJump(sub.hash)}
                                className="w-full text-left px-4 py-2 text-[0.68rem] uppercase tracking-[0.15em] text-[#25211F]/85 hover:bg-[#F2EADF] hover:text-[#4B211A] transition-colors cursor-pointer"
                              >
                                {sub.label}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative whitespace-nowrap text-[0.68rem] uppercase tracking-[0.16em] font-normal transition-colors duration-300 py-1.5 ${
                    isTransparent
                      ? active
                        ? 'text-[#FAF8F3]'
                        : 'text-[#FAF8F3]/85 hover:text-[#FAF8F3]'
                      : active
                        ? 'text-[#4B211A] font-medium'
                        : 'text-[#25211F]/80 hover:text-[#4B211A]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1px] ${
                        isTransparent ? 'bg-[#B49361]' : 'bg-[#852E2A]'
                      }`}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />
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
              className={`p-1.5 transition-colors duration-300 cursor-pointer ${
                isTransparent
                  ? 'text-[#FAF8F3]/90 hover:text-[#FAF8F3]'
                  : 'text-[#25211F]/80 hover:text-[#4B211A]'
              }`}
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Open Wishlist"
              className={`relative p-1.5 transition-colors duration-300 cursor-pointer ${
                isTransparent
                  ? 'text-[#FAF8F3]/90 hover:text-[#FAF8F3]'
                  : 'text-[#25211F]/80 hover:text-[#4B211A]'
              }`}
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#852E2A] px-1 text-[0.6rem] text-[#FAF8F3]">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open Shopping Bag"
              className={`relative p-1.5 transition-colors duration-300 cursor-pointer ${
                isTransparent
                  ? 'text-[#FAF8F3]/90 hover:text-[#FAF8F3]'
                  : 'text-[#25211F]/80 hover:text-[#4B211A]'
              }`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#4B211A] px-1 text-[0.6rem] text-[#FAF8F3]">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className={`inline-flex items-center gap-1.5 pl-1 py-1 text-[0.68rem] uppercase tracking-[0.2em] transition-colors duration-300 cursor-pointer ${
                isTransparent
                  ? 'text-[#FAF8F3]/90 hover:text-[#FAF8F3]'
                  : 'text-[#25211F]/85 hover:text-[#4B211A]'
              }`}
            >
              <span className="hidden sm:inline xl:hidden">Menu</span>
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile & Quick Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="fixed inset-0 z-[70] bg-[#FAF8F3] text-[#25211F] flex flex-col justify-between overflow-y-auto"
          >
            <div className="pointer-events-none fixed inset-0 overflow-hidden flex items-center justify-center">
              <KandyanWatermark
                className="w-[640px] h-[640px] opacity-[0.045] text-[#4B211A]"
                color="#4B211A"
              />
            </div>

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 py-5 border-b border-[#B28B68]/20">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                <KadallaLogo />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Menu"
                className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-[#4B211A] hover:text-[#852E2A] cursor-pointer"
              >
                <span>Close</span>
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            {/* Center 7-Tab Links + Home Section Links */}
            <div className="relative z-10 mx-auto max-w-4xl w-full px-6 sm:px-10 py-8 flex flex-col items-center text-center">
              <p className="font-sinhala text-sm text-[#75472F]/85 mb-1">
                සියලුම ආකාරයේ ගෘහ භාණ්ඩ සහ ලී බඩු
              </p>
              <p className="label-editorial text-[#75472F] mb-6">
                Dewadda by Ivory Furnitures and Wood Workers
              </p>

              <nav className="flex flex-col gap-2.5 sm:gap-3 w-full items-center">
                {NAV_LINKS.map((item, index) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.045, duration: 0.4 }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-serif text-2xl sm:text-4xl font-light text-[#25211F] hover:text-[#852E2A] transition-colors tracking-[0.03em]"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <LiyawelaDivider animate={false} className="my-7 max-w-md" />

              <p className="text-[0.65rem] uppercase tracking-[0.22em] text-[#852E2A] mb-3">
                Quick Home Sections
              </p>
              <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.7rem] uppercase tracking-[0.16em] text-[#75472F]">
                {HOME_SUB_LINKS.map((sub) => (
                  <button
                    key={sub.hash}
                    type="button"
                    onClick={() => handleHomeSectionJump(sub.hash)}
                    className="hover:text-[#4B211A] cursor-pointer"
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="relative z-10 px-6 sm:px-10 py-4 border-t border-[#B28B68]/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[0.7rem] text-[#75472F]">
              <span>Showroom: No: 34, 11th Milepost, Malpana, Kengalle</span>
              <span className="tracking-[0.14em] uppercase">
                Visa &amp; Mastercard Accepted
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
