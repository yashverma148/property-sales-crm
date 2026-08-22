import React, { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  Users,
  Award,
  Filter,
  Download,
  Calendar,
  Sparkles,
  PieChart,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react';
import { Agent, Deal, Lead } from '../../types';
import { formatCurrency } from '../../utils/formatters';

interface ReportsViewProps {
  deals: Deal[];
  leads: Lead[];
  agents: Agent[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  deals,
  leads,
  agents,
}) => {
  const [timeRange, setTimeRange] = useState<'30d' | 'q3' | 'ytd'>('q3');

  const funnelData = [
    { stage: 'Total Inquiries & Leads', count: 842, pct: '100%', color: 'from-amber-400 to-amber-500' },
    { stage: 'Qualified VIP Prospects', count: 410, pct: '48.7%', color: 'from-amber-500 to-amber-600' },
    { stage: 'Private Showings Conducted', count: 185, pct: '21.9%', color: 'from-amber-600 to-amber-700' },
    { stage: 'Offers & Term Sheets', count: 62, pct: '7.3%', color: 'from-blue-500 to-blue-600' },
    { stage: 'Closed Escrow & Disbursed', count: 28, pct: '3.3%', color: 'from-emerald-500 to-emerald-600' },
  ];

  const sourceData = [
    { name: 'Private Referral & Family Office', percentage: 42, color: 'bg-amber-500' },
    { name: 'Ultra-Luxury Portals & Ads', percentage: 28, color: 'bg-blue-500' },
    { name: 'Concierge & Private Banking Partners', percentage: 18, color: 'bg-emerald-500' },
    { name: 'Broker-to-Broker Network', percentage: 12, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Analytics & Executive Intelligence
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Conversion funnels, source attribution, and revenue attribution metrics
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(['30d', 'q3', 'ytd'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                timeRange === r
                  ? 'bg-slate-900 text-white font-bold shadow-xs'
                  : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {r === '30d' ? 'Last 30 Days' : r === 'q3' ? 'Q3 2026' : 'Year to Date'}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Total Closed Revenue
          </span>
          <div className="text-2xl font-bold font-serif text-slate-900 mt-1">
            $42.8M
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +24.8% vs prior period
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Active Leads Nurtured
          </span>
          <div className="text-2xl font-bold font-serif text-amber-800 mt-1">
            842 Leads
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
            Average response time: 8 mins
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Avg Deal Size
          </span>
          <div className="text-2xl font-bold font-serif text-blue-700 mt-1">
            $24.2M
          </div>
          <span className="text-[10px] text-blue-600 font-semibold mt-0.5 block">
            Tier-1 Global Metropolitan
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Overall Conversion Rate
          </span>
          <div className="text-2xl font-bold font-serif text-emerald-700 mt-1">
            18.5%
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">
            Top decile across prime brokerages
          </span>
        </div>
      </div>

      {/* Funnel & Lead Source Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sales Conversion Funnel */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-700" />
                Luxury Sales Conversion Funnel
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Stage progression from initial intake to escrow close
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {funnelData.map((item, idx) => (
              <div key={item.stage} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">
                    {idx + 1}. {item.stage}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 font-mono">
                      {item.count}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      ({item.pct})
                    </span>
                  </div>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/60">
                  <div
                    className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-700`}
                    style={{ width: item.pct }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Source Distribution */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-blue-600" />
                VIP Lead Acquisition Channels
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Distribution of high-net-worth inbound channels
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            {sourceData.map((src) => (
              <div key={src.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${src.color}`} />
                    <span className="font-semibold text-slate-700">{src.name}</span>
                  </div>
                  <span className="font-mono font-bold text-amber-800">
                    {src.percentage}%
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
                  <div
                    className={`h-full ${src.color} rounded-full`}
                    style={{ width: `${src.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between font-medium">
            <span>Private Referrals yield the highest closing rate (42%)</span>
            <Sparkles className="w-4 h-4 text-amber-700 flex-shrink-0" />
          </div>
        </div>
      </div>

      {/* Agent Performance Leaderboard Table */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900">
          Broker Production Leaderboard (Q3 2026)
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-500 uppercase tracking-wider font-bold text-[11px]">
                <th className="p-3.5">Broker</th>
                <th className="p-3.5">Territory</th>
                <th className="p-3.5">YTD Volume</th>
                <th className="p-3.5">Active Deals</th>
                <th className="p-3.5">Site Visits</th>
                <th className="p-3.5">Conversion Rate</th>
                <th className="p-3.5 text-right">Avg Deal Size</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {agents.map((agent, rank) => (
                <tr key={agent.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3.5">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-amber-800 font-mono w-4">
                        #{rank + 1}
                      </span>
                      <img
                        src={agent.avatar}
                        alt={agent.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <div className="font-bold text-slate-900">{agent.name}</div>
                        <div className="text-[10px] text-slate-500 font-medium">{agent.role}</div>
                      </div>
                    </div>
                  </td>

                  <td className="p-3.5 text-slate-700 font-medium">{agent.location}</td>

                  <td className="p-3.5 font-bold font-serif text-slate-900">
                    {formatCurrency(agent.metrics.ytdSalesVolume)}
                  </td>

                  <td className="p-3.5 font-semibold text-slate-800">
                    {agent.metrics.activeDeals} Deals
                  </td>

                  <td className="p-3.5 text-slate-700 font-medium">
                    {agent.metrics.siteVisits30d} Tours
                  </td>

                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-[10px]">
                      {agent.metrics.conversionRate}%
                    </span>
                  </td>

                  <td className="p-3.5 text-right font-serif font-bold text-slate-900">
                    {formatCurrency(agent.metrics.avgDealSize)}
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
