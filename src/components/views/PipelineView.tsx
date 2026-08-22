import React, { useState } from 'react';
import {
  Kanban,
  DollarSign,
  Plus,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Calendar,
  Building2,
  Filter,
  CheckCircle2,
  X,
} from 'lucide-react';
import { Agent, Deal, DealStage, Lead, NavigationTab, Property } from '../../types';
import { formatCurrency, getDealStageColor } from '../../utils/formatters';

interface PipelineViewProps {
  deals?: Deal[];
  agents?: Agent[];
  onUpdateDealStage: (dealId: string, nextStage: DealStage) => void;
  openAddDealModal: () => void;
  onSelectLeadById: (leadId: string) => void;
}

export const PipelineView: React.FC<PipelineViewProps> = ({
  deals = [],
  agents = [],
  onUpdateDealStage,
  openAddDealModal,
  onSelectLeadById,
}) => {
  const [selectedAgent, setSelectedAgent] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState('');

  const stages: DealStage[] = [
    'Discovery',
    'Private Showing',
    'Offer & Terms',
    'Under Contract',
    'Closed Won',
  ];

  const filteredDeals = (deals || []).filter((deal) => {
    const matchesAgent =
      selectedAgent === 'All' || deal.assignedAgentId === selectedAgent;
    const matchesSearch =
      deal.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      deal.leadName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      deal.propertyName.toLowerCase().includes(searchFilter.toLowerCase());

    return matchesAgent && matchesSearch;
  });

  const totalPipeline = filteredDeals
    .filter((d) => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost')
    .reduce((sum, d) => sum + d.dealValue, 0);

  const wonMonth = filteredDeals
    .filter((d) => d.stage === 'Closed Won')
    .reduce((sum, d) => sum + d.dealValue, 0);

  const getStageTotal = (stage: DealStage) => {
    return filteredDeals
      .filter((d) => d.stage === stage)
      .reduce((sum, d) => sum + d.dealValue, 0);
  };

  const getNextStage = (current: DealStage): DealStage | null => {
    const idx = stages.indexOf(current);
    if (idx !== -1 && idx < stages.length - 1) {
      return stages[idx + 1];
    }
    return null;
  };

  const getPrevStage = (current: DealStage): DealStage | null => {
    const idx = stages.indexOf(current);
    if (idx > 0) {
      return stages[idx - 1];
    }
    return null;
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header & Metrics Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Transactions & Pipeline Board
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Visual deal flow, contract stages, and escrow milestones
          </p>
        </div>

        <button
          onClick={openAddDealModal}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Transaction</span>
        </button>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Active Pipeline Value
          </span>
          <div className="text-xl md:text-2xl font-bold font-serif text-slate-900 mt-1">
            {formatCurrency(totalPipeline, true)}
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">
            {filteredDeals.filter((d) => d.stage !== 'Closed Won').length} Active Deals
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Closed Won (Q3)
          </span>
          <div className="text-xl md:text-2xl font-bold font-serif text-emerald-700 mt-1">
            {formatCurrency(wonMonth, true)}
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
            100% Commission Realized
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Conversion Rate
          </span>
          <div className="text-xl md:text-2xl font-bold font-serif text-blue-700 mt-1">
            18.4%
          </div>
          <span className="text-[10px] text-blue-600 font-semibold mt-0.5 block">
            +3.2% vs Q2
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Avg Deal Value
          </span>
          <div className="text-xl md:text-2xl font-bold font-serif text-slate-900 mt-1">
            $22.8M
          </div>
          <span className="text-[10px] text-amber-700 font-semibold mt-0.5 block">
            Ultra-Luxury Segment
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3 flex-1 min-w-[240px]">
          <input
            type="text"
            placeholder="Filter by deal title, client, property..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="w-full max-w-sm px-3.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Agent:</span>
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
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

      {/* Kanban Board Columns Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const stageDeals = filteredDeals.filter((d) => d.stage === stage);
          const stageTotal = getStageTotal(stage);

          return (
            <div
              key={stage}
              className="flex flex-col rounded-2xl bg-slate-100/70 border border-slate-200/80 p-3 min-w-[280px] space-y-3 shadow-2xs"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      stage === 'Closed Won'
                        ? 'bg-emerald-500'
                        : stage === 'Under Contract'
                        ? 'bg-indigo-500'
                        : stage === 'Offer & Terms'
                        ? 'bg-amber-500'
                        : 'bg-blue-500'
                    }`}
                  />
                  <h3 className="text-xs font-bold text-slate-900">{stage}</h3>
                </div>
                <span className="px-2 py-0.5 text-[10px] font-bold font-mono bg-white text-slate-700 border border-slate-200 rounded-md">
                  {stageDeals.length}
                </span>
              </div>

              {/* Stage Subtotal */}
              <div className="text-[11px] font-bold text-slate-700 font-mono">
                Total: <span className="text-slate-900">{formatCurrency(stageTotal, true)}</span>
              </div>

              {/* Deal Cards Stream */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-1">
                {stageDeals.map((deal) => {
                  const prevStage = getPrevStage(deal.stage);
                  const nextStage = getNextStage(deal.stage);

                  return (
                    <div
                      key={deal.id}
                      className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all space-y-3 shadow-2xs group"
                    >
                      {/* Deal Property Photo Banner */}
                      <div className="relative h-20 w-full rounded-lg overflow-hidden border border-slate-100">
                        <img
                          src={deal.propertyImage}
                          alt={deal.propertyName}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                        <span className="absolute bottom-1 left-2 text-[10px] font-semibold text-white truncate max-w-[85%]">
                          {deal.propertyLocation}
                        </span>
                      </div>

                      {/* Deal Titles */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-amber-800 transition-colors">
                          {deal.propertyName}
                        </h4>
                        <div
                          onClick={() => onSelectLeadById(deal.leadId)}
                          className="text-[11px] text-slate-600 hover:text-amber-800 cursor-pointer flex items-center gap-1.5 mt-0.5 font-medium"
                        >
                          <img
                            src={deal.leadAvatar}
                            alt={deal.leadName}
                            className="w-3.5 h-3.5 rounded-full border border-slate-200"
                          />
                          <span className="truncate">{deal.leadName}</span>
                        </div>
                      </div>

                      {/* Deal Financials */}
                      <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-xs">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">
                            Deal Value
                          </span>
                          <span className="font-bold font-serif text-slate-900">
                            {formatCurrency(deal.dealValue, true)}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">
                            Est. Comm.
                          </span>
                          <span className="font-bold text-amber-800">
                            {formatCurrency(deal.estimatedCommission, true)}
                          </span>
                        </div>
                      </div>

                      {/* Probability Bar */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium">
                          <span>Closing Probability</span>
                          <span className="font-mono font-bold text-slate-800">{deal.probability}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                          <div
                            className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full"
                            style={{ width: `${deal.probability}%` }}
                          />
                        </div>
                      </div>

                      {/* Stage Move Controls */}
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        {prevStage ? (
                          <button
                            onClick={() => onUpdateDealStage(deal.id, prevStage)}
                            className="p-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 text-[10px] flex items-center gap-1 transition-colors"
                            title={`Move back to ${prevStage}`}
                          >
                            <ArrowLeft className="w-3 h-3" />
                          </button>
                        ) : (
                          <div />
                        )}

                        <div className="flex items-center gap-1.5">
                          <img
                            src={deal.assignedAgentAvatar}
                            alt={deal.assignedAgentName}
                            className="w-4 h-4 rounded-full border border-slate-200"
                            title={`Agent: ${deal.assignedAgentName}`}
                          />
                        </div>

                        {nextStage ? (
                          <button
                            onClick={() => onUpdateDealStage(deal.id, nextStage)}
                            className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-bold flex items-center gap-1 transition-colors shadow-2xs"
                            title={`Advance to ${nextStage}`}
                          >
                            <span>Advance</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        ) : (
                          <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3" /> Closed
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}

                {stageDeals.length === 0 && (
                  <div className="p-6 text-center text-slate-400 text-xs rounded-xl border border-dashed border-slate-200 bg-white/50 font-medium">
                    No transactions in this stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
