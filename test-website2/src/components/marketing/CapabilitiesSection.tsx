import React from 'react';
import { useOperations } from '../../context/OperationalContext';
import { 
  Compass, 
  AlertTriangle, 
  History, 
  SlidersHorizontal, 
  ArrowRight,
  Route,
  Activity,
  Boxes
} from 'lucide-react';

export const CapabilitiesSection: React.FC = () => {
  const { setCurrentMode, setActiveTab } = useOperations();

  const capabilities = [
    {
      id: 'visibility',
      title: 'Real-Time Spatial Visibility',
      tag: 'MONITORING',
      description: 'Track moving vehicles, transit corridors, and distribution hubs on a single geospatial canvas. Dwell times and yard backlog update every 3 seconds.',
      icon: Compass,
      targetTab: 'network' as const,
      features: [
        'Sub-second vehicle GPS telemetry & headway tracking',
        'Hub capacity gauges with yard backlog thresholds',
        'Multi-modal support across road freight, rail, and barges'
      ]
    },
    {
      id: 'mitigation',
      title: 'Incident Blast-Radius & Mitigation',
      tag: 'INCIDENT MANAGEMENT',
      description: 'When corridors fail, VECTOR automatically calculates downstream impact across connecting loads, projected SLA penalties, and validated bypass routes.',
      icon: AlertTriangle,
      targetTab: 'incidents' as const,
      features: [
        'Automated downstream connection risk scoring',
        'One-click multi-shipment reroute execution',
        'Carrier notification and driver manifest synchronization'
      ]
    },
    {
      id: 'replay',
      title: 'Deterministic Network Replay',
      tag: 'AUDIT & POST-MORTEM',
      description: 'Scrub backwards in time to analyze exactly how disruptions cascaded. Replay vehicle positions, speed drops, and hub queues second by second.',
      icon: History,
      targetTab: 'overview' as const,
      features: [
        'Time-scrubbing slider across entire operating days',
        'Correlate bottleneck emergence with carrier arrival times',
        'Export verified replay data for shipper dispute resolution'
      ]
    },
    {
      id: 'simulation',
      title: 'What-If Scenario Simulation',
      tag: 'NETWORK PLANNING',
      description: 'Stress-test your network before unexpected events happen. Model the operational impact of hub shutdowns, border closures, or weather events.',
      icon: SlidersHorizontal,
      targetTab: 'analytics' as const,
      features: [
        'Simulate node outages and measure alternate hub load',
        'Project financial SLA exposure prior to corridor closures',
        'Pre-configure automated contingency dispatch playbooks'
      ]
    }
  ];

  return (
    <section id="capabilities" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#161c28]">
      <div className="max-w-3xl">
        <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
          Platform Architecture
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
          From passive telemetry to operational execution.
        </h2>
        <p className="mt-4 text-slate-400 text-base leading-relaxed">
          Traditional telematics only tell you what went wrong after the delay occurs. VECTOR computes the cascade and equips your dispatchers to intervene immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {capabilities.map(cap => {
          const Icon = cap.icon;
          return (
            <div 
              key={cap.id}
              className="p-6 rounded-xl bg-[#0e131d] border border-[#1a2233] hover:border-[#28354f] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 font-medium tracking-wider">
                    {cap.tag}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mt-4">
                  {cap.title}
                </h3>
                <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                  {cap.description}
                </p>

                <ul className="mt-5 space-y-2 text-xs text-slate-300">
                  {cap.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#171f2e]">
                <button
                  onClick={() => {
                    setActiveTab(cap.targetTab);
                    setCurrentMode('app');
                  }}
                  className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1.5 group-hover:translate-x-1 transition-transform cursor-pointer"
                >
                  <span>Explore in live console</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
