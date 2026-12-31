import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  DEFAULT_SITE_CONTENT,
  getInitialSiteContent,
  loadSiteContent,
  saveContentSection,
  seedAllContentToFirestore,
  type FullSiteContent,
  type SiteTextData,
} from '../lib/contentService';
import { isFirebaseConfigured } from '../lib/firebase';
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
  const [siteState, setSiteState] = useState<{
    content: FullSiteContent;
    source: 'firestore' | 'local' | 'default';
  }>(() => getInitialSiteContent());
  const { content, source: dataSource } = siteState;
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>(
    'idle'
  );
  const [lastSavedMessage, setLastSavedMessage] = useState('');

  const contentRef = useRef(content);
  useEffect(() => {
    contentRef.current = content;
  }, [content]);

  const reloadFromBackend = useCallback(async () => {
    setLoading(true);
    try {
      const res = await loadSiteContent();
      contentRef.current = res.content;
      setSiteState(res);
    } finally {
      setLoading(false);
    }
  }, []);

  // Only fetch asynchronously if Firebase Firestore is configured — eliminates 2 unnecessary initial full-tree re-renders
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    let active = true;
    void loadSiteContent().then((res) => {
      if (!active) return;
      contentRef.current = res.content;
      setSiteState(res);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const persist = useCallback(
    async (
      section: 'site_text' | 'catalogue' | 'packages' | 'gallery',
      next: FullSiteContent
    ): Promise<'firestore' | 'local'> => {
      contentRef.current = next;
      setSiteState((prev) => ({ ...prev, content: next }));
      setSaveStatus('saving');
      try {
        const dest = await saveContentSection(section, next);
        setSiteState({ content: next, source: dest });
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
    },
    []
  );

  const updateSiteText = useCallback(
    (nextText: SiteTextData) =>
      persist('site_text', { ...contentRef.current, siteText: nextText }),
    [persist]
  );

  const updateProducts = useCallback(
    (nextProducts: Product[]) =>
      persist('catalogue', { ...contentRef.current, products: nextProducts }),
    [persist]
  );

  const updatePackages = useCallback(
    (nextPackages: RoomPackage[]) =>
      persist('packages', { ...contentRef.current, packages: nextPackages }),
    [persist]
  );

  const updateGallery = useCallback(
    (nextGallery: GalleryProject[]) =>
      persist('gallery', { ...contentRef.current, gallery: nextGallery }),
    [persist]
  );

  const seedDefaults = useCallback(async () => {
    setSaveStatus('saving');
    try {
      const dest = await seedAllContentToFirestore(DEFAULT_SITE_CONTENT);
      contentRef.current = DEFAULT_SITE_CONTENT;
      setSiteState({ content: DEFAULT_SITE_CONTENT, source: dest });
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
  }, []);

  const value = useMemo<SiteContentContextValue>(
    () => ({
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
    }),
    [
      content,
      dataSource,
      lastSavedMessage,
      loading,
      reloadFromBackend,
      saveStatus,
      seedDefaults,
      updateGallery,
      updatePackages,
      updateProducts,
      updateSiteText,
    ]
  );

  return (
    <SiteContentContext.Provider value={value}>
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
