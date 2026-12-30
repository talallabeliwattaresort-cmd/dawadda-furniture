import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  type CatalogueTab,
  type PowerToolSubCategory,
} from '../data/kadallaData';
import { useSiteContent } from '../context/SiteContentContext';
import { ProductCard } from '../components/products/ProductCard';
import { LiyawelaDivider } from '../components/kandyan/KandyanArtwork';

const TABS: CatalogueTab[] = [
  'All Products',
  'Furniture',
  'Mattresses',
  'Power Tools',
  'Living Room Sets',
  'Bedroom Sets',
  'Dining Sets',
  'Individual Furniture',
];

const TOOL_SUBS: PowerToolSubCategory[] = [
  'All Tools',
  'Drilling & Fastening',
  'Cutting Tools',
  'Sanding & Finishing',
  'Woodworking Tools',
  'Cordless Tools',
  'Workshop Accessories',
];

type PriceRange = 'all' | 'under-50k' | '50k-200k' | '200k-500k' | 'above-500k';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export const CataloguePage: React.FC = () => {
  useDocumentMeta(
    'Catalogue — KADALLA Luxury Furniture, Mattresses & Power Tools',
    'Browse KADALLA’s complete catalogue of Sri Lankan solid wood furniture, room sets, luxury orthopedic mattresses and precision woodworking power tools.'
  );

  const { content } = useSiteContent();
  const products = content.products;
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as CatalogueTab) || 'All Products';
  const initialTool = (searchParams.get('tool') as PowerToolSubCategory) || 'All Tools';

  const [activeTab, setActiveTab] = useState<CatalogueTab>(
    TABS.includes(initialTab) ? initialTab : 'All Products'
  );
  const [activeToolSub, setActiveToolSub] = useState<PowerToolSubCategory>(
    TOOL_SUBS.includes(initialTool) ? initialTool : 'All Tools'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const paramTab = searchParams.get('tab') as CatalogueTab | null;
    const paramTool = searchParams.get('tool') as PowerToolSubCategory | null;
    if (paramTab && TABS.includes(paramTab)) {
      setActiveTab(paramTab);
    }
    if (paramTool && TOOL_SUBS.includes(paramTool)) {
      setActiveToolSub(paramTool);
    }
  }, [searchParams]);

  const handleTabChange = (tab: CatalogueTab) => {
    setActiveTab(tab);
    setActiveToolSub('All Tools');
    const next = new URLSearchParams();
    if (tab !== 'All Products') next.set('tab', tab);
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeTab === 'Furniture') {
      list = list.filter((p) => p.mainCategory === 'Furniture');
    } else if (activeTab === 'Mattresses') {
      list = list.filter((p) => p.mainCategory === 'Mattresses');
    } else if (activeTab === 'Power Tools') {
      list = list.filter((p) => p.mainCategory === 'Power Tools');
      if (activeToolSub !== 'All Tools') {
        list = list.filter((p) => p.powerToolCategory === activeToolSub);
      }
    } else if (activeTab !== 'All Products') {
      list = list.filter((p) => p.subCategory === activeTab);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.woodOrMaterial.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q)
      );
    }

    if (priceRange === 'under-50k') list = list.filter((p) => p.price < 50000);
    if (priceRange === '50k-200k') list = list.filter((p) => p.price >= 50000 && p.price <= 200000);
    if (priceRange === '200k-500k') list = list.filter((p) => p.price > 200000 && p.price <= 500000);
    if (priceRange === 'above-500k') list = list.filter((p) => p.price > 500000);

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [products, activeTab, activeToolSub, searchQuery, priceRange, sortBy]);

  const resetFilters = () => {
    setActiveTab('All Products');
    setActiveToolSub('All Tools');
    setSearchQuery('');
    setPriceRange('all');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="bg-[#FAF8F3] pt-28 sm:pt-36 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        {/* Editorial Page Header */}
        <div className="max-w-3xl">
          <p className="font-sinhala text-xs text-[#852E2A] mb-2">
            කැදැල්ල නිෂ්පාදන නාමාවලිය
          </p>
          <p className="label-editorial text-[#75472F] mb-3">The KADALLA Catalogue</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#25211F] leading-[1.06]">
            Heirloom Furniture,{' '}
            <span className="italic text-[#4B211A]">Sleep & Workshop Craft</span>
          </h1>
          <p className="text-sm text-[#75472F] mt-4 leading-relaxed max-w-2xl">
            Explore solid mahogany and teak room sets, individual artisan furniture, orthopedic mattresses and professional woodworking tools. All prices are displayed in Sri Lankan Rupees (LKR) as replaceable demo figures.
          </p>
        </div>

        <LiyawelaDivider animate={false} className="my-10" />

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Product Categories"
          className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-[#B28B68]/25"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => handleTabChange(tab)}
                className={`shrink-0 px-4 py-2 text-[0.7rem] uppercase tracking-[0.2em] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#4B211A] text-[#FAF8F3]'
                    : 'bg-transparent text-[#25211F]/75 hover:bg-[#F2EADF] hover:text-[#4B211A]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Power Tools Sub-Categories (when Power Tools tab active) */}
        {activeTab === 'Power Tools' && (
          <div className="mt-5 p-5 bg-[#FFFFFF] border border-[#B28B68]/25">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <p className="label-editorial text-[#4B211A]">
                Workshop Power Tools — Filter by Discipline
              </p>
              <span className="text-xs text-[#75472F]">
                Engineered for Sri Lankan hardwood workshops
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TOOL_SUBS.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setActiveToolSub(sub)}
                  className={`px-3.5 py-1.5 text-[0.68rem] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    activeToolSub === sub
                      ? 'border-[#852E2A] bg-[#852E2A] text-[#FAF8F3]'
                      : 'border-[#B28B68]/35 bg-[#FAF8F3] text-[#25211F] hover:border-[#4B211A]'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Filter & Sort Toolbar */}
        <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#75472F] absolute left-3.5 top-1/2 -translate-y-1/2"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by piece, timber, or tool..."
              aria-label="Search products"
              className="w-full bg-[#FFFFFF] border border-[#B28B68]/30 pl-10 pr-9 py-2.5 text-xs text-[#25211F] placeholder:text-[#75472F]/60 focus:outline-none focus:border-[#4B211A]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#75472F] hover:text-[#4B211A] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile Filter Trigger */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFFFFF] border border-[#B28B68]/35 text-xs uppercase tracking-[0.18em] text-[#4B211A]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {mobileFiltersOpen ? 'Hide Filters' : 'Price & Sort Filters'}
          </button>

          {/* Desktop / Collapsible Mobile Filters */}
          <div
            className={`${
              mobileFiltersOpen ? 'flex' : 'hidden lg:flex'
            } flex-col sm:flex-row items-stretch sm:items-center gap-3`}
          >
            <select
              aria-label="Filter by price range"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRange)}
              className="bg-[#FFFFFF] border border-[#B28B68]/30 px-3.5 py-2.5 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
            >
              <option value="all">All Prices (LKR)</option>
              <option value="under-50k">Under Rs. 50,000</option>
              <option value="50k-200k">Rs. 50,000 – Rs. 200,000</option>
              <option value="200k-500k">Rs. 200,000 – Rs. 500,000</option>
              <option value="above-500k">Above Rs. 500,000</option>
            </select>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-[#FFFFFF] border border-[#B28B68]/30 px-3.5 py-2.5 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
            >
              <option value="featured">Sort: Curated Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Results Count & Demo Notice */}
        <div className="mt-6 mb-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#75472F]">
          <span>
            Showing <strong className="text-[#4B211A] font-medium">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </span>
          <span className="text-[0.7rem]">
            Note: Displayed prices are demo data in LKR and can be updated centrally.
          </span>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-12 text-center">
            <p className="font-serif text-2xl text-[#25211F] mb-2">
              No matching pieces found
            </p>
            <p className="text-xs text-[#75472F] mb-6">
              Try adjusting your price range, search term, or category tab.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 bg-[#4B211A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#852E2A] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
