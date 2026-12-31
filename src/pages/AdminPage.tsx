import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Armchair,
  BookOpen,
  CheckCircle2,
  Cloud,
  Database,
  ExternalLink,
  Home,
  Images,
  Lock,
  LogOut,
  Package,
  Phone,
  RefreshCw,
  Settings,
  Wrench,
  Zap,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { getFirebaseAuth, isFirebaseConfigured } from '../lib/firebase';
import { isR2Configured } from '../lib/r2Upload';
import { useSiteContent } from '../context/SiteContentContext';
import { KadallaLogo } from '../components/kandyan/KandyanArtwork';
import { SiteTextAndMediaAdmin } from '../components/admin/SiteTextAndMediaAdmin';
import { CatalogueAdmin } from '../components/admin/CatalogueAdmin';
import { PackagesAdmin } from '../components/admin/PackagesAdmin';
import { GalleryAdmin } from '../components/admin/GalleryAdmin';

type AdminTab =
  | 'page-home'
  | 'page-furniture'
  | 'page-electrical'
  | 'page-power-tools'
  | 'page-packages'
  | 'page-gallery'
  | 'page-about'
  | 'page-contact'
  | 'setup';

const ADMIN_SESSION_KEY = 'kadalla_admin_unlocked_v1';

const PAGE_NAV_ITEMS: {
  id: AdminTab;
  label: string;
  routeHint: string;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'page-home', label: 'Home Page', routeHint: '10 sections', icon: Home },
  { id: 'page-furniture', label: 'Furniture Items', routeHint: '/furniture', icon: Armchair },
  { id: 'page-electrical', label: 'Electrical & Appliances', routeHint: '/electrical', icon: Zap },
  { id: 'page-power-tools', label: 'Power Tools', routeHint: '/power-tools', icon: Wrench },
  { id: 'page-packages', label: 'Packages Page', routeHint: '/packages', icon: Package },
  { id: 'page-gallery', label: 'Gallery Page', routeHint: '/gallery', icon: Images },
  { id: 'page-about', label: 'About Page', routeHint: '/about', icon: BookOpen },
  { id: 'page-contact', label: 'Contact & Footer', routeHint: '/contact', icon: Phone },
];

export const AdminPage: React.FC = () => {
  useDocumentMeta(
    'Dewadda Admin Panel — Ivory Furnitures CMS',
    'Page-by-page and section-by-section content and image manager for Dewadda by Ivory Furnitures and Wood Workers.'
  );

  const {
    content,
    dataSource,
    saveStatus,
    lastSavedMessage,
    seedDefaults,
    reloadFromBackend,
  } = useSiteContent();

  const [authenticated, setAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('page-home');

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    let unsub: (() => void) | undefined;
    let cancelled = false;
    void (async () => {
      const auth = await getFirebaseAuth();
      if (!auth || cancelled) return;
      const { onAuthStateChanged } = await import('firebase/auth');
      if (cancelled) return;
      unsub = onAuthStateChanged(auth, (user) => {
        if (user) setAuthenticated(true);
      });
    })();
    return () => {
      cancelled = true;
      unsub?.();
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);

    try {
      if (isFirebaseConfigured && email.includes('@')) {
        const auth = await getFirebaseAuth();
        if (auth) {
          const { signInWithEmailAndPassword } = await import('firebase/auth');
          await signInWithEmailAndPassword(auth, email.trim(), password);
          setAuthenticated(true);
          return;
        }
      }

      const expectedPasscode =
        (import.meta.env.VITE_ADMIN_PASSCODE as string | undefined) || 'kadalla-admin';
      if (password === expectedPasscode) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
        setAuthenticated(true);
      } else {
        setAuthError('Incorrect admin passcode. Please try again.');
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    if (isFirebaseConfigured) {
      const auth = await getFirebaseAuth();
      if (auth) {
        const { signOut } = await import('firebase/auth');
        await signOut(auth).catch(() => {});
      }
    }
    setAuthenticated(false);
    setPassword('');
  };

  const estimatedSizeKB = Math.round(
    (new Blob([JSON.stringify(content)]).size || 0) / 1024
  );

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-[#FFFFFF] border border-[#B28B68]/30 p-8 sm:p-10 shadow-xl space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <KadallaLogo />
            </div>
            <p className="label-editorial text-[#B91C20]">Dewadda CMS Access</p>
            <h1 className="font-serif text-3xl text-[#25211F]">Admin Sign In</h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {isFirebaseConfigured && (
              <div>
                <label className="block text-[0.65rem] uppercase tracking-[0.2em] text-[#8E161A] mb-1.5">
                  Admin Email (Firebase Auth)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="bnalaka017@gmail.com"
                  className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#8E161A]"
                />
              </div>
            )}

            <div>
              <label className="block text-[0.65rem] uppercase tracking-[0.2em] text-[#8E161A] mb-1.5">
                {isFirebaseConfigured ? 'Password / Passcode' : 'Admin Passcode'}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter passcode"
                className="w-full bg-[#FAF8F3] border border-[#B28B68]/35 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#8E161A]"
              />
            </div>

            {authError && (
              <p className="text-xs text-[#B91C20] bg-[#B91C20]/10 px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3 bg-[#8E161A] text-[#FAF8F3] text-[0.72rem] uppercase tracking-[0.22em] hover:bg-[#B91C20] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              {authLoading ? 'Verifying...' : 'Enter Admin Panel'}
            </button>
          </form>

          {!isFirebaseConfigured && (
            <p className="text-[0.7rem] text-[#75472F] text-center leading-relaxed border-t border-[#F2EADF] pt-4">
              Local development default passcode:{' '}
              <code className="bg-[#F2EADF] px-1.5 py-0.5 text-[#8E161A]">kadalla-admin</code>
              <br />
              Configure <code className="bg-[#F2EADF] px-1">.env.local</code> to enable Firebase Auth &amp; Firestore.
            </p>
          )}

          <div className="text-center">
            <Link
              to="/"
              className="text-[0.68rem] uppercase tracking-[0.2em] text-[#75472F] hover:text-[#8E161A]"
            >
              ← Return to Live Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#25211F] flex flex-col lg:flex-row">
      {/* Page-by-Page Sidebar */}
      <aside className="lg:w-72 bg-[#8E161A] text-[#FAF8F3] flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-[#FAF8F3]/15">
            <KadallaLogo light />
            <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#D4AF37] mt-3">
              Page-by-Page Content Studio
            </p>
          </div>

          <nav className="p-4 space-y-5">
            <div>
              <p className="px-3 pb-2 text-[0.58rem] uppercase tracking-[0.24em] text-[#F6E4B8]/70">
                Website Pages
              </p>
              <div className="space-y-1">
                {PAGE_NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        window.scrollTo({ top: 0, behavior: 'auto' });
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FAF8F3] text-[#8E161A] font-medium'
                          : 'text-[#FAF8F3]/85 hover:bg-[#FAF8F3]/10'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 text-[0.72rem] tracking-[0.12em] uppercase">
                        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                        {item.label}
                      </span>
                      <span
                        className={`text-[0.58rem] tracking-wide ${
                          active ? 'text-[#75472F]' : 'text-[#F6E4B8]/65'
                        }`}
                      >
                        {item.routeHint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-[#FAF8F3]/15">
              <p className="px-3 pb-2 text-[0.58rem] uppercase tracking-[0.24em] text-[#F6E4B8]/70">
                System &amp; Storage
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('setup');
                  window.scrollTo({ top: 0, behavior: 'auto' });
                }}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-[0.72rem] tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                  activeTab === 'setup'
                    ? 'bg-[#FAF8F3] text-[#8E161A] font-medium'
                    : 'text-[#FAF8F3]/85 hover:bg-[#FAF8F3]/10'
                }`}
              >
                <Settings className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                Cloud &amp; Storage Setup
              </button>
            </div>
          </nav>
        </div>

        {/* Connection Status & Actions */}
        <div className="p-5 border-t border-[#FAF8F3]/15 space-y-3 text-[0.7rem]">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[#FAF8F3]/85">
              <span className="inline-flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[#D4AF37]" />
                Database
              </span>
              <span
                className={
                  isFirebaseConfigured ? 'text-emerald-300' : 'text-[#F6E4B8]'
                }
              >
                {isFirebaseConfigured ? 'Firestore Live' : 'Local Cache'}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#FAF8F3]/85">
              <span className="inline-flex items-center gap-1.5">
                <Cloud className="w-3.5 h-3.5 text-[#D4AF37]" />
                Image Storage
              </span>
              <span
                className={isR2Configured ? 'text-emerald-300' : 'text-[#F6E4B8]'}
              >
                {isR2Configured ? 'Cloudflare R2' : 'Auto-Optimized Local'}
              </span>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <Link
              to="/"
              className="w-full py-2 px-3 bg-[#FAF8F3]/10 hover:bg-[#FAF8F3]/20 text-center uppercase tracking-[0.18em] inline-flex items-center justify-center gap-1.5"
            >
              View Live Site <ExternalLink className="w-3 h-3" />
            </Link>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="w-full py-2 px-3 border border-[#FAF8F3]/20 hover:bg-[#B91C20] text-center uppercase tracking-[0.18em] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3 h-3" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 overflow-y-auto">
        {/* Status Toast Banner */}
        {saveStatus !== 'idle' && (
          <div
            className={`mb-6 px-4 py-3 text-xs flex items-center justify-between border ${
              saveStatus === 'error'
                ? 'bg-[#B91C20]/10 border-[#B91C20] text-[#B91C20]'
                : 'bg-[#FFFFFF] border-[#D4AF37] text-[#8E161A]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B91C20]" />
              {saveStatus === 'saving' ? 'Saving changes...' : lastSavedMessage}
            </span>
            <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#75472F]">
              Source: {dataSource}
            </span>
          </div>
        )}

        {activeTab === 'page-home' && <SiteTextAndMediaAdmin pageMode="home" />}
        {activeTab === 'page-furniture' && (
          <CatalogueAdmin key="furniture" presetDivision="furniture" />
        )}
        {activeTab === 'page-electrical' && (
          <CatalogueAdmin key="electrical" presetDivision="electrical" />
        )}
        {activeTab === 'page-power-tools' && (
          <CatalogueAdmin key="power-tools" presetDivision="power-tools" />
        )}
        {activeTab === 'page-packages' && <PackagesAdmin />}
        {activeTab === 'page-gallery' && <GalleryAdmin />}
        {activeTab === 'page-about' && <SiteTextAndMediaAdmin pageMode="about" />}
        {activeTab === 'page-contact' && (
          <SiteTextAndMediaAdmin pageMode="contact-footer" />
        )}

        {activeTab === 'setup' && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h2 className="font-serif text-3xl text-[#25211F]">
                Cloud Database &amp; Image Storage Setup
              </h2>
              <p className="text-xs text-[#75472F] mt-1">
                Manage persistence between local browser storage, Firebase Firestore, and Cloudflare R2 CDN image uploads.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-3">
              <h3 className="font-serif text-xl text-[#8E161A]">
                Current Content Footprint
              </h3>
              <p className="text-xs text-[#25211F]/80">
                Active dataset size: <strong>{estimatedSizeKB} KB</strong> across{' '}
                <strong>{content.products.length}</strong> products,{' '}
                <strong>{content.packages.length}</strong> packages, and{' '}
                <strong>{content.gallery.length}</strong> gallery projects. Uploaded images are automatically resized and compressed before saving.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
              <h3 className="font-serif text-2xl text-[#8E161A]">
                1. Firebase Firestore (Multi-Device Sync)
              </h3>
              <p className="text-xs text-[#25211F]/80 leading-relaxed">
                Copy <code className="bg-[#F2EADF] px-1.5 py-0.5">.env.example</code> to{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">.env.local</code> and add your{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">VITE_FIREBASE_*</code> project keys so updates made here sync instantly for all visitors across all devices.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => void seedDefaults()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8E161A] text-[#FAF8F3] text-[0.68rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] cursor-pointer"
                >
                  <Database className="w-3.5 h-3.5" />
                  Seed / Reset Defaults
                </button>
                <button
                  type="button"
                  onClick={() => void reloadFromBackend()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#8E161A]/35 text-[#8E161A] text-[0.68rem] uppercase tracking-[0.2em] hover:bg-[#F2EADF] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reload Saved Data
                </button>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
              <h3 className="font-serif text-2xl text-[#8E161A]">
                2. Cloudflare R2 Image Uploads (Recommended for Production)
              </h3>
              <p className="text-xs text-[#25211F]/80 leading-relaxed">
                A ready-to-deploy Cloudflare Worker is included in{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">cloudflare-r2-worker/worker.js</code>. Deploy it with{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">npx wrangler deploy</code>, then set{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">VITE_R2_UPLOAD_ENDPOINT</code> and{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">VITE_R2_UPLOAD_TOKEN</code>. Without R2, uploaded images are automatically resized and compressed so they still work locally without crashing storage limits.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
