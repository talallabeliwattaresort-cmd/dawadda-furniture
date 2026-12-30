import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Images, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { type GalleryProject } from '../data/kadallaData';
import { useSiteContent } from '../context/SiteContentContext';
import {
  KandyanCornerOrnament,
  LiyawelaDivider,
} from '../components/kandyan/KandyanArtwork';

const GALLERY_CATEGORIES = [
  'All Projects',
  'Living Rooms',
  'Bedrooms',
  'Dining Rooms',
  'Custom Interiors',
  'Heritage Furniture',
  'Hotels & Villas',
] as const;

export const GalleryPage: React.FC = () => {
  useDocumentMeta(
    'Gallery — Dewadda by Ivory Furnitures and Wood Workers',
    'Explore completed furniture installations, custom woodwork, bedrooms, living rooms and interior projects by Ivory Furnitures and Wood Workers, Malpana, Kengalle.'
  );

  const { content } = useSiteContent();
  const galleryProjects = content.gallery;
  const [activeCategory, setActiveCategory] = useState<string>('All Projects');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [zoomed, setZoomed] = useState<boolean>(false);

  const visibleProjects =
    activeCategory === 'All Projects'
      ? galleryProjects
      : galleryProjects.filter((p) => p.category === activeCategory);

  const activeProject: GalleryProject | null =
    lightboxIndex !== null ? visibleProjects[lightboxIndex] ?? null : null;

  const projectPhotos: string[] = activeProject
    ? activeProject.gallery && activeProject.gallery.length > 0
      ? activeProject.gallery
      : [activeProject.image]
    : [];

  useEffect(() => {
    setActivePhotoIndex(0);
    setZoomed(false);
  }, [lightboxIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        if (zoomed) setZoomed(false);
        else setLightboxIndex(null);
      }
      if (e.key === 'ArrowRight') {
        if (projectPhotos.length > 1) {
          setActivePhotoIndex((prev) => (prev + 1) % projectPhotos.length);
        } else {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % visibleProjects.length
          );
        }
      }
      if (e.key === 'ArrowLeft') {
        if (projectPhotos.length > 1) {
          setActivePhotoIndex(
            (prev) => (prev - 1 + projectPhotos.length) % projectPhotos.length
          );
        } else {
          setLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + visibleProjects.length) % visibleProjects.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, projectPhotos.length, visibleProjects.length, zoomed]);

  return (
    <div className="bg-[#FAF8F3] pt-28 sm:pt-36 pb-24 min-h-screen">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-sinhala text-xs text-[#852E2A] mb-2">
            නිර්මාණ එකතුව සහ ව්‍යාපෘති — ඡායාරූප ක්ලික් කර තවත් ඡායාරූප බලන්න
          </p>
          <p className="label-editorial text-[#75472F] mb-3">
            Dewadda Project Gallery
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#25211F] leading-[1.06]">
            Crafted Pieces &amp;{' '}
            <span className="italic text-[#4B211A]">Completed Spaces</span>
          </h1>
          <p className="text-sm text-[#75472F] mt-4 leading-relaxed max-w-2xl">
            Click any project photo below to open multiple views, zoom in on timber details, and explore craftsmanship by Ivory Furnitures and Wood Workers.
          </p>
        </div>

        <LiyawelaDivider animate={false} className="my-10" />

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-[0.68rem] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'border-[#4B211A] bg-[#4B211A] text-[#FAF8F3]'
                  : 'border-[#B28B68]/30 bg-[#FFFFFF] text-[#25211F]/80 hover:border-[#4B211A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-7 space-y-7">
          {visibleProjects.map((project, idx) => {
            const count =
              project.gallery && project.gallery.length > 0
                ? project.gallery.length
                : 1;
            return (
              <motion.figure
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65 }}
                className="break-inside-avoid group relative cursor-pointer"
                onClick={() => setLightboxIndex(idx)}
              >
                <div
                  className={`relative overflow-hidden bg-[#F2EADF] ${
                    project.aspect === 'tall'
                      ? 'aspect-[3/4] kandyan-arch-soft'
                      : project.aspect === 'wide'
                        ? 'aspect-[16/10] kandyan-corner-curve'
                        : 'aspect-square rounded-sm'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />

                  {project.framed && (
                    <KandyanCornerOrnament
                      color="#FAF8F3"
                      flipX
                      className="pointer-events-none absolute top-3 right-3 w-14 opacity-60"
                    />
                  )}

                  {count > 1 && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#25211F]/75 text-[#FAF8F3] text-[0.62rem]">
                      <Images className="w-3 h-3" />
                      {count} Photos
                    </span>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#25211F]/80 via-[#25211F]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 text-[#FAF8F3]">
                    <span className="text-[0.64rem] uppercase tracking-[0.22em] text-[#B49361]">
                      {project.category}
                    </span>
                    <h3 className="font-serif text-2xl mt-1">{project.title}</h3>
                    <p className="text-xs text-[#FAF8F3]/80 mt-1">{project.location}</p>
                  </div>
                </div>

                <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-1">
                  <div>
                    <h3 className="font-serif text-lg text-[#25211F] group-hover:text-[#852E2A] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[0.68rem] text-[#75472F]">{project.location}</p>
                  </div>
                  <span className="text-[0.62rem] uppercase tracking-[0.2em] text-[#B49361]">
                    {project.category}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Multi-Photo Interactive Lightbox (matching screenshot 2 experience) */}
      <AnimatePresence>
        {activeProject && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[90] bg-[#25211F]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 text-[#FAF8F3]/80 hover:text-[#FAF8F3] p-2 cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={1.4} />
            </button>

            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#1b1817] rounded-md">
                  <img
                    src={projectPhotos[activePhotoIndex] ?? activeProject.image}
                    alt={`${activeProject.title} — photo ${activePhotoIndex + 1}`}
                    onClick={() => setZoomed((z) => !z)}
                    className={`w-full h-full transition-transform duration-300 ${
                      zoomed ? 'object-contain scale-125 cursor-zoom-out' : 'object-contain cursor-zoom-in'
                    }`}
                  />

                  {projectPhotos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex(
                            (activePhotoIndex - 1 + projectPhotos.length) %
                              projectPhotos.length
                          )
                        }
                        aria-label="Previous photo in project"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FAF8F3]/90 text-[#25211F] hover:bg-[#B49361] hover:text-white flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex(
                            (activePhotoIndex + 1) % projectPhotos.length
                          )
                        }
                        aria-label="Next photo in project"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FAF8F3]/90 text-[#25211F] hover:bg-[#B49361] hover:text-white flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 text-[#FAF8F3] text-xs">
                    Photo {activePhotoIndex + 1} / {projectPhotos.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                    className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/70 text-[#FAF8F3] hover:bg-[#B49361] flex items-center justify-center cursor-pointer"
                  >
                    {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  </button>
                </div>

                {/* Clickable Multi-Photo Thumbnails Underneath */}
                {projectPhotos.length > 1 && (
                  <div className="flex justify-center gap-3 overflow-x-auto pb-1">
                    {projectPhotos.map((photoUrl, pIdx) => (
                      <button
                        key={`${photoUrl}-${pIdx}`}
                        type="button"
                        onClick={() => {
                          setActivePhotoIndex(pIdx);
                          setZoomed(false);
                        }}
                        className={`w-20 h-16 shrink-0 rounded-sm overflow-hidden border-2 transition-all cursor-pointer ${
                          activePhotoIndex === pIdx
                            ? 'border-[#B49361] opacity-100'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={photoUrl} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 text-[#FAF8F3] space-y-4">
                <p className="label-editorial text-[#B49361]">
                  {activeProject.category} · Project {lightboxIndex + 1} / {visibleProjects.length}
                </p>
                <h2 className="font-serif text-3xl leading-tight">
                  {activeProject.title}
                </h2>
                <p className="text-xs uppercase tracking-[0.2em] text-[#FAF8F3]/65">
                  {activeProject.location}
                </p>
                <p className="text-sm text-[#FAF8F3]/85 leading-relaxed">
                  {activeProject.description}
                </p>
                <div className="pt-4 border-t border-[#FAF8F3]/15">
                  <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#B49361] mb-1">
                    Materials &amp; Finishes
                  </p>
                  <p className="text-xs text-[#FAF8F3]/80">{activeProject.materials}</p>
                </div>

                {/* Switch Between Projects */}
                <div className="pt-4 border-t border-[#FAF8F3]/15 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleProjects.length) % visibleProjects.length
                      )
                    }
                    className="inline-flex items-center gap-1 text-[0.68rem] uppercase tracking-[0.18em] text-[#FAF8F3]/80 hover:text-[#B49361] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Prev Project
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleProjects.length)
                    }
                    className="inline-flex items-center gap-1 text-[0.68rem] uppercase tracking-[0.18em] text-[#FAF8F3]/80 hover:text-[#B49361] cursor-pointer"
                  >
                    Next Project <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
