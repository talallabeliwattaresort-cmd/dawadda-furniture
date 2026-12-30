import React from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { SiteContentProvider } from './context/SiteContentContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';
import { WishlistDrawer } from './components/layout/WishlistDrawer';
import { SearchOverlay } from './components/layout/SearchOverlay';
import { ProductModal } from './components/products/ProductModal';
import { CustomCursor } from './components/common/CustomCursor';
import { SmoothScroll } from './components/common/SmoothScroll';
import { WhatsAppFloat } from './components/common/WhatsAppFloat';
import { HeritagePreloader } from './components/kandyan/HeritagePreloader';
import { HomePage } from './pages/HomePage';
import { CataloguePage } from './pages/CataloguePage';
import { WorkshopPage } from './pages/WorkshopPage';
import { PackagesPage } from './pages/PackagesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

const AppShell: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin/*" element={<AdminPage />} />
      </Routes>
    );
  }

  return (
    <>
      <SmoothScroll />
      <HeritagePreloader />
      <CustomCursor />
      <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#25211F]">
        <Header />
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.main
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Routes location={location}>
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
            </motion.main>
          </AnimatePresence>
        </div>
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
