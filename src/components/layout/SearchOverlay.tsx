import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStoreActions } from '../../context/StoreContext';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatLKR } from '../../data/kadallaData';

const QUICK_TERMS = ['Furniture', 'Piyestra', 'Kingstar', 'Innovex', 'Humhon', 'SMT', 'Wipro'];

export const SearchOverlay: React.FC = () => {
  const { setSearchOpen, setActiveProduct } = useStoreActions();
  const { content } = useSiteContent();
  const products = content.products;
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q) ||
        p.mainCategory.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.woodOrMaterial.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[85] bg-[#FAF8F3] overflow-y-auto animate-[fadeIn_0.18s_ease-out]"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 py-8">
        <div className="flex items-center justify-between mb-10">
          <span className="label-editorial text-[#75472F]">Search Dewadda by Ivory Furnitures</span>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close Search"
            className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-[#8E161A] hover:text-[#B91C20] cursor-pointer"
          >
            <span>Close</span>
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        <div className="relative border-b border-[#8E161A]/30 pb-3 mb-8">
          <Search
            className="w-5 h-5 text-[#75472F] absolute left-0 top-1/2 -translate-y-1/2"
            strokeWidth={1.4}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search furniture, Piyestra, Kingstar, Innovex, Humhon, SMT, Wipro or SKU..."
            className="w-full bg-transparent pl-9 pr-4 py-2 font-serif text-2xl sm:text-3xl text-[#25211F] placeholder:text-[#75472F]/45 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2.5 mb-10">
          {QUICK_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-4 py-1.5 rounded-full border border-[#B28B68]/40 text-[0.7rem] uppercase tracking-[0.18em] text-[#8E161A] hover:bg-[#8E161A] hover:text-[#FAF8F3] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#75472F]">
            {query ? `${results.length} Matching Pieces` : 'Curated Highlights'}
          </p>
          <Link
            to="/catalogue"
            onClick={() => setSearchOpen(false)}
            className="inline-flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.2em] text-[#8E161A] hover:text-[#B91C20]"
          >
            View Full Catalogue <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {results.length === 0 ? (
          <p className="font-serif text-xl text-[#75472F] py-10">
            No pieces matched “{query}”. Try searching by wood type, brand, or room.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {results.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setActiveProduct(product);
                }}
                className="group text-left bg-[#FFFFFF] border border-[#B28B68]/20 p-3 hover:border-[#B49361] transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F2EADF] mb-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  />
                </div>
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#75472F]">
                  {product.subCategory}
                </p>
                <h3 className="font-serif text-lg text-[#25211F] mt-0.5 group-hover:text-[#B91C20] transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-[#8E161A] mt-1 font-medium">
                  {formatLKR(product.price)}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
