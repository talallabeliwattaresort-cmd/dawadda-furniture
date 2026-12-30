import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Home, Search, SlidersHorizontal, X } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  type CatalogueTab,
  type ElectricalSubCategory,
  type PowerToolSubCategory,
} from '../data/kadallaData';
import { useSiteContent } from '../context/SiteContentContext';
import { ProductCard } from '../components/products/ProductCard';
import { LiyawelaDivider } from '../components/kandyan/KandyanArtwork';
import { PaymentBadges } from '../components/common/PaymentBadges';

type PresetDivision = 'furniture' | 'electrical' | 'power-tools';

interface CataloguePageProps {
  presetDivision?: PresetDivision;
}

const ALL_TABS: CatalogueTab[] = [
  'All Products',
  'Furniture',
  'Melamine Furniture',
  'Electrical & Home Appliances',
  'Power Tools',
  'Mattresses',
  'Living Room Sets',
  'Bedroom Sets',
  'Dining Sets',
  'Individual Furniture',
];

const FURNITURE_SUB_TABS: CatalogueTab[] = [
  'Furniture',
  'Living Room Sets',
  'Bedroom Sets',
  'Dining Sets',
  'Individual Furniture',
  'Melamine Furniture',
  'Mattresses',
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

const ELECTRICAL_SUBS: ElectricalSubCategory[] = [
  'All Appliances',
  'Kitchen Appliances',
  'Washing Machines',
  'Home Appliances',
];

type PriceRange = 'all' | 'under-20k' | '20k-100k' | '100k-300k' | 'above-300k';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const DIVISION_META: Record<
  PresetDivision | 'all',
  {
    docTitle: string;
    docDesc: string;
    breadcrumb: string;
    sinhala: string;
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    subtitle: string;
    brands: string[];
  }
> = {
  furniture: {
    docTitle: 'Furniture Items — Dewadda by Ivory Furnitures and Wood Workers',
    docDesc:
      'Browse all types of solid wood furniture, Piyestra & Kingstar melamine furniture, room sets and mattresses at Dewadda by Ivory Furnitures, Malpana, Kengalle.',
    breadcrumb: 'Furniture Items',
    sinhala: 'සියලුම ආකාරයේ ගෘහ භාණ්ඩ / ලී බඩු · මෙලමයින් භාණ්ඩ',
    eyebrow: 'Furniture Division · Solid Wood & Melamine',
    headingStart: 'All Types of',
    headingItalic: 'Furniture & Melamine',
    subtitle:
      'Explore handcrafted Sri Lankan solid mahogany & teak furniture alongside Piyestra & Kingstar melamine wardrobes, desks, cabinets and comfortable mattresses. Click any item to view multiple photos and full details.',
    brands: ['All Brands', 'Ivory Furnitures', 'Piyestra', 'Kingstar', 'Ivory Sleep'],
  },
  electrical: {
    docTitle: 'Electrical Items & Home Appliances — Dewadda by Ivory Furnitures',
    docDesc:
      'Explore Innovex electrical equipment, rice cookers, semi-automatic washing machines and home appliances at Dewadda by Ivory Furnitures, Kengalle.',
    breadcrumb: 'Electrical Items & Home Appliances',
    sinhala: 'විදුලි උපකරණ සහ ගෘහ උපකරණ — Innovex',
    eyebrow: 'Electrical & Appliances Division · Innovex',
    headingStart: 'Electrical Items &',
    headingItalic: 'Home Appliances',
    subtitle:
      'Genuine Innovex kitchen appliances, rice cookers, top-load washing machines and everyday home electrical equipment. Click any item to inspect multiple photos, SKU code and full specifications.',
    brands: ['All Brands', 'Innovex'],
  },
  'power-tools': {
    docTitle: 'Power Tools (Humhon, SMT & Wipro) — Dewadda by Ivory Furnitures',
    docDesc:
      'Shop Humhon, SMT and Wipro power tools — cordless drills, wood sanders, circular saws, routers and workshop accessories at Dewadda by Ivory Furnitures.',
    breadcrumb: 'Power Tools',
    sinhala: 'වඩු කර්මාන්ත සහ විදුලි උපකරණ — Humhon · SMT · Wipro',
    eyebrow: 'Power Tools Division · Humhon · SMT · Wipro',
    headingStart: 'Professional',
    headingItalic: 'Power Tools',
    subtitle:
      'Dependable Humhon, SMT and Wipro drills, sanders, circular saws, woodworking routers and workshop kits built for craftsmen and home workshops.',
    brands: ['All Brands', 'Humhon', 'SMT', 'Wipro'],
  },
  all: {
    docTitle: 'Full Catalogue — Dewadda by Ivory Furnitures and Wood Workers',
    docDesc:
      'Browse the complete catalogue of Dewadda by Ivory Furnitures: solid wood furniture, Piyestra & Kingstar melamine, Innovex appliances, and Humhon, SMT & Wipro power tools.',
    breadcrumb: 'Catalogue',
    sinhala: 'දෑවැද්ද නිෂ්පාදන නාමාවලිය',
    eyebrow: 'Complete Product Catalogue',
    headingStart: 'Furniture, Appliances',
    headingItalic: '& Power Tools',
    subtitle:
      'Browse solid wood furniture, Piyestra & Kingstar melamine, Innovex home appliances and Humhon, SMT & Wipro power tools. Click any product to view multiple photos and details.',
    brands: ['All Brands', 'Ivory Furnitures', 'Piyestra', 'Kingstar', 'Innovex', 'Humhon', 'SMT', 'Wipro'],
  },
};

export const CataloguePage: React.FC<CataloguePageProps> = ({ presetDivision }) => {
  const meta = DIVISION_META[presetDivision ?? 'all'];
  useDocumentMeta(meta.docTitle, meta.docDesc);

  const { content } = useSiteContent();
  const products = content.products;
  const [searchParams, setSearchParams] = useSearchParams();

  const defaultTab: CatalogueTab =
    presetDivision === 'furniture'
      ? 'Furniture'
      : presetDivision === 'electrical'
        ? 'Electrical & Home Appliances'
        : presetDivision === 'power-tools'
          ? 'Power Tools'
          : ((searchParams.get('tab') as CatalogueTab) || 'All Products');

  const initialTool = (searchParams.get('tool') as PowerToolSubCategory) || 'All Tools';

  const [activeTab, setActiveTab] = useState<CatalogueTab>(
    ALL_TABS.includes(defaultTab) ? defaultTab : 'All Products'
  );
  const [activeBrand, setActiveBrand] = useState<string>('All Brands');
  const [activeToolSub, setActiveToolSub] = useState<PowerToolSubCategory>(
    TOOL_SUBS.includes(initialTool) ? initialTool : 'All Tools'
  );
  const [activeElectricalSub, setActiveElectricalSub] =
    useState<ElectricalSubCategory>('All Appliances');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync tab when navigating between /furniture, /electrical, /power-tools, /catalogue
  useEffect(() => {
    setActiveBrand('All Brands');
    setSearchQuery('');
    setPriceRange('all');
    if (presetDivision === 'furniture') {
      setActiveTab('Furniture');
    } else if (presetDivision === 'electrical') {
      setActiveTab('Electrical & Home Appliances');
    } else if (presetDivision === 'power-tools') {
      setActiveTab('Power Tools');
    } else {
      const paramTab = searchParams.get('tab') as CatalogueTab | null;
      setActiveTab(paramTab && ALL_TABS.includes(paramTab) ? paramTab : 'All Products');
    }
    const paramTool = searchParams.get('tool') as PowerToolSubCategory | null;
    setActiveToolSub(paramTool && TOOL_SUBS.includes(paramTool) ? paramTool : 'All Tools');
    setActiveElectricalSub('All Appliances');
  }, [presetDivision, searchParams]);

  const handleTabChange = (tab: CatalogueTab) => {
    setActiveTab(tab);
    setActiveToolSub('All Tools');
    setActiveElectricalSub('All Appliances');
    if (!presetDivision) {
      const next = new URLSearchParams();
      if (tab !== 'All Products') next.set('tab', tab);
      setSearchParams(next, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeTab === 'Furniture') {
      list = list.filter(
        (p) => p.mainCategory === 'Furniture' || p.mainCategory === 'Mattresses'
      );
    } else if (activeTab === 'Mattresses') {
      list = list.filter((p) => p.mainCategory === 'Mattresses');
    } else if (activeTab === 'Electrical & Home Appliances') {
      list = list.filter((p) => p.mainCategory === 'Electrical & Home Appliances');
      if (activeElectricalSub !== 'All Appliances') {
        list = list.filter((p) => p.electricalCategory === activeElectricalSub);
      }
    } else if (activeTab === 'Power Tools') {
      list = list.filter((p) => p.mainCategory === 'Power Tools');
      if (activeToolSub !== 'All Tools') {
        list = list.filter((p) => p.powerToolCategory === activeToolSub);
      }
    } else if (activeTab !== 'All Products') {
      list = list.filter((p) => p.subCategory === activeTab);
    }

    if (activeBrand !== 'All Brands') {
      list = list.filter(
        (p) => (p.brand || '').toLowerCase() === activeBrand.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.sku || '').toLowerCase().includes(q) ||
          (p.brand || '').toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.woodOrMaterial.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q)
      );
    }

    if (priceRange === 'under-20k') list = list.filter((p) => p.price < 20000);
    if (priceRange === '20k-100k') list = list.filter((p) => p.price >= 20000 && p.price <= 100000);
    if (priceRange === '100k-300k') list = list.filter((p) => p.price > 100000 && p.price <= 300000);
    if (priceRange === 'above-300k') list = list.filter((p) => p.price > 300000);

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [
    products,
    activeTab,
    activeBrand,
    activeToolSub,
    activeElectricalSub,
    searchQuery,
    priceRange,
    sortBy,
  ]);

  const resetFilters = () => {
    setActiveBrand('All Brands');
    setActiveToolSub('All Tools');
    setActiveElectricalSub('All Appliances');
    setSearchQuery('');
    setPriceRange('all');
    setSortBy('featured');
    if (presetDivision === 'furniture') setActiveTab('Furniture');
    else if (presetDivision === 'electrical') setActiveTab('Electrical & Home Appliances');
    else if (presetDivision === 'power-tools') setActiveTab('Power Tools');
    else {
      setActiveTab('All Products');
      setSearchParams({}, { replace: true });
    }
  };

  const visibleTabs =
    presetDivision === 'furniture'
      ? FURNITURE_SUB_TABS
      : presetDivision === 'electrical' || presetDivision === 'power-tools'
        ? null
        : ALL_TABS;

  return (
    <div className="bg-[#FAF8F3] pt-24 sm:pt-32 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* Breadcrumb Trail (matching screenshot 1) */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[#75472F] mb-6"
        >
          <Link to="/" className="inline-flex items-center gap-1 hover:text-[#4B211A]">
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
          <span>&gt;</span>
          <span className="text-[#852E2A] font-medium">{meta.breadcrumb}</span>
          {activeTab !== 'All Products' &&
            activeTab !== 'Furniture' &&
            activeTab !== 'Electrical & Home Appliances' &&
            activeTab !== 'Power Tools' && (
              <>
                <span>&gt;</span>
                <span className="text-[#25211F]">{activeTab}</span>
              </>
            )}
          {activeElectricalSub !== 'All Appliances' && (
            <>
              <span>&gt;</span>
              <span className="text-[#25211F]">{activeElectricalSub}</span>
            </>
          )}
          {activeToolSub !== 'All Tools' && (
            <>
              <span>&gt;</span>
              <span className="text-[#25211F]">{activeToolSub}</span>
            </>
          )}
        </nav>

        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="font-sinhala text-xs text-[#852E2A] mb-2">{meta.sinhala}</p>
            <p className="label-editorial text-[#75472F] mb-2">{meta.eyebrow}</p>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-[1.08]">
              {meta.headingStart}{' '}
              <span className="italic text-[#4B211A]">{meta.headingItalic}</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#75472F] mt-3 leading-relaxed max-w-2xl">
              {meta.subtitle}
            </p>
          </div>
          <div className="shrink-0">
            <PaymentBadges compact />
          </div>
        </div>

        <LiyawelaDivider animate={false} className="my-8" />

        {/* Category Tabs (when on Furniture or All Catalogue) */}
        {visibleTabs && (
          <div
            role="tablist"
            aria-label="Product Sub-Categories"
            className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-[#B28B68]/25"
          >
            {visibleTabs.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  className={`shrink-0 px-4 py-2 text-[0.68rem] uppercase tracking-[0.18em] transition-all cursor-pointer ${
                    active
                      ? 'bg-[#4B211A] text-[#FAF8F3]'
                      : 'bg-transparent text-[#25211F]/75 hover:bg-[#F2EADF] hover:text-[#4B211A]'
                  }`}
                >
                  {tab === 'Furniture' && presetDivision === 'furniture'
                    ? 'All Furniture'
                    : tab}
                </button>
              );
            })}
          </div>
        )}

        {/* Electrical Sub-Categories */}
        {activeTab === 'Electrical & Home Appliances' && (
          <div className="mt-4 p-4 sm:p-5 bg-[#FFFFFF] border border-[#B28B68]/25">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <p className="label-editorial text-[#4B211A]">
                Innovex Electrical &amp; Home Appliances
              </p>
              <span className="text-xs text-[#75472F]">
                Kitchen Appliances · Washing Machines · Everyday Home Essentials
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {ELECTRICAL_SUBS.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setActiveElectricalSub(sub)}
                  className={`px-3.5 py-1.5 text-[0.68rem] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    activeElectricalSub === sub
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

        {/* Power Tools Sub-Categories */}
        {activeTab === 'Power Tools' && (
          <div className="mt-4 p-4 sm:p-5 bg-[#FFFFFF] border border-[#B28B68]/25">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <p className="label-editorial text-[#4B211A]">
                Humhon, SMT &amp; Wipro Power Tools — Filter by Discipline
              </p>
              <span className="text-xs text-[#75472F]">
                Reliable workshop &amp; woodworking tools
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

        {/* Brand Filter Pills */}
        {meta.brands.length > 2 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[0.65rem] uppercase tracking-[0.18em] text-[#75472F] mr-1">
              Brand:
            </span>
            {meta.brands.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => setActiveBrand(brand)}
                className={`px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] rounded-full border transition-colors cursor-pointer ${
                  activeBrand === brand
                    ? 'border-[#4B211A] bg-[#4B211A] text-[#FAF8F3]'
                    : 'border-[#B28B68]/35 bg-[#FFFFFF] text-[#25211F] hover:border-[#4B211A]'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        )}

        {/* Filter & Sort Toolbar */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#75472F] absolute left-3.5 top-1/2 -translate-y-1/2"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by item name, brand, SKU, or material..."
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

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFFFFF] border border-[#B28B68]/35 text-xs uppercase tracking-[0.18em] text-[#4B211A]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {mobileFiltersOpen ? 'Hide Filters' : 'Price & Sort Filters'}
          </button>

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
              <option value="under-20k">Under Rs. 20,000</option>
              <option value="20k-100k">Rs. 20,000 – Rs. 100,000</option>
              <option value="100k-300k">Rs. 100,000 – Rs. 300,000</option>
              <option value="above-300k">Above Rs. 300,000</option>
            </select>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-[#FFFFFF] border border-[#B28B68]/30 px-3.5 py-2.5 text-xs text-[#25211F] focus:outline-none focus:border-[#4B211A]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-5 mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#75472F]">
          <span>
            Showing{' '}
            <strong className="text-[#4B211A] font-medium">
              {filteredProducts.length}
            </strong>{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
          </span>
          <span className="text-[0.7rem]">
            Click any product photo to view multiple photos &amp; full details.
          </span>
        </div>

        {/* 2-Column Mobile / 4-Column Desktop Product Grid (matching screenshot 1) */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-12 text-center">
            <p className="font-serif text-2xl text-[#25211F] mb-2">
              No matching products found
            </p>
            <p className="text-xs text-[#75472F] mb-6">
              Try adjusting your brand filter, price range, or search term.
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
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
