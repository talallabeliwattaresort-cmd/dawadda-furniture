import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatLKR } from '../../data/kadallaData';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [enquirySent, setEnquirySent] = useState(false);

  const handleRequestQuote = () => {
    setEnquirySent(true);
    setTimeout(() => {
      setEnquirySent(false);
    }, 4500);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[75] bg-[#25211F]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            data-lenis-prevent
            className="fixed top-0 right-0 bottom-0 z-[80] w-full max-w-md bg-[#FAF8F3] text-[#25211F] shadow-2xl flex flex-col border-l border-[#B28B68]/25"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#B28B68]/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#8E161A]" strokeWidth={1.5} />
                <h2 className="font-serif text-xl tracking-[0.05em]">Your Selection</h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close Shopping Bag"
                className="p-1.5 text-[#75472F] hover:text-[#8E161A] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#F2EADF] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-5 h-5 text-[#75472F]" strokeWidth={1.4} />
                  </div>
                  <p className="font-serif text-2xl text-[#25211F] mb-2">Your bag is empty</p>
                  <p className="text-xs text-[#75472F] max-w-xs leading-relaxed mb-6">
                    Explore handcrafted Sri Lankan furniture, orthopedic mattresses and precision woodworking tools.
                  </p>
                  <Link
                    to="/catalogue"
                    onClick={() => setCartOpen(false)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#8E161A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.22em] hover:bg-[#B91C20] transition-colors"
                  >
                    Explore Catalogue
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                cart.map(({ product, quantity, selectedFinish }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 pb-5 border-b border-[#B28B68]/20 last:border-b-0"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-24 object-cover rounded-sm bg-[#F2EADF] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-base text-[#25211F] leading-snug">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#75472F]/70 hover:text-[#B91C20] p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[0.7rem] text-[#75472F] mt-0.5">
                        {selectedFinish || product.woodOrMaterial}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#B28B68]/35 bg-[#FFFFFF]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="px-2 py-1 text-[#8E161A] hover:bg-[#F2EADF] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-medium">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="px-2 py-1 text-[#8E161A] hover:bg-[#F2EADF] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-xs font-medium text-[#8E161A]">
                          {formatLKR(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-5 bg-[#F2EADF]/70 border-t border-[#B28B68]/25 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[0.72rem] uppercase tracking-[0.2em] text-[#75472F]">
                    Estimated Total
                  </span>
                  <span className="font-serif text-2xl text-[#8E161A]">
                    {formatLKR(cartSubtotal)}
                  </span>
                </div>
                <p className="text-[0.68rem] text-[#75472F] leading-relaxed">
                  Visa &amp; Mastercard accepted at our Malpana, Kengalle showroom. Send your selection directly via WhatsApp or Contact page for confirmation.
                </p>

                {enquirySent ? (
                  <div className="p-3.5 bg-[#8E161A] text-[#FAF8F3] text-xs leading-relaxed">
                    Your selection summary is prepared. You may also send custom notes via our Workshop or Contact page.
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    <a
                      href={`https://wa.me/94712189014?text=${encodeURIComponent(
                        `Hello Dewadda by Ivory Furnitures, I would like to order:\n${cart
                          .map(
                            (i) =>
                              `- ${i.product.name}${i.product.sku ? ` (${i.product.sku})` : ''} × ${i.quantity} — ${formatLKR(i.product.price * i.quantity)}`
                          )
                          .join('\n')}\nTotal: ${formatLKR(cartSubtotal)}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3.5 px-5 bg-[#25D366] text-white text-[0.72rem] uppercase tracking-[0.2em] font-medium hover:bg-[#1ebe5d] transition-colors flex items-center justify-center gap-2"
                    >
                      Order via WhatsApp
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <Link
                      to="/contact?type=furniture"
                      onClick={() => setCartOpen(false)}
                      className="w-full py-3 px-5 bg-[#8E161A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.22em] hover:bg-[#B91C20] transition-colors flex items-center justify-center gap-2"
                    >
                      Request Showroom Quotation
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={handleRequestQuote}
                        className="text-[0.68rem] uppercase tracking-[0.18em] text-[#8E161A] hover:underline cursor-pointer"
                      >
                        Save Selection Summary
                      </button>
                      <button
                        type="button"
                        onClick={clearCart}
                        className="text-[0.68rem] uppercase tracking-[0.18em] text-[#75472F] hover:text-[#B91C20] cursor-pointer"
                      >
                        Clear Bag
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
