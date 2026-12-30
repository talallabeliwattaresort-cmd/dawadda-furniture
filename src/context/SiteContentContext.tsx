import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SITE_CONTENT,
  loadSiteContent,
  saveContentSection,
  seedAllContentToFirestore,
  type FullSiteContent,
  type SiteTextData,
} from '../lib/contentService';
import type { GalleryProject, Product, RoomPackage } from '../data/kadallaData';

interface SiteContentContextValue {
  content: FullSiteContent;
  loading: boolean;
  dataSource: 'firestore' | 'local' | 'default';
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  lastSavedMessage: string;
  updateSiteText: (nextText: SiteTextData) => Promise<'firestore' | 'local'>;
  updateProducts: (nextProducts: Product[]) => Promise<'firestore' | 'local'>;
  updatePackages: (nextPackages: RoomPackage[]) => Promise<'firestore' | 'local'>;
  updateGallery: (nextGallery: GalleryProject[]) => Promise<'firestore' | 'local'>;
  seedDefaults: () => Promise<'firestore' | 'local'>;
  reloadFromBackend: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [content, setContent] = useState<FullSiteContent>(DEFAULT_SITE_CONTENT);
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState<'firestore' | 'local' | 'default'>(
    'default'
  );
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>(
    'idle'
  );
  const [lastSavedMessage, setLastSavedMessage] = useState('');

  const reloadFromBackend = async () => {
    setLoading(true);
    try {
      const res = await loadSiteContent();
      setContent(res.content);
      setDataSource(res.source);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void reloadFromBackend();
  }, []);

  const persist = async (
    section: 'site_text' | 'catalogue' | 'packages' | 'gallery',
    next: FullSiteContent
  ): Promise<'firestore' | 'local'> => {
    setContent(next);
    setSaveStatus('saving');
    try {
      const dest = await saveContentSection(section, next);
      setDataSource(dest);
      setSaveStatus('saved');
      setLastSavedMessage(
        dest === 'firestore'
          ? 'Saved to Firebase Firestore'
          : 'Saved locally (add Firebase .env for Firestore sync)'
      );
      return dest;
    } catch (err) {
      setSaveStatus('error');
      setLastSavedMessage(
        err instanceof Error ? err.message : 'Failed to save changes'
      );
      throw err;
    }
  };

  const updateSiteText = (nextText: SiteTextData) =>
    persist('site_text', { ...content, siteText: nextText });

  const updateProducts = (nextProducts: Product[]) =>
    persist('catalogue', { ...content, products: nextProducts });

  const updatePackages = (nextPackages: RoomPackage[]) =>
    persist('packages', { ...content, packages: nextPackages });

  const updateGallery = (nextGallery: GalleryProject[]) =>
    persist('gallery', { ...content, gallery: nextGallery });

  const seedDefaults = async () => {
    setSaveStatus('saving');
    try {
      const dest = await seedAllContentToFirestore(DEFAULT_SITE_CONTENT);
      setContent(DEFAULT_SITE_CONTENT);
      setDataSource(dest);
      setSaveStatus('saved');
      setLastSavedMessage(
        dest === 'firestore'
          ? 'Default Dewadda dataset seeded to Firestore'
          : 'Reset to default Dewadda dataset locally'
      );
      return dest;
    } catch (err) {
      setSaveStatus('error');
      setLastSavedMessage(err instanceof Error ? err.message : 'Seed failed');
      throw err;
    }
  };

  return (
    <SiteContentContext.Provider
      value={{
        content,
        loading,
        dataSource,
        saveStatus,
        lastSavedMessage,
        updateSiteText,
        updateProducts,
        updatePackages,
        updateGallery,
        seedDefaults,
        reloadFromBackend,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
};

export function useSiteContent(): SiteContentContextValue {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used inside SiteContentProvider');
  }
  return ctx;
}
