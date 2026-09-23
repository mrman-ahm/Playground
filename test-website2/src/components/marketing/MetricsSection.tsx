import React from 'react';
import { TrendingDown, Clock, ShieldCheck, CheckCircle } from 'lucide-react';

export const MetricsSection: React.FC = () => {
  const stats = [
    {
      value: '3.5 min',
      label: 'Average Exception Resolution Time',
      sublabel: 'Reduced from 42 min manual dispatch calls',
      icon: Clock
    },
    {
      value: '99.4%',
      label: 'On-Time SLA Attainment',
      sublabel: 'Across 14,800 active European freight corridors',
      icon: CheckCircle
    },
    {
      value: '-78%',
      label: 'Downstream Missed Connections',
      sublabel: 'Automated buffer rebalancing at regional hubs',
      icon: TrendingDown
    },
    {
      value: '18 ms',
      label: 'Geospatial Telemetry Ingestion Latency',
      sublabel: 'Processed across 28,000 active mobile tracking units',
      icon: ShieldCheck
    }
  ];

  const testimonials = [
    {
      quote: "Before VECTOR, when an accident closed the A3 near Emmerich, our dispatch team spent 45 minutes on phone calls while 14 trucks idled into SLA penalties. With VECTOR, the blast radius is immediate and we reroute the entire convoy in 40 seconds.",
      author: "Matthias Van Der Berg",
      role: "Director of Network Operations",
      company: "TransEuro Intermodal BV",
      location: "Rotterdam, NL"
    },
    {
      quote: "Network Replay changed our shipper audit process completely. When a pharmaceutical delivery is contested for dwell deviation, we replay the exact yard approach and sensor telemetry down to the minute.",
      author: "Elena Rostova",
      role: "VP of Ground Operations",
      company: "Central Freight Alliance",
      location: "Frankfurt, DE"
    }
  ];

  return (
    <section id="customers" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#161c28]">
      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div 
              key={idx}
              className="p-5 rounded-xl bg-[#0d121c] border border-[#1b2434] flex flex-col justify-between"
            >
              <div>
                <div className="text-3xl font-extrabold text-white font-mono tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-slate-200 mt-2">
                  {stat.label}
                </div>
              </div>
              <div className="text-[11px] text-slate-400 mt-3 pt-3 border-t border-[#171f2e]">
                {stat.sublabel}
              </div>
            </div>
          );
        })}
      </div>

      {/* Customer Case Studies */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6" id="solutions">
        {testimonials.map((item, idx) => (
          <div 
            key={idx}
            className="p-6 rounded-xl bg-[#0b0f17] border border-[#182133] flex flex-col justify-between"
          >
            <p className="text-sm text-slate-300 leading-relaxed italic">
              "{item.quote}"
            </p>
            <div className="mt-6 pt-4 border-t border-[#161d2b] flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-white">
                  {item.author}
                </div>
                <div className="text-[11px] text-slate-400">
                  {item.role}, <span className="text-slate-300 font-medium">{item.company}</span>
                </div>
              </div>
              <span className="text-[10px] font-mono text-slate-400 border border-slate-700/60 rounded px-2 py-0.5">
                {item.location}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
