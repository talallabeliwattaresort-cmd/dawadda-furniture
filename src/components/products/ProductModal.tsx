import React, { useEffect, useState } from 'react';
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
import { useStoreActions, useStoreData } from '../../context/StoreContext';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatLKR, type Product } from '../../data/kadallaData';
import { PaymentBadges } from '../common/PaymentBadges';

interface ProductModalProps {
  product: Product;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product }) => {
  const { setActiveProduct, addToCart, toggleWishlist } = useStoreActions();
  const { isWishlisted } = useStoreData();
  const { content } = useSiteContent();
  const contact = content.siteText.contact;

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedFinish, setSelectedFinish] = useState<string>(
    product.finishOptions?.[0] ?? product.woodOrMaterial
  );
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const gallery =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomed) setZoomed(false);
        else setActiveProduct(null);
      } else if (e.key === 'ArrowRight' && gallery.length > 1) {
        setSelectedImage((prev) => (prev + 1) % gallery.length);
      } else if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setSelectedImage((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gallery.length, setActiveProduct, zoomed]);

  const saved = isWishlisted(product.id);

  const handlePrev = () => {
    setSelectedImage((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setSelectedImage((prev) => (prev + 1) % gallery.length);
  };

  const handleAdd = () => {
    addToCart(product, quantity, selectedFinish);
    setAddedFeedback(true);
    window.setTimeout(() => {
      setActiveProduct(null);
    }, 300);
  };

  const whatsappInquiryUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello Dewadda by Ivory Furnitures, I am interested in:\nProduct: ${product.name}${
      product.sku ? `\nSKU: ${product.sku}` : ''
    }\nPrice: ${formatLKR(product.price)}\nOption: ${selectedFinish}\nQuantity: ${quantity}`
  )}`;

  return (
    <div
      onClick={() => setActiveProduct(null)}
      className="fixed inset-0 z-[82] bg-[#25211F]/70 flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-[fadeIn_0.16s_ease-out]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        data-lenis-prevent
        className="relative w-full max-w-5xl bg-[#FAF8F3] text-[#25211F] rounded-lg overflow-hidden shadow-2xl border border-[#B28B68]/30 my-auto max-h-[94vh] flex flex-col animate-[modalPop_0.2s_ease-out]"
      >
        {/* Top Breadcrumb Bar */}
        <div className="px-5 sm:px-7 py-3.5 bg-[#FFFFFF] border-b border-[#B28B68]/20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[0.68rem] text-[#75472F] truncate">
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>&gt;</span>
            <span className="truncate">{product.mainCategory}</span>
            <span>&gt;</span>
            <span className="text-[#25211F] font-medium truncate">{product.name}</span>
          </div>
          <button
            type="button"
            onClick={() => setActiveProduct(null)}
            aria-label="Close product details"
            className="shrink-0 w-8 h-8 rounded-full bg-[#FAF8F3] text-[#8E161A] hover:bg-[#8E161A] hover:text-[#FAF8F3] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row">
          {/* Left: Multi-Photo Gallery */}
          <div className="lg:w-[52%] bg-[#FFFFFF] p-5 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#B28B68]/20">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-[#FAF8F3] border border-[#B28B68]/15">
              <img
                src={gallery[selectedImage]}
                alt={`${product.name} — photo ${selectedImage + 1}`}
                decoding="async"
                className={`w-full h-full transition-transform duration-200 ${
                  zoomed ? 'object-contain scale-125 cursor-zoom-out' : 'object-cover'
                }`}
                onClick={() => setZoomed((z) => !z)}
              />

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md bg-[#FFFFFF]/92 shadow-md border border-[#B28B68]/25 text-[#25211F] hover:bg-[#8E161A] hover:text-[#FAF8F3] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md bg-[#FFFFFF]/92 shadow-md border border-[#B28B68]/25 text-[#25211F] hover:bg-[#8E161A] hover:text-[#FAF8F3] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#25211F]/70 text-[#FAF8F3] text-[0.65rem]">
                {selectedImage + 1} / {gallery.length}
              </span>

              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#25211F]/75 text-[#FAF8F3] hover:bg-[#8E161A] flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
            </div>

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
                        ? 'border-[#8E161A] shadow-sm'
                        : 'border-[#B28B68]/25 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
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
                {product.brand && (
                  <span className="px-2 py-0.5 bg-[#8E161A] text-[#FAF8F3]">
                    {product.brand}
                  </span>
                )}
                <span>{product.subCategory}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#25211F] mt-2.5 leading-tight">
                {product.name}
              </h2>

              {product.sku && (
                <p className="text-xs text-[#75472F] mt-1 font-mono">
                  SKU: <span className="text-[#25211F] font-medium">{product.sku}</span>
                </p>
              )}

              {product.sinhalaSubtitle && (
                <p className="font-sinhala text-xs text-[#75472F] mt-1">
                  {product.sinhalaSubtitle}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="font-serif text-3xl font-medium text-[#B91C20]">
                  {formatLKR(product.price)}
                </span>
              </div>

              <p className="text-sm text-[#25211F]/85 leading-relaxed mt-4">
                {product.description}
              </p>

              {product.finishOptions && product.finishOptions.length > 0 && (
                <div className="mt-5">
                  <p className="text-[0.66rem] uppercase tracking-[0.2em] text-[#75472F] mb-2">
                    Finish / Size Option
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.finishOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedFinish(opt)}
                        className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                          selectedFinish === opt
                            ? 'border-[#8E161A] bg-[#8E161A] text-[#FAF8F3]'
                            : 'border-[#B28B68]/40 bg-[#FFFFFF] text-[#25211F] hover:border-[#8E161A]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-[#B28B68]/25">
                <p className="text-[0.66rem] uppercase tracking-[0.2em] text-[#75472F] mb-3">
                  Specifications &amp; Details
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                  <div>
                    <dt className="text-[#75472F]">Dimensions / Spec</dt>
                    <dd className="text-[#25211F] font-medium mt-0.5">{product.dimensions}</dd>
                  </div>
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-[#75472F]">{spec.label}</dt>
                      <dd className="text-[#25211F] font-medium mt-0.5">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#B28B68]/25 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center border border-[#B28B68]/40 bg-[#FFFFFF]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3 py-2.5 text-[#8E161A] hover:bg-[#F2EADF] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-xs font-medium">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="px-3 py-2.5 text-[#8E161A] hover:bg-[#F2EADF] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 py-3 px-5 bg-[#8E161A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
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
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle Wishlist"
                  className={`p-3 border transition-colors cursor-pointer ${
                    saved
                      ? 'border-[#B91C20] bg-[#B91C20] text-[#FAF8F3]'
                      : 'border-[#B28B68]/40 bg-[#FFFFFF] text-[#8E161A] hover:border-[#8E161A]'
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
      </div>
    </div>
  );
};
