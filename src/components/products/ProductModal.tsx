import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Home,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatLKR } from '../../data/kadallaData';
import { PaymentBadges } from '../common/PaymentBadges';

export const ProductModal: React.FC = () => {
  const {
    activeProduct,
    setActiveProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();
  const { content } = useSiteContent();
  const contact = content.siteText.contact;

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedFinish, setSelectedFinish] = useState<string>('');
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (activeProduct) {
      setSelectedImage(0);
      setQuantity(1);
      setSelectedFinish(activeProduct.finishOptions?.[0] ?? activeProduct.woodOrMaterial);
      setAddedFeedback(false);
      setZoomed(false);
    }
  }, [activeProduct]);

  const gallery = activeProduct
    ? activeProduct.gallery && activeProduct.gallery.length > 0
      ? activeProduct.gallery
      : [activeProduct.image]
    : [];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!activeProduct) return;
      if (e.key === 'Escape') {
        if (zoomed) {
          setZoomed(false);
        } else {
          setActiveProduct(null);
        }
      }
      if (e.key === 'ArrowRight' && gallery.length > 1) {
        setSelectedImage((prev) => (prev + 1) % gallery.length);
      }
      if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setSelectedImage((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProduct, gallery.length, setActiveProduct, zoomed]);

  if (!activeProduct) return null;

  const saved = isWishlisted(activeProduct.id);

  const handlePrev = () => {
    setSelectedImage((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setSelectedImage((prev) => (prev + 1) % gallery.length);
  };

  const handleAdd = () => {
    addToCart(activeProduct, quantity, selectedFinish);
    setAddedFeedback(true);
    setTimeout(() => {
      setActiveProduct(null);
    }, 350);
  };

  const whatsappInquiryUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello Dewadda by Ivory Furnitures, I am interested in:\nProduct: ${activeProduct.name}${
      activeProduct.sku ? `\nSKU: ${activeProduct.sku}` : ''
    }\nPrice: ${formatLKR(activeProduct.price)}\nOption: ${selectedFinish}\nQuantity: ${quantity}`
  )}`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveProduct(null)}
        className="fixed inset-0 z-[82] bg-[#25211F]/65 backdrop-blur-[3px] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.name}
          data-lenis-prevent
          className="relative w-full max-w-5xl bg-[#FAF8F3] text-[#25211F] rounded-lg overflow-hidden shadow-2xl border border-[#B28B68]/30 my-auto max-h-[94vh] flex flex-col"
        >
          {/* Top Breadcrumb Bar (matching screenshot 2) */}
          <div className="px-5 sm:px-7 py-3.5 bg-[#FFFFFF] border-b border-[#B28B68]/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[0.68rem] text-[#75472F] truncate">
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>&gt;</span>
              <span className="truncate">{activeProduct.mainCategory}</span>
              <span>&gt;</span>
              <span className="text-[#25211F] font-medium truncate">
                {activeProduct.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product details"
              className="shrink-0 w-8 h-8 rounded-full bg-[#FAF8F3] text-[#4B211A] hover:bg-[#4B211A] hover:text-[#FAF8F3] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row">
            {/* Left: Multi-Photo Gallery with < > Arrows, Zoom Icon & Thumbnail Strip */}
            <div className="lg:w-[52%] bg-[#FFFFFF] p-5 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#B28B68]/20">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-[#FAF8F3] border border-[#B28B68]/15">
                <img
                  src={gallery[selectedImage]}
                  alt={`${activeProduct.name} — photo ${selectedImage + 1}`}
                  className={`w-full h-full transition-transform duration-300 ${
                    zoomed ? 'object-contain scale-125 cursor-zoom-out' : 'object-cover'
                  }`}
                  onClick={() => setZoomed((z) => !z)}
                />

                {/* Left / Right Image Navigation Arrows (matching screenshot 2) */}
                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md bg-[#FFFFFF]/92 shadow-md border border-[#B28B68]/25 text-[#25211F] hover:bg-[#4B211A] hover:text-[#FAF8F3] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md bg-[#FFFFFF]/92 shadow-md border border-[#B28B68]/25 text-[#25211F] hover:bg-[#4B211A] hover:text-[#FAF8F3] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* Photo Counter */}
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#25211F]/70 text-[#FAF8F3] text-[0.65rem]">
                  {selectedImage + 1} / {gallery.length}
                </span>

                {/* Bottom-right Zoom Button (matching screenshot 2) */}
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                  className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#25211F]/75 text-[#FAF8F3] hover:bg-[#4B211A] flex items-center justify-center shadow-md transition-colors cursor-pointer"
                >
                  {zoomed ? (
                    <ZoomOut className="w-4 h-4" />
                  ) : (
                    <ZoomIn className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Thumbnail Strip Directly Below Main Photo */}
              <div className="mt-4">
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#75472F] mb-2">
                  Product Photos ({gallery.length}) — Click to Switch
                </p>
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {gallery.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => {
                        setSelectedImage(idx);
                        setZoomed(false);
                      }}
                      className={`w-20 h-16 sm:w-24 sm:h-20 shrink-0 overflow-hidden rounded-md border-2 transition-all cursor-pointer bg-[#FAF8F3] ${
                        selectedImage === idx
                          ? 'border-[#4B211A] shadow-sm'
                          : 'border-[#B28B68]/25 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${activeProduct.name} thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Product Details Panel */}
            <div className="lg:w-[48%] p-5 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-[#75472F]">
                  {activeProduct.brand && (
                    <span className="px-2 py-0.5 bg-[#4B211A] text-[#FAF8F3]">
                      {activeProduct.brand}
                    </span>
                  )}
                  <span>{activeProduct.subCategory}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl text-[#25211F] mt-2.5 leading-tight">
                  {activeProduct.name}
                </h2>

                {activeProduct.sku && (
                  <p className="text-xs text-[#75472F] mt-1 font-mono">
                    SKU: <span className="text-[#25211F] font-medium">{activeProduct.sku}</span>
                  </p>
                )}

                {activeProduct.sinhalaSubtitle && (
                  <p className="font-sinhala text-xs text-[#75472F] mt-1">
                    {activeProduct.sinhalaSubtitle}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <span className="font-serif text-3xl font-medium text-[#852E2A]">
                    {formatLKR(activeProduct.price)}
                  </span>
                </div>

                <p className="text-sm text-[#25211F]/85 leading-relaxed mt-4">
                  {activeProduct.description}
                </p>

                {/* Finish / Size Options */}
                {activeProduct.finishOptions && activeProduct.finishOptions.length > 0 && (
                  <div className="mt-5">
                    <p className="text-[0.66rem] uppercase tracking-[0.2em] text-[#75472F] mb-2">
                      Finish / Size Option
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeProduct.finishOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedFinish(opt)}
                          className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                            selectedFinish === opt
                              ? 'border-[#4B211A] bg-[#4B211A] text-[#FAF8F3]'
                              : 'border-[#B28B68]/40 bg-[#FFFFFF] text-[#25211F] hover:border-[#4B211A]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Specifications */}
                <div className="mt-6 pt-5 border-t border-[#B28B68]/25">
                  <p className="text-[0.66rem] uppercase tracking-[0.2em] text-[#75472F] mb-3">
                    Specifications &amp; Details
                  </p>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                    <div>
                      <dt className="text-[#75472F]">Dimensions / Spec</dt>
                      <dd className="text-[#25211F] font-medium mt-0.5">{activeProduct.dimensions}</dd>
                    </div>
                    {activeProduct.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-[#75472F]">{spec.label}</dt>
                        <dd className="text-[#25211F] font-medium mt-0.5">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-6 pt-5 border-t border-[#B28B68]/25 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center border border-[#B28B68]/40 bg-[#FFFFFF]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="px-3 py-2.5 text-[#4B211A] hover:bg-[#F2EADF] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 text-xs font-medium">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="px-3 py-2.5 text-[#4B211A] hover:bg-[#F2EADF] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex-1 py-3 px-5 bg-[#4B211A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#852E2A] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="w-4 h-4" /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" strokeWidth={1.5} /> Add to Bag
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(activeProduct.id)}
                    aria-label="Toggle Wishlist"
                    className={`p-3 border transition-colors cursor-pointer ${
                      saved
                        ? 'border-[#852E2A] bg-[#852E2A] text-[#FAF8F3]'
                        : 'border-[#B28B68]/40 bg-[#FFFFFF] text-[#4B211A] hover:border-[#4B211A]'
                    }`}
                  >
                    <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.5} />
                  </button>
                </div>

                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 bg-[#25D366] text-white text-[0.7rem] uppercase tracking-[0.18em] font-medium hover:bg-[#1ebe5d] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enquire / Order on WhatsApp
                </a>

                <PaymentBadges compact />
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
