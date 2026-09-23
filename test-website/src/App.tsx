// src/App.tsx
import React, { useEffect } from 'react';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ObjectCenterpiece } from './components/ObjectCenterpiece';
import { CampaignEditorial } from './components/CampaignEditorial';
import { CollectionGrid } from './components/CollectionGrid';
import { MaterialStudy } from './components/MaterialStudy';
import { EditorialManifesto } from './components/EditorialManifesto';
import { HeroProduct } from './components/HeroProduct';
import { RunwayArchive } from './components/RunwayArchive';
import { Footer } from './components/Footer';
import { BagDrawer } from './components/BagDrawer';
import { ProductModal } from './components/ProductModal';

export const App: React.FC = () => {
  // GSAP scroll trigger or inertial scroll setup if needed
  useEffect(() => {
    // Ensure document background matches theme
    document.documentElement.style.backgroundColor = '#09090b';
    document.body.style.backgroundColor = '#09090b';
  }, []);

  return (
    <StoreProvider>
      <div className="min-h-screen bg-[#09090b] text-[#dedcd5] font-sans selection:bg-[#dedcd5] selection:text-[#09090b] relative">
        {/* Understated Fixed Navigation */}
        <Header />

        {/* Narrative Flow */}
        <main>
          {/* 01 — ENTRY */}
          <Hero />

          {/* 02 — THE OBJECT (3D WebGL Centerpiece) */}
          <ObjectCenterpiece />

          {/* 03 — CAMPAIGN EDITORIAL */}
          <CampaignEditorial />

          {/* 04 — COLLECTION COMMERCE GRID */}
          <CollectionGrid />

          {/* 05 — MATERIAL METALLURGY & SUBSTRATE */}
          <MaterialStudy />

          {/* 06 — EDITORIAL INTERRUPTION / MANIFESTO (GALLERY-WHITE MOMENT) */}
          <EditorialManifesto />

          {/* 07 — HERO PRODUCT: FRAME JACKET 01 */}
          <HeroProduct />

          {/* 08 — RUNWAY ARCHIVE CONTACT SHEET */}
          <RunwayArchive />
        </main>

        {/* 09 — FINALE / ARCHITECTURAL RESOLUTION */}
        <Footer />

        {/* Interactive Overlays */}
        <BagDrawer />
        <ProductModal />
      </div>
    </StoreProvider>
  );
};

export default App;
