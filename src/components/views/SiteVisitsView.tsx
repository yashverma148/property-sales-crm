import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Plus,
  CheckCircle2,
  Phone,
  UserCheck,
  Building2,
  KeyRound,
  Filter,
  Eye,
} from 'lucide-react';
import { Agent, Lead, Property, SiteVisit, SiteVisitStatus } from '../../types';
import { formatDate } from '../../utils/formatters';

interface SiteVisitsViewProps {
  siteVisits?: SiteVisit[];
  agents?: Agent[];
  openScheduleVisitModal: () => void;
  onUpdateVisitStatus: (id: string, status: SiteVisitStatus) => void;
  onSelectPropertyById?: (propId: string) => void;
}

export const SiteVisitsView: React.FC<SiteVisitsViewProps> = ({
  siteVisits = [],
  agents = [],
  openScheduleVisitModal,
  onUpdateVisitStatus,
  onSelectPropertyById,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterAgent, setFilterAgent] = useState<string>('All');

  const todayStr = '2026-08-23';

  const todayCount = (siteVisits || []).filter((v) => v.date === todayStr || v.status === 'Confirmed').length;
  const upcomingCount = (siteVisits || []).filter((v) => v.status === 'Upcoming').length;
  const completedCount = (siteVisits || []).filter((v) => v.status === 'Completed').length;

  const filteredVisits = (siteVisits || []).filter((visit) => {
    const matchesStatus =
      filterStatus === 'All' || visit.status === filterStatus;
    const matchesAgent =
      filterAgent === 'All' || visit.assignedAgentId === filterAgent;
    return matchesStatus && matchesAgent;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Site Visits & VIP Showings Itinerary
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Coordinate private tours, twilight walkthroughs, and bespoke concierge access
          </p>
        </div>

        <button
          onClick={openScheduleVisitModal}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Book Private Showing</span>
        </button>
      </div>

      {/* KPI Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Today&apos;s Showings
          </span>
          <div className="text-2xl font-bold font-serif text-slate-900 mt-1">
            {todayCount} VIP Tours
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">
            Bel-Air & 432 Park Avenue
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Upcoming Scheduled
          </span>
          <div className="text-2xl font-bold font-serif text-slate-900 mt-1">
            {upcomingCount} This Week
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
            Miami & Aspen Chalets
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Completed Showings
          </span>
          <div className="text-2xl font-bold font-serif text-emerald-700 mt-1">
            128 YTD
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
            94% 5-Star Client Rating
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Conversion to Offer
          </span>
          <div className="text-2xl font-bold font-serif text-blue-700 mt-1">
            31.5%
          </div>
          <span className="text-[10px] text-blue-600 font-semibold mt-0.5 block">
            Showings resulting in LOI
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {(['All', 'Confirmed', 'Upcoming', 'Completed'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filterStatus === st
                  ? 'bg-slate-900 text-white font-bold'
                  : 'bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Agent:</span>
          <select
            value={filterAgent}
            onChange={(e) => setFilterAgent(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 font-medium focus:outline-none focus:border-amber-500 focus:bg-white"
          >
            <option value="All">All Luxury Brokers</option>
            {agents.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visits Table */}
      <div className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-500 uppercase tracking-wider font-bold text-[11px]">
                <th className="p-4">Time & Date</th>
                <th className="p-4">VIP Client</th>
                <th className="p-4">Trophy Property</th>
                <th className="p-4">Broker</th>
                <th className="p-4">Tour Type</th>
                <th className="p-4">Concierge & Access</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredVisits.map((visit) => (
                <tr key={visit.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-slate-900 font-mono text-xs">
                      {visit.time}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {formatDate(visit.date)}
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={visit.leadAvatar}
                        alt={visit.leadName}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <div className="font-bold text-slate-900">{visit.leadName}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{visit.leadPhone}</div>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={visit.propertyImage}
                        alt={visit.propertyName}
                        className="w-10 h-8 rounded-lg object-cover border border-slate-200"
                      />
                      <div>
                        <div className="font-bold text-slate-900">{visit.propertyName}</div>
                        <div className="text-[10px] text-slate-500">{visit.propertyAddress}</div>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 text-slate-700 font-medium">
                    {visit.assignedAgentName}
                  </td>

                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium text-[10px]">
                      {visit.type}
                    </span>
                  </td>

                  <td className="p-4 max-w-xs">
                    <div className="text-[11px] text-slate-700 truncate font-medium">
                      {visit.conciergeNotes || 'Standard White Glove Prep'}
                    </div>
                    {visit.accessCodeOrGate && (
                      <div className="text-[10px] text-amber-800 flex items-center gap-1 mt-0.5 font-mono font-bold">
                        <KeyRound className="w-3 h-3 text-amber-600" />
                        {visit.accessCodeOrGate}
                      </div>
                    )}
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        visit.status === 'Confirmed'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : visit.status === 'Completed'
                          ? 'bg-blue-50 text-blue-800 border-blue-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {visit.status}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {visit.status !== 'Completed' && (
                        <button
                          onClick={() => onUpdateVisitStatus(visit.id, 'Completed')}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-bold transition-colors shadow-2xs"
                        >
                          Mark Completed
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
