export type HubStatus = 'healthy' | 'warning' | 'critical';

export interface Hub {
  id: string;
  code: string;
  name: string;
  country: string;
  x: number; // 0 - 100 percentage for spatial map projection
  y: number;
  status: HubStatus;
  capacityCurrent: number;
  capacityMax: number;
  inboundPerHour: number;
  outboundPerHour: number;
  activeShipments: number;
  activeIncidents: number;
  coordinates: { lat: number; lng: number };
}

export type ShipmentStatus = 'on_time' | 'delayed' | 'rerouted' | 'delivered';
export type RiskLevel = 'low' | 'moderate' | 'critical';

export interface ShipmentTimelineEvent {
  time: string;
  title: string;
  description: string;
  type: 'milestone' | 'warning' | 'alert' | 'action';
}

export interface Shipment {
  id: string;
  code: string; // e.g. "VX-482"
  originId: string;
  originName: string;
  destinationId: string;
  destinationName: string;
  carrier: string;
  status: ShipmentStatus;
  delayMinutes: number;
  originalEta: string;
  currentEta: string;
  risk: RiskLevel;
  cargo: string;
  weightTons: number;
  vehicleId: string;
  progress: number; // 0 to 100%
  lastUpdated: string;
  events: ShipmentTimelineEvent[];
  recommendedReroute?: {
    viaHubName: string;
    timeRecoveredMin: number;
    newEta: string;
    pathDescription: string;
  };
  incidentId?: string;
}

export type IncidentSeverity = 'low' | 'medium' | 'critical';
export type IncidentType = 'congestion' | 'weather' | 'infrastructure' | 'labor';

export interface Incident {
  id: string;
  title: string;
  locationName: string;
  hubId?: string;
  type: IncidentType;
  severity: IncidentSeverity;
  status: 'active' | 'mitigated';
  reportedTime: string;
  cause: string;
  affectedShipmentCount: number;
  affectedShipmentIds: string[];
  projectedCostEur: number;
  projectedDelayAvgMin: number;
  recommendation: {
    actionLabel: string;
    description: string;
    recoveryMinutes: number;
    affectedRoutes: string[];
  };
  timeline: { time: string; note: string }[];
}

export interface Vehicle {
  id: string;
  plate: string;
  type: 'heavy_truck' | 'electric_freight' | 'feeder_barge';
  carrier: string;
  status: 'moving' | 'delayed' | 'holding' | 'docked';
  currentHubOriginId: string;
  currentHubDestId: string;
  progress: number; // 0 - 1
  speedKmH: number;
  activeShipmentCode: string;
  isRerouted?: boolean;
}

export interface RouteCorridor {
  id: string;
  fromHubId: string;
  toHubId: string;
  name: string;
  distanceKm: number;
  congested: boolean;
  activeVehiclesCount: number;
  controlPoints: { x: number; y: number }[];
  alternatePoints?: { x: number; y: number }[];
  isRerouted?: boolean;
}

export interface NetworkMetrics {
  activeShipments: number;
  onTimeRate: number;
  activeExceptions: number;
  networkUtilization: number;
  hourlyThroughput: number;
  avgDwellMinutes: number;
}
