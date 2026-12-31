import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { SiteContentProvider } from './context/SiteContentContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';
import { WishlistDrawer } from './components/layout/WishlistDrawer';
import { SearchOverlay } from './components/layout/SearchOverlay';
import { ProductModal } from './components/products/ProductModal';
import { SmoothScroll } from './components/common/SmoothScroll';
import { WhatsAppFloat } from './components/common/WhatsAppFloat';
import { HomePage } from './pages/HomePage';

// Code-split secondary routes so initial load stays ultra-fast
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

const PageFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF8F3]">
    <div className="w-7 h-7 rounded-full border-2 border-[#B28B68]/30 border-t-[#8E161A] animate-spin" />
  </div>
);

const AppShell: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/admin/*" element={<AdminPage />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <>
      <SmoothScroll />
      <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#25211F]">
        <Header />
        <main className="flex-1">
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
        </main>
        <Footer />
      </div>
      <WhatsAppFloat />
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <ProductModal />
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
