import React, { useState, useMemo } from 'react';
import { useOperations } from '../../../context/OperationalContext';
import { Shipment, ShipmentStatus } from '../../../types';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  TrendingUp, 
  ChevronRight, 
  Clock, 
  Truck, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  Download
} from 'lucide-react';

export const ShipmentsView: React.FC = () => {
  const { shipments, setSelectedShipment, rerouteShipment } = useOperations();

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ShipmentStatus>('all');
  const [carrierFilter, setCarrierFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<'code' | 'delayMinutes' | 'currentEta'>('delayMinutes');
  const [sortAsc, setSortAsc] = useState(false);

  // Extract unique carriers
  const carriers = useMemo(() => {
    const list = Array.from(new Set(shipments.map(s => s.carrier)));
    return list.sort();
  }, [shipments]);

  // Filter and sort shipments
  const filteredShipments = useMemo(() => {
    return shipments.filter(s => {
      // Search
      const q = search.toLowerCase().trim();
      const matchesSearch = !q || 
        s.code.toLowerCase().includes(q) ||
        s.cargo.toLowerCase().includes(q) ||
        s.originName.toLowerCase().includes(q) ||
        s.destinationName.toLowerCase().includes(q) ||
        s.carrier.toLowerCase().includes(q);

      // Status
      const matchesStatus = statusFilter === 'all' || s.status === statusFilter;

      // Carrier
      const matchesCarrier = carrierFilter === 'all' || s.carrier === carrierFilter;

      return matchesSearch && matchesStatus && matchesCarrier;
    }).sort((a, b) => {
      let comparison = 0;
      if (sortField === 'code') {
        comparison = a.code.localeCompare(b.code);
      } else if (sortField === 'delayMinutes') {
        comparison = a.delayMinutes - b.delayMinutes;
      } else if (sortField === 'currentEta') {
        comparison = a.currentEta.localeCompare(b.currentEta);
      }
      return sortAsc ? comparison : -comparison;
    });
  }, [shipments, search, statusFilter, carrierFilter, sortField, sortAsc]);

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const statusBadges: Record<ShipmentStatus, { label: string; className: string }> = {
    on_time: {
      label: 'On Time',
      className: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/20'
    },
    delayed: {
      label: 'Delayed',
      className: 'text-red-400 bg-red-950/40 border-red-500/30'
    },
    rerouted: {
      label: 'Rerouted',
      className: 'text-blue-400 bg-blue-950/40 border-blue-500/20'
    },
    delivered: {
      label: 'Delivered',
      className: 'text-slate-400 bg-slate-800 border-slate-700'
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#1b2333]">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Active Shipments</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time telemetry and dispatch manifest across active road, rail, and feeder freight.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono text-slate-400">
            Showing <strong className="text-white">{filteredShipments.length}</strong> of {shipments.length}
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
        <div className="flex flex-1 items-center gap-2 max-w-md">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by code (VX-482), city, cargo, or carrier..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0e131e] border border-[#1d273a] text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <div className="flex rounded-lg bg-[#0e131e] border border-[#1d273a] p-0.5 text-xs font-medium">
            {(['all', 'delayed', 'on_time', 'rerouted'] as const).map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded capitalize transition-colors ${
                  statusFilter === st ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                {st === 'all' ? 'All Status' : st.replace('_', ' ')}
              </button>
            ))}
          </div>

          {/* Carrier Select */}
          <select
            value={carrierFilter}
            onChange={(e) => setCarrierFilter(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg bg-[#0e131e] border border-[#1d273a] text-xs text-slate-300 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Carriers ({carriers.length})</option>
            {carriers.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Production-Grade Data Table */}
      <div className="rounded-xl border border-[#1a2233] bg-[#0c101a] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#182030] bg-[#0f1422] text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4">
                  <button 
                    onClick={() => handleSort('code')}
                    className="flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>Shipment</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Route Corridor</th>
                <th className="py-3 px-4">Carrier</th>
                <th className="py-3 px-4">
                  <button 
                    onClick={() => handleSort('currentEta')}
                    className="flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>ETA (CET)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3 px-4">
                  <button 
                    onClick={() => handleSort('delayMinutes')}
                    className="flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>Delay Risk</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#151c2a]">
              {filteredShipments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No shipments match the current query criteria.
                  </td>
                </tr>
              ) : (
                filteredShipments.map(s => {
                  const isRerouted = s.status === 'rerouted';
                  const badge = statusBadges[s.status];

                  return (
                    <tr
                      key={s.id}
                      onClick={() => setSelectedShipment(s)}
                      className="hover:bg-[#121826] cursor-pointer transition-colors group"
                    >
                      {/* Code + Cargo */}
                      <td className="py-3 px-4">
                        <div className="font-mono font-bold text-white text-xs flex items-center gap-1.5">
                          <span>{s.code}</span>
                          {s.risk === 'critical' && !isRerouted && (
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate max-w-[180px]">
                          {s.cargo}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-mono uppercase font-semibold ${badge.className}`}>
                          {s.status === 'delayed' ? `Delayed +${s.delayMinutes}m` : badge.label}
                        </span>
                      </td>

                      {/* Origin -> Destination */}
                      <td className="py-3 px-4">
                        <div className="text-slate-200 font-medium truncate max-w-[200px]">
                          {s.originName} → {s.destinationName}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400">
                          Progress: {s.progress}% completed
                        </div>
                      </td>

                      {/* Carrier */}
                      <td className="py-3 px-4 text-slate-300">
                        {s.carrier}
                      </td>

                      {/* ETA */}
                      <td className="py-3 px-4 font-mono">
                        <div className={`font-semibold ${s.status === 'delayed' ? 'text-red-400' : 'text-slate-200'}`}>
                          {s.currentEta}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Sched: {s.originalEta}
                        </div>
                      </td>

                      {/* Delay Risk Level */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono font-semibold uppercase ${
                            s.risk === 'critical' && !isRerouted ? 'text-red-400' :
                            s.risk === 'moderate' ? 'text-amber-400' : 'text-emerald-400'
                          }`}>
                            {isRerouted ? 'Resolved' : s.risk}
                          </span>
                          {s.delayMinutes > 0 && !isRerouted && (
                            <span className="text-[10px] font-mono text-slate-400">
                              (+{s.delayMinutes}m)
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          {!isRerouted && s.status === 'delayed' && s.recommendedReroute ? (
                            <button
                              onClick={() => rerouteShipment(s.id)}
                              className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white font-medium text-[11px] flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                              title="Apply alternate corridor"
                            >
                              <TrendingUp className="w-3 h-3" />
                              <span>Reroute</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => setSelectedShipment(s)}
                              className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
