import { Hub, Shipment, Incident, Vehicle, RouteCorridor, NetworkMetrics } from '../types';

export const INITIAL_HUBS: Hub[] = [
  {
    id: 'rtm',
    code: 'RTM',
    name: 'Rotterdam Gateway Hub',
    country: 'Netherlands',
    x: 35,
    y: 32,
    status: 'warning',
    capacityCurrent: 4320,
    capacityMax: 4800,
    inboundPerHour: 184,
    outboundPerHour: 172,
    activeShipments: 342,
    activeIncidents: 1,
    coordinates: { lat: 51.9244, lng: 4.4777 }
  },
  {
    id: 'anr',
    code: 'ANR',
    name: 'Antwerp Scheldt Depot',
    country: 'Belgium',
    x: 34,
    y: 39,
    status: 'warning',
    capacityCurrent: 3890,
    capacityMax: 4200,
    inboundPerHour: 142,
    outboundPerHour: 130,
    activeShipments: 218,
    activeIncidents: 1,
    coordinates: { lat: 51.2194, lng: 4.4025 }
  },
  {
    id: 'dus',
    code: 'DUS',
    name: 'Düsseldorf Rhine-Ruhr Hub',
    country: 'Germany',
    x: 48,
    y: 36,
    status: 'critical',
    capacityCurrent: 3120,
    capacityMax: 3300,
    inboundPerHour: 120,
    outboundPerHour: 98,
    activeShipments: 194,
    activeIncidents: 1,
    coordinates: { lat: 51.2277, lng: 6.7735 }
  },
  {
    id: 'fra',
    code: 'FRA',
    name: 'Frankfurt Intermodal Center',
    country: 'Germany',
    x: 52,
    y: 47,
    status: 'healthy',
    capacityCurrent: 5240,
    capacityMax: 6500,
    inboundPerHour: 230,
    outboundPerHour: 224,
    activeShipments: 412,
    activeIncidents: 0,
    coordinates: { lat: 50.1109, lng: 8.6821 }
  },
  {
    id: 'ham',
    code: 'HAM',
    name: 'Hamburg Elbe Terminal',
    country: 'Germany',
    x: 55,
    y: 20,
    status: 'healthy',
    capacityCurrent: 3900,
    capacityMax: 5000,
    inboundPerHour: 165,
    outboundPerHour: 170,
    activeShipments: 280,
    activeIncidents: 0,
    coordinates: { lat: 53.5511, lng: 9.9937 }
  },
  {
    id: 'par',
    code: 'PAR',
    name: 'Paris Île-de-France Terminal',
    country: 'France',
    x: 26,
    y: 50,
    status: 'healthy',
    capacityCurrent: 4100,
    capacityMax: 5400,
    inboundPerHour: 178,
    outboundPerHour: 185,
    activeShipments: 310,
    activeIncidents: 0,
    coordinates: { lat: 48.8566, lng: 2.3522 }
  },
  {
    id: 'lys',
    code: 'LYS',
    name: 'Lyon Rhône-Alps Depot',
    country: 'France',
    x: 32,
    y: 68,
    status: 'healthy',
    capacityCurrent: 2150,
    capacityMax: 3000,
    inboundPerHour: 94,
    outboundPerHour: 91,
    activeShipments: 145,
    activeIncidents: 1,
    coordinates: { lat: 45.7640, lng: 4.8357 }
  },
  {
    id: 'mil',
    code: 'MIL',
    name: 'Milan Lombardy Logistics Hub',
    country: 'Italy',
    x: 49,
    y: 74,
    status: 'healthy',
    capacityCurrent: 2800,
    capacityMax: 3600,
    inboundPerHour: 112,
    outboundPerHour: 115,
    activeShipments: 188,
    activeIncidents: 0,
    coordinates: { lat: 45.4642, lng: 9.1900 }
  },
  {
    id: 'waw',
    code: 'WAW',
    name: 'Warsaw Eastern Corridor Node',
    country: 'Poland',
    x: 82,
    y: 33,
    status: 'healthy',
    capacityCurrent: 2940,
    capacityMax: 4000,
    inboundPerHour: 130,
    outboundPerHour: 125,
    activeShipments: 205,
    activeIncidents: 0,
    coordinates: { lat: 52.2297, lng: 21.0122 }
  },
  {
    id: 'lon',
    code: 'LON',
    name: 'London Gateway Platform',
    country: 'United Kingdom',
    x: 18,
    y: 34,
    status: 'healthy',
    capacityCurrent: 3400,
    capacityMax: 4500,
    inboundPerHour: 150,
    outboundPerHour: 145,
    activeShipments: 230,
    activeIncidents: 0,
    coordinates: { lat: 51.5074, lng: -0.1278 }
  }
];

export const INITIAL_ROUTES: RouteCorridor[] = [
  {
    id: 'route-rtm-dus',
    fromHubId: 'rtm',
    toHubId: 'dus',
    name: 'A3 Rhine Corridor (Rotterdam → Düsseldorf)',
    distanceKm: 218,
    congested: true,
    activeVehiclesCount: 18,
    controlPoints: [
      { x: 35, y: 32 },
      { x: 41, y: 34 },
      { x: 48, y: 36 }
    ],
    alternatePoints: [
      { x: 35, y: 32 },
      { x: 39, y: 39 },
      { x: 44, y: 41 },
      { x: 48, y: 36 }
    ],
    isRerouted: false
  },
  {
    id: 'route-rtm-anr',
    fromHubId: 'rtm',
    toHubId: 'anr',
    name: 'E19 Scheldt Link (Rotterdam → Antwerp)',
    distanceKm: 98,
    congested: false,
    activeVehiclesCount: 24,
    controlPoints: [
      { x: 35, y: 32 },
      { x: 34, y: 39 }
    ]
  },
  {
    id: 'route-anr-fra',
    fromHubId: 'anr',
    toHubId: 'fra',
    name: 'E42 Central Rail & Freight Corridor',
    distanceKm: 380,
    congested: false,
    activeVehiclesCount: 14,
    controlPoints: [
      { x: 34, y: 39 },
      { x: 43, y: 43 },
      { x: 52, y: 47 }
    ]
  },
  {
    id: 'route-dus-fra',
    fromHubId: 'dus',
    toHubId: 'fra',
    name: 'A3 Middle Rhine Corridor',
    distanceKm: 230,
    congested: false,
    activeVehiclesCount: 22,
    controlPoints: [
      { x: 48, y: 36 },
      { x: 52, y: 47 }
    ]
  },
  {
    id: 'route-ham-fra',
    fromHubId: 'ham',
    toHubId: 'fra',
    name: 'A7 North-South Trunk',
    distanceKm: 490,
    congested: false,
    activeVehiclesCount: 31,
    controlPoints: [
      { x: 55, y: 20 },
      { x: 53, y: 34 },
      { x: 52, y: 47 }
    ]
  },
  {
    id: 'route-fra-waw',
    fromHubId: 'fra',
    toHubId: 'waw',
    name: 'E30 East European Trans-Corridor',
    distanceKm: 890,
    congested: false,
    activeVehiclesCount: 16,
    controlPoints: [
      { x: 52, y: 47 },
      { x: 67, y: 40 },
      { x: 82, y: 33 }
    ]
  },
  {
    id: 'route-par-lys',
    fromHubId: 'par',
    toHubId: 'lys',
    name: 'A6 Autoroute du Soleil',
    distanceKm: 465,
    congested: false,
    activeVehiclesCount: 19,
    controlPoints: [
      { x: 26, y: 50 },
      { x: 29, y: 59 },
      { x: 32, y: 68 }
    ]
  },
  {
    id: 'route-lys-mil',
    fromHubId: 'lys',
    toHubId: 'mil',
    name: 'Alpine Frejus Intermodal Corridor',
    distanceKm: 340,
    congested: false,
    activeVehiclesCount: 12,
    controlPoints: [
      { x: 32, y: 68 },
      { x: 41, y: 71 },
      { x: 49, y: 74 }
    ]
  },
  {
    id: 'route-fra-mil',
    fromHubId: 'fra',
    toHubId: 'mil',
    name: 'Gotthard Rail & Road Passage',
    distanceKm: 650,
    congested: false,
    activeVehiclesCount: 20,
    controlPoints: [
      { x: 52, y: 47 },
      { x: 50, y: 61 },
      { x: 49, y: 74 }
    ]
  },
  {
    id: 'route-lon-par',
    fromHubId: 'lon',
    toHubId: 'par',
    name: 'Eurotunnel Shuttle Link',
    distanceKm: 340,
    congested: false,
    activeVehiclesCount: 28,
    controlPoints: [
      { x: 18, y: 34 },
      { x: 22, y: 42 },
      { x: 26, y: 50 }
    ]
  }
];

export const INITIAL_SHIPMENTS: Shipment[] = [
  {
    id: 'ship-vx-482',
    code: 'VX-482',
    originId: 'rtm',
    originName: 'Rotterdam Gateway Hub',
    destinationId: 'dus',
    destinationName: 'Düsseldorf Rhine-Ruhr Hub',
    carrier: 'TransEuro Logistics',
    status: 'delayed',
    delayMinutes: 38,
    originalEta: '14:15',
    currentEta: '14:53',
    risk: 'critical',
    cargo: 'Precision Optical Sensors (Temp-Controlled)',
    weightTons: 14.8,
    vehicleId: 'veh-01',
    progress: 46,
    lastUpdated: '10:14',
    events: [
      {
        time: '08:12',
        title: 'Departed Rotterdam Hub',
        description: 'Gate 4B manifest cleared. Scheduled arrival at Düsseldorf 14:15.',
        type: 'milestone'
      },
      {
        time: '09:48',
        title: 'Congestion detected',
        description: 'Speed dropped to 14 km/h approaching Emmerich customs bottleneck.',
        type: 'warning'
      },
      {
        time: '10:03',
        title: 'ETA adjusted +23 min',
        description: 'A3 lane closure confirmed by corridor sensors. SLA threshold exceeded.',
        type: 'alert'
      },
      {
        time: '10:11',
        title: 'Alternate route available',
        description: 'A57 bypass via Kleve cleared for heavy transit. Projected 31 min recovery.',
        type: 'action'
      }
    ],
    recommendedReroute: {
      viaHubName: 'A57 Kleve bypass',
      timeRecoveredMin: 31,
      newEta: '14:22',
      pathDescription: 'Divert at junction 4 onto B220 / A57 to bypass Emmerich gridlock.'
    },
    incidentId: 'inc-01'
  },
  {
    id: 'ship-vx-109',
    code: 'VX-109',
    originId: 'anr',
    originName: 'Antwerp Scheldt Depot',
    destinationId: 'fra',
    destinationName: 'Frankfurt Intermodal Center',
    carrier: 'DB Schenker Rail',
    status: 'on_time',
    delayMinutes: 0,
    originalEta: '16:40',
    currentEta: '16:40',
    risk: 'low',
    cargo: 'Specialty Chemical Precursors',
    weightTons: 22.4,
    vehicleId: 'veh-02',
    progress: 58,
    lastUpdated: '10:12',
    events: [
      {
        time: '07:30',
        title: 'Loaded Antwerp Railhead',
        description: 'Class 4 Hazardous certified.',
        type: 'milestone'
      },
      {
        time: '09:15',
        title: 'Crossing German border',
        description: 'On schedule at 88 km/h.',
        type: 'milestone'
      }
    ]
  },
  {
    id: 'ship-vx-312',
    code: 'VX-312',
    originId: 'ham',
    originName: 'Hamburg Elbe Terminal',
    destinationId: 'waw',
    destinationName: 'Warsaw Eastern Corridor Node',
    carrier: 'Hapag Freight',
    status: 'on_time',
    delayMinutes: 0,
    originalEta: '18:10',
    currentEta: '18:10',
    risk: 'low',
    cargo: 'Consumer Electronics & Displays',
    weightTons: 18.2,
    vehicleId: 'veh-03',
    progress: 32,
    lastUpdated: '10:08',
    events: [
      {
        time: '06:45',
        title: 'Departed Hamburg Hub',
        description: 'Transiting E30 corridor.',
        type: 'milestone'
      }
    ]
  },
  {
    id: 'ship-vx-774',
    code: 'VX-774',
    originId: 'par',
    originName: 'Paris Île-de-France Terminal',
    destinationId: 'lys',
    destinationName: 'Lyon Rhône-Alps Depot',
    carrier: 'Geodis European Line',
    status: 'delayed',
    delayMinutes: 18,
    originalEta: '15:20',
    currentEta: '15:38',
    risk: 'moderate',
    cargo: 'Automotive Subassemblies',
    weightTons: 16.0,
    vehicleId: 'veh-04',
    progress: 64,
    lastUpdated: '10:05',
    events: [
      {
        time: '08:00',
        title: 'Departed Paris Hub',
        description: 'Standard dispatch.',
        type: 'milestone'
      },
      {
        time: '09:55',
        title: 'Speed restricted',
        description: 'Heavy precipitation corridor in Burgundy.',
        type: 'warning'
      }
    ],
    recommendedReroute: {
      viaHubName: 'A39 Auxiliary Branch',
      timeRecoveredMin: 14,
      newEta: '15:24',
      pathDescription: 'Switch to A39 branch at Beaune interchange.'
    },
    incidentId: 'inc-03'
  },
  {
    id: 'ship-vx-890',
    code: 'VX-890',
    originId: 'rtm',
    originName: 'Rotterdam Gateway Hub',
    destinationId: 'anr',
    destinationName: 'Antwerp Scheldt Depot',
    carrier: 'Danser Barge Line',
    status: 'on_time',
    delayMinutes: 0,
    originalEta: '13:30',
    currentEta: '13:30',
    risk: 'low',
    cargo: 'Containerized Medical Devices',
    weightTons: 38.5,
    vehicleId: 'veh-05',
    progress: 72,
    lastUpdated: '10:14',
    events: [
      {
        time: '06:00',
        title: 'Vessel underway',
        description: 'Scheldt-Rhine waterway corridor clear.',
        type: 'milestone'
      }
    ]
  },
  {
    id: 'ship-vx-551',
    code: 'VX-551',
    originId: 'fra',
    originName: 'Frankfurt Intermodal Center',
    destinationId: 'mil',
    destinationName: 'Milan Lombardy Logistics Hub',
    carrier: 'Kühne+Nagel Express',
    status: 'on_time',
    delayMinutes: 0,
    originalEta: '17:45',
    currentEta: '17:45',
    risk: 'low',
    cargo: 'Vaccine Consignments (-20°C)',
    weightTons: 9.1,
    vehicleId: 'veh-06',
    progress: 41,
    lastUpdated: '10:10',
    events: [
      {
        time: '08:30',
        title: 'Cleared Frankfurt Air Freight Gate',
        description: 'Cold chain validated.',
        type: 'milestone'
      }
    ]
  },
  {
    id: 'ship-vx-623',
    code: 'VX-623',
    originId: 'lon',
    originName: 'London Gateway Platform',
    destinationId: 'par',
    destinationName: 'Paris Île-de-France Terminal',
    carrier: 'Eurotunnel Freight',
    status: 'on_time',
    delayMinutes: 0,
    originalEta: '14:50',
    currentEta: '14:50',
    risk: 'low',
    cargo: 'Aerospace Fasteners',
    weightTons: 11.4,
    vehicleId: 'veh-07',
    progress: 53,
    lastUpdated: '10:13',
    events: [
      {
        time: '09:10',
        title: 'Shuttle loading completed',
        description: 'Folkestone departure on time.',
        type: 'milestone'
      }
    ]
  },
  {
    id: 'ship-vx-204',
    code: 'VX-204',
    originId: 'rtm',
    originName: 'Rotterdam Gateway Hub',
    destinationId: 'dus',
    destinationName: 'Düsseldorf Rhine-Ruhr Hub',
    carrier: 'TransEuro Logistics',
    status: 'delayed',
    delayMinutes: 42,
    originalEta: '14:40',
    currentEta: '15:22',
    risk: 'critical',
    cargo: 'Industrial Robotics Actuators',
    weightTons: 19.8,
    vehicleId: 'veh-08',
    progress: 38,
    lastUpdated: '10:14',
    events: [
      {
        time: '08:45',
        title: 'Departed Rotterdam Hub',
        description: 'Dispatched 30 min after VX-482.',
        type: 'milestone'
      },
      {
        time: '09:50',
        title: 'Entered traffic queue',
        description: 'Caught in A3 border backlog.',
        type: 'alert'
      }
    ],
    recommendedReroute: {
      viaHubName: 'A57 Kleve bypass',
      timeRecoveredMin: 35,
      newEta: '14:47',
      pathDescription: 'Redirect via A57 southward to Düsseldorf.'
    },
    incidentId: 'inc-01'
  },
  {
    id: 'ship-vx-938',
    code: 'VX-938',
    originId: 'anr',
    originName: 'Antwerp Scheldt Depot',
    destinationId: 'par',
    destinationName: 'Paris Île-de-France Terminal',
    carrier: 'Bpost Fleet',
    status: 'on_time',
    delayMinutes: 0,
    originalEta: '15:10',
    currentEta: '15:10',
    risk: 'low',
    cargo: 'Omnichannel Retail Pallets',
    weightTons: 17.0,
    vehicleId: 'veh-09',
    progress: 49,
    lastUpdated: '10:09',
    events: [
      {
        time: '08:20',
        title: 'Departed Antwerp Depot',
        description: 'A1 corridor running normally.',
        type: 'milestone'
      }
    ]
  },
  {
    id: 'ship-vx-118',
    code: 'VX-118',
    originId: 'lys',
    originName: 'Lyon Rhône-Alps Depot',
    destinationId: 'mil',
    destinationName: 'Milan Lombardy Logistics Hub',
    carrier: 'Alpi Express',
    status: 'on_time',
    delayMinutes: 0,
    originalEta: '16:15',
    currentEta: '16:15',
    risk: 'low',
    cargo: 'Specialized Machine Tools',
    weightTons: 13.5,
    vehicleId: 'veh-10',
    progress: 35,
    lastUpdated: '10:11',
    events: [
      {
        time: '09:00',
        title: 'Departed Lyon Depot',
        description: 'Entering Alpine approach.',
        type: 'milestone'
      }
    ]
  },
  {
    id: 'ship-vx-405',
    code: 'VX-405',
    originId: 'waw',
    originName: 'Warsaw Eastern Corridor Node',
    destinationId: 'fra',
    destinationName: 'Frankfurt Intermodal Center',
    carrier: 'Pol-Express Logistyka',
    status: 'on_time',
    delayMinutes: 0,
    originalEta: '21:00',
    currentEta: '21:00',
    risk: 'low',
    cargo: 'Lithium Battery Packs (UN3480)',
    weightTons: 15.2,
    vehicleId: 'veh-11',
    progress: 22,
    lastUpdated: '10:02',
    events: [
      {
        time: '07:15',
        title: 'Departed Warsaw Hub',
        description: 'Hazmat cleared.',
        type: 'milestone'
      }
    ]
  },
  {
    id: 'ship-vx-672',
    code: 'VX-672',
    originId: 'rtm',
    originName: 'Rotterdam Gateway Hub',
    destinationId: 'par',
    destinationName: 'Paris Île-de-France Terminal',
    carrier: 'TransEuro Logistics',
    status: 'on_time',
    delayMinutes: 0,
    originalEta: '16:30',
    currentEta: '16:30',
    risk: 'low',
    cargo: 'Consumer Audio Components',
    weightTons: 12.0,
    vehicleId: 'veh-12',
    progress: 51,
    lastUpdated: '10:07',
    events: [
      {
        time: '08:10',
        title: 'Departed Rotterdam Hub',
        description: 'Route via Antwerp and Lille.',
        type: 'milestone'
      }
    ]
  }
];

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'inc-01',
    title: 'A3 Autobahn Lane Closure & Border Bottleneck',
    locationName: 'Emmerich border crossing (A3 Netherlands → Germany)',
    hubId: 'rtm',
    type: 'infrastructure',
    severity: 'critical',
    status: 'active',
    reportedTime: '09:48',
    cause: 'Emergency bridge expansion joint repair restricting freight traffic to single lane.',
    affectedShipmentCount: 14,
    affectedShipmentIds: ['ship-vx-482', 'ship-vx-204'],
    projectedCostEur: 34200,
    projectedDelayAvgMin: 38,
    recommendation: {
      actionLabel: 'Reroute 14 shipments via A57 corridor',
      description: 'Divert pending Rotterdam-to-Düsseldorf freight to A57 Kleve bypass. Average delay recovery: 31 minutes per shipment.',
      recoveryMinutes: 31,
      affectedRoutes: ['route-rtm-dus']
    },
    timeline: [
      { time: '09:48', note: 'Automatic slowdown alert triggered by 12 telemetry sensors.' },
      { time: '09:55', note: 'North Rhine-Westphalia highway authority confirms 4 km emergency closure.' },
      { time: '10:03', note: 'VECTOR blast radius computed: 14 shipments affected, €34,200 SLA exposure.' },
      { time: '10:11', note: 'Alternate A57 routing model validated with capacity clearance.' }
    ]
  },
  {
    id: 'inc-02',
    title: 'Antwerp Scheldt Berth 42 Craneway Maintenance',
    locationName: 'Antwerp Scheldt Depot (Berth 42)',
    hubId: 'anr',
    type: 'congestion',
    severity: 'medium',
    status: 'active',
    reportedTime: '08:30',
    cause: 'Unplanned hydraulic seal replacement on gantry crane 03.',
    affectedShipmentCount: 8,
    affectedShipmentIds: ['ship-vx-890'],
    projectedCostEur: 11400,
    projectedDelayAvgMin: 22,
    recommendation: {
      actionLabel: 'Hold outbound departures until 15:30',
      description: 'Stage trucks in buffer yard B to avoid blocking active yard gates.',
      recoveryMinutes: 18,
      affectedRoutes: ['route-rtm-anr']
    },
    timeline: [
      { time: '08:30', note: 'Craneway sensor reports pressure differential.' },
      { time: '09:00', note: 'Maintenance crew on site. Dwell time increased by 22 min.' }
    ]
  },
  {
    id: 'inc-03',
    title: 'Heavy Precipitation & Reduced Visibility',
    locationName: 'Rhône Valley Corridor (A6 Burgundy section)',
    hubId: 'lys',
    type: 'weather',
    severity: 'low',
    status: 'active',
    reportedTime: '09:20',
    cause: 'Localized convective storm front causing surface hydroplaning risk.',
    affectedShipmentCount: 6,
    affectedShipmentIds: ['ship-vx-774'],
    projectedCostEur: 4200,
    projectedDelayAvgMin: 15,
    recommendation: {
      actionLabel: 'Notify affected customers and apply wet buffer',
      description: 'Broaden delivery windows by 20 minutes and adjust telemetry speed caps.',
      recoveryMinutes: 12,
      affectedRoutes: ['route-par-lys']
    },
    timeline: [
      { time: '09:20', note: 'Meteo-France storm alert matched with active Paris-Lyon route paths.' }
    ]
  }
];

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'veh-01',
    plate: 'NL-84-BXR',
    type: 'heavy_truck',
    carrier: 'TransEuro Logistics',
    status: 'delayed',
    currentHubOriginId: 'rtm',
    currentHubDestId: 'dus',
    progress: 0.46,
    speedKmH: 18,
    activeShipmentCode: 'VX-482'
  },
  {
    id: 'veh-02',
    plate: 'DB-772-K',
    type: 'electric_freight',
    carrier: 'DB Schenker Rail',
    status: 'moving',
    currentHubOriginId: 'anr',
    currentHubDestId: 'fra',
    progress: 0.58,
    speedKmH: 88,
    activeShipmentCode: 'VX-109'
  },
  {
    id: 'veh-03',
    plate: 'HH-PL-902',
    type: 'heavy_truck',
    carrier: 'Hapag Freight',
    status: 'moving',
    currentHubOriginId: 'ham',
    currentHubDestId: 'waw',
    progress: 0.32,
    speedKmH: 82,
    activeShipmentCode: 'VX-312'
  },
  {
    id: 'veh-04',
    plate: 'FR-512-AB',
    type: 'heavy_truck',
    carrier: 'Geodis European Line',
    status: 'delayed',
    currentHubOriginId: 'par',
    currentHubDestId: 'lys',
    progress: 0.64,
    speedKmH: 62,
    activeShipmentCode: 'VX-774'
  },
  {
    id: 'veh-05',
    plate: 'MS-DANSER-04',
    type: 'feeder_barge',
    carrier: 'Danser Barge Line',
    status: 'moving',
    currentHubOriginId: 'rtm',
    currentHubDestId: 'anr',
    progress: 0.72,
    speedKmH: 22,
    activeShipmentCode: 'VX-890'
  },
  {
    id: 'veh-06',
    plate: 'KN-FRA-88',
    type: 'electric_freight',
    carrier: 'Kühne+Nagel Express',
    status: 'moving',
    currentHubOriginId: 'fra',
    currentHubDestId: 'mil',
    progress: 0.41,
    speedKmH: 85,
    activeShipmentCode: 'VX-551'
  },
  {
    id: 'veh-07',
    plate: 'GB-68-ETL',
    type: 'heavy_truck',
    carrier: 'Eurotunnel Freight',
    status: 'moving',
    currentHubOriginId: 'lon',
    currentHubDestId: 'par',
    progress: 0.53,
    speedKmH: 78,
    activeShipmentCode: 'VX-623'
  },
  {
    id: 'veh-08',
    plate: 'NL-92-KPT',
    type: 'heavy_truck',
    carrier: 'TransEuro Logistics',
    status: 'delayed',
    currentHubOriginId: 'rtm',
    currentHubDestId: 'dus',
    progress: 0.38,
    speedKmH: 14,
    activeShipmentCode: 'VX-204'
  }
];

export const INITIAL_METRICS: NetworkMetrics = {
  activeShipments: 1284,
  onTimeRate: 96.8,
  activeExceptions: 12,
  networkUtilization: 84.2,
  hourlyThroughput: 640,
  avgDwellMinutes: 38.4
};
