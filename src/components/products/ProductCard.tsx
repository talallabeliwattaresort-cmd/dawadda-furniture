import React from 'react';
import { Eye, Heart, Images, ShoppingBag } from 'lucide-react';
import type { Product } from '../../data/kadallaData';
import { formatLKR } from '../../data/kadallaData';
import { useStoreActions, useStoreData } from '../../context/StoreContext';
import { DEVICE_PROFILE } from '../../lib/deviceTier';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = React.memo(({ product }) => {
  const { addToCart, toggleWishlist, setActiveProduct } = useStoreActions();
  const { isWishlisted } = useStoreData();
  const saved = isWishlisted(product.id);
  const photoCount = product.gallery?.length > 0 ? product.gallery.length : 1;

  return (
    <article className="group flex flex-col bg-[#FFFFFF] rounded-lg border border-[#B28B68]/25 overflow-hidden shadow-[0_2px_10px_rgba(37,33,31,0.04)] transition-colors duration-200 hover:border-[#B49361]">
      {/* Clean Top Photo Stage */}
      <div className="relative aspect-[4/3] overflow-hidden img-stage bg-[#FAF8F3]">
        <button
          type="button"
          onClick={() => setActiveProduct(product)}
          aria-label={`Inspect ${product.name}`}
          className="block w-full h-full cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            width={520}
            height={390}
            loading={DEVICE_PROFILE.imageLoading}
            decoding="async"
            fetchPriority="low"
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-103"
          />
        </button>

        {/* Brand / Category Badge */}
        {(product.brand || product.badge) && (
          <span className="absolute top-2.5 left-2.5 bg-[#FAF8F3]/95 px-2 py-0.5 text-[0.58rem] sm:text-[0.62rem] uppercase tracking-[0.16em] text-[#8E161A] border border-[#B28B68]/25 rounded-sm">
            {product.brand || product.badge}
          </span>
        )}

        {/* Top-right wishlist */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-2.5 right-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${
            saved
              ? 'bg-[#B91C20] text-[#FAF8F3]'
              : 'bg-[#FAF8F3]/92 text-[#8E161A] hover:bg-[#8E161A] hover:text-[#FAF8F3]'
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.6} />
        </button>

        {/* Multi-photo indicator pill */}
        {photoCount > 1 && (
          <button
            type="button"
            onClick={() => setActiveProduct(product)}
            className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#25211F]/75 text-[#FAF8F3] text-[0.6rem] tracking-wide hover:bg-[#8E161A] transition-colors cursor-pointer"
          >
            <Images className="w-3 h-3" />
            <span>{photoCount} Photos</span>
          </button>
        )}
      </div>

      {/* Item Details Directly Underneath Photo (matching client reference screenshot) */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.16em] text-[#75472F] truncate">
            {product.electricalCategory || product.powerToolCategory || product.subCategory}
          </p>

          <button
            type="button"
            onClick={() => setActiveProduct(product)}
            className="text-left mt-1 block w-full cursor-pointer"
          >
            <h3 className="font-serif text-[1.02rem] sm:text-[1.18rem] leading-snug text-[#25211F] group-hover:text-[#B91C20] transition-colors">
              {product.name}
            </h3>
          </button>

          {product.sku && (
            <p className="text-[0.7rem] text-[#75472F] mt-0.5 font-mono">
              ({product.sku})
            </p>
          )}

          <p className="text-[0.72rem] sm:text-xs text-[#25211F]/75 mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-3.5 pt-3 border-t border-[#F2EADF] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1">
            <p className="text-sm sm:text-[0.98rem] font-semibold text-[#B91C20] tracking-[0.01em]">
              {formatLKR(product.price)}
            </p>
            <p className="text-[0.62rem] text-[#75472F]/85 truncate">
              {product.woodOrMaterial}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveProduct(product)}
              className="flex-1 sm:flex-none px-2.5 py-1.5 border border-[#B28B68]/45 text-[#8E161A] text-[0.62rem] uppercase tracking-[0.14em] hover:border-[#8E161A] hover:bg-[#FAF8F3] transition-colors inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <Eye className="w-3 h-3" />
              View
            </button>
            <button
              type="button"
              onClick={() => addToCart(product)}
              aria-label={`Add ${product.name} to bag`}
              className="flex-1 sm:flex-none px-2.5 py-1.5 bg-[#8E161A] text-[#FAF8F3] text-[0.62rem] uppercase tracking-[0.14em] hover:bg-[#B91C20] transition-colors inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <ShoppingBag className="w-3 h-3" />
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
});
