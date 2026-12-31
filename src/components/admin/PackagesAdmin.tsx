import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import type { RoomPackage } from '../../data/kadallaData';
import { ImageUploader } from './ImageUploader';

const PACKAGE_CATS: RoomPackage['category'][] = [
  'Complete Bedroom Packages',
  'Complete Living Room Packages',
  'Complete Dining Room Packages',
  'Newly Married Couple Packages',
  'Complete House Furniture Packages',
  'Luxury Villa & Hotel Packages',
  'Custom Interior Packages',
];

const createEmptyPackage = (): RoomPackage => ({
  id: `pkg-${Date.now()}`,
  name: '',
  category: 'Complete Bedroom Packages',
  tagline: '',
  priceLabel: 'Custom Quotation',
  image: '/images/card-bedroom.png',
  description: '',
  includes: ['King size solid wood bed', 'Two bedside tables'],
  recommendedTimber: ['Seasoned Mahogany', 'Grade-A Teak'],
  leadTime: '4–6 weeks',
});

export const PackagesAdmin: React.FC = () => {
  const { content, updatePackages } = useSiteContent();
  const [editing, setEditing] = useState<RoomPackage | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    setSaving(true);
    try {
      const next = isNew
        ? [editing, ...content.packages]
        : content.packages.map((p) => (p.id === editing.id ? editing : p));
      await updatePackages(next);
      setEditing(null);
      setIsNew(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this room package?')) return;
    await updatePackages(content.packages.filter((p) => p.id !== id));
    if (editing?.id === id) setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#25211F]">
            Packages Page{' '}
            <span className="text-base font-sans text-[#75472F]">({content.packages.length})</span>
          </h2>
          <p className="text-xs text-[#75472F] mt-1">
            Add, edit, or delete complete room, home, villa &amp; custom interior packages shown on /packages.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/packages"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#B28B68]/40 text-[#75472F] text-[0.66rem] uppercase tracking-[0.18em] hover:border-[#8E161A] hover:text-[#8E161A]"
          >
            Open Live Page <ExternalLink className="w-3 h-3" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setEditing(createEmptyPackage());
              setIsNew(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8E161A] text-[#FAF8F3] text-[0.68rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Package
          </button>
        </div>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="bg-[#FFFFFF] border border-[#B49361] p-6 sm:p-8 space-y-5 shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-[#B28B68]/20 pb-4">
            <h3 className="font-serif text-2xl text-[#8E161A]">
              {isNew ? 'Create Room Package' : `Editing: ${editing.name}`}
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
                Package Name *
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
                Category
              </label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as RoomPackage['category'],
                  })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              >
                {PACKAGE_CATS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Price Label
              </label>
              <input
                type="text"
                value={editing.priceLabel}
                onChange={(e) =>
                  setEditing({ ...editing, priceLabel: e.target.value })
                }
                placeholder="From Rs. 545,000 or Custom Quotation"
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Lead Time
              </label>
              <input
                type="text"
                value={editing.leadTime}
                onChange={(e) =>
                  setEditing({ ...editing, leadTime: e.target.value })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
              Tagline
            </label>
            <input
              type="text"
              value={editing.tagline}
              onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
              Description
            </label>
            <textarea
              rows={2}
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
              Package Inclusions (one item per line)
            </label>
            <textarea
              rows={5}
              value={editing.includes.join('\n')}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  includes: e.target.value
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean),
                })
              }
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
              Recommended Timber (comma-separated)
            </label>
            <input
              type="text"
              value={editing.recommendedTimber.join(', ')}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  recommendedTimber: e.target.value
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean),
                })
              }
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
            />
          </div>

          <ImageUploader
            label="Package Showcase Photograph (Cloudflare R2)"
            folder="packages"
            value={editing.image}
            onChange={(url) => setEditing({ ...editing, image: url })}
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-[#B28B68]/20">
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

      <div className="space-y-3">
        {content.packages.map((pkg) => (
          <div
            key={pkg.id}
            className="bg-[#FFFFFF] border border-[#B28B68]/25 p-4 flex flex-col sm:flex-row gap-4 sm:items-center"
          >
            <img
              src={pkg.image}
              alt={pkg.name}
              className="w-full sm:w-28 h-24 sm:h-20 object-cover bg-[#F2EADF] shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#B91C20]">
                {pkg.category}
              </p>
              <h4 className="font-serif text-xl text-[#25211F]">{pkg.name}</h4>
              <p className="text-xs text-[#75472F]">
                {pkg.priceLabel} · {pkg.includes.length} inclusions
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setEditing({ ...pkg });
                  setIsNew(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="p-2 border border-[#B28B68]/30 text-[#8E161A] hover:bg-[#F2EADF] cursor-pointer"
                aria-label={`Edit ${pkg.name}`}
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(pkg.id)}
                className="p-2 border border-[#B28B68]/30 text-[#B91C20] hover:bg-[#B91C20] hover:text-[#FAF8F3] cursor-pointer"
                aria-label={`Delete ${pkg.name}`}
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
