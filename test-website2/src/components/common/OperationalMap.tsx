import React, { useState } from 'react';
import { Hub, RouteCorridor, Vehicle, Incident } from '../../types';
import { AlertTriangle, ChevronRight } from 'lucide-react';

interface OperationalMapProps {
  hubs: Hub[];
  routes: RouteCorridor[];
  vehicles: Vehicle[];
  incidents: Incident[];
  selectedHubId?: string | null;
  selectedShipmentCode?: string | null;
  onSelectHub?: (hub: Hub) => void;
  onSelectShipmentByCode?: (code: string) => void;
  onSelectIncident?: (incident: Incident) => void;
  layers?: {
    hubs: boolean;
    vehicles: boolean;
    routes: boolean;
    incidents: boolean;
    capacity: boolean;
  };
  compact?: boolean;
  interactive?: boolean;
}

export const OperationalMap: React.FC<OperationalMapProps> = ({
  hubs,
  routes,
  vehicles,
  incidents,
  selectedHubId,
  selectedShipmentCode,
  onSelectHub,
  onSelectShipmentByCode,
  onSelectIncident,
  layers = { hubs: true, vehicles: true, routes: true, incidents: true, capacity: true },
  compact = false,
  interactive = true
}) => {
  const [hoveredHub, setHoveredHub] = useState<Hub | null>(null);
  const [hoveredVehicle, setHoveredVehicle] = useState<Vehicle | null>(null);

  // Helper to get hub by ID
  const getHub = (id: string) => hubs.find(h => h.id === id);

  // Interpolate along route path
  const getVehiclePosition = (vehicle: Vehicle) => {
    const origin = getHub(vehicle.currentHubOriginId);
    const dest = getHub(vehicle.currentHubDestId);
    if (!origin || !dest) return { x: 50, y: 50 };

    // Check if route has alternate path and vehicle is rerouted
    const route = routes.find(
      r => r.fromHubId === vehicle.currentHubOriginId && r.toHubId === vehicle.currentHubDestId
    );

    if (route && route.isRerouted && route.alternatePoints && route.alternatePoints.length > 2) {
      // 3-point bezier or piecewise interpolation
      const p = vehicle.progress;
      const pts = route.alternatePoints;
      // Quadratic Bezier
      const p0 = pts[0];
      const p1 = pts[1];
      const p2 = pts[pts.length - 1];
      const x = (1 - p) * (1 - p) * p0.x + 2 * (1 - p) * p * p1.x + p * p * p2.x;
      const y = (1 - p) * (1 - p) * p0.y + 2 * (1 - p) * p * p1.y + p * p * p2.y;
      return { x, y };
    }

    // Direct linear or curved interpolation
    const t = vehicle.progress;
    // Add subtle arc
    const midX = (origin.x + dest.x) / 2;
    const midY = (origin.y + dest.y) / 2 - 3; // slight curve upwards
    const x = (1 - t) * (1 - t) * origin.x + 2 * (1 - t) * t * midX + t * t * dest.x;
    const y = (1 - t) * (1 - t) * origin.y + 2 * (1 - t) * t * midY + t * t * dest.y;
    return { x, y };
  };

  return (
    <div className={`relative w-full h-full bg-[#080a0f] overflow-hidden select-none ${compact ? 'rounded-lg' : 'rounded-xl'} border border-[#1a2233]`}>
      {/* Background Geo Matrix Grid */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="operational-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2563eb" strokeWidth="0.5" strokeOpacity="0.15" />
            <circle cx="0" cy="0" r="1" fill="#3b82f6" fillOpacity="0.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#operational-grid)" />
      </svg>

      {/* Simplified Stylized European Landmass Contour Lines for Spatial Anchoring */}
      <svg 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none" 
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
      >
        {/* UK coastline contour */}
        <path 
          d="M 12 25 Q 16 28 17 33 Q 22 36 21 40 Q 15 42 12 36 Z" 
          fill="none" 
          stroke="#475569" 
          strokeWidth="0.4" 
          strokeDasharray="2,2"
        />
        {/* Continental Western Europe shore */}
        <path 
          d="M 22 55 Q 26 48 30 40 Q 33 30 38 28 Q 50 15 60 18 Q 75 22 88 30 Q 84 50 78 60 Q 65 65 52 75 Q 40 76 34 70 Q 25 65 22 55 Z" 
          fill="none" 
          stroke="#334155" 
          strokeWidth="0.5"
        />
        {/* Alpine ridge line */}
        <path 
          d="M 38 68 Q 48 65 58 69" 
          fill="none" 
          stroke="#475569" 
          strokeWidth="0.4" 
          strokeDasharray="1,2"
        />
      </svg>

      {/* Map SVG Layer */}
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* 1. Routes Layer */}
        {layers.routes && routes.map(route => {
          const from = getHub(route.fromHubId);
          const to = getHub(route.toHubId);
          if (!from || !to) return null;

          const isVx482Corridor = route.id === 'route-rtm-dus';
          const isRerouted = route.isRerouted;

          // Normal primary route curve
          const midX = (from.x + to.x) / 2;
          const midY = (from.y + to.y) / 2 - 2.5;
          const dPrimary = `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`;

          // Alternate rerouted path
          const dAlternate = route.alternatePoints 
            ? `M ${route.alternatePoints[0].x} ${route.alternatePoints[0].y} ` +
              `C ${route.alternatePoints[1].x} ${route.alternatePoints[1].y}, ` +
              `${route.alternatePoints[2].x} ${route.alternatePoints[2].y}, ` +
              `${route.alternatePoints[3].x} ${route.alternatePoints[3].y}`
            : dPrimary;

          return (
            <g key={route.id} className="transition-all duration-500">
              {/* If rerouted, show original path as dimmed red dashed line */}
              {isRerouted && isVx482Corridor && (
                <path
                  d={dPrimary}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="0.6"
                  strokeDasharray="1.5,1.5"
                  strokeOpacity="0.4"
                />
              )}

              {/* Active path */}
              <path
                d={isRerouted && isVx482Corridor ? dAlternate : dPrimary}
                fill="none"
                stroke={
                  route.congested && !isRerouted
                    ? '#ef4444'
                    : isRerouted && isVx482Corridor
                    ? '#10b981'
                    : '#2563eb'
                }
                strokeWidth={isVx482Corridor ? '1.2' : '0.7'}
                strokeOpacity={route.congested && !isRerouted ? '0.9' : '0.45'}
                strokeDasharray={isRerouted ? '2,1' : undefined}
                className={route.congested && !isRerouted ? 'animate-pulse' : undefined}
              />

              {/* Glowing underlay for critical route */}
              {route.congested && !isRerouted && (
                <path
                  d={dPrimary}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3.5"
                  strokeOpacity="0.15"
                />
              )}

              {/* Animated pulses along active bypass */}
              {isRerouted && isVx482Corridor && (
                <path
                  d={dAlternate}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.2"
                  strokeOpacity="0.25"
                />
              )}
            </g>
          );
        })}

        {/* 2. Incidents Layer */}
        {layers.incidents && incidents.filter(i => i.status === 'active').map(inc => {
          const hub = inc.hubId ? getHub(inc.hubId) : null;
          // Position incident near hub or corridor midpoint
          const x = inc.id === 'inc-01' ? 42 : hub ? hub.x + 3 : 50;
          const y = inc.id === 'inc-01' ? 34.5 : hub ? hub.y - 2 : 50;

          return (
            <g 
              key={inc.id} 
              className="cursor-pointer group"
              onClick={() => onSelectIncident && onSelectIncident(inc)}
            >
              <circle
                cx={x}
                cy={y}
                r="3.5"
                fill="#ef4444"
                fillOpacity="0.2"
                className="animate-ping"
              />
              <circle
                cx={x}
                cy={y}
                r="1.8"
                fill="#ef4444"
                stroke="#090b10"
                strokeWidth="0.5"
              />
              <text
                x={x}
                y={y - 2.8}
                textAnchor="middle"
                fill="#fca5a5"
                fontSize="2"
                fontWeight="700"
                className="font-mono pointer-events-none drop-shadow"
              >
                !
              </text>
            </g>
          );
        })}

        {/* 3. Vehicles Layer */}
        {layers.vehicles && vehicles.map(vehicle => {
          const pos = getVehiclePosition(vehicle);
          const isSelected = selectedShipmentCode === vehicle.activeShipmentCode;
          const isVx482 = vehicle.activeShipmentCode === 'VX-482';

          return (
            <g
              key={vehicle.id}
              className="cursor-pointer transition-transform duration-300"
              onClick={() => onSelectShipmentByCode && onSelectShipmentByCode(vehicle.activeShipmentCode)}
              onMouseEnter={() => setHoveredVehicle(vehicle)}
              onMouseLeave={() => setHoveredVehicle(null)}
            >
              {/* Highlight halo if selected or delayed */}
              {(isSelected || isVx482) && (
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="3.8"
                  fill={vehicle.status === 'delayed' ? '#ef4444' : '#2563eb'}
                  fillOpacity="0.25"
                  className={vehicle.status === 'delayed' ? 'animate-ping-slow' : undefined}
                />
              )}

              {/* Vehicle body blip */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isVx482 ? '1.8' : '1.3'}
                fill={
                  vehicle.status === 'delayed'
                    ? '#ef4444'
                    : vehicle.isRerouted
                    ? '#10b981'
                    : '#3b82f6'
                }
                stroke="#090b10"
                strokeWidth="0.4"
              />

              {/* Code label on hover or if key shipment */}
              {(isVx482 || isSelected || compact === false) && (
                <text
                  x={pos.x + 2.4}
                  y={pos.y + 0.8}
                  fill={vehicle.status === 'delayed' ? '#f87171' : '#94a3b8'}
                  fontSize="1.9"
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight="600"
                  className="pointer-events-none"
                >
                  {vehicle.activeShipmentCode}
                </text>
              )}
            </g>
          );
        })}

        {/* 4. Hubs Layer */}
        {layers.hubs && hubs.map(hub => {
          const isSelected = selectedHubId === hub.id;
          const isHovered = hoveredHub?.id === hub.id;
          const utilizationPct = (hub.capacityCurrent / hub.capacityMax) * 100;

          const statusColor = 
            hub.status === 'critical' ? '#ef4444' :
            hub.status === 'warning' ? '#f59e0b' : '#10b981';

          return (
            <g
              key={hub.id}
              className="cursor-pointer group"
              onClick={() => onSelectHub && onSelectHub(hub)}
              onMouseEnter={() => setHoveredHub(hub)}
              onMouseLeave={() => setHoveredHub(null)}
            >
              {/* Selection or Alert Ring */}
              {(isSelected || hub.status === 'critical') && (
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isSelected ? '4.2' : '3.6'}
                  fill="none"
                  stroke={statusColor}
                  strokeWidth="0.5"
                  strokeDasharray={hub.status === 'critical' ? '1,1' : undefined}
                  strokeOpacity="0.8"
                  className={hub.status === 'critical' ? 'animate-spin' : undefined}
                />
              )}

              {/* Outer capacity gauge ring */}
              {layers.capacity && (
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r="2.6"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="0.6"
                />
              )}

              {/* Core Hub Marker */}
              <circle
                cx={hub.x}
                cy={hub.y}
                r="1.8"
                fill="#0f172a"
                stroke={statusColor}
                strokeWidth="0.8"
                className="transition-all duration-200 group-hover:scale-125"
              />

              {/* Hub Code Text */}
              <text
                x={hub.x}
                y={hub.y + 3.4}
                textAnchor="middle"
                fill={isSelected || isHovered ? '#ffffff' : '#cbd5e1'}
                fontSize="2.1"
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="700"
                className="pointer-events-none tracking-wider"
              >
                {hub.code}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Floating Tooltip for Hovered Hub */}
      {hoveredHub && interactive && (
        <div 
          className="absolute z-20 pointer-events-none bg-[#0f1420]/95 backdrop-blur-md border border-[#242f44] rounded px-2.5 py-1.5 shadow-panel text-xs"
          style={{
            left: `${Math.min(80, Math.max(10, hoveredHub.x))}%`,
            top: `${Math.min(80, Math.max(10, hoveredHub.y - 12))}%`,
            transform: 'translate(-50%, -100%)'
          }}
        >
          <div className="font-semibold text-slate-100 flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${
              hoveredHub.status === 'critical' ? 'bg-red-500' :
              hoveredHub.status === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'
            }`} />
            {hoveredHub.name}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5 flex items-center justify-between gap-3 font-mono">
            <span>Utilization: {Math.round((hoveredHub.capacityCurrent / hoveredHub.capacityMax) * 100)}%</span>
            <span>{hoveredHub.activeShipments} loads</span>
          </div>
        </div>
      )}

      {/* Floating Tooltip for Hovered Vehicle */}
      {hoveredVehicle && interactive && (
        <div 
          className="absolute z-20 pointer-events-none bg-[#0f1420]/95 backdrop-blur-md border border-[#242f44] rounded px-2.5 py-1.5 shadow-panel text-xs"
          style={{
            left: `${Math.min(80, Math.max(10, getVehiclePosition(hoveredVehicle).x))}%`,
            top: `${Math.min(80, Math.max(10, getVehiclePosition(hoveredVehicle).y - 8))}%`,
            transform: 'translate(-50%, -100%)'
          }}
        >
          <div className="font-semibold text-slate-100 font-mono flex items-center gap-1.5">
            <span>{hoveredVehicle.activeShipmentCode}</span>
            <span className={`text-[10px] px-1 py-0.2 rounded font-sans uppercase ${
              hoveredVehicle.status === 'delayed' ? 'bg-red-500/20 text-red-300' : 'bg-blue-500/20 text-blue-300'
            }`}>
              {hoveredVehicle.status}
            </span>
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5 font-mono">
            {hoveredVehicle.carrier} • {hoveredVehicle.speedKmH} km/h
          </div>
        </div>
      )}

      {/* Compass / Operational Coordinates in Corner */}
      <div className="absolute bottom-2.5 right-3 text-[10px] font-mono text-slate-400 pointer-events-none flex items-center gap-2">
        <span>EUR-GRID 52.4°N / 5.2°E</span>
        <span className="w-1 h-1 rounded-full bg-blue-500" />
        <span>WGS84 PROJ</span>
      </div>
    </div>
  );
};
