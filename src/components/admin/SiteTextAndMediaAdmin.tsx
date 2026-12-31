import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import type { SiteTextData } from '../../lib/contentService';
import { ImageUploader } from './ImageUploader';

export type PageEditorMode = 'home' | 'about' | 'contact-footer';

type HomeSectionId =
  | 'hero'
  | 'intro'
  | 'categories'
  | 'vision-mission'
  | 'cofounder-history'
  | 'spaces'
  | 'collections'
  | 'custom-interiors'
  | 'craftsmanship'
  | 'careers';

type AboutSectionId = 'story' | 'journey' | 'philosophy';
type ContactSectionId = 'phones' | 'addresses' | 'hours' | 'footer';

const HOME_SECTIONS: { id: HomeSectionId; step: string; label: string }[] = [
  { id: 'hero', step: '01', label: 'Hero Banner Slides' },
  { id: 'intro', step: '02', label: 'Introduction Banner' },
  { id: 'categories', step: '03', label: 'Core Divisions (3 Arches)' },
  { id: 'vision-mission', step: '04', label: 'Vision & Mission' },
  { id: 'cofounder-history', step: '05', label: 'Co-Founder & History' },
  { id: 'spaces', step: '06', label: 'Shop by Space (6 Rooms)' },
  { id: 'collections', step: '07', label: 'Signature Collections' },
  { id: 'custom-interiors', step: '08', label: 'Custom Workshop Showcase' },
  { id: 'craftsmanship', step: '09', label: 'Kandyan Craftsmanship' },
  { id: 'careers', step: '10', label: 'Careers Section' },
];

const ABOUT_SECTIONS: { id: AboutSectionId; step: string; label: string }[] = [
  { id: 'story', step: '01', label: 'Page Banner & Brand Story' },
  { id: 'journey', step: '02', label: 'Craftsmanship Journey (4 Steps)' },
  { id: 'philosophy', step: '03', label: 'Philosophy & Craft Statements' },
];

const CONTACT_SECTIONS: { id: ContactSectionId; step: string; label: string }[] = [
  { id: 'phones', step: '01', label: 'Phones, WhatsApp & Email' },
  { id: 'addresses', step: '02', label: 'Showroom, Workshop & Reg. Nos' },
  { id: 'hours', step: '03', label: 'Opening Hours' },
  { id: 'footer', step: '04', label: 'Global Footer Copy' },
];

const INPUT_CLASS =
  'w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3 py-2 text-xs text-[#25211F] focus:outline-none focus:border-[#8E161A]';
const LABEL_CLASS =
  'block text-[0.64rem] uppercase tracking-[0.18em] text-[#8E161A] font-medium mb-1';

interface SiteTextAndMediaAdminProps {
  pageMode: PageEditorMode;
}

export const SiteTextAndMediaAdmin: React.FC<SiteTextAndMediaAdminProps> = ({
  pageMode,
}) => {
  const { content, updateSiteText } = useSiteContent();
  const [draft, setDraft] = useState<SiteTextData>(content.siteText);
  const [syncedSource, setSyncedSource] = useState<SiteTextData>(content.siteText);
  const [homeSection, setHomeSection] = useState<HomeSectionId>('hero');
  const [aboutSection, setAboutSection] = useState<AboutSectionId>('story');
  const [contactSection, setContactSection] = useState<ContactSectionId>('phones');
  const [saving, setSaving] = useState(false);

  // Sync draft when backend reloads fresh siteText (without cascading useEffect setState)
  if (content.siteText !== syncedSource) {
    setSyncedSource(content.siteText);
    setDraft(content.siteText);
  }

  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(content.siteText),
    [draft, content.siteText]
  );

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSiteText(draft);
    } finally {
      setSaving(false);
    }
  };

  const pageMeta =
    pageMode === 'home'
      ? {
          title: 'Home Page — Section by Section',
          subtitle:
            'Edit every section of the Home Page in exact top-to-bottom order, including text, Sinhala accents, lists, and uploaded photos.',
          livePath: '/',
          liveLabel: 'Open Home Page',
        }
      : pageMode === 'about'
        ? {
            title: 'About Page — Section by Section',
            subtitle:
              'Edit the About Page banner, brand story, hero photo, 4-step craftsmanship journey, and philosophy statements.',
            livePath: '/about',
            liveLabel: 'Open About Page',
          }
        : {
            title: 'Contact Page & Global Footer',
            subtitle:
              'Edit showroom & workshop addresses, telephone & WhatsApp numbers, business registration numbers, opening hours, and footer copy.',
            livePath: '/contact',
            liveLabel: 'Open Contact Page',
          };

  return (
    <div className="space-y-6">
      {/* Page Header + Sticky Save Controls */}
      <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-20 shadow-sm">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#25211F]">
              {pageMeta.title}
            </h2>
            {hasUnsavedChanges && (
              <span className="px-2.5 py-0.5 bg-[#B91C20]/10 border border-[#B91C20]/40 text-[#B91C20] text-[0.62rem] uppercase tracking-[0.18em]">
                Unsaved Changes
              </span>
            )}
          </div>
          <p className="text-xs text-[#75472F] mt-1">{pageMeta.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to={pageMeta.livePath}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#B28B68]/40 text-[#75472F] text-[0.66rem] uppercase tracking-[0.18em] hover:border-[#8E161A] hover:text-[#8E161A]"
          >
            {pageMeta.liveLabel} <ExternalLink className="w-3 h-3" />
          </Link>
          {hasUnsavedChanges && (
            <button
              type="button"
              onClick={() => setDraft(content.siteText)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#B28B68]/40 text-[#75472F] text-[0.66rem] uppercase tracking-[0.18em] hover:bg-[#FAF8F3] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Discard
            </button>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8E161A] text-[#FAF8F3] text-[0.68rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Section Selector Pills (ordered exactly like the live page) */}
      {pageMode === 'home' && (
        <div className="flex flex-wrap gap-2">
          {HOME_SECTIONS.map((s) => {
            const active = homeSection === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setHomeSection(s.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-[0.68rem] uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#8E161A] border-[#8E161A] text-[#FAF8F3]'
                    : 'bg-[#FFFFFF] border-[#B28B68]/30 text-[#25211F] hover:border-[#8E161A]'
                }`}
              >
                <span
                  className={`font-mono text-[0.62rem] ${
                    active ? 'text-[#D4AF37]' : 'text-[#B91C20]'
                  }`}
                >
                  {s.step}
                </span>
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      {pageMode === 'about' && (
        <div className="flex flex-wrap gap-2">
          {ABOUT_SECTIONS.map((s) => {
            const active = aboutSection === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setAboutSection(s.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-[0.68rem] uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#8E161A] border-[#8E161A] text-[#FAF8F3]'
                    : 'bg-[#FFFFFF] border-[#B28B68]/30 text-[#25211F] hover:border-[#8E161A]'
                }`}
              >
                <span
                  className={`font-mono text-[0.62rem] ${
                    active ? 'text-[#D4AF37]' : 'text-[#B91C20]'
                  }`}
                >
                  {s.step}
                </span>
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      {pageMode === 'contact-footer' && (
        <div className="flex flex-wrap gap-2">
          {CONTACT_SECTIONS.map((s) => {
            const active = contactSection === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setContactSection(s.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-[0.68rem] uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#8E161A] border-[#8E161A] text-[#FAF8F3]'
                    : 'bg-[#FFFFFF] border-[#B28B68]/30 text-[#25211F] hover:border-[#8E161A]'
                }`}
              >
                <span
                  className={`font-mono text-[0.62rem] ${
                    active ? 'text-[#D4AF37]' : 'text-[#B91C20]'
                  }`}
                >
                  {s.step}
                </span>
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      {/* ==================== HOME PAGE SECTIONS ==================== */}
      {pageMode === 'home' && homeSection === 'hero' && (
        <div className="space-y-5">
          {draft.heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 sm:p-6 space-y-4"
            >
              <h3 className="font-serif text-xl text-[#8E161A]">
                Hero Slide 0{idx + 1} — {slide.categoryLabel}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Eyebrow</label>
                  <input
                    type="text"
                    value={slide.eyebrow}
                    onChange={(e) => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, eyebrow: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Sinhala Accent</label>
                  <input
                    type="text"
                    value={slide.sinhala}
                    onChange={(e) => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, sinhala: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className={`${INPUT_CLASS} font-sinhala`}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Headline Line 1</label>
                  <input
                    type="text"
                    value={slide.titleLine1}
                    onChange={(e) => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, titleLine1: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Headline Line 2 (Italic Gold)</label>
                  <input
                    type="text"
                    value={slide.titleLine2}
                    onChange={(e) => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, titleLine2: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Bottom Tab Label</label>
                  <input
                    type="text"
                    value={slide.categoryLabel}
                    onChange={(e) => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, categoryLabel: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Button Destination Link</label>
                  <input
                    type="text"
                    value={slide.ctaLink}
                    onChange={(e) => {
                      const next = [...draft.heroSlides];
                      next[idx] = { ...slide, ctaLink: e.target.value };
                      setDraft({ ...draft, heroSlides: next });
                    }}
                    className={INPUT_CLASS}
                    placeholder="/furniture"
                  />
                </div>
              </div>
              <div>
                <label className={LABEL_CLASS}>Supporting Subtitle</label>
                <textarea
                  rows={2}
                  value={slide.subtitle}
                  onChange={(e) => {
                    const next = [...draft.heroSlides];
                    next[idx] = { ...slide, subtitle: e.target.value };
                    setDraft({ ...draft, heroSlides: next });
                  }}
                  className={INPUT_CLASS}
                />
              </div>
              <ImageUploader
                label={`Slide 0${idx + 1} Full-Screen Photograph`}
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

      {pageMode === 'home' && homeSection === 'intro' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
          <h3 className="font-serif text-2xl text-[#8E161A]">
            Section 02 — Royal Perahera Red Introduction Banner
          </h3>
          <div>
            <label className={LABEL_CLASS}>Introduction Heading</label>
            <input
              type="text"
              value={draft.company.introductionHeading}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  company: { ...draft.company, introductionHeading: e.target.value },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Introduction Paragraph</label>
            <textarea
              rows={4}
              value={draft.company.introductionBody}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  company: { ...draft.company, introductionBody: e.target.value },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>
      )}

      {pageMode === 'home' && homeSection === 'categories' && (
        <div className="space-y-4">
          {draft.mainCategories.map((cat, idx) => (
            <div
              key={cat.id}
              className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 sm:p-6 space-y-4"
            >
              <h3 className="font-serif text-xl text-[#8E161A]">
                Division 0{idx + 1} — {cat.title}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className={LABEL_CLASS}>Title</label>
                  <input
                    type="text"
                    value={cat.title}
                    onChange={(e) => {
                      const next = [...draft.mainCategories];
                      next[idx] = { ...cat, title: e.target.value };
                      setDraft({ ...draft, mainCategories: next });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Sinhala Label</label>
                  <input
                    type="text"
                    value={cat.sinhala}
                    onChange={(e) => {
                      const next = [...draft.mainCategories];
                      next[idx] = { ...cat, sinhala: e.target.value };
                      setDraft({ ...draft, mainCategories: next });
                    }}
                    className={`${INPUT_CLASS} font-sinhala`}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Subtitle / Brands Label</label>
                  <input
                    type="text"
                    value={cat.count}
                    onChange={(e) => {
                      const next = [...draft.mainCategories];
                      next[idx] = { ...cat, count: e.target.value };
                      setDraft({ ...draft, mainCategories: next });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
              <div>
                <label className={LABEL_CLASS}>Description</label>
                <textarea
                  rows={2}
                  value={cat.description}
                  onChange={(e) => {
                    const next = [...draft.mainCategories];
                    next[idx] = { ...cat, description: e.target.value };
                    setDraft({ ...draft, mainCategories: next });
                  }}
                  className={INPUT_CLASS}
                />
              </div>
              <ImageUploader
                compact
                label={`${cat.title} Arch Photo`}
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
      )}

      {pageMode === 'home' && homeSection === 'vision-mission' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-5">
          <h3 className="font-serif text-2xl text-[#8E161A]">
            Section 04 — Vision &amp; Mission (Shared with About Page)
          </h3>
          <div>
            <label className={LABEL_CLASS}>Our Vision Statement</label>
            <textarea
              rows={3}
              value={draft.company.vision}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  company: { ...draft.company, vision: e.target.value },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Our Mission Statement</label>
            <textarea
              rows={3}
              value={draft.company.mission}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  company: { ...draft.company, mission: e.target.value },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>
      )}

      {pageMode === 'home' && homeSection === 'cofounder-history' && (
        <div className="space-y-5">
          <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
            <h3 className="font-serif text-2xl text-[#8E161A]">
              Managing Partners / Co-Founder Message
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLASS}>Section Eyebrow Title</label>
                <input
                  type="text"
                  value={draft.company.coFounderTitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      company: { ...draft.company, coFounderTitle: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Heading Subtitle</label>
                <input
                  type="text"
                  value={draft.company.coFounderSubtitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      company: { ...draft.company, coFounderSubtitle: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Partner / Co-Founder Name</label>
                <input
                  type="text"
                  value={draft.company.coFounderAuthor}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      company: { ...draft.company, coFounderAuthor: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Role / Title</label>
                <input
                  type="text"
                  value={draft.company.coFounderRole}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      company: { ...draft.company, coFounderRole: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>
            <div>
              <label className={LABEL_CLASS}>Message Text</label>
              <textarea
                rows={5}
                value={draft.company.coFounderMessage}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    company: { ...draft.company, coFounderMessage: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
            <h3 className="font-serif text-2xl text-[#8E161A]">Our History</h3>
            <div>
              <label className={LABEL_CLASS}>History Heading</label>
              <input
                type="text"
                value={draft.company.historyHeading}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    company: { ...draft.company, historyHeading: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>History Narrative</label>
              <textarea
                rows={5}
                value={draft.company.historyBody}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    company: { ...draft.company, historyBody: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </div>
      )}

      {pageMode === 'home' && homeSection === 'spaces' && (
        <div className="space-y-4">
          {draft.spaces.map((space, idx) => (
            <div
              key={space.id}
              className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 sm:p-6 space-y-3"
            >
              <h3 className="font-serif text-xl text-[#8E161A]">
                Room 0{idx + 1} — {space.name}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className={LABEL_CLASS}>Room Name</label>
                  <input
                    type="text"
                    value={space.name}
                    onChange={(e) => {
                      const next = [...draft.spaces];
                      next[idx] = { ...space, name: e.target.value };
                      setDraft({ ...draft, spaces: next });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Sinhala Name</label>
                  <input
                    type="text"
                    value={space.sinhala}
                    onChange={(e) => {
                      const next = [...draft.spaces];
                      next[idx] = { ...space, sinhala: e.target.value };
                      setDraft({ ...draft, spaces: next });
                    }}
                    className={`${INPUT_CLASS} font-sinhala`}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Tagline</label>
                  <input
                    type="text"
                    value={space.tagline}
                    onChange={(e) => {
                      const next = [...draft.spaces];
                      next[idx] = { ...space, tagline: e.target.value };
                      setDraft({ ...draft, spaces: next });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
              <div>
                <label className={LABEL_CLASS}>Description</label>
                <textarea
                  rows={2}
                  value={space.description}
                  onChange={(e) => {
                    const next = [...draft.spaces];
                    next[idx] = { ...space, description: e.target.value };
                    setDraft({ ...draft, spaces: next });
                  }}
                  className={INPUT_CLASS}
                />
              </div>
              <ImageUploader
                compact
                label={`${space.name} Lifestyle Photograph`}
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
      )}

      {pageMode === 'home' && homeSection === 'collections' && (
        <div className="space-y-5">
          {draft.collections.map((col, idx) => (
            <div
              key={col.id}
              className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 sm:p-6 space-y-4"
            >
              <h3 className="font-serif text-xl text-[#8E161A]">
                Collection 0{idx + 1} — {col.name}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className={LABEL_CLASS}>Collection Name</label>
                  <input
                    type="text"
                    value={col.name}
                    onChange={(e) => {
                      const next = [...draft.collections];
                      next[idx] = { ...col, name: e.target.value };
                      setDraft({ ...draft, collections: next });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Timber / Material</label>
                  <input
                    type="text"
                    value={col.timber}
                    onChange={(e) => {
                      const next = [...draft.collections];
                      next[idx] = { ...col, timber: e.target.value };
                      setDraft({ ...draft, collections: next });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
              <div>
                <label className={LABEL_CLASS}>Atmosphere Subtitle</label>
                <input
                  type="text"
                  value={col.atmosphere}
                  onChange={(e) => {
                    const next = [...draft.collections];
                    next[idx] = { ...col, atmosphere: e.target.value };
                    setDraft({ ...draft, collections: next });
                  }}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Description</label>
                <textarea
                  rows={2}
                  value={col.description}
                  onChange={(e) => {
                    const next = [...draft.collections];
                    next[idx] = { ...col, description: e.target.value };
                    setDraft({ ...draft, collections: next });
                  }}
                  className={INPUT_CLASS}
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <ImageUploader
                  compact
                  label="Main Collection Photo"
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
                  label="Overlapping Detail Thumbnail"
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

      {pageMode === 'home' && homeSection === 'custom-interiors' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
          <h3 className="font-serif text-2xl text-[#8E161A]">
            Section 08 — Custom Manufacturing &amp; Workshop Showcase
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Eyebrow Label</label>
              <input
                type="text"
                value={draft.customInteriors.eyebrow}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    customInteriors: { ...draft.customInteriors, eyebrow: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>CTA Button Label</label>
              <input
                type="text"
                value={draft.customInteriors.ctaLabel}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    customInteriors: { ...draft.customInteriors, ctaLabel: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Heading Line 1</label>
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
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Heading Line 2 (Italic Red)</label>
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
                className={INPUT_CLASS}
              />
            </div>
          </div>
          <div>
            <label className={LABEL_CLASS}>Description</label>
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
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Capabilities Checklist (one per line)</label>
            <textarea
              rows={5}
              value={draft.customInteriors.capabilities.join('\n')}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  customInteriors: {
                    ...draft.customInteriors,
                    capabilities: e.target.value.split('\n').filter(Boolean),
                  },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
          <ImageUploader
            label="Custom Interiors Architectural Photograph"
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
      )}

      {pageMode === 'home' && homeSection === 'craftsmanship' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
          <h3 className="font-serif text-2xl text-[#8E161A]">
            Section 09 — Kandyan Craftsmanship (Primary Perahera Red Section)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Sinhala Line</label>
              <input
                type="text"
                value={draft.craftsmanship.sinhala}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    craftsmanship: { ...draft.craftsmanship, sinhala: e.target.value },
                  })
                }
                className={`${INPUT_CLASS} font-sinhala`}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Eyebrow Label</label>
              <input
                type="text"
                value={draft.craftsmanship.eyebrow}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    craftsmanship: { ...draft.craftsmanship, eyebrow: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Heading Line 1</label>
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
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Heading Line 2 (Italic Gold)</label>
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
                className={INPUT_CLASS}
              />
            </div>
          </div>
          <div>
            <label className={LABEL_CLASS}>Craftsmanship Description</label>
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
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Sesatha Box Quote</label>
            <input
              type="text"
              value={draft.craftsmanship.quote}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  craftsmanship: { ...draft.craftsmanship, quote: e.target.value },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
            <ImageUploader
              compact
              label="01 — Hands Carving"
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
              label="02 — Carved Detail"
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
              label="03 — Timber Grain"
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
      )}

      {pageMode === 'home' && homeSection === 'careers' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-serif text-2xl text-[#8E161A]">
              Section 10 — Careers &amp; Open Roles
            </h3>
            <button
              type="button"
              onClick={() =>
                setDraft({
                  ...draft,
                  company: {
                    ...draft.company,
                    careerOpenings: [
                      ...draft.company.careerOpenings,
                      {
                        role: 'New Role Title',
                        location: 'Malpana, Kengalle',
                        type: 'Full-Time',
                      },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#8E161A] text-[#FAF8F3] text-[0.65rem] uppercase tracking-[0.18em] hover:bg-[#B91C20] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Job Opening
            </button>
          </div>
          <div>
            <label className={LABEL_CLASS}>Careers Heading</label>
            <input
              type="text"
              value={draft.company.careersHeading}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  company: { ...draft.company, careersHeading: e.target.value },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Careers Intro</label>
            <textarea
              rows={2}
              value={draft.company.careersBody}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  company: { ...draft.company, careersBody: e.target.value },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
          <div className="space-y-3">
            {draft.company.careerOpenings.map((job, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end bg-[#FAF8F3] border border-[#B28B68]/25 p-3.5"
              >
                <div className="sm:col-span-5">
                  <label className={LABEL_CLASS}>Role Title</label>
                  <input
                    type="text"
                    value={job.role}
                    onChange={(e) => {
                      const next = [...draft.company.careerOpenings];
                      next[idx] = { ...job, role: e.target.value };
                      setDraft({
                        ...draft,
                        company: { ...draft.company, careerOpenings: next },
                      });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className={LABEL_CLASS}>Location</label>
                  <input
                    type="text"
                    value={job.location}
                    onChange={(e) => {
                      const next = [...draft.company.careerOpenings];
                      next[idx] = { ...job, location: e.target.value };
                      setDraft({
                        ...draft,
                        company: { ...draft.company, careerOpenings: next },
                      });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>Type</label>
                  <input
                    type="text"
                    value={job.type}
                    onChange={(e) => {
                      const next = [...draft.company.careerOpenings];
                      next[idx] = { ...job, type: e.target.value };
                      setDraft({
                        ...draft,
                        company: { ...draft.company, careerOpenings: next },
                      });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        company: {
                          ...draft.company,
                          careerOpenings: draft.company.careerOpenings.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      })
                    }
                    className="p-2 text-[#B91C20] hover:bg-[#FFFFFF] border border-[#B28B68]/25 cursor-pointer"
                    aria-label="Remove job opening"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== ABOUT PAGE SECTIONS ==================== */}
      {pageMode === 'about' && aboutSection === 'story' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
          <h3 className="font-serif text-2xl text-[#8E161A]">
            About Page Banner &amp; Brand Story
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Sinhala Motto</label>
              <input
                type="text"
                value={draft.about.sinhala}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, sinhala: e.target.value } })
                }
                className={`${INPUT_CLASS} font-sinhala`}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Eyebrow Label</label>
              <input
                type="text"
                value={draft.about.eyebrow}
                onChange={(e) =>
                  setDraft({ ...draft, about: { ...draft.about, eyebrow: e.target.value } })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Heading Line 1</label>
              <input
                type="text"
                value={draft.about.headingLine1}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    about: { ...draft.about, headingLine1: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Heading Line 2 (Italic)</label>
              <input
                type="text"
                value={draft.about.headingLine2}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    about: { ...draft.about, headingLine2: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
          <div>
            <label className={LABEL_CLASS}>Story Paragraph 1</label>
            <textarea
              rows={3}
              value={draft.about.storyParagraph1}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  about: { ...draft.about, storyParagraph1: e.target.value },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Story Paragraph 2</label>
            <textarea
              rows={3}
              value={draft.about.storyParagraph2}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  about: { ...draft.about, storyParagraph2: e.target.value },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
          <ImageUploader
            label="About Page Feature Photograph"
            folder="about"
            value={draft.about.heroImage}
            onChange={(url) =>
              setDraft({ ...draft, about: { ...draft.about, heroImage: url } })
            }
          />
        </div>
      )}

      {pageMode === 'about' && aboutSection === 'journey' && (
        <div className="space-y-4">
          {draft.about.journeySteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] border border-[#B28B68]/25 p-5 space-y-3"
            >
              <h3 className="font-serif text-xl text-[#8E161A]">
                Step {step.step} — {step.title}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className={LABEL_CLASS}>Step Number</label>
                  <input
                    type="text"
                    value={step.step}
                    onChange={(e) => {
                      const next = [...draft.about.journeySteps];
                      next[idx] = { ...step, step: e.target.value };
                      setDraft({
                        ...draft,
                        about: { ...draft.about, journeySteps: next },
                      });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Step Title</label>
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => {
                      const next = [...draft.about.journeySteps];
                      next[idx] = { ...step, title: e.target.value };
                      setDraft({
                        ...draft,
                        about: { ...draft.about, journeySteps: next },
                      });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Sinhala Subtitle</label>
                  <input
                    type="text"
                    value={step.sinhala}
                    onChange={(e) => {
                      const next = [...draft.about.journeySteps];
                      next[idx] = { ...step, sinhala: e.target.value };
                      setDraft({
                        ...draft,
                        about: { ...draft.about, journeySteps: next },
                      });
                    }}
                    className={`${INPUT_CLASS} font-sinhala`}
                  />
                </div>
              </div>
              <div>
                <label className={LABEL_CLASS}>Step Description</label>
                <textarea
                  rows={2}
                  value={step.description}
                  onChange={(e) => {
                    const next = [...draft.about.journeySteps];
                    next[idx] = { ...step, description: e.target.value };
                    setDraft({
                      ...draft,
                      about: { ...draft.about, journeySteps: next },
                    });
                  }}
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {pageMode === 'about' && aboutSection === 'philosophy' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-5">
          <h3 className="font-serif text-2xl text-[#8E161A]">
            Philosophy &amp; Craftsmanship Statements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className={LABEL_CLASS}>Philosophy Heading</label>
                <input
                  type="text"
                  value={draft.about.philosophyTitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: { ...draft.about, philosophyTitle: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Philosophy Body</label>
                <textarea
                  rows={3}
                  value={draft.about.philosophyBody}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: { ...draft.about, philosophyBody: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className={LABEL_CLASS}>Craft Heading</label>
                <input
                  type="text"
                  value={draft.about.craftTitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: { ...draft.about, craftTitle: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Craft Body</label>
                <textarea
                  rows={3}
                  value={draft.about.craftBody}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: { ...draft.about, craftBody: e.target.value },
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== CONTACT PAGE & FOOTER SECTIONS ==================== */}
      {pageMode === 'contact-footer' && contactSection === 'phones' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
          <h3 className="font-serif text-2xl text-[#8E161A]">
            Contact Numbers, WhatsApp &amp; Email
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Registered Business Name</label>
              <input
                type="text"
                value={draft.contact.businessName}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, businessName: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Brand Display Name</label>
              <input
                type="text"
                value={draft.contact.brandName}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, brandName: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Telephone Display Line</label>
              <input
                type="text"
                value={draft.contact.phoneDisplay}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, phoneDisplay: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>WhatsApp Number (digits only, e.g. 94712189014)</label>
              <input
                type="text"
                value={draft.contact.whatsappNumber}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, whatsappNumber: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Email Address</label>
              <input
                type="email"
                value={draft.contact.email}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, email: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Google Business Profile URL</label>
              <input
                type="url"
                value={draft.contact.googleProfileUrl}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, googleProfileUrl: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
          <div>
            <label className={LABEL_CLASS}>Individual Telephone Numbers (one per line)</label>
            <textarea
              rows={3}
              value={draft.contact.phones.join('\n')}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  contact: {
                    ...draft.contact,
                    phones: e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>
      )}

      {pageMode === 'contact-footer' && contactSection === 'addresses' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
          <h3 className="font-serif text-2xl text-[#8E161A]">
            Showroom, Workshop Addresses &amp; Registration
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Showroom Address</label>
              <textarea
                rows={2}
                value={draft.contact.showroomAddress}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, showroomAddress: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Workshop Address</label>
              <textarea
                rows={2}
                value={draft.contact.workshopAddress}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, workshopAddress: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Business Registration Numbers (comma separated)</label>
              <input
                type="text"
                value={draft.contact.regNumbers.join(', ')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: {
                      ...draft.contact,
                      regNumbers: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Property Mark</label>
              <input
                type="text"
                value={draft.contact.propertyMark}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, propertyMark: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </div>
      )}

      {pageMode === 'contact-footer' && contactSection === 'hours' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl text-[#8E161A]">Opening Hours</h3>
            <button
              type="button"
              onClick={() =>
                setDraft({
                  ...draft,
                  contact: {
                    ...draft.contact,
                    hours: [
                      ...draft.contact.hours,
                      { days: 'Monday – Saturday', time: '8:30 AM – 6:30 PM' },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#8E161A] text-[#FAF8F3] text-[0.65rem] uppercase tracking-[0.18em] hover:bg-[#B91C20] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Schedule Row
            </button>
          </div>
          <div className="space-y-3">
            {draft.contact.hours.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end bg-[#FAF8F3] border border-[#B28B68]/25 p-3.5"
              >
                <div className="sm:col-span-5">
                  <label className={LABEL_CLASS}>Days</label>
                  <input
                    type="text"
                    value={row.days}
                    onChange={(e) => {
                      const next = [...draft.contact.hours];
                      next[idx] = { ...row, days: e.target.value };
                      setDraft({
                        ...draft,
                        contact: { ...draft.contact, hours: next },
                      });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-6">
                  <label className={LABEL_CLASS}>Hours</label>
                  <input
                    type="text"
                    value={row.time}
                    onChange={(e) => {
                      const next = [...draft.contact.hours];
                      next[idx] = { ...row, time: e.target.value };
                      setDraft({
                        ...draft,
                        contact: { ...draft.contact, hours: next },
                      });
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          hours: draft.contact.hours.filter((_, i) => i !== idx),
                        },
                      })
                    }
                    className="p-2 text-[#B91C20] hover:bg-[#FFFFFF] border border-[#B28B68]/25 cursor-pointer"
                    aria-label="Remove schedule row"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {pageMode === 'contact-footer' && contactSection === 'footer' && (
        <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
          <h3 className="font-serif text-2xl text-[#8E161A]">Global Footer Branding</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Footer Heritage Phrase</label>
              <input
                type="text"
                value={draft.footer.heritagePhrase}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    footer: { ...draft.footer, heritagePhrase: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Footer Sinhala Line</label>
              <input
                type="text"
                value={draft.footer.sinhalaLine}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    footer: { ...draft.footer, sinhalaLine: e.target.value },
                  })
                }
                className={`${INPUT_CLASS} font-sinhala`}
              />
            </div>
          </div>
          <div>
            <label className={LABEL_CLASS}>Footer Brand Description</label>
            <textarea
              rows={3}
              value={draft.footer.description}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  footer: { ...draft.footer, description: e.target.value },
                })
              }
              className={INPUT_CLASS}
            />
          </div>
        </div>
      )}
    </div>
  );
};
