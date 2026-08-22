import React from 'react';
import {
  TrendingUp,
  Users,
  Briefcase,
  Calendar,
  DollarSign,
  ArrowUpRight,
  Sparkles,
  Phone,
  Mail,
  CheckCircle2,
  ChevronRight,
  Building2,
  Flame,
  Plus,
} from 'lucide-react';
import {
  Agent,
  Deal,
  FollowUp,
  Lead,
  NavigationTab,
  Property,
  SiteVisit,
  UserProfile,
} from '../../types';
import {
  formatCurrency,
  getLeadStatusColor,
  getPriorityBadgeColor,
} from '../../utils/formatters';

interface DashboardViewProps {
  setActiveTab: (tab: NavigationTab) => void;
  leads?: Lead[];
  deals?: Deal[];
  properties?: Property[];
  siteVisits?: SiteVisit[];
  followUps?: FollowUp[];
  agents?: Agent[];
  userProfile?: UserProfile;
  onSelectLead: (lead: Lead) => void;
  onSelectProperty: (property: Property) => void;
  onToggleFollowUp: (id: string) => void;
  openQuickAddModal: (type?: 'lead' | 'visit' | 'deal' | 'followup') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  setActiveTab,
  leads = [],
  deals = [],
  properties = [],
  siteVisits = [],
  followUps = [],
  agents = [],
  userProfile,
  onSelectLead,
  onSelectProperty,
  onToggleFollowUp,
  openQuickAddModal,
}) => {
  // Calculations
  const totalPipelineValue = (deals || [])
    .filter((d) => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost')
    .reduce((sum, d) => sum + d.dealValue, 0);

  const wonDealsValue = (deals || [])
    .filter((d) => d.stage === 'Closed Won')
    .reduce((sum, d) => sum + d.dealValue, 0);

  const activeDealsCount = (deals || []).filter(
    (d) => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost'
  ).length;

  const hotLeads = (leads || []).filter((l) => l.priority === 'Hot');
  const todayVisits = (siteVisits || []).filter(
    (v) => v.date === '2026-08-23' || v.status === 'Confirmed'
  );
  const pendingFollowUps = (followUps || []).filter((f) => f.status !== 'Completed');

  return (
    <div className="space-y-8 pb-12">
      {/* Luxury Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/80 border border-slate-800 p-6 md:p-8 shadow-xl text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full flex items-center gap-1.5 shadow-xs">
                <Sparkles className="w-3 h-3 text-amber-400" />
                Premier Real Estate Intelligence
              </span>
              <span className="text-xs text-slate-300">
                Saturday, August 23, 2026
              </span>
            </div>
            <h1 className="font-serif text-2xl md:text-3xl font-bold text-white tracking-tight">
              Good morning, {userProfile?.name?.split(' ')[0] || 'Broker'}
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              Your brokerage has <span className="text-amber-300 font-bold">{activeDealsCount} active transactions</span> in flight with <span className="text-white font-bold">{formatCurrency(totalPipelineValue, true)}</span> in active luxury pipeline.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => openQuickAddModal('lead')}
              className="px-4 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Register VIP Lead</span>
            </button>
            <button
              onClick={() => setActiveTab('pipeline')}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs rounded-xl transition-colors flex items-center gap-2 backdrop-blur-sm"
            >
              <span>View Pipeline Board</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Top Bento Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Pipeline Value */}
        <div
          onClick={() => setActiveTab('pipeline')}
          className="group cursor-pointer p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all relative overflow-hidden shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Active Pipeline
            </span>
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 group-hover:scale-105 transition-transform">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold font-serif text-slate-900">
              {formatCurrency(totalPipelineValue, true)}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold mt-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+14.2% vs last month</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>{activeDealsCount} High-Value Deals</span>
            <span className="text-amber-700 font-semibold group-hover:underline flex items-center gap-0.5">
              Explore <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Hot VIP Leads */}
        <div
          onClick={() => setActiveTab('leads')}
          className="group cursor-pointer p-5 rounded-2xl bg-white border border-slate-200 hover:border-rose-400 hover:shadow-md transition-all relative overflow-hidden shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Qualified VIP Leads
            </span>
            <div className="p-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 group-hover:scale-105 transition-transform">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold font-serif text-slate-900">
              {leads.length} Total
            </div>
            <div className="flex items-center gap-1.5 text-xs text-rose-700 font-semibold mt-1">
              <span>{hotLeads.length} Hot Priority Active</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Avg Net Worth $120M+</span>
            <span className="text-rose-700 font-semibold group-hover:underline flex items-center gap-0.5">
              View VIPs <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Site Visits */}
        <div
          onClick={() => setActiveTab('sitevisits')}
          className="group cursor-pointer p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 hover:shadow-md transition-all relative overflow-hidden shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Site Visits
            </span>
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 group-hover:scale-105 transition-transform">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold font-serif text-slate-900">
              {siteVisits.length} Scheduled
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold mt-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{todayVisits.length} VIP Tours Today</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Bel-Air, Park Ave, Malibu</span>
            <span className="text-emerald-700 font-semibold group-hover:underline flex items-center gap-0.5">
              Schedule <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Q3 Won Revenue */}
        <div
          onClick={() => setActiveTab('deals')}
          className="group cursor-pointer p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all relative overflow-hidden shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Q3 Closed Volume
            </span>
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 group-hover:scale-105 transition-transform">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold font-serif text-slate-900">
              {formatCurrency(wonDealsValue, true)}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-blue-700 font-semibold mt-1">
              <span>78% of $55M Goal</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>$1.28M Brokerage Comm.</span>
            <span className="text-blue-700 font-semibold group-hover:underline flex items-center gap-0.5">
              Deals <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Priority Follow-ups & Active Deals */}
        <div className="lg:col-span-2 space-y-8">
          {/* Priority Follow-ups Panel */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" />
                  Priority Follow-ups & Due Actions
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  High-priority items requiring broker outreach today
                </p>
              </div>
              <button
                onClick={() => setActiveTab('followups')}
                className="text-xs font-bold text-amber-700 hover:underline flex items-center gap-1"
              >
                View All ({pendingFollowUps.length}) <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {pendingFollowUps.slice(0, 4).map((f) => {
                const priorityBadge = getPriorityBadgeColor(f.priority);
                const isOverdue = f.status === 'Overdue';
                return (
                  <div
                    key={f.id}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:border-slate-300 hover:bg-white transition-all group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <button
                        onClick={() => onToggleFollowUp(f.id)}
                        className="w-5 h-5 rounded-md border border-slate-300 hover:border-amber-500 flex items-center justify-center text-transparent hover:text-amber-600 transition-colors flex-shrink-0 bg-white"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </button>
                      <img
                        src={f.leadAvatar}
                        alt={f.leadName}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900 truncate">
                            {f.leadName}
                          </span>
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${priorityBadge.bg} ${priorityBadge.text} ${priorityBadge.border}`}
                          >
                            {f.priority}
                          </span>
                          {isOverdue && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                              Overdue
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-600 truncate max-w-md">
                          {f.notes}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
                        {f.dueTime}
                      </span>
                      <a
                        href={`tel:${f.leadPhone}`}
                        className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-amber-50 text-slate-700 hover:text-amber-800 transition-colors shadow-2xs"
                        title={`Call ${f.leadName}`}
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={`mailto:${f.leadEmail}`}
                        className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-amber-50 text-slate-700 hover:text-amber-800 transition-colors shadow-2xs"
                        title={`Email ${f.leadName}`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Today's VIP Showings & Site Visits */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-700" />
                  Today&apos;s VIP Showings & Itinerary
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Private tours and concierge previews
                </p>
              </div>
              <button
                onClick={() => setActiveTab('sitevisits')}
                className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
              >
                Full Calendar <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {siteVisits.slice(0, 2).map((visit) => (
                <div
                  key={visit.id}
                  className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-slate-300 hover:bg-white transition-all flex flex-col justify-between space-y-3 shadow-2xs"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={visit.propertyImage}
                      alt={visit.propertyName}
                      className="w-14 h-14 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-800 font-mono">
                          {visit.time}
                        </span>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {visit.type}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 truncate mt-0.5">
                        {visit.propertyName}
                      </h4>
                      <p className="text-[11px] text-slate-600 truncate">
                        Client: <span className="text-slate-900 font-semibold">{visit.leadName}</span>
                      </p>
                    </div>
                  </div>

                  {visit.conciergeNotes && (
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2">
                      <Sparkles className="w-3 h-3 text-amber-600 flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{visit.conciergeNotes}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-[11px]">
                    <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                      <img
                        src={visit.assignedAgentAvatar}
                        alt={visit.assignedAgentName}
                        className="w-4 h-4 rounded-full border border-slate-200"
                      />
                      <span>{visit.assignedAgentName}</span>
                    </div>
                    <span className="text-slate-500 font-mono text-[10px]">
                      {visit.accessCodeOrGate || 'Key with Concierge'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: High-Value VIP Leads & Top Listings */}
        <div className="space-y-8">
          {/* High-Value VIP Leads Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-600" />
                High-Value VIP Leads
              </h2>
              <button
                onClick={() => setActiveTab('leads')}
                className="text-xs font-bold text-amber-700 hover:underline"
              >
                All Leads
              </button>
            </div>

            <div className="space-y-3">
              {leads.slice(0, 4).map((lead) => {
                const statusColor = getLeadStatusColor(lead.status);
                return (
                  <div
                    key={lead.id}
                    onClick={() => onSelectLead(lead)}
                    className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:border-amber-400 hover:bg-white cursor-pointer transition-all space-y-2 group shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={lead.avatar}
                          alt={lead.name}
                          className="w-9 h-9 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                            {lead.name}
                          </h4>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {lead.companyOrTitle || (lead.preferredLocations && lead.preferredLocations[0])}
                          </span>
                        </div>
                      </div>

                      {/* AI Match Score Badge */}
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold font-mono">
                          <Sparkles className="w-3 h-3 text-amber-600" />
                          {lead.leadScore}
                        </div>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">
                          Score
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 text-slate-600 font-medium">
                      <span>
                        Budget: ${(lead.budgetMin / 1000000).toFixed(0)}M - ${(lead.budgetMax / 1000000).toFixed(0)}M
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${statusColor.bg} ${statusColor.text} ${statusColor.border}`}
                      >
                        {lead.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Featured Properties Showcase */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                Featured Trophy Listings
              </h2>
              <button
                onClick={() => setActiveTab('properties')}
                className="text-xs font-bold text-blue-700 hover:underline"
              >
                Portfolio
              </button>
            </div>

            <div className="space-y-3">
              {properties.slice(0, 2).map((prop) => (
                <div
                  key={prop.id}
                  onClick={() => onSelectProperty(prop)}
                  className="rounded-2xl overflow-hidden bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md cursor-pointer transition-all group"
                >
                  <div className="relative h-28 w-full overflow-hidden">
                    <img
                      src={prop.images[0]}
                      alt={prop.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-white/90 backdrop-blur-md text-slate-900 border border-white/50 rounded-md shadow-xs">
                      {prop.type}
                    </span>
                    <span className="absolute bottom-2 right-2.5 text-sm font-bold font-serif text-white bg-slate-950/80 px-2 py-0.5 rounded-lg border border-slate-700">
                      {formatCurrency(prop.price)}
                    </span>
                  </div>
                  <div className="p-3">
                    <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-amber-700 transition-colors">
                      {prop.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5 font-medium">
                      {prop.city}, {prop.state} • {prop.beds} Beds • {prop.sqft.toLocaleString()} SqFt
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
