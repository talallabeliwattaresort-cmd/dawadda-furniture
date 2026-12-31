import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import type { GalleryProject } from '../../data/kadallaData';
import { ImageUploader } from './ImageUploader';

const GAL_CATS: GalleryProject['category'][] = [
  'Living Rooms',
  'Bedrooms',
  'Dining Rooms',
  'Custom Interiors',
  'Heritage Furniture',
  'Hotels & Villas',
];

const createEmptyGalleryItem = (): GalleryProject => ({
  id: `gal-${Date.now()}`,
  title: '',
  location: 'Kandy — Private Residence',
  category: 'Living Rooms',
  image: '/images/card-living.png',
  gallery: ['/images/card-living.png'],
  aspect: 'wide',
  framed: false,
  description: '',
  materials: 'Seasoned Mahogany, Warm Ivory Linen',
});

export const GalleryAdmin: React.FC = () => {
  const { content, updateGallery } = useSiteContent();
  const [editing, setEditing] = useState<GalleryProject | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    setSaving(true);
    try {
      const next = isNew
        ? [editing, ...content.gallery]
        : content.gallery.map((g) => (g.id === editing.id ? editing : g));
      await updateGallery(next);
      setEditing(null);
      setIsNew(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this project from the gallery?')) return;
    await updateGallery(content.gallery.filter((g) => g.id !== id));
    if (editing?.id === id) setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#25211F]">
            Gallery Page{' '}
            <span className="text-base font-sans text-[#75472F]">({content.gallery.length})</span>
          </h2>
          <p className="text-xs text-[#75472F] mt-1">
            Upload single or multi-photo completed projects shown on /gallery.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#B28B68]/40 text-[#75472F] text-[0.66rem] uppercase tracking-[0.18em] hover:border-[#8E161A] hover:text-[#8E161A]"
          >
            Open Live Page <ExternalLink className="w-3 h-3" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setEditing(createEmptyGalleryItem());
              setIsNew(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8E161A] text-[#FAF8F3] text-[0.68rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Project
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
              {isNew ? 'Add Gallery Project' : `Editing: ${editing.title}`}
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
                Project Title *
              </label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Location / Subtitle
              </label>
              <input
                type="text"
                value={editing.location}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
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
                    category: e.target.value as GalleryProject['category'],
                  })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              >
                {GAL_CATS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
                Masonry Aspect Style
              </label>
              <select
                value={editing.aspect}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    aspect: e.target.value as GalleryProject['aspect'],
                  })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
              >
                <option value="wide">Wide (Curved Corners)</option>
                <option value="tall">Tall (Kandyan Soft Arch)</option>
                <option value="square">Square Editorial</option>
              </select>
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs text-[#25211F] cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(editing.framed)}
              onChange={(e) => setEditing({ ...editing, framed: e.target.checked })}
              className="accent-[#8E161A]"
            />
            Add Kandyan Ornamental Corner Filigree Overlay
          </label>

          <div>
            <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
              Materials & Finishes
            </label>
            <input
              type="text"
              value={editing.materials}
              onChange={(e) => setEditing({ ...editing, materials: e.target.value })}
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#8E161A] mb-1.5">
              Project Description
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

          <ImageUploader
            label="Primary Project Photograph (Cloudflare R2)"
            folder="gallery"
            value={editing.image}
            onChange={(url) =>
              setEditing({
                ...editing,
                image: url,
                gallery: [url, ...(editing.gallery?.slice(1) ?? [])],
              })
            }
          />

          {/* Additional Photos when Clicked */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[0.66rem] uppercase tracking-[0.2em] text-[#8E161A] font-medium">
                Project Photo Set ({(editing.gallery ?? [editing.image]).length})
              </span>
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    ...editing,
                    gallery: [...(editing.gallery ?? [editing.image]), ''],
                  })
                }
                className="text-[0.66rem] uppercase tracking-[0.18em] text-[#B91C20] hover:underline cursor-pointer"
              >
                + Add Photo
              </button>
            </div>
            {(editing.gallery ?? [editing.image]).map((gUrl, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="flex-1">
                  <ImageUploader
                    compact
                    folder="gallery"
                    value={gUrl}
                    onChange={(nextUrl) => {
                      const nextGal = [...(editing.gallery ?? [editing.image])];
                      nextGal[idx] = nextUrl;
                      setEditing({
                        ...editing,
                        image: idx === 0 ? nextUrl : editing.image,
                        gallery: nextGal,
                      });
                    }}
                  />
                </div>
                {(editing.gallery?.length ?? 1) > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        gallery: (editing.gallery ?? []).filter((_, i) => i !== idx),
                      })
                    }
                    className="p-2 text-[#B91C20] hover:bg-[#F2EADF] cursor-pointer"
                    aria-label="Remove project photo"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {content.gallery.map((item) => (
          <div
            key={item.id}
            className="bg-[#FFFFFF] border border-[#B28B68]/25 overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] bg-[#F2EADF] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#B91C20]">
                  {item.category}
                </p>
                <h4 className="font-serif text-lg text-[#25211F] mt-0.5">
                  {item.title}
                </h4>
                <p className="text-[0.7rem] text-[#75472F]">{item.location}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#F2EADF] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditing({ ...item });
                    setIsNew(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="p-2 border border-[#B28B68]/30 text-[#8E161A] hover:bg-[#F2EADF] cursor-pointer"
                  aria-label={`Edit ${item.title}`}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(item.id)}
                  className="p-2 border border-[#B28B68]/30 text-[#B91C20] hover:bg-[#B91C20] hover:text-[#FAF8F3] cursor-pointer"
                  aria-label={`Delete ${item.title}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
