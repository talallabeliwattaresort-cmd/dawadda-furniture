import React, { useState } from 'react';
import { Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import {
  formatLKR,
  type CatalogueTab,
  type ElectricalSubCategory,
  type MainCategory,
  type PowerToolSubCategory,
  type Product,
} from '../../data/kadallaData';
import { ImageUploader } from './ImageUploader';

const MAIN_CATS: MainCategory[] = [
  'Furniture',
  'Electrical & Home Appliances',
  'Power Tools',
  'Mattresses',
];
const SUB_CATS: CatalogueTab[] = [
  'Living Room Sets',
  'Bedroom Sets',
  'Dining Sets',
  'Individual Furniture',
  'Melamine Furniture',
  'Electrical & Home Appliances',
  'Power Tools',
  'Mattresses',
];
const TOOL_CATS: PowerToolSubCategory[] = [
  'Drilling & Fastening',
  'Cutting Tools',
  'Sanding & Finishing',
  'Woodworking Tools',
  'Cordless Tools',
  'Workshop Accessories',
];
const ELECTRICAL_CATS: ElectricalSubCategory[] = [
  'Kitchen Appliances',
  'Washing Machines',
  'Home Appliances',
];

const createEmptyProduct = (): Product => ({
  id: `prod-${Date.now()}`,
  name: '',
  sku: '',
  brand: 'Ivory Furnitures',
  sinhalaSubtitle: '',
  mainCategory: 'Furniture',
  subCategory: 'Individual Furniture',
  price: 125000,
  isDemoPrice: false,
  image: '/images/hero-living.webp',
  gallery: ['/images/hero-living.webp'],
  shortDescription: '',
  description: '',
  woodOrMaterial: 'Solid Seasoned Mahogany',
  finishOptions: ['Deep Heritage Mahogany', 'Warm Satin Teak'],
  dimensions: '',
  specs: [{ label: 'Material', value: 'Solid Hardwood' }],
  badge: '',
});

export const CatalogueAdmin: React.FC = () => {
  const { content, updateProducts } = useSiteContent();
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<string>('All');

  const filtered =
    filter === 'All'
      ? content.products
      : content.products.filter((p) => p.mainCategory === filter);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;

    setSaving(true);
    try {
      const normalized: Product = {
        ...editing,
        gallery:
          editing.gallery.length > 0
            ? editing.gallery.filter(Boolean)
            : [editing.image],
      };

      const nextList = isNew
        ? [normalized, ...content.products]
        : content.products.map((p) => (p.id === normalized.id ? normalized : p));

      await updateProducts(nextList);
      setEditing(null);
      setIsNew(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this product from the catalogue?')) return;
    const nextList = content.products.filter((p) => p.id !== id);
    await updateProducts(nextList);
    if (editing?.id === id) setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl text-[#25211F]">Catalogue Manager</h2>
          <p className="text-xs text-[#75472F] mt-1">
            Add, edit, or delete Furniture, Mattresses & Power Tools. Saved to Firestore.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(createEmptyProduct());
            setIsNew(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8E161A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Product
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {['All', ...MAIN_CATS].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 text-[0.68rem] uppercase tracking-[0.18em] border cursor-pointer ${
              filter === cat
                ? 'border-[#8E161A] bg-[#8E161A] text-[#FAF8F3]'
                : 'border-[#B28B68]/30 bg-[#FFFFFF] text-[#25211F]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Editor Modal / Inline Drawer */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="bg-[#FFFFFF] border border-[#B49361] p-6 sm:p-8 space-y-5 shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-[#B28B68]/20 pb-4">
            <h3 className="font-serif text-2xl text-[#8E161A]">
              {isNew ? 'Create New Product' : `Editing: ${editing.name}`}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-[#75472F] hover:text-[#8E161A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Sinhala Subtitle
              </label>
              <input
                type="text"
                value={editing.sinhalaSubtitle ?? ''}
                onChange={(e) =>
                  setEditing({ ...editing, sinhalaSubtitle: e.target.value })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs font-sinhala"
              />
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Main Category
              </label>
              <select
                value={editing.mainCategory}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    mainCategory: e.target.value as MainCategory,
                  })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              >
                {MAIN_CATS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Catalogue Tab
              </label>
              <select
                value={editing.subCategory}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    subCategory: e.target.value as CatalogueTab,
                  })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              >
                {SUB_CATS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Brand (e.g. Ivory Furnitures, Piyestra, Kingstar, Innovex, Humhon, SMT, Wipro)
              </label>
              <input
                type="text"
                value={editing.brand ?? ''}
                onChange={(e) => setEditing({ ...editing, brand: e.target.value })}
                placeholder="e.g. Innovex, Piyestra, Humhon"
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                SKU / Model Code
              </label>
              <input
                type="text"
                value={editing.sku ?? ''}
                onChange={(e) => setEditing({ ...editing, sku: e.target.value })}
                placeholder="e.g. IRC1810, WMDSAN65PMR"
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs font-mono"
              />
            </div>

            {editing.mainCategory === 'Electrical & Home Appliances' && (
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                  Appliance Category
                </label>
                <select
                  value={editing.electricalCategory ?? 'Kitchen Appliances'}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      electricalCategory: e.target.value as ElectricalSubCategory,
                    })
                  }
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
                >
                  {ELECTRICAL_CATS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {editing.mainCategory === 'Power Tools' && (
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                  Power Tool Discipline
                </label>
                <select
                  value={editing.powerToolCategory ?? 'Woodworking Tools'}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      powerToolCategory: e.target.value as PowerToolSubCategory,
                    })
                  }
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
                >
                  {TOOL_CATS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Price (LKR) *
              </label>
              <input
                type="number"
                required
                min={0}
                value={editing.price}
                onChange={(e) =>
                  setEditing({ ...editing, price: Number(e.target.value) || 0 })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Timber / Material
              </label>
              <input
                type="text"
                value={editing.woodOrMaterial}
                onChange={(e) =>
                  setEditing({ ...editing, woodOrMaterial: e.target.value })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Dimensions / Rating
              </label>
              <input
                type="text"
                value={editing.dimensions}
                onChange={(e) =>
                  setEditing({ ...editing, dimensions: e.target.value })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Badge (optional)
              </label>
              <input
                type="text"
                value={editing.badge ?? ''}
                onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
                placeholder="e.g. Signature Suite"
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
              Short Card Description
            </label>
            <textarea
              rows={2}
              value={editing.shortDescription}
              onChange={(e) =>
                setEditing({ ...editing, shortDescription: e.target.value })
              }
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
              Full Editorial Description
            </label>
            <textarea
              rows={3}
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
            />
          </div>

          {/* Primary Image via Cloudflare R2 */}
          <ImageUploader
            label="Primary Product Image (Cloudflare R2)"
            folder="catalogue"
            value={editing.image}
            onChange={(url) =>
              setEditing({
                ...editing,
                image: url,
                gallery: [url, ...editing.gallery.slice(1)],
              })
            }
          />

          {/* Additional Gallery Images */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[0.66rem] uppercase tracking-[0.2em] text-[#8E161A] font-medium">
                Product Gallery Images ({editing.gallery.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  setEditing({ ...editing, gallery: [...editing.gallery, ''] })
                }
                className="text-[0.66rem] uppercase tracking-[0.18em] text-[#B91C20] hover:underline cursor-pointer"
              >
                + Add Gallery Slot
              </button>
            </div>
            {editing.gallery.map((gUrl, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="flex-1">
                  <ImageUploader
                    compact
                    folder="catalogue"
                    value={gUrl}
                    onChange={(nextUrl) => {
                      const nextGal = [...editing.gallery];
                      nextGal[idx] = nextUrl;
                      setEditing({
                        ...editing,
                        image: idx === 0 ? nextUrl : editing.image,
                        gallery: nextGal,
                      });
                    }}
                  />
                </div>
                {editing.gallery.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        gallery: editing.gallery.filter((_, i) => i !== idx),
                      })
                    }
                    className="p-2 text-[#B91C20] hover:bg-[#F2EADF] cursor-pointer"
                    aria-label="Remove gallery image"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#B28B68]/20">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-5 py-2.5 border border-[#B28B68]/40 text-xs uppercase tracking-[0.18em] text-[#75472F] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#8E161A] text-[#FAF8F3] text-xs uppercase tracking-[0.2em] hover:bg-[#B91C20] disabled:opacity-60 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? 'Saving...' : 'Save to Firestore'}
            </button>
          </div>
        </form>
      )}

      {/* Product List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-[#FFFFFF] border border-[#B28B68]/25 p-4 flex gap-4 items-center"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-20 object-cover bg-[#F2EADF] shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#75472F]">
                {product.mainCategory} · {product.subCategory}
              </p>
              <h4 className="font-serif text-lg text-[#25211F] truncate">
                {product.name}
              </h4>
              <p className="text-xs font-medium text-[#8E161A] mt-0.5">
                {formatLKR(product.price)}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setEditing({ ...product });
                  setIsNew(false);
                }}
                aria-label={`Edit ${product.name}`}
                className="p-2 border border-[#B28B68]/30 text-[#8E161A] hover:bg-[#F2EADF] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(product.id)}
                aria-label={`Delete ${product.name}`}
                className="p-2 border border-[#B28B68]/30 text-[#B91C20] hover:bg-[#B91C20] hover:text-[#FAF8F3] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
