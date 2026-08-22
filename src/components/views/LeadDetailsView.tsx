import React, { useState } from 'react';
import {
  ArrowLeft,
  Phone,
  Mail,
  Calendar,
  Sparkles,
  CheckCircle2,
  Building2,
  MapPin,
  DollarSign,
  Plus,
  Send,
  UserCheck,
  ShieldCheck,
  Flame,
  FileText,
  Clock,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { Agent, Lead, LeadStatus, Property, SiteVisit } from '../../types';
import {
  formatCurrency,
  formatDate,
  getLeadStatusColor,
  getPriorityBadgeColor,
} from '../../utils/formatters';

interface LeadDetailsViewProps {
  lead: Lead;
  agents: Agent[];
  properties: Property[];
  onBack: () => void;
  onUpdateLead: (updated: Lead) => void;
  onScheduleShowing: (lead: Lead, propertyId: string) => void;
  onSelectProperty: (property: Property) => void;
}

export const LeadDetailsView: React.FC<LeadDetailsViewProps> = ({
  lead,
  agents,
  properties,
  onBack,
  onUpdateLead,
  onScheduleShowing,
  onSelectProperty,
}) => {
  const [newNoteText, setNewNoteText] = useState('');
  const [activityType, setActivityType] = useState<'note' | 'call' | 'email' | 'meeting'>('note');
  const [nextActionDone, setNextActionDone] = useState(false);

  const statusColor = getLeadStatusColor(lead.status);
  const priorityBadge = getPriorityBadgeColor(lead.priority);

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const newActivity = {
      id: `act-${Date.now()}`,
      type: activityType,
      title:
        activityType === 'call'
          ? 'Broker Call Logged'
          : activityType === 'email'
          ? 'Email Sent to Client'
          : activityType === 'meeting'
          ? 'Client Consultation'
          : 'Internal Broker Note',
      description: newNoteText,
      timestamp: 'Just now',
      author: lead.assignedAgentName || 'Alexandre DuPont',
      badgeText: activityType === 'meeting' ? 'VIP Meeting' : undefined,
    };

    onUpdateLead({
      ...lead,
      timeline: [newActivity, ...(lead.timeline || [])],
    });

    setNewNoteText('');
  };

  const handleStatusChange = (newStatus: LeadStatus) => {
    const statusActivity = {
      id: `act-${Date.now()}`,
      type: 'status_change' as const,
      title: `Stage updated to ${newStatus}`,
      description: `Lead moved to ${newStatus} status in CRM pipeline.`,
      timestamp: 'Just now',
      author: 'Alexandre DuPont',
      badgeText: newStatus,
    };

    onUpdateLead({
      ...lead,
      status: newStatus,
      timeline: [statusActivity, ...(lead.timeline || [])],
    });
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Breadcrumb & Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-semibold transition-colors shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Leads Directory</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Pipeline Stage:</span>
          <select
            value={lead.status}
            onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
            className="px-3 py-1.5 bg-white border border-amber-300 rounded-xl text-xs font-bold text-amber-900 focus:outline-none cursor-pointer shadow-2xs"
          >
            <option value="New">New Inquiry</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified VIP</option>
            <option value="Showing">Private Showing</option>
            <option value="Negotiating">Negotiating & Terms</option>
            <option value="Under Contract">Under Contract / Escrow</option>
            <option value="Closed">Closed Won</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Main Lead Header Profile Card */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src={lead.avatar}
                alt={lead.name}
                className="w-20 h-20 rounded-2xl object-cover border border-slate-200 shadow-sm"
              />
              <span className="absolute -bottom-1.5 -right-1.5 p-1 rounded-lg bg-amber-500 text-white shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif text-2xl md:text-3xl font-bold text-slate-900">
                  {lead.name}
                </h1>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${priorityBadge.bg} ${priorityBadge.text} ${priorityBadge.border} flex items-center gap-1`}
                >
                  <Flame className="w-3 h-3 text-rose-600" />
                  {lead.priority} VIP
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusColor.bg} ${statusColor.text} ${statusColor.border}`}
                >
                  {lead.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                {lead.companyOrTitle || 'High-Net-Worth Private Buyer'} • Source: <span className="text-slate-800 font-semibold">{lead.source}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {(lead.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Action Outbound Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`tel:${lead.phone}`}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center gap-2 transition-colors border border-slate-200 shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5 text-amber-700" />
              <span>Call Client</span>
            </a>
            <a
              href={`mailto:${lead.email}`}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center gap-2 transition-colors border border-slate-200 shadow-2xs"
            >
              <Mail className="w-3.5 h-3.5 text-amber-700" />
              <span>Send Email</span>
            </a>
            <button
              onClick={() => onScheduleShowing(lead, lead.interestedPropertyIds?.[0] || 'prop-1')}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule Showing</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2-Column Deep Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Client Details & Interactive Activity Timeline */}
        <div className="lg:col-span-2 space-y-8">
          {/* Client Bio & Search Parameters */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
              Client Profile & Purchasing Criteria
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Budget Capacity
                </span>
                <span className="text-sm font-bold font-serif text-slate-900 mt-0.5 block">
                  ${(lead.budgetMin / 1000000).toFixed(0)}M - ${(lead.budgetMax / 1000000).toFixed(0)}M
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Estimated Net Worth
                </span>
                <span className="text-sm font-bold font-serif text-amber-800 mt-0.5 block">
                  {lead.netWorthEstimate || '$100M+'}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Preferred Locations
                </span>
                <span className="text-xs font-semibold text-slate-800 mt-0.5 block truncate">
                  {(lead.preferredLocations || []).join(', ')}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Property Types
                </span>
                <span className="text-xs font-semibold text-slate-800 mt-0.5 block truncate">
                  {(lead.preferredPropertyTypes || []).join(', ') || 'Modern Villa, Penthouse'}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Direct Phone
                </span>
                <span className="text-xs font-semibold font-mono text-slate-800 mt-0.5 block">
                  {lead.phone}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Email Contact
                </span>
                <span className="text-xs font-semibold text-slate-800 mt-0.5 block truncate">
                  {lead.email}
                </span>
              </div>
            </div>

            {/* Private Notes */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                <FileText className="w-3 h-3 text-amber-600" />
                Confidential Broker Notes
              </span>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {lead.notes}
              </p>
            </div>
          </div>

          {/* Activity Timeline with Log Note Bar */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" />
                Interaction & Showing Timeline
              </h2>
              <span className="text-xs text-slate-500 font-medium">
                {lead.timeline?.length || 0} events recorded
              </span>
            </div>

            {/* Quick Log Action Bar */}
            <form
              onSubmit={handleAddActivity}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
            >
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-slate-600">Log Activity:</span>
                {(['note', 'call', 'email', 'meeting'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setActivityType(type)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition-colors ${
                      activityType === type
                        ? 'bg-slate-900 text-white font-bold'
                        : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder={`Write ${activityType} notes regarding ${lead.name.split(' ')[0]}...`}
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  className="flex-1 px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 transition-colors shadow-2xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Log</span>
                </button>
              </div>
            </form>

            {/* Timeline Stream */}
            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {(lead.timeline || []).map((item) => (
                <div key={item.id} className="relative space-y-1">
                  <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-white" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {item.title}
                      </span>
                      {item.badgeText && (
                        <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                          {item.badgeText}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {item.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {item.description}
                  </p>
                  <div className="text-[10px] text-slate-400">
                    Logged by <span className="text-slate-600 font-medium">{item.author}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: AI Match Score, Next Action, Assigned Agent & Matched Properties */}
        <div className="space-y-8">
          {/* AI Intelligence Match Score */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-700" />
                AI Match & Intent Score
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-bold font-mono bg-amber-50 text-amber-800 border border-amber-200 rounded-md">
                Verified
              </span>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-serif font-black text-2xl shadow-xs flex-shrink-0">
                {lead.leadScore}
              </div>
              <div className="space-y-1 min-w-0">
                <div className="text-xs font-bold text-slate-900">
                  {lead.leadScore >= 90 ? 'Ultra-High Closing Probability' : 'Strong Buyer Intent'}
                </div>
                <p className="text-[11px] text-slate-500 leading-tight">
                  Based on immediate liquidity, fast showing engagement, and direct budget alignment.
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-600 font-medium">
                <span>Budget Alignment</span>
                <span className="font-bold text-emerald-700">100%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden border border-slate-200/50">
                <div className="w-full h-full bg-emerald-500 rounded-full" />
              </div>

              <div className="flex items-center justify-between text-slate-600 font-medium pt-1">
                <span>Location Preference Match</span>
                <span className="font-bold text-amber-700">95%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden border border-slate-200/50">
                <div className="w-[95%] h-full bg-amber-500 rounded-full" />
              </div>
            </div>
          </div>

          {/* Next Recommended Action Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              Next Scheduled Action
            </h3>

            <div
              onClick={() => setNextActionDone(!nextActionDone)}
              className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                nextActionDone
                  ? 'bg-emerald-50 border-emerald-200'
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  <CheckCircle2
                    className={`w-4 h-4 ${
                      nextActionDone ? 'text-emerald-600' : 'text-slate-400'
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className={`text-xs font-semibold block ${
                      nextActionDone ? 'line-through text-slate-400' : 'text-slate-800'
                    }`}
                  >
                    {lead.nextFollowUpNote || 'Follow up on inspection and contract draft'}
                  </span>
                  <span className="text-[10px] text-amber-800 font-mono block mt-1 font-bold">
                    Due: {formatDate(lead.nextFollowUpDate || '2026-08-24')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Assigned Broker Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-amber-700" />
              Assigned Luxury Broker
            </h3>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <img
                src={lead.assignedAgentAvatar}
                alt={lead.assignedAgentName}
                className="w-11 h-11 rounded-full object-cover border border-slate-200"
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-slate-900 truncate">
                  {lead.assignedAgentName}
                </div>
                <div className="text-[11px] text-slate-500 font-medium">Senior Luxury Specialist</div>
              </div>
            </div>
          </div>

          {/* Matched Luxury Properties */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                Matched Luxury Properties
              </h3>
              <span className="text-[10px] text-slate-500 font-medium">
                {lead.matchedProperties?.length || 1} Matches
              </span>
            </div>

            <div className="space-y-3">
              {lead.matchedProperties && lead.matchedProperties.length > 0 ? (
                lead.matchedProperties.map((match) => (
                  <div
                    key={match.propertyId}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-all space-y-3 group shadow-2xs"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={match.image}
                        alt={match.propertyName}
                        className="w-16 h-16 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-amber-800">
                            {match.matchScore}% Match
                          </span>
                          <span className="text-xs font-serif font-bold text-slate-900">
                            {formatCurrency(match.price)}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 truncate mt-0.5">
                          {match.propertyName}
                        </h4>
                        <p className="text-[10px] text-slate-500 truncate font-medium">
                          {match.location} • {match.specs.beds} Beds • {match.specs.sqft.toLocaleString()} SqFt
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => onScheduleShowing(lead, match.propertyId)}
                      className="w-full py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                    >
                      <Calendar className="w-3 h-3" />
                      <span>Book Private Tour</span>
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-400 text-center py-4 font-medium">
                  No automated property matches linked yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
