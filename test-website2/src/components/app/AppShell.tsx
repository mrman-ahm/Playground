import React, { useState } from 'react';
import { useOperations } from '../../context/OperationalContext';
import { TopNavigation } from './TopNavigation';
import { Sidebar } from './Sidebar';
import { OverviewView } from './views/OverviewView';
import { NetworkMapView } from './views/NetworkMapView';
import { ShipmentsView } from './views/ShipmentsView';
import { IncidentsView } from './views/IncidentsView';
import { AnalyticsView } from './views/AnalyticsView';
import { ReplayController } from './common/ReplayController';
import { SimulationModal } from './common/SimulationModal';
import { ShipmentDetailDrawer } from './common/ShipmentDetailDrawer';
import { CommandPalette } from './common/CommandPalette';
import { ToastNotification } from './common/ToastNotification';

export const AppShell: React.FC = () => {
  const { activeTab } = useOperations();
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);
  const [isSimulationOpen, setIsSimulationOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewView />;
      case 'network':
        return <NetworkMapView />;
      case 'shipments':
        return <ShipmentsView />;
      case 'incidents':
        return <IncidentsView />;
      case 'analytics':
        return <AnalyticsView />;
      default:
        return <OverviewView />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#090b10] text-[#f8fafc]">
      {/* Sidebar Navigation */}
      <Sidebar
        isOpen={isSidebarOpenMobile}
        onCloseMobile={() => setIsSidebarOpenMobile(false)}
        onOpenSimulation={() => setIsSimulationOpen(true)}
      />

      {/* Main App Workspace Canvas */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <TopNavigation
          onToggleSidebar={() => setIsSidebarOpenMobile(!isSidebarOpenMobile)}
          onOpenSimulation={() => setIsSimulationOpen(true)}
        />

        {/* Scrollable View Area */}
        <main className="flex-1 overflow-y-auto bg-[#090b10] relative">
          {renderActiveView()}
        </main>

        {/* Persistent Bottom Replay Scrubber (when active) */}
        <ReplayController />
      </div>

      {/* Global Slide-overs & Modals */}
      <ShipmentDetailDrawer />
      <SimulationModal 
        isOpen={isSimulationOpen} 
        onClose={() => setIsSimulationOpen(false)} 
      />
      <CommandPalette />
      <ToastNotification />
    </div>
  );
};
