import React, { useState } from 'react';
import {
  Briefcase,
  DollarSign,
  TrendingUp,
  Award,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Plus,
  ArrowUpRight,
  Filter,
  FileText,
  Clock,
  Download,
  Building2,
} from 'lucide-react';
import { Agent, Deal, DealStage } from '../../types';
import { formatCurrency, formatDate, getDealStageColor } from '../../utils/formatters';

interface DealsViewProps {
  deals?: Deal[];
  agents?: Agent[];
  openAddDealModal: () => void;
  onUpdateDealStage: (dealId: string, stage: DealStage) => void;
}

export const DealsView: React.FC<DealsViewProps> = ({
  deals = [],
  agents = [],
  openAddDealModal,
  onUpdateDealStage,
}) => {
  const [stageFilter, setStageFilter] = useState<string>('All');

  const totalPipelineValue = (deals || [])
    .filter((d) => d.stage !== 'Closed Lost')
    .reduce((sum, d) => sum + d.dealValue, 0);

  const totalWonValue = (deals || [])
    .filter((d) => d.stage === 'Closed Won')
    .reduce((sum, d) => sum + d.dealValue, 0);

  const totalEstCommission = (deals || [])
    .filter((d) => d.stage !== 'Closed Lost')
    .reduce((sum, d) => sum + d.estimatedCommission, 0);

  const filteredDeals = (deals || []).filter(
    (d) => stageFilter === 'All' || d.stage === stageFilter
  );

  // Revenue trajectory chart monthly data
  const monthlyTrajectory = [
    { month: 'Apr', volume: 14.2, target: 12.0 },
    { month: 'May', volume: 19.8, target: 15.0 },
    { month: 'Jun', volume: 24.5, target: 18.0 },
    { month: 'Jul', volume: 32.0, target: 25.0 },
    { month: 'Aug', volume: 42.8, target: 35.0 },
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Deals, Escrow & Revenue Forecasting
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Track transaction velocity, contingency deadlines, and commission disbursements
          </p>
        </div>

        <button
          onClick={openAddDealModal}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Deal</span>
        </button>
      </div>

      {/* Bento KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Total Deal Value
          </span>
          <div className="text-xl md:text-2xl font-bold font-serif text-slate-900 mt-1">
            {formatCurrency(totalPipelineValue, true)}
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +19.4% vs Q2
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Closed Won Volume
          </span>
          <div className="text-xl md:text-2xl font-bold font-serif text-emerald-700 mt-1">
            {formatCurrency(totalWonValue, true)}
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
            14 Closed Sales
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            In Active Escrow
          </span>
          <div className="text-xl md:text-2xl font-bold font-serif text-amber-800 mt-1">
            {formatCurrency(
              deals.filter((d) => d.stage === 'Under Contract').reduce((sum, d) => sum + d.dealValue, 0),
              true
            )}
          </div>
          <span className="text-[10px] text-amber-700 font-semibold mt-0.5 block">
            Escrow closing in 9 days
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Avg Deal Size
          </span>
          <div className="text-xl md:text-2xl font-bold font-serif text-blue-700 mt-1">
            $24.2M
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
            High Margin Portfolio
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Est. Total Commission
          </span>
          <div className="text-xl md:text-2xl font-bold font-serif text-indigo-700 mt-1">
            {formatCurrency(totalEstCommission, true)}
          </div>
          <span className="text-[10px] text-indigo-600 font-semibold mt-0.5 block">
            Brokerage Pool 2.75%
          </span>
        </div>
      </div>

      {/* Revenue Trajectory & Q3 Target Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trajectory Bar Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-700" />
                2026 Volume Trajectory (Millions USD)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Monthly closed and pipeline velocity compared against target
              </p>
            </div>
            <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200 rounded-md">
              On Pace +22%
            </span>
          </div>

          {/* SVG Bar / Trajectory Visualizer */}
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-5 gap-4 items-end h-44 border-b border-slate-100 pb-3">
              {monthlyTrajectory.map((item) => {
                const heightPercent = (item.volume / 50) * 100;
                return (
                  <div key={item.month} className="flex flex-col items-center gap-2 group">
                    <span className="text-[11px] font-bold font-mono text-amber-800 opacity-0 group-hover:opacity-100 transition-opacity">
                      ${item.volume}M
                    </span>
                    <div className="w-full max-w-[48px] bg-slate-100 rounded-t-xl overflow-hidden relative h-36 flex items-end border border-slate-200/50">
                      <div
                        className="w-full bg-slate-900 rounded-t-xl transition-all duration-700 group-hover:bg-amber-600"
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-600">
                      {item.month}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-slate-900" />
                <span>Actual Closed + Under Escrow</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-slate-400" />
                <span>Target Baseline ($35.0M)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Q3 Target Radial Progress */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-700" />
                Q3 Target Progress
              </h3>
              <span className="text-xs text-slate-400 font-medium">Ends Sept 30</span>
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              $42.8M achieved toward $55.0M quarterly target
            </p>
          </div>

          <div className="flex flex-col items-center justify-center my-auto py-2">
            <div className="relative flex items-center justify-center w-36 h-36">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#f1f5f9"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="url(#goldGradient)"
                  strokeWidth="8"
                  strokeDasharray="251.2"
                  strokeDashoffset="55.2"
                  strokeLinecap="round"
                  fill="transparent"
                />
                <defs>
                  <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d97706" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-serif font-black text-slate-900">
                  78%
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                  Complete
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center text-xs text-amber-900 font-medium">
            <span className="font-bold text-amber-950">$12.2M remaining</span> to achieve maximum luxury broker bonus tier.
          </div>
        </div>
      </div>

      {/* Deals Table */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              Active Transactions & Escrow Pipeline
            </h3>
            <span className="px-2 py-0.5 text-xs font-mono font-bold bg-slate-100 text-slate-800 border border-slate-200 rounded-md">
              {filteredDeals.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Filter Stage:</span>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 font-medium focus:outline-none focus:border-amber-500 focus:bg-white"
            >
              <option value="All">All Stages</option>
              <option value="Discovery">Discovery</option>
              <option value="Private Showing">Private Showing</option>
              <option value="Offer & Terms">Offer & Terms</option>
              <option value="Under Contract">Under Contract / Escrow</option>
              <option value="Closed Won">Closed Won</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-500 uppercase tracking-wider font-bold text-[11px]">
                <th className="p-3.5">Transaction & Property</th>
                <th className="p-3.5">Client</th>
                <th className="p-3.5">Deal Value</th>
                <th className="p-3.5">Est. Commission</th>
                <th className="p-3.5">Broker</th>
                <th className="p-3.5">Stage</th>
                <th className="p-3.5">Target Close</th>
                <th className="p-3.5 text-right">Escrow Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDeals.map((deal) => {
                const stageColor = getDealStageColor(deal.stage);
                return (
                  <tr key={deal.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={deal.propertyImage}
                          alt={deal.propertyName}
                          className="w-12 h-10 rounded-lg object-cover border border-slate-200 flex-shrink-0"
                        />
                        <div>
                          <div className="font-bold text-slate-900">{deal.propertyName}</div>
                          <div className="text-[11px] text-slate-500 font-medium">{deal.propertyLocation}</div>
                        </div>
                      </div>
                    </td>

                    <td className="p-3.5 font-semibold text-slate-800">
                      {deal.leadName}
                    </td>

                    <td className="p-3.5 font-bold font-serif text-slate-900">
                      {formatCurrency(deal.dealValue)}
                    </td>

                    <td className="p-3.5 font-bold text-amber-800">
                      {formatCurrency(deal.estimatedCommission)} ({deal.commissionRate}%)
                    </td>

                    <td className="p-3.5 text-slate-700 font-medium">
                      {deal.assignedAgentName}
                    </td>

                    <td className="p-3.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold border ${stageColor.bg} ${stageColor.text} ${stageColor.border}`}
                      >
                        {deal.stage}
                      </span>
                    </td>

                    <td className="p-3.5 font-mono text-slate-600">
                      {formatDate(deal.expectedCloseDate)}
                    </td>

                    <td className="p-3.5 text-right">
                      {deal.stage === 'Under Contract' ? (
                        <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">
                          {deal.escrowDaysRemaining} Days in Escrow
                        </span>
                      ) : deal.stage === 'Closed Won' ? (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                          Funds Disbursed
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[11px] font-medium">In Negotiation</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
