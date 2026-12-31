import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Cloud,
  Database,
  ExternalLink,
  FileText,
  Images,
  Lock,
  LogOut,
  Package,
  RefreshCw,
  Settings,
  ShoppingBag,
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

type AdminTab = 'site-text' | 'catalogue' | 'packages' | 'gallery' | 'setup';

const ADMIN_SESSION_KEY = 'kadalla_admin_unlocked_v1';

export const AdminPage: React.FC = () => {
  useDocumentMeta(
    'Dewadda Admin Panel — Ivory Furnitures CMS',
    'Manage Dewadda by Ivory Furnitures site text, Vision & Mission, Co-Founder Message, History, products, packages and gallery.'
  );

  const {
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

  const [activeTab, setActiveTab] = useState<AdminTab>('site-text');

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
      setAuthError(
        err instanceof Error ? err.message : 'Authentication failed.'
      );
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

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-[#FFFFFF] border border-[#B28B68]/30 p-8 sm:p-10 shadow-xl space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <KadallaLogo />
            </div>
            <p className="label-editorial text-[#B91C20]">Atelier CMS Access</p>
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
              Local development default passcode: <code className="bg-[#F2EADF] px-1.5 py-0.5 text-[#8E161A]">kadalla-admin</code>
              <br />
              Configure <code className="bg-[#F2EADF] px-1">.env.local</code> to enable Firebase Auth & Firestore.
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
      {/* Sidebar */}
      <aside className="lg:w-72 bg-[#8E161A] text-[#FAF8F3] flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-[#FAF8F3]/15">
            <KadallaLogo light />
            <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#B49361] mt-3">
              Content & Media Studio
            </p>
          </div>

          <nav className="p-4 space-y-1.5">
            {[
              { id: 'site-text', label: 'Site Text & Media', icon: FileText },
              { id: 'catalogue', label: 'Catalogue', icon: ShoppingBag },
              { id: 'packages', label: 'Room Packages', icon: Package },
              { id: 'gallery', label: 'Gallery Portfolio', icon: Images },
              { id: 'setup', label: 'Firestore & R2 Setup', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id as AdminTab)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FAF8F3] text-[#8E161A] font-medium'
                      : 'text-[#FAF8F3]/80 hover:bg-[#FAF8F3]/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Connection Status & Actions */}
        <div className="p-5 border-t border-[#FAF8F3]/15 space-y-3 text-[0.7rem]">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[#FAF8F3]/80">
              <span className="inline-flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[#B49361]" />
                Firestore
              </span>
              <span
                className={
                  isFirebaseConfigured ? 'text-emerald-300' : 'text-[#B49361]'
                }
              >
                {isFirebaseConfigured ? 'Connected' : 'Local Cache'}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#FAF8F3]/80">
              <span className="inline-flex items-center gap-1.5">
                <Cloud className="w-3.5 h-3.5 text-[#B49361]" />
                Cloudflare R2
              </span>
              <span
                className={isR2Configured ? 'text-emerald-300' : 'text-[#B49361]'}
              >
                {isR2Configured ? 'Connected' : 'Preview Mode'}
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
      <main className="flex-1 min-w-0 p-6 sm:p-10 lg:p-12 overflow-y-auto">
        {/* Status Toast Banner */}
        {saveStatus !== 'idle' && (
          <div
            className={`mb-6 px-4 py-3 text-xs flex items-center justify-between border ${
              saveStatus === 'error'
                ? 'bg-[#B91C20]/10 border-[#B91C20] text-[#B91C20]'
                : 'bg-[#FFFFFF] border-[#B49361] text-[#8E161A]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B91C20]" />
              {saveStatus === 'saving'
                ? 'Saving changes...'
                : lastSavedMessage}
            </span>
            <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#75472F]">
              Source: {dataSource}
            </span>
          </div>
        )}

        {activeTab === 'site-text' && <SiteTextAndMediaAdmin />}
        {activeTab === 'catalogue' && <CatalogueAdmin />}
        {activeTab === 'packages' && <PackagesAdmin />}
        {activeTab === 'gallery' && <GalleryAdmin />}

        {activeTab === 'setup' && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h2 className="font-serif text-3xl text-[#25211F]">
                Firebase Firestore & Cloudflare R2 Setup
              </h2>
              <p className="text-xs text-[#75472F] mt-1">
                Connect your live Firestore database and Cloudflare R2 bucket for permanent cloud persistence.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
              <h3 className="font-serif text-2xl text-[#8E161A]">
                1. Firebase Firestore (Text, Catalogue, Packages, Gallery)
              </h3>
              <p className="text-xs text-[#25211F]/80 leading-relaxed">
                Copy <code className="bg-[#F2EADF] px-1.5 py-0.5">.env.example</code> to{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">.env.local</code> and add your{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">VITE_FIREBASE_*</code> project keys. All edits save into the{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">kadalla_cms</code> Firestore collection (<code className="bg-[#F2EADF] px-1">site_text</code>, <code className="bg-[#F2EADF] px-1">catalogue</code>, <code className="bg-[#F2EADF] px-1">packages</code>, <code className="bg-[#F2EADF] px-1">gallery</code>).
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => void seedDefaults()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8E161A] text-[#FAF8F3] text-[0.68rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] cursor-pointer"
                >
                  <Database className="w-3.5 h-3.5" />
                  Seed / Reset Defaults to Firestore
                </button>
                <button
                  type="button"
                  onClick={() => void reloadFromBackend()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#8E161A]/35 text-[#8E161A] text-[0.68rem] uppercase tracking-[0.2em] hover:bg-[#F2EADF] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reload from Firestore
                </button>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#B28B68]/25 p-6 space-y-4">
              <h3 className="font-serif text-2xl text-[#8E161A]">
                2. Cloudflare R2 Image Uploads
              </h3>
              <p className="text-xs text-[#25211F]/80 leading-relaxed">
                A ready-to-deploy Cloudflare Worker is included in{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">cloudflare-r2-worker/worker.js</code>. Deploy it with{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">npx wrangler deploy</code>, then set{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">VITE_R2_UPLOAD_ENDPOINT</code> and{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">VITE_R2_UPLOAD_TOKEN</code> in{' '}
                <code className="bg-[#F2EADF] px-1.5 py-0.5">.env.local</code>. Every image upload button across this panel will immediately stream images into your R2 bucket and save the public CDN URL in Firestore.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
