import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  Clock,
  Phone,
  Mail,
  Calendar,
  AlertCircle,
  Plus,
  Flame,
  CheckCircle2,
  ChevronRight,
  Filter,
  UserCheck,
} from 'lucide-react';
import { Agent, FollowUp, PriorityLevel } from '../../types';
import { formatDate, getPriorityBadgeColor } from '../../utils/formatters';

interface FollowUpsViewProps {
  followUps?: FollowUp[];
  agents?: Agent[];
  onToggleFollowUp: (id: string) => void;
  openAddFollowUpModal: () => void;
}

export const FollowUpsView: React.FC<FollowUpsViewProps> = ({
  followUps = [],
  agents = [],
  onToggleFollowUp,
  openAddFollowUpModal,
}) => {
  const [activeTab, setActiveTab] = useState<'today' | 'upcoming' | 'overdue' | 'completed'>('today');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const todayStr = '2026-08-23';

  const todayFollowUps = (followUps || []).filter(
    (f) => f.dueDate === todayStr && f.status !== 'Completed'
  );
  const upcomingFollowUps = (followUps || []).filter(
    (f) => f.dueDate > todayStr && f.status !== 'Completed'
  );
  const overdueFollowUps = (followUps || []).filter((f) => f.status === 'Overdue');
  const completedFollowUps = (followUps || []).filter((f) => f.status === 'Completed');

  const currentList =
    activeTab === 'today'
      ? todayFollowUps
      : activeTab === 'upcoming'
      ? upcomingFollowUps
      : activeTab === 'overdue'
      ? overdueFollowUps
      : completedFollowUps;

  const filteredList = currentList.filter((f) => {
    const matchesPriority =
      priorityFilter === 'All' || f.priority === priorityFilter;
    const matchesSearch =
      f.leadName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.notes.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (f.propertyName && f.propertyName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesPriority && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Follow-ups & Client Touchpoints
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Ensure no ultra-high-net-worth prospect or contract milestone is missed
          </p>
        </div>

        <button
          onClick={openAddFollowUpModal}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Follow-up Task</span>
        </button>
      </div>

      {/* Tabs & Filters */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Tabs */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('today')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'today'
                  ? 'bg-slate-900 text-white font-bold shadow-xs'
                  : 'bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <span>Due Today</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-slate-800 text-white">
                {todayFollowUps.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'upcoming'
                  ? 'bg-slate-900 text-white font-bold shadow-xs'
                  : 'bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <span>Upcoming</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-slate-200 text-slate-800">
                {upcomingFollowUps.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('overdue')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'overdue'
                  ? 'bg-rose-600 text-white font-bold shadow-xs'
                  : 'bg-rose-50 text-rose-700 hover:text-rose-800 border border-rose-200'
              }`}
            >
              <span>Overdue</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-rose-200 text-rose-800 font-bold">
                {overdueFollowUps.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('completed')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'completed'
                  ? 'bg-emerald-700 text-white font-bold shadow-xs'
                  : 'bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <span>Completed</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-800 font-bold">
                {completedFollowUps.length}
              </span>
            </button>
          </div>

          {/* Search and Priority Filter */}
          <div className="flex items-center gap-2 flex-1 max-w-sm">
            <input
              type="text"
              placeholder="Search tasks or leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:bg-white"
            />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 font-medium focus:outline-none focus:border-amber-500 focus:bg-white"
            >
              <option value="All">All Priorities</option>
              <option value="Hot">Hot</option>
              <option value="Warm">Warm</option>
              <option value="Cold">Cold</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid: Schedule & Follow-ups Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Actionable Table */}
        <div className="lg:col-span-2 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="p-4 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Task Checklist ({filteredList.length})
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">
              Click checkbox to toggle status
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredList.map((item) => {
              const priorityBadge = getPriorityBadgeColor(item.priority);
              const isDone = item.status === 'Completed';

              return (
                <div
                  key={item.id}
                  className={`p-4 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors group ${
                    isDone ? 'opacity-60 bg-slate-50/40' : ''
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <button
                      onClick={() => onToggleFollowUp(item.id)}
                      className="mt-0.5 text-slate-400 hover:text-amber-700 transition-colors flex-shrink-0"
                    >
                      {isDone ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>

                    <img
                      src={item.leadAvatar}
                      alt={item.leadName}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200 flex-shrink-0"
                    />

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-bold ${
                            isDone ? 'line-through text-slate-400' : 'text-slate-900'
                          }`}
                        >
                          {item.leadName}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${priorityBadge.bg} ${priorityBadge.text} ${priorityBadge.border}`}
                        >
                          {item.priority}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[9px] font-semibold text-slate-700 border border-slate-200">
                          {item.type}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        {item.notes}
                      </p>

                      {item.propertyName && (
                        <div className="text-[11px] text-amber-800 font-semibold truncate">
                          Property: {item.propertyName}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-slate-400 block">
                        {formatDate(item.dueDate)}
                      </span>
                      <span className="text-xs font-bold font-mono text-slate-800 block">
                        {item.dueTime}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={`tel:${item.leadPhone}`}
                        className="p-1.5 rounded-lg bg-slate-50 hover:bg-amber-50 text-slate-700 hover:text-amber-800 border border-slate-200 transition-colors shadow-2xs"
                        title="Call"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={`mailto:${item.leadEmail}`}
                        className="p-1.5 rounded-lg bg-slate-50 hover:bg-amber-50 text-slate-700 hover:text-amber-800 border border-slate-200 transition-colors shadow-2xs"
                        title="Email"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredList.length === 0 && (
              <div className="p-8 text-center text-slate-400 text-xs font-medium">
                No follow-ups in this category.
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Column: Today's Hourly Schedule */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-700" />
              Today&apos;s Hourly Schedule
            </h3>
            <span className="text-[11px] font-mono font-bold text-slate-600">
              Saturday, Aug 23
            </span>
          </div>

          <div className="space-y-4">
            <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              <div className="relative space-y-1">
                <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-white" />
                <div className="text-[11px] font-mono font-bold text-amber-800">
                  09:30 AM
                </div>
                <div className="text-xs font-bold text-slate-900">
                  Intake Call: Camilla Dubois (Paris)
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  Montecito estate presentation lookbook.
                </p>
              </div>

              <div className="relative space-y-1">
                <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-white" />
                <div className="text-[11px] font-mono font-bold text-emerald-800">
                  11:00 AM
                </div>
                <div className="text-xs font-bold text-slate-900">
                  Private Showing: 432 Park Penthouse 88
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  Meeting Marcus Vance & structural engineer.
                </p>
              </div>

              <div className="relative space-y-1">
                <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-white" />
                <div className="text-[11px] font-mono font-bold text-blue-800">
                  02:00 PM
                </div>
                <div className="text-xs font-bold text-slate-900">
                  Offer Terms Review: Sophia Sterling
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  Present revised LOI with 14-day escrow close.
                </p>
              </div>

              <div className="relative space-y-1">
                <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-purple-500 ring-4 ring-white" />
                <div className="text-[11px] font-mono font-bold text-purple-800">
                  04:30 PM
                </div>
                <div className="text-xs font-bold text-slate-900">
                  Twilight Tour: Bel-Air Crown Estate
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  Sunset lighting & estate landscape activation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
