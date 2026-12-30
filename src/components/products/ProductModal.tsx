import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatLKR } from '../../data/kadallaData';

export const ProductModal: React.FC = () => {
  const {
    activeProduct,
    setActiveProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedFinish, setSelectedFinish] = useState<string>('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (activeProduct) {
      setSelectedImage(0);
      setQuantity(1);
      setSelectedFinish(activeProduct.finishOptions?.[0] ?? activeProduct.woodOrMaterial);
      setAddedFeedback(false);
    }
  }, [activeProduct]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setActiveProduct]);

  if (!activeProduct) return null;

  const saved = isWishlisted(activeProduct.id);
  const gallery = activeProduct.gallery.length > 0 ? activeProduct.gallery : [activeProduct.image];

  const handleAdd = () => {
    addToCart(activeProduct, quantity, selectedFinish);
    setAddedFeedback(true);
    setTimeout(() => {
      setActiveProduct(null);
    }, 350);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveProduct(null)}
        className="fixed inset-0 z-[82] bg-[#25211F]/60 backdrop-blur-[3px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.name}
          data-lenis-prevent
          className="relative w-full max-w-5xl bg-[#FAF8F3] text-[#25211F] rounded-md overflow-hidden shadow-2xl border border-[#B28B68]/30 my-auto max-h-[92vh] flex flex-col lg:flex-row"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setActiveProduct(null)}
            aria-label="Close product details"
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#FAF8F3]/90 text-[#4B211A] hover:bg-[#4B211A] hover:text-[#FAF8F3] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left: Gallery */}
          <div className="lg:w-[52%] bg-[#F2EADF]/60 p-5 sm:p-7 flex flex-col justify-between">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#FAF8F3]">
              <img
                src={gallery[selectedImage]}
                alt={activeProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                {gallery.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-16 shrink-0 overflow-hidden rounded-sm border transition-all cursor-pointer ${
                      selectedImage === idx
                        ? 'border-[#4B211A] ring-1 ring-[#4B211A]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Editorial Details */}
          <div className="lg:w-[48%] p-6 sm:p-8 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.22em] text-[#75472F]">
                <span>{activeProduct.mainCategory}</span>
                <span>·</span>
                <span>{activeProduct.subCategory}</span>
              </div>

              <h2 className="font-serif text-3xl text-[#25211F] mt-2 leading-tight">
                {activeProduct.name}
              </h2>

              {activeProduct.sinhalaSubtitle && (
                <p className="font-sinhala text-xs text-[#75472F] mt-1">
                  {activeProduct.sinhalaSubtitle}
                </p>
              )}

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-2xl text-[#4B211A]">
                  {formatLKR(activeProduct.price)}
                </span>
                <span className="text-[0.65rem] uppercase tracking-[0.18em] px-2 py-0.5 bg-[#F2EADF] text-[#75472F]">
                  Demo Pricing · Replaceable
                </span>
              </div>

              <p className="text-sm text-[#25211F]/80 leading-relaxed mt-4">
                {activeProduct.description}
              </p>

              {/* Finish / Size Options */}
              {activeProduct.finishOptions && activeProduct.finishOptions.length > 0 && (
                <div className="mt-5">
                  <p className="text-[0.66rem] uppercase tracking-[0.2em] text-[#75472F] mb-2">
                    Finish / Option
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
                  Specifications & Craft
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                  <div>
                    <dt className="text-[#75472F]">Dimensions</dt>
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
            <div className="mt-7 pt-5 border-t border-[#B28B68]/25 flex flex-wrap items-center gap-3">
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
                className="flex-1 py-3 px-6 bg-[#4B211A] text-[#FAF8F3] text-[0.72rem] uppercase tracking-[0.22em] hover:bg-[#852E2A] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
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
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
