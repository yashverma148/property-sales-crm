import React, { useState } from 'react';
import {
  Search,
  Plus,
  Filter,
  Users,
  Sparkles,
  Phone,
  Mail,
  ChevronRight,
  MoreVertical,
  Download,
  Flame,
  CheckSquare,
  Square,
  ArrowUpDown,
  Building2,
  Calendar,
  X,
  UserCheck,
} from 'lucide-react';
import { Agent, Lead, LeadStatus, PriorityLevel } from '../../types';
import {
  formatCurrency,
  formatDate,
  getLeadStatusColor,
  getPriorityBadgeColor,
} from '../../utils/formatters';

interface LeadsViewProps {
  leads?: Lead[];
  agents?: Agent[];
  onSelectLead: (lead: Lead) => void;
  openAddLeadModal: () => void;
  onDeleteLead?: (id: string) => void;
}

export const LeadsView: React.FC<LeadsViewProps> = ({
  leads = [],
  agents = [],
  onSelectLead,
  openAddLeadModal,
  onDeleteLead,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [selectedAgent, setSelectedAgent] = useState<string>('All');
  const [selectedLeadIds, setSelectedLeadIds] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  const statusOptions: (string | LeadStatus)[] = [
    'All',
    'New',
    'Contacted',
    'Qualified',
    'Showing',
    'Negotiating',
    'Under Contract',
  ];

  // Filtering
  const filteredLeads = (leads || []).filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone.includes(searchQuery) ||
      (lead.preferredLocations || []).some((loc) =>
        loc.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesStatus =
      selectedStatus === 'All' || lead.status === selectedStatus;
    const matchesPriority =
      selectedPriority === 'All' || lead.priority === selectedPriority;
    const matchesAgent =
      selectedAgent === 'All' || lead.assignedAgentId === selectedAgent;

    return matchesSearch && matchesStatus && matchesPriority && matchesAgent;
  });

  const handleSelectAll = () => {
    if (selectedLeadIds.length === filteredLeads.length) {
      setSelectedLeadIds([]);
    } else {
      setSelectedLeadIds(filteredLeads.map((l) => l.id));
    }
  };

  const toggleSelectLead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedLeadIds.includes(id)) {
      setSelectedLeadIds(selectedLeadIds.filter((lid) => lid !== id));
    } else {
      setSelectedLeadIds([...selectedLeadIds, id]);
    }
  };

  const handleExportCSV = () => {
    const headers = 'Name,Email,Phone,Status,Priority,Lead Score,Budget Min,Budget Max,Assigned Agent\n';
    const rows = filteredLeads
      .map(
        (l) =>
          `"${l.name}","${l.email}","${l.phone}","${l.status}","${l.priority}",${l.leadScore},${l.budgetMin},${l.budgetMax},"${l.assignedAgentName}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `luxe-realty-leads-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Leads & VIP Client Directory
            </h1>
            <span className="px-2.5 py-0.5 text-xs font-bold font-mono bg-amber-50 text-amber-800 border border-amber-200 rounded-full">
              {filteredLeads.length}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Manage, nurture, and match ultra-high-net-worth buyers with luxury listings
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-semibold flex items-center gap-2 transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            id="add-lead-btn"
            onClick={openAddLeadModal}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Lead</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {statusOptions.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedStatus === status
                  ? 'bg-slate-900 text-white shadow-xs font-bold'
                  : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search Input & Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by client name, email, phone, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 font-medium focus:outline-none focus:border-amber-500 focus:bg-white"
            >
              <option value="All">All Priorities</option>
              <option value="Hot">Hot Priority</option>
              <option value="Warm">Warm Priority</option>
              <option value="Cold">Cold Priority</option>
            </select>
          </div>

          <div>
            <select
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 font-medium focus:outline-none focus:border-amber-500 focus:bg-white"
            >
              <option value="All">All Assigned Brokers</option>
              {agents.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.role.split(' ')[0]})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Bulk Action Bar (When 1+ selected) */}
      {selectedLeadIds.length > 0 && (
        <div className="flex items-center justify-between px-4 py-3 bg-amber-50 border border-amber-200 rounded-2xl animate-fade-in text-xs">
          <div className="flex items-center gap-2 text-amber-900 font-bold">
            <CheckSquare className="w-4 h-4 text-amber-700" />
            <span>{selectedLeadIds.length} VIP leads selected</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                alert(`Assigning ${selectedLeadIds.length} leads to Broker...`);
              }}
              className="px-3 py-1 bg-white border border-amber-300 hover:border-amber-400 rounded-lg text-amber-900 font-semibold transition-colors shadow-2xs"
            >
              Reassign Broker
            </button>
            <button
              onClick={() => setSelectedLeadIds([])}
              className="px-3 py-1 text-slate-500 hover:text-slate-800 font-medium"
            >
              Deselect All
            </button>
          </div>
        </div>
      )}

      {/* Leads Table */}
      <div className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-slate-500 uppercase tracking-wider font-bold text-[11px]">
                <th className="p-4 w-10">
                  <button
                    onClick={handleSelectAll}
                    className="text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    {selectedLeadIds.length === filteredLeads.length && filteredLeads.length > 0 ? (
                      <CheckSquare className="w-4 h-4 text-amber-600" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </th>
                <th className="p-4">VIP Client</th>
                <th className="p-4">Budget & Interest</th>
                <th className="p-4">Assigned Broker</th>
                <th className="p-4">Stage & Status</th>
                <th className="p-4">Score</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Next Action</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((lead) => {
                const isSelected = selectedLeadIds.includes(lead.id);
                const statusColor = getLeadStatusColor(lead.status);
                const priorityBadge = getPriorityBadgeColor(lead.priority);

                return (
                  <tr
                    key={lead.id}
                    onClick={() => onSelectLead(lead)}
                    className={`hover:bg-slate-50/80 cursor-pointer transition-colors group ${
                      isSelected ? 'bg-amber-50/50' : ''
                    }`}
                  >
                    {/* Checkbox */}
                    <td className="p-4" onClick={(e) => toggleSelectLead(lead.id, e)}>
                      <button className="text-slate-400 hover:text-amber-700 transition-colors">
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-amber-600" />
                        ) : (
                          <Square className="w-4 h-4" />
                        )}
                      </button>
                    </td>

                    {/* Lead Info */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={lead.avatar}
                          alt={lead.name}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 group-hover:text-amber-800 transition-colors flex items-center gap-1.5">
                            <span>{lead.name}</span>
                          </div>
                          <div className="text-[11px] text-slate-500 truncate font-medium">
                            {lead.companyOrTitle || lead.email}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {lead.source}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Budget & Interests */}
                    <td className="p-4">
                      <div className="font-bold text-slate-900">
                        ${(lead.budgetMin / 1000000).toFixed(0)}M - ${(lead.budgetMax / 1000000).toFixed(0)}M
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {(lead.preferredLocations || []).join(', ')}
                      </div>
                    </td>

                    {/* Assigned Broker */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <img
                          src={lead.assignedAgentAvatar}
                          alt={lead.assignedAgentName}
                          className="w-6 h-6 rounded-full object-cover border border-slate-200"
                        />
                        <span className="text-slate-700 font-medium">
                          {lead.assignedAgentName}
                        </span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold border ${statusColor.bg} ${statusColor.text} ${statusColor.border}`}
                      >
                        {lead.status}
                      </span>
                    </td>

                    {/* AI Score */}
                    <td className="p-4">
                      <div className="flex items-center gap-1.5 font-mono font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg w-fit">
                        <Sparkles className="w-3 h-3 text-amber-600" />
                        {lead.leadScore}
                      </div>
                    </td>

                    {/* Priority */}
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${priorityBadge.bg} ${priorityBadge.text} ${priorityBadge.border}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${priorityBadge.dot}`} />
                        {lead.priority}
                      </span>
                    </td>

                    {/* Next Action */}
                    <td className="p-4 text-slate-500 text-[11px] font-medium">
                      {lead.nextFollowUpDate ? (
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>{formatDate(lead.nextFollowUpDate)}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">None set</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <a
                          href={`tel:${lead.phone}`}
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-amber-50 border border-slate-200 text-slate-700 hover:text-amber-800 transition-colors shadow-2xs"
                          title="Call Lead"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={`mailto:${lead.email}`}
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-amber-50 border border-slate-200 text-slate-700 hover:text-amber-800 transition-colors shadow-2xs"
                          title="Email Lead"
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() => onSelectLead(lead)}
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors shadow-2xs"
                          title="View Profile"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-slate-400">
                    No leads found matching current search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
