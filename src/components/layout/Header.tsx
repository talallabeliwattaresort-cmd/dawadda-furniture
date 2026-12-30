import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { KadallaLogo, KandyanWatermark, LiyawelaDivider } from '../kandyan/KandyanArtwork';
import { useStore } from '../../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Catalogue', to: '/catalogue' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Packages', to: '/packages' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Header: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isTransparent = isHome && !scrolled && !mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#25211F]/55 via-[#25211F]/20 to-transparent py-5'
            : 'bg-[#FAF8F3]/95 backdrop-blur-md py-3.5 shadow-[0_6px_28px_rgba(37,33,31,0.06)] border-b border-[#B28B68]/20'
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            aria-label="KADALLA Home"
            className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49361] rounded"
          >
            <KadallaLogo light={isTransparent} />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative text-[0.72rem] uppercase tracking-[0.22em] font-normal transition-colors duration-300 py-1 ${
                    isTransparent
                      ? active
                        ? 'text-[#FAF8F3]'
                        : 'text-[#FAF8F3]/80 hover:text-[#FAF8F3]'
                      : active
                        ? 'text-[#4B211A] font-medium'
                        : 'text-[#25211F]/75 hover:text-[#4B211A]'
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
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Catalogue"
              className={`p-1.5 transition-colors duration-300 cursor-pointer ${
                isTransparent
                  ? 'text-[#FAF8F3]/85 hover:text-[#FAF8F3]'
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
                  ? 'text-[#FAF8F3]/85 hover:text-[#FAF8F3]'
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
                  ? 'text-[#FAF8F3]/85 hover:text-[#FAF8F3]'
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
              className={`inline-flex items-center gap-2 pl-1.5 py-1 text-[0.68rem] uppercase tracking-[0.2em] transition-colors duration-300 cursor-pointer ${
                isTransparent
                  ? 'text-[#FAF8F3]/90 hover:text-[#FAF8F3]'
                  : 'text-[#25211F]/85 hover:text-[#4B211A]'
              }`}
            >
              <span className="hidden sm:inline lg:hidden">Menu</span>
              <Menu className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      {/* Animated Full-Screen Mobile & Atelier Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="fixed inset-0 z-[70] bg-[#FAF8F3] text-[#25211F] flex flex-col justify-between overflow-y-auto"
          >
            {/* Delicate Kandyan decorative watermark background */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden flex items-center justify-center">
              <KandyanWatermark
                className="w-[640px] h-[640px] opacity-[0.05] text-[#4B211A]"
                color="#4B211A"
              />
            </div>

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 py-6 border-b border-[#B28B68]/20">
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

            {/* Center Links */}
            <div className="relative z-10 mx-auto max-w-4xl w-full px-6 sm:px-10 py-10 flex flex-col items-center text-center">
              <p className="font-sinhala text-sm text-[#75472F]/85 mb-2">
                අපේ උරුමය. අපේ නිර්මාණය.
              </p>
              <p className="label-editorial text-[#75472F] mb-8">
                Crafted in Sri Lanka. Made to Belong.
              </p>

              <nav className="flex flex-col gap-3 sm:gap-4 w-full items-center">
                {NAV_LINKS.map((item, index) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + index * 0.055, duration: 0.5 }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-serif text-3xl sm:text-5xl font-light text-[#25211F] hover:text-[#852E2A] transition-colors tracking-[0.04em]"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <LiyawelaDivider animate={false} className="my-8 max-w-md" />

              <div className="flex flex-wrap justify-center gap-6 text-[0.72rem] uppercase tracking-[0.2em] text-[#75472F]">
                <Link
                  to="/catalogue?tab=Furniture"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-[#4B211A]"
                >
                  Furniture
                </Link>
                <Link
                  to="/catalogue?tab=Mattresses"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-[#4B211A]"
                >
                  Mattresses
                </Link>
                <Link
                  to="/catalogue?tab=Power+Tools"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-[#4B211A]"
                >
                  Power Tools
                </Link>
                <Link
                  to="/packages"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-[#4B211A]"
                >
                  Room Packages
                </Link>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="relative z-10 px-6 sm:px-10 py-5 border-t border-[#B28B68]/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[0.72rem] text-[#75472F]">
              <span>Crafted with the spirit of Sri Lanka.</span>
              <span className="tracking-[0.16em] uppercase">Showroom Enquiries · Colombo & Kandy</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
