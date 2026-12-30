import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatLKR } from '../../data/kadallaData';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setActiveProduct,
  } = useStore();

  const { content } = useSiteContent();
  const savedProducts = content.products.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 z-[75] bg-[#25211F]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Wishlist"
            data-lenis-prevent
            className="fixed top-0 right-0 bottom-0 z-[80] w-full max-w-md bg-[#FAF8F3] text-[#25211F] shadow-2xl flex flex-col border-l border-[#B28B68]/25"
          >
            <div className="px-6 py-5 border-b border-[#B28B68]/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-[#852E2A]" strokeWidth={1.5} />
                <h2 className="font-serif text-xl tracking-[0.05em]">Saved Pieces</h2>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close Wishlist"
                className="p-1.5 text-[#75472F] hover:text-[#4B211A] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#F2EADF] flex items-center justify-center mb-4">
                    <Heart className="w-5 h-5 text-[#75472F]" strokeWidth={1.4} />
                  </div>
                  <p className="font-serif text-2xl mb-2">No saved pieces yet</p>
                  <p className="text-xs text-[#75472F] max-w-xs leading-relaxed">
                    Tap the heart icon on any furniture piece, mattress or power tool to curate your personal shortlist.
                  </p>
                </div>
              ) : (
                savedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-4 pb-5 border-b border-[#B28B68]/20 last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setWishlistOpen(false);
                        setActiveProduct(product);
                      }}
                      className="shrink-0 cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-24 object-cover rounded-sm bg-[#F2EADF]"
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setWishlistOpen(false);
                            setActiveProduct(product);
                          }}
                          className="text-left font-serif text-base text-[#25211F] hover:text-[#852E2A] cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="text-[#75472F] hover:text-[#852E2A] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-[#4B211A] mt-1">
                        {formatLKR(product.price)}{' '}
                        <span className="text-[0.65rem] text-[#75472F]">(Demo)</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(product);
                          setWishlistOpen(false);
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 text-[0.68rem] uppercase tracking-[0.2em] text-[#4B211A] hover:text-[#852E2A] cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Add to Bag
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
