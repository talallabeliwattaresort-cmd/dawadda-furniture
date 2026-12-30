import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import type { SiteTextData } from '../../lib/contentService';
import { ImageUploader } from './ImageUploader';

type SubTab = 'hero' | 'categories' | 'collections' | 'craft' | 'about-contact';

export const SiteTextAndMediaAdmin: React.FC = () => {
  const { content, updateSiteText } = useSiteContent();
  const [draft, setDraft] = useState<SiteTextData>(content.siteText);
  const [subTab, setSubTab] = useState<SubTab>('hero');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(content.siteText);
  }, [content.siteText]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSiteText(draft);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl text-[#25211F]">
            Site Text & Media Editor
          </h2>
          <p className="text-xs text-[#75472F] mt-1">
            Edit headlines, Sinhala typography, descriptions, contact details and upload replacement images to Cloudflare R2 for every section.
          </p>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={() => void handleSave()}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#4B211A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#852E2A] disabled:opacity-60 cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          {saving ? 'Saving to Firestore...' : 'Save All Text & Media'}
        </button>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#B28B68]/25 pb-3">
        {[
          { id: 'hero', label: 'Hero Slides (3)' },
          { id: 'categories', label: 'Categories & Spaces' },
          { id: 'collections', label: 'Collections' },
          { id: 'craft', label: 'Interiors & Craftsmanship' },
          { id: 'about-contact', label: 'About, Contact & Footer' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id as SubTab)}
            className={`px-3.5 py-2 text-[0.68rem] uppercase tracking-[0.18em] cursor-pointer ${
              subTab === t.id
                ? 'bg-[#4B211A] text-[#FAF8F3]'
                : 'bg-[#FFFFFF] border border-[#B28B68]/30 text-[#25211F]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* HERO SLIDES */}
      {subTab === 'hero' && (
        <div className="space-y-6">
          {draft.heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 sm:p-6 space-y-4"
            >
              <h3 className="font-serif text-xl text-[#4B211A]">
                Hero Slide 0{idx + 1} — {slide.categoryLabel}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                    Eyebrow
                  </label>
                  <input
                    type="text"
                    value={slide.eyebrow}
                    onChange={(e) => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, eyebrow: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                    Sinhala Accent
                  </label>
                  <input
                    type="text"
                    value={slide.sinhala}
                    onChange={(e) => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, sinhala: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs font-sinhala"
                  />
                </div>
                <div>
                  <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                    Headline Line 1
                  </label>
                  <input
                    type="text"
                    value={slide.titleLine1}
                    onChange={(e) => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, titleLine1: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                    Headline Line 2 (Italic)
                  </label>
                  <input
                    type="text"
                    value={slide.titleLine2}
                    onChange={(e) => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, titleLine2: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                  Supporting Subtitle
                </label>
                <input
                  type="text"
                  value={slide.subtitle}
                  onChange={(e) => {
                    const next = [...draft.heroSlides];
                    next[idx] = { ...slide, subtitle: e.target.value };
                    setDraft({ ...draft, heroSlides: next });
                  }}
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
              </div>
              <ImageUploader
                label={`Slide 0${idx + 1} Full-Screen Photograph (R2)`}
                folder="hero"
                value={slide.image}
                onChange={(url) => {
                  const next = [...draft.heroSlides];
                  next[idx] = { ...slide, image: url };
                  setDraft({ ...draft, heroSlides: next });
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* CATEGORIES & SPACES */}
      {subTab === 'categories' && (
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-[#4B211A]">
              Main 3 Arch Categories (Immediately After Hero)
            </h3>
            {draft.mainCategories.map((cat, idx) => (
              <div
                key={cat.id}
                className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 space-y-3"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={cat.title}
                    onChange={(e) => {
                      const next = [...draft.mainCategories];
                      next[idx] = { ...cat, title: e.target.value };
                      setDraft({ ...draft, mainCategories: next });
                    }}
                    className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                    placeholder="Title"
                  />
                  <input
                    type="text"
                    value={cat.sinhala}
                    onChange={(e) => {
                      const next = [...draft.mainCategories];
                      next[idx] = { ...cat, sinhala: e.target.value };
                      setDraft({ ...draft, mainCategories: next });
                    }}
                    className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs font-sinhala"
                    placeholder="Sinhala"
                  />
                  <input
                    type="text"
                    value={cat.count}
                    onChange={(e) => {
                      const next = [...draft.mainCategories];
                      next[idx] = { ...cat, count: e.target.value };
                      setDraft({ ...draft, mainCategories: next });
                    }}
                    className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                    placeholder="Count label"
                  />
                </div>
                <textarea
                  rows={2}
                  value={cat.description}
                  onChange={(e) => {
                    const next = [...draft.mainCategories];
                    next[idx] = { ...cat, description: e.target.value };
                    setDraft({ ...draft, mainCategories: next });
                  }}
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
                <ImageUploader
                  compact
                  label={`${cat.title} Arch Image (R2)`}
                  folder="categories"
                  value={cat.image}
                  onChange={(url) => {
                    const next = [...draft.mainCategories];
                    next[idx] = { ...cat, image: url };
                    setDraft({ ...draft, mainCategories: next });
                  }}
                />
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-[#4B211A]">
              Shop by Space ({draft.spaces.length} Rooms)
            </h3>
            {draft.spaces.map((space, idx) => (
              <div
                key={space.id}
                className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 space-y-3"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={space.name}
                    onChange={(e) => {
                      const next = [...draft.spaces];
                      next[idx] = { ...space, name: e.target.value };
                      setDraft({ ...draft, spaces: next });
                    }}
                    className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={space.sinhala}
                    onChange={(e) => {
                      const next = [...draft.spaces];
                      next[idx] = { ...space, sinhala: e.target.value };
                      setDraft({ ...draft, spaces: next });
                    }}
                    className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs font-sinhala"
                  />
                  <input
                    type="text"
                    value={space.tagline}
                    onChange={(e) => {
                      const next = [...draft.spaces];
                      next[idx] = { ...space, tagline: e.target.value };
                      setDraft({ ...draft, spaces: next });
                    }}
                    className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={space.description}
                  onChange={(e) => {
                    const next = [...draft.spaces];
                    next[idx] = { ...space, description: e.target.value };
                    setDraft({ ...draft, spaces: next });
                  }}
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
                <ImageUploader
                  compact
                  label={`${space.name} Lifestyle Photograph (R2)`}
                  folder="spaces"
                  value={space.image}
                  onChange={(url) => {
                    const next = [...draft.spaces];
                    next[idx] = { ...space, image: url };
                    setDraft({ ...draft, spaces: next });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* COLLECTIONS */}
      {subTab === 'collections' && (
        <div className="space-y-5">
          {draft.collections.map((col, idx) => (
            <div
              key={col.id}
              className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={col.name}
                  onChange={(e) => {
                    const next = [...draft.collections];
                    next[idx] = { ...col, name: e.target.value };
                    setDraft({ ...draft, collections: next });
                  }}
                  className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                  placeholder="Collection Name"
                />
                <input
                  type="text"
                  value={col.timber}
                  onChange={(e) => {
                    const next = [...draft.collections];
                    next[idx] = { ...col, timber: e.target.value };
                    setDraft({ ...draft, collections: next });
                  }}
                  className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                  placeholder="Timber"
                />
              </div>
              <input
                type="text"
                value={col.atmosphere}
                onChange={(e) => {
                  const next = [...draft.collections];
                  next[idx] = { ...col, atmosphere: e.target.value };
                  setDraft({ ...draft, collections: next });
                }}
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                placeholder="Atmosphere subtitle"
              />
              <textarea
                rows={2}
                value={col.description}
                onChange={(e) => {
                  const next = [...draft.collections];
                  next[idx] = { ...col, description: e.target.value };
                  setDraft({ ...draft, collections: next });
                }}
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <ImageUploader
                  compact
                  label="Main Collection Photo (R2)"
                  folder="collections"
                  value={col.image}
                  onChange={(url) => {
                    const next = [...draft.collections];
                    next[idx] = { ...col, image: url };
                    setDraft({ ...draft, collections: next });
                  }}
                />
                <ImageUploader
                  compact
                  label="Overlapping Detail Thumbnail (R2)"
                  folder="collections"
                  value={col.accentImage}
                  onChange={(url) => {
                    const next = [...draft.collections];
                    next[idx] = { ...col, accentImage: url };
                    setDraft({ ...draft, collections: next });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CUSTOM INTERIORS & CRAFTSMANSHIP */}
      {subTab === 'craft' && (
        <div className="space-y-6">
          <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
            <h3 className="font-serif text-2xl text-[#4B211A]">
              Custom Interiors Cross-Section
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                value={draft.customInteriors.headingLine1}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    customInteriors: {
                      ...draft.customInteriors,
                      headingLine1: e.target.value,
                    },
                  })
                }
                className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={draft.customInteriors.headingLine2}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    customInteriors: {
                      ...draft.customInteriors,
                      headingLine2: e.target.value,
                    },
                  })
                }
                className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              />
            </div>
            <textarea
              rows={3}
              value={draft.customInteriors.description}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  customInteriors: {
                    ...draft.customInteriors,
                    description: e.target.value,
                  },
                })
              }
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
            />
            <ImageUploader
              label="Custom Interiors Architectural Photo (R2)"
              folder="interiors"
              value={draft.customInteriors.image}
              onChange={(url) =>
                setDraft({
                  ...draft,
                  customInteriors: { ...draft.customInteriors, image: url },
                })
              }
            />
          </div>

          <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
            <h3 className="font-serif text-2xl text-[#4B211A]">
              Kandyan Craftsmanship Section
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                value={draft.craftsmanship.headingLine1}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    craftsmanship: {
                      ...draft.craftsmanship,
                      headingLine1: e.target.value,
                    },
                  })
                }
                className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={draft.craftsmanship.headingLine2}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    craftsmanship: {
                      ...draft.craftsmanship,
                      headingLine2: e.target.value,
                    },
                  })
                }
                className="bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              />
            </div>
            <textarea
              rows={2}
              value={draft.craftsmanship.description}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  craftsmanship: {
                    ...draft.craftsmanship,
                    description: e.target.value,
                  },
                })
              }
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={draft.craftsmanship.quote}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  craftsmanship: { ...draft.craftsmanship, quote: e.target.value },
                })
              }
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              placeholder="Atelier Quote"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <ImageUploader
                compact
                label="01 — Hands Carving (R2)"
                folder="craft"
                value={draft.craftsmanship.handsImage}
                onChange={(url) =>
                  setDraft({
                    ...draft,
                    craftsmanship: { ...draft.craftsmanship, handsImage: url },
                  })
                }
              />
              <ImageUploader
                compact
                label="02 — Carved Detail (R2)"
                folder="craft"
                value={draft.craftsmanship.detailImage}
                onChange={(url) =>
                  setDraft({
                    ...draft,
                    craftsmanship: { ...draft.craftsmanship, detailImage: url },
                  })
                }
              />
              <ImageUploader
                compact
                label="03 — Timber Grain (R2)"
                folder="craft"
                value={draft.craftsmanship.grainImage}
                onChange={(url) =>
                  setDraft({
                    ...draft,
                    craftsmanship: { ...draft.craftsmanship, grainImage: url },
                  })
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* ABOUT, COMPANY SECTIONS, CONTACT & FOOTER */}
      {subTab === 'about-contact' && (
        <div className="space-y-6">
          <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
            <h3 className="font-serif text-2xl text-[#4B211A]">
              Vision, Mission, Managing Partners / Co-Founder Message &amp; History
            </h3>
            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                Vision Statement
              </label>
              <textarea
                rows={2}
                value={draft.company.vision}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    company: { ...draft.company, vision: e.target.value },
                  })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                Mission Statement
              </label>
              <textarea
                rows={2}
                value={draft.company.mission}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    company: { ...draft.company, mission: e.target.value },
                  })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                Managing Partners / Co-Founder Message
              </label>
              <textarea
                rows={4}
                value={draft.company.coFounderMessage}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    company: { ...draft.company, coFounderMessage: e.target.value },
                  })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                  Co-Founder / Partner Name
                </label>
                <input
                  type="text"
                  value={draft.company.coFounderAuthor}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      company: { ...draft.company, coFounderAuthor: e.target.value },
                    })
                  }
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                  Role / Title
                </label>
                <input
                  type="text"
                  value={draft.company.coFounderRole}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      company: { ...draft.company, coFounderRole: e.target.value },
                    })
                  }
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
              </div>
            </div>
            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                Company History
              </label>
              <textarea
                rows={4}
                value={draft.company.historyBody}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    company: { ...draft.company, historyBody: e.target.value },
                  })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
            <h3 className="font-serif text-2xl text-[#4B211A]">About Page Story</h3>
            <textarea
              rows={3}
              value={draft.about.storyParagraph1}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  about: { ...draft.about, storyParagraph1: e.target.value },
                })
              }
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
            />
            <textarea
              rows={3}
              value={draft.about.storyParagraph2}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  about: { ...draft.about, storyParagraph2: e.target.value },
                })
              }
              className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
            />
            <ImageUploader
              label="About Hero Photograph (R2)"
              folder="about"
              value={draft.about.heroImage}
              onChange={(url) =>
                setDraft({ ...draft, about: { ...draft.about, heroImage: url } })
              }
            />
          </div>

          <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
            <h3 className="font-serif text-2xl text-[#4B211A]">
              Showroom, Workshop Contact Details &amp; Footer Copy
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                  Telephone Display
                </label>
                <input
                  type="text"
                  value={draft.contact.phoneDisplay}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, phoneDisplay: e.target.value },
                    })
                  }
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                  WhatsApp Number (digits only)
                </label>
                <input
                  type="text"
                  value={draft.contact.whatsappNumber}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, whatsappNumber: e.target.value },
                    })
                  }
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={draft.contact.email}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, email: e.target.value },
                    })
                  }
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                  Google Business Profile URL
                </label>
                <input
                  type="url"
                  value={draft.contact.googleProfileUrl}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, googleProfileUrl: e.target.value },
                    })
                  }
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                  Showroom Address
                </label>
                <input
                  type="text"
                  value={draft.contact.showroomAddress}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, showroomAddress: e.target.value },
                    })
                  }
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                  Workshop Address
                </label>
                <input
                  type="text"
                  value={draft.contact.workshopAddress}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, workshopAddress: e.target.value },
                    })
                  }
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
                />
              </div>
            </div>
            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#4B211A] mb-1">
                Footer Brand Description
              </label>
              <textarea
                rows={2}
                value={draft.footer.description}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    footer: { ...draft.footer, description: e.target.value },
                  })
                }
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
