import React from 'react';
import { OperationalProvider, useOperations } from './context/OperationalContext';
import { Navbar } from './components/marketing/Navbar';
import { HeroSection } from './components/marketing/HeroSection';
import { CapabilitiesSection } from './components/marketing/CapabilitiesSection';
import { MetricsSection } from './components/marketing/MetricsSection';
import { PricingCalculator } from './components/marketing/PricingCalculator';
import { Footer } from './components/marketing/Footer';
import { AppShell } from './components/app/AppShell';
import { CommandPalette } from './components/app/common/CommandPalette';
import { ToastNotification } from './components/app/common/ToastNotification';

const MainContent: React.FC = () => {
  const { currentMode } = useOperations();

  if (currentMode === 'app') {
    return <AppShell />;
  }

  return (
    <div className="min-h-screen bg-[#090b10] text-[#f8fafc] flex flex-col justify-between selection:bg-blue-600 selection:text-white">
      <div>
        <Navbar />
        <main>
          <HeroSection />
          <CapabilitiesSection />
          <MetricsSection />
          <PricingCalculator />
        </main>
      </div>
      <Footer />
      <CommandPalette />
      <ToastNotification />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <OperationalProvider>
      <MainContent />
    </OperationalProvider>
  );
};

export default App;
