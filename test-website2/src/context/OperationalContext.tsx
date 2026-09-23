import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Hub, 
  Shipment, 
  Incident, 
  Vehicle, 
  RouteCorridor, 
  NetworkMetrics 
} from '../types';
import { 
  INITIAL_HUBS, 
  INITIAL_SHIPMENTS, 
  INITIAL_INCIDENTS, 
  INITIAL_VEHICLES, 
  INITIAL_ROUTES, 
  INITIAL_METRICS 
} from '../data/mockData';

export type AppView = 'overview' | 'network' | 'shipments' | 'incidents' | 'analytics';

export interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert';
}

export interface SimulationState {
  isActive: boolean;
  scenarioId: 'hub_offline' | 'corridor_closure' | 'custom' | null;
  affectedHubName: string;
  projectedDelays: number;
  projectedCost: number;
  divertedFlows: number;
  mitigationApplied: boolean;
}

interface OperationalContextType {
  // Navigation & Shell
  currentMode: 'marketing' | 'app';
  setCurrentMode: (mode: 'marketing' | 'app') => void;
  activeTab: AppView;
  setActiveTab: (tab: AppView) => void;

  // Selected Entities
  selectedShipment: Shipment | null;
  setSelectedShipment: (shipment: Shipment | null) => void;
  selectedHub: Hub | null;
  setSelectedHub: (hub: Hub | null) => void;
  selectedIncident: Incident | null;
  setSelectedIncident: (incident: Incident | null) => void;
  selectedVehicle: Vehicle | null;
  setSelectedVehicle: (vehicle: Vehicle | null) => void;

  // Live Operational Data
  hubs: Hub[];
  shipments: Shipment[];
  incidents: Incident[];
  vehicles: Vehicle[];
  routes: RouteCorridor[];
  metrics: NetworkMetrics;

  // Core Actions
  rerouteShipment: (shipmentId: string) => void;
  mitigateIncident: (incidentId: string) => void;
  resetScenario: () => void;

  // Replay
  isReplayActive: boolean;
  replayTimeHours: number; // 8.0 to 14.5
  isReplayPlaying: boolean;
  replaySpeed: number;
  toggleReplayPlay: () => void;
  setReplayTimeHours: (time: number) => void;
  setReplaySpeed: (speed: number) => void;
  enableReplayMode: (enable: boolean) => void;

  // Simulation
  simulation: SimulationState;
  startSimulation: (scenarioId: 'hub_offline' | 'corridor_closure') => void;
  applySimulationMitigation: () => void;
  exitSimulation: () => void;

  // Command Palette
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;

  // Toasts
  toasts: Toast[];
  dismissToast: (id: string) => void;
  showToast: (title: string, message: string, type?: Toast['type']) => void;
}

const OperationalContext = createContext<OperationalContextType | undefined>(undefined);

export const OperationalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentMode, setCurrentMode] = useState<'marketing' | 'app'>('marketing');
  const [activeTab, setActiveTab] = useState<AppView>('overview');

  // Selected state
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [selectedHub, setSelectedHub] = useState<Hub | null>(null);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  // Operational base data
  const [hubs, setHubs] = useState<Hub[]>(INITIAL_HUBS);
  const [shipments, setShipments] = useState<Shipment[]>(INITIAL_SHIPMENTS);
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [routes, setRoutes] = useState<RouteCorridor[]>(INITIAL_ROUTES);
  const [metrics, setMetrics] = useState<NetworkMetrics>(INITIAL_METRICS);

  // Command palette
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((title: string, message: string, type: Toast['type'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Replay State
  const [isReplayActive, setIsReplayActive] = useState<boolean>(false);
  const [replayTimeHours, setReplayTimeHours] = useState<number>(14.5); // 14:30
  const [isReplayPlaying, setIsReplayPlaying] = useState<boolean>(false);
  const [replaySpeed, setReplaySpeed] = useState<number>(1);

  // Simulation State
  const [simulation, setSimulation] = useState<SimulationState>({
    isActive: false,
    scenarioId: null,
    affectedHubName: '',
    projectedDelays: 0,
    projectedCost: 0,
    divertedFlows: 0,
    mitigationApplied: false
  });

  // Global keybindings (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsCommandPaletteOpen(false);
        setSelectedShipment(null);
        setSelectedHub(null);
        setSelectedIncident(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Core business action: Reroute Shipment
  const rerouteShipment = useCallback((shipmentId: string) => {
    setShipments(prev => prev.map(s => {
      if (s.id === shipmentId) {
        const timeRecovered = s.recommendedReroute ? s.recommendedReroute.timeRecoveredMin : 31;
        const newDelay = Math.max(0, s.delayMinutes - timeRecovered);
        const newEta = s.recommendedReroute ? s.recommendedReroute.newEta : '14:22';
        return {
          ...s,
          status: 'rerouted' as const,
          delayMinutes: newDelay,
          currentEta: newEta,
          risk: 'low' as const,
          events: [
            ...s.events,
            {
              time: '10:15',
              title: 'Rerouted by operator',
              description: `Diverted via ${s.recommendedReroute?.viaHubName || 'A57 corridor'}. Recovered ${timeRecovered} min.`,
              type: 'action' as const
            }
          ]
        };
      }
      return s;
    }));

    // Update route corridor to show alternate bypass path
    setRoutes(prev => prev.map(r => {
      if (r.id === 'route-rtm-dus') {
        return { ...r, isRerouted: true, congested: false };
      }
      return r;
    }));

    // Update vehicle status
    setVehicles(prev => prev.map(v => {
      if (v.activeShipmentCode === 'VX-482') {
        return { ...v, status: 'moving', isRerouted: true, speedKmH: 76 };
      }
      return v;
    }));

    // Update overall metrics
    setMetrics(prev => ({
      ...prev,
      onTimeRate: Math.min(98.2, prev.onTimeRate + 0.6),
      activeExceptions: Math.max(1, prev.activeExceptions - 1)
    }));

    // Update selectedShipment if currently open
    setSelectedShipment(prev => {
      if (prev && prev.id === shipmentId) {
        return {
          ...prev,
          status: 'rerouted',
          delayMinutes: 7,
          currentEta: '14:22',
          risk: 'low',
          events: [
            ...prev.events,
            {
              time: '10:15',
              title: 'Rerouted by operator',
              description: 'Diverted via A57 Kleve bypass. Recovered 31 min.',
              type: 'action'
            }
          ]
        };
      }
      return prev;
    });

    showToast(
      'Shipment Rerouted',
      'VX-482 redirected via A57 bypass. ETA updated to 14:22 (-31 min).',
      'success'
    );
  }, [showToast]);

  // Core action: Mitigate Incident
  const mitigateIncident = useCallback((incidentId: string) => {
    setIncidents(prev => prev.map(inc => {
      if (inc.id === incidentId) {
        return { ...inc, status: 'mitigated' as const };
      }
      return inc;
    }));

    if (incidentId === 'inc-01') {
      // Reroute all affected shipments on this incident
      rerouteShipment('ship-vx-482');
      rerouteShipment('ship-vx-204');
      setMetrics(prev => ({
        ...prev,
        activeExceptions: Math.max(0, prev.activeExceptions - 2),
        onTimeRate: 98.4
      }));
    }

    setSelectedIncident(prev => prev && prev.id === incidentId ? { ...prev, status: 'mitigated' } : prev);

    showToast(
      'Incident Mitigated',
      'Recommended action executed across 14 affected loads.',
      'success'
    );
  }, [rerouteShipment, showToast]);

  // Reset demo scenario
  const resetScenario = useCallback(() => {
    setHubs(INITIAL_HUBS);
    setShipments(INITIAL_SHIPMENTS);
    setIncidents(INITIAL_INCIDENTS);
    setVehicles(INITIAL_VEHICLES);
    setRoutes(INITIAL_ROUTES);
    setMetrics(INITIAL_METRICS);
    setSimulation({
      isActive: false,
      scenarioId: null,
      affectedHubName: '',
      projectedDelays: 0,
      projectedCost: 0,
      divertedFlows: 0,
      mitigationApplied: false
    });
    showToast('Scenario Reset', 'Network state returned to default timeline baseline.', 'info');
  }, [showToast]);

  // Replay play loop
  useEffect(() => {
    if (!isReplayActive || !isReplayPlaying) return;

    const interval = setInterval(() => {
      setReplayTimeHours(prev => {
        const next = prev + (0.05 * replaySpeed);
        if (next >= 14.5) {
          setIsReplayPlaying(false);
          return 14.5;
        }
        return next;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [isReplayActive, isReplayPlaying, replaySpeed]);

  const toggleReplayPlay = useCallback(() => {
    setIsReplayPlaying(prev => !prev);
  }, []);

  const enableReplayMode = useCallback((enable: boolean) => {
    setIsReplayActive(enable);
    if (!enable) {
      setIsReplayPlaying(false);
      setReplayTimeHours(14.5);
    }
  }, []);

  // Compute live data adjustments based on Replay Scrubber
  const effectiveData = useMemo(() => {
    if (!isReplayActive) {
      return { hubs, shipments, incidents, vehicles, routes, metrics };
    }

    // Scrubbing through timeline
    // At 8:00 - all clear
    // At 9:48 (approx 9.8) - congestion begins
    // At 10:11 (approx 10.2) - incident surfaces
    // At 12:30 (approx 12.5) - afternoon state
    const t = replayTimeHours;

    const computedMetrics: NetworkMetrics = {
      activeShipments: Math.round(1200 + (t - 8) * 13),
      onTimeRate: t < 9.8 ? 99.4 : t < 10.2 ? 98.1 : 96.8,
      activeExceptions: t < 9.8 ? 1 : t < 10.2 ? 5 : 12,
      networkUtilization: Math.round(75 + (t - 8) * 1.4),
      hourlyThroughput: Math.round(580 + (t - 8) * 10),
      avgDwellMinutes: t < 9.8 ? 24 : 38
    };

    const computedIncidents = incidents.filter(inc => {
      if (inc.id === 'inc-01') return t >= 9.8;
      if (inc.id === 'inc-02') return t >= 8.5;
      if (inc.id === 'inc-03') return t >= 9.3;
      return true;
    });

    const computedShipments = shipments.map(s => {
      if (s.id === 'ship-vx-482' && t < 9.8) {
        return {
          ...s,
          status: 'on_time' as const,
          delayMinutes: 0,
          currentEta: '14:15',
          risk: 'low' as const
        };
      }
      return s;
    });

    // Interpolate vehicle progress
    const computedVehicles = vehicles.map((v, i) => {
      const baseProg = ((t - 8) / 6.5) * 0.8;
      const prog = Math.min(0.95, Math.max(0.05, (baseProg + (i * 0.08)) % 1));
      return {
        ...v,
        progress: prog
      };
    });

    return {
      hubs,
      shipments: computedShipments,
      incidents: computedIncidents,
      vehicles: computedVehicles,
      routes,
      metrics: computedMetrics
    };
  }, [isReplayActive, replayTimeHours, hubs, shipments, incidents, vehicles, routes, metrics]);

  // Simulation handlers
  const startSimulation = useCallback((scenarioId: 'hub_offline' | 'corridor_closure') => {
    if (scenarioId === 'hub_offline') {
      setSimulation({
        isActive: true,
        scenarioId: 'hub_offline',
        affectedHubName: 'Rotterdam Gateway Hub',
        projectedDelays: 142,
        projectedCost: 89400,
        divertedFlows: 342,
        mitigationApplied: false
      });
      showToast(
        'Simulation Initialized',
        'Simulating total outage at Rotterdam Gateway Hub. 342 outbound freight streams disrupted.',
        'warning'
      );
    } else {
      setSimulation({
        isActive: true,
        scenarioId: 'corridor_closure',
        affectedHubName: 'A3 Rhine Corridor',
        projectedDelays: 84,
        projectedCost: 52100,
        divertedFlows: 188,
        mitigationApplied: false
      });
      showToast(
        'Simulation Initialized',
        'Simulating severe Rhine rail corridor freeze. Reroute solver activated.',
        'warning'
      );
    }
  }, [showToast]);

  const applySimulationMitigation = useCallback(() => {
    setSimulation(prev => ({
      ...prev,
      mitigationApplied: true,
      projectedDelays: Math.round(prev.projectedDelays * 0.28),
      projectedCost: Math.round(prev.projectedCost * 0.32)
    }));
    showToast(
      'Simulation Mitigation Applied',
      'Dynamic reroute solver shifted 72% of freight to Antwerp and Frankfurt hubs.',
      'success'
    );
  }, [showToast]);

  const exitSimulation = useCallback(() => {
    setSimulation({
      isActive: false,
      scenarioId: null,
      affectedHubName: '',
      projectedDelays: 0,
      projectedCost: 0,
      divertedFlows: 0,
      mitigationApplied: false
    });
    showToast('Simulation Terminated', 'Restored live operational telemetry.', 'info');
  }, [showToast]);

  const value = {
    currentMode,
    setCurrentMode,
    activeTab,
    setActiveTab,

    selectedShipment,
    setSelectedShipment,
    selectedHub,
    setSelectedHub,
    selectedIncident,
    setSelectedIncident,
    selectedVehicle,
    setSelectedVehicle,

    hubs: effectiveData.hubs,
    shipments: effectiveData.shipments,
    incidents: effectiveData.incidents,
    vehicles: effectiveData.vehicles,
    routes: effectiveData.routes,
    metrics: effectiveData.metrics,

    rerouteShipment,
    mitigateIncident,
    resetScenario,

    isReplayActive,
    replayTimeHours,
    isReplayPlaying,
    replaySpeed,
    toggleReplayPlay,
    setReplayTimeHours,
    setReplaySpeed,
    enableReplayMode,

    simulation,
    startSimulation,
    applySimulationMitigation,
    exitSimulation,

    isCommandPaletteOpen,
    setIsCommandPaletteOpen,

    toasts,
    dismissToast,
    showToast
  };

  return (
    <OperationalContext.Provider value={value}>
      {children}
    </OperationalContext.Provider>
  );
};

export const useOperations = () => {
  const context = useContext(OperationalContext);
  if (!context) {
    throw new Error('useOperations must be used within an OperationalProvider');
  }
  return context;
};
