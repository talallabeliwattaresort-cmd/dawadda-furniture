import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider, useStoreOverlays } from './context/StoreContext';
import { SiteContentProvider } from './context/SiteContentContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { SmoothScroll } from './components/common/SmoothScroll';
import { WhatsAppFloat } from './components/common/WhatsAppFloat';
import { HomePage } from './pages/HomePage';

// Code-split secondary routes and interactive overlays so initial JS stays tiny
const CataloguePage = lazy(() =>
  import('./pages/CataloguePage').then((m) => ({ default: m.CataloguePage }))
);
const WorkshopPage = lazy(() =>
  import('./pages/WorkshopPage').then((m) => ({ default: m.WorkshopPage }))
);
const PackagesPage = lazy(() =>
  import('./pages/PackagesPage').then((m) => ({ default: m.PackagesPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);

const CartDrawer = lazy(() =>
  import('./components/layout/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const WishlistDrawer = lazy(() =>
  import('./components/layout/WishlistDrawer').then((m) => ({ default: m.WishlistDrawer }))
);
const SearchOverlay = lazy(() =>
  import('./components/layout/SearchOverlay').then((m) => ({ default: m.SearchOverlay }))
);
const ProductModal = lazy(() =>
  import('./components/products/ProductModal').then((m) => ({ default: m.ProductModal }))
);

interface ErrorBoundaryProps {
  children: React.ReactNode;
  resetKey?: string;
  compact?: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
  lastResetKey?: string;
}

class ChunkErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, lastResetKey: undefined };

  static getDerivedStateFromError(): Partial<ErrorBoundaryState> {
    return { hasError: true };
  }

  static getDerivedStateFromProps(
    props: ErrorBoundaryProps,
    state: ErrorBoundaryState
  ): Partial<ErrorBoundaryState> | null {
    if (props.resetKey !== state.lastResetKey) {
      return { hasError: false, lastResetKey: props.resetKey };
    }
    return null;
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    if (this.props.compact) return null;
    return (
      <div className="min-h-[55vh] flex flex-col items-center justify-center bg-[#FAF8F3] px-6 text-center">
        <p className="font-serif text-2xl text-[#25211F] mb-2">
          Connection interrupted while loading this view
        </p>
        <p className="text-xs text-[#75472F] mb-5">
          Please refresh to load the latest content.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="px-6 py-2.5 bg-[#8E161A] text-[#FAF8F3] text-[0.7rem] uppercase tracking-[0.2em] hover:bg-[#B91C20] transition-colors cursor-pointer"
        >
          Reload Page
        </button>
      </div>
    );
  }
}

const PageFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF8F3]">
    <div className="w-7 h-7 rounded-full border-2 border-[#B28B68]/30 border-t-[#8E161A] animate-spin" />
  </div>
);

/**
 * Isolated overlay host — opening a drawer, search, or product modal NEVER
 * re-renders AppShell, Header, active route, or Footer, and keeps zero overlay
 * DOM/listeners in memory while closed.
 */
const StoreOverlays: React.FC = () => {
  const { isCartOpen, isWishlistOpen, isSearchOpen, activeProduct } = useStoreOverlays();

  if (!isCartOpen && !isWishlistOpen && !isSearchOpen && !activeProduct) {
    return null;
  }

  const resetKey = `${isCartOpen}-${isWishlistOpen}-${isSearchOpen}-${activeProduct?.id ?? ''}`;

  return (
    <ChunkErrorBoundary compact resetKey={resetKey}>
      <Suspense fallback={null}>
        {isCartOpen && <CartDrawer />}
        {isWishlistOpen && <WishlistDrawer />}
        {isSearchOpen && <SearchOverlay />}
        {activeProduct && (
          <ProductModal key={activeProduct.id} product={activeProduct} />
        )}
      </Suspense>
    </ChunkErrorBoundary>
  );
};

const AppShell: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <ChunkErrorBoundary resetKey={location.pathname}>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/admin/*" element={<AdminPage />} />
          </Routes>
        </Suspense>
      </ChunkErrorBoundary>
    );
  }

  return (
    <>
      <SmoothScroll />
      <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#25211F]">
        <Header />
        <main className="flex-1">
          <ChunkErrorBoundary resetKey={location.pathname}>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route
                  path="/furniture"
                  element={<CataloguePage presetDivision="furniture" />}
                />
                <Route
                  path="/electrical"
                  element={<CataloguePage presetDivision="electrical" />}
                />
                <Route
                  path="/power-tools"
                  element={<CataloguePage presetDivision="power-tools" />}
                />
                <Route path="/workshop" element={<WorkshopPage />} />
                <Route path="/catalogue" element={<CataloguePage />} />
                <Route path="/packages" element={<PackagesPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </ChunkErrorBoundary>
        </main>
        <Footer />
      </div>
      <WhatsAppFloat />
      <StoreOverlays />
    </>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <SiteContentProvider>
        <StoreProvider>
          <AppShell />
        </StoreProvider>
      </SiteContentProvider>
    </BrowserRouter>
  );
}

export default App;
