import React from 'react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '../../data/kadallaData';
import { formatLKR } from '../../data/kadallaData';
import { useStore } from '../../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted, setActiveProduct } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col bg-[#FFFFFF] rounded-md border border-[#B28B68]/20 overflow-hidden transition-all duration-500 hover:border-[#B49361]/60 hover:shadow-[0_14px_40px_rgba(75,33,26,0.07)]">
      {/* Image stage */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF8F3]">
        <button
          type="button"
          onClick={() => setActiveProduct(product)}
          aria-label={`Inspect ${product.name}`}
          className="block w-full h-full cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </button>

        {/* Subtle badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#FAF8F3]/92 backdrop-blur-sm px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-[#4B211A] border border-[#B28B68]/25">
            {product.badge}
          </span>
        )}

        {/* Top-right wishlist */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
            saved
              ? 'bg-[#852E2A] text-[#FAF8F3]'
              : 'bg-[#FAF8F3]/90 text-[#4B211A] hover:bg-[#4B211A] hover:text-[#FAF8F3]'
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.6} />
        </button>

        {/* Hover quick-view bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
          <button
            type="button"
            onClick={() => setActiveProduct(product)}
            className="flex-1 py-2 px-3 bg-[#FAF8F3]/95 backdrop-blur-sm text-[#25211F] text-[0.65rem] uppercase tracking-[0.18em] hover:bg-[#FFFFFF] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
            Quick View
          </button>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="py-2 px-3 bg-[#4B211A] text-[#FAF8F3] text-[0.65rem] uppercase tracking-[0.18em] hover:bg-[#852E2A] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
            Add
          </button>
        </div>
      </div>

      {/* Editorial Metadata */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[0.64rem] uppercase tracking-[0.2em] text-[#75472F]">
            <span>{product.powerToolCategory || product.subCategory}</span>
            <span className="text-[#B49361]">Demo Price</span>
          </div>

          <button
            type="button"
            onClick={() => setActiveProduct(product)}
            className="text-left mt-1.5 block w-full cursor-pointer"
          >
            <h3 className="font-serif text-[1.22rem] leading-snug text-[#25211F] group-hover:text-[#852E2A] transition-colors">
              {product.name}
            </h3>
          </button>

          <p className="text-xs text-[#75472F]/90 mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-[#F2EADF] flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-medium text-[#4B211A] tracking-[0.02em]">
              {formatLKR(product.price)}
            </p>
            <p className="text-[0.64rem] text-[#75472F]/80">{product.woodOrMaterial}</p>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="px-3.5 py-2 border border-[#4B211A]/30 text-[#4B211A] text-[0.65rem] uppercase tracking-[0.18em] hover:bg-[#4B211A] hover:text-[#FAF8F3] transition-colors cursor-pointer"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
};
