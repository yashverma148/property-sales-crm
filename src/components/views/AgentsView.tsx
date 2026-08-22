import React, { useState } from 'react';
import {
  UserCheck,
  Award,
  DollarSign,
  TrendingUp,
  Briefcase,
  Users,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { Agent, Deal, Lead } from '../../types';
import { formatCurrency } from '../../utils/formatters';

interface AgentsViewProps {
  agents?: Agent[];
  leads?: Lead[];
  deals?: Deal[];
  onSelectLead: (lead) => void;
}

export const AgentsView: React.FC<AgentsViewProps> = ({
  agents = [],
  leads = [],
  deals = [],
  onSelectLead,
}) => {
  const [selectedAgentId, setSelectedAgentId] = useState<string>(agents[0]?.id || 'agent-1');

  const selectedAgent = (agents || []).find((a) => a.id === selectedAgentId) || agents[0];
  const agentLeads = (leads || []).filter((l) => l.assignedAgentId === selectedAgentId);
  const agentDeals = (deals || []).filter((d) => d.assignedAgentId === selectedAgentId);

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Brokerage Leadership & Agent Roster
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Performance metrics, volume production, conversion rates, and client allocations
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 font-bold font-mono shadow-2xs">
            Brokerage Volume: $132.5M YTD
          </span>
        </div>
      </div>

      {/* Main Layout: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Agent Cards Grid */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            Active Broker Portfolio
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agents.map((agent) => {
              const isSelected = agent.id === selectedAgentId;

              return (
                <div
                  key={agent.id}
                  onClick={() => setSelectedAgentId(agent.id)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-4 shadow-xs ${
                    isSelected
                      ? 'bg-white border-slate-900 ring-2 ring-slate-900/10'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  {/* Top Profile Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={agent.avatar}
                          alt={agent.name}
                          className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                        />
                        {agent.isTopPerformer && (
                          <span className="absolute -bottom-1 -right-1 p-1 rounded-md bg-amber-500 text-white shadow-xs" title="Top Producer">
                            <Award className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-sm font-bold text-slate-900">
                            {agent.name}
                          </h3>
                          {agent.isTopPerformer && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[9px] font-bold">
                              TOP
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium">{agent.role}</p>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {agent.location}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        agent.status === 'Available'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : agent.status === 'In Showing'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-blue-50 text-blue-800 border border-blue-200'
                      }`}
                    >
                      {agent.status}
                    </span>
                  </div>

                  {/* Production Stats */}
                  <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-100 text-center text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">YTD Volume</span>
                      <span className="font-bold font-serif text-slate-900">
                        {formatCurrency(agent.metrics.ytdSalesVolume, true)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Active Deals</span>
                      <span className="font-bold text-slate-800">
                        {agent.metrics.activeDeals} Deals
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Conversion</span>
                      <span className="font-bold text-emerald-700">
                        {agent.metrics.conversionRate}%
                      </span>
                    </div>
                  </div>

                  {/* Sparkline Visualizer */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium">
                      <span>Monthly Production Curve</span>
                      <span className="font-mono font-bold text-amber-800">Trending Up</span>
                    </div>
                    <div className="flex items-end gap-1.5 h-8 pt-1">
                      {agent.metrics.sparklineData.map((val, idx) => (
                        <div
                          key={idx}
                          className="flex-1 bg-slate-900 rounded-t"
                          style={{ height: `${(val / 6) * 100}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Column: Selected Broker Deep Dive */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                Broker Dossier
              </h3>
              <span className="text-xs text-amber-900 font-mono font-bold bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
                {selectedAgent.name}
              </span>
            </div>

            {/* Bio & Specialties */}
            <div className="space-y-2">
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {selectedAgent.bio}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedAgent.specialties.map((spec) => (
                  <span
                    key={spec}
                    className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 rounded-md"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Contact Buttons */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <a
                href={`tel:${selectedAgent.phone}`}
                className="flex-1 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold flex items-center justify-center gap-2 transition-colors border border-slate-200 shadow-2xs"
              >
                <Phone className="w-3.5 h-3.5 text-amber-700" />
                <span>{selectedAgent.phone}</span>
              </a>
              <a
                href={`mailto:${selectedAgent.email}`}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs transition-colors border border-slate-200 shadow-2xs"
                title="Email Broker"
              >
                <Mail className="w-4 h-4 text-amber-700" />
              </a>
            </div>

            {/* Assigned High-Value Leads */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900">
                  Assigned VIP Leads ({agentLeads.length})
                </span>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {agentLeads.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => onSelectLead(lead)}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={lead.avatar}
                        alt={lead.name}
                        className="w-7 h-7 rounded-full object-cover border border-slate-200"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {lead.name}
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium truncate">
                          {formatCurrency(lead.budgetMax, true)} Budget
                        </div>
                      </div>
                    </div>

                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
