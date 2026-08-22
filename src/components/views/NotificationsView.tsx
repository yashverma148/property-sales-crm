import React, { useState } from 'react';
import {
  Bell,
  AlertCircle,
  CheckCircle2,
  Calendar,
  DollarSign,
  UserPlus,
  Sparkles,
  ArrowRight,
  Filter,
  Trash2,
} from 'lucide-react';
import { AppNotification, NavigationTab } from '../../types';

interface NotificationsViewProps {
  notifications?: AppNotification[];
  onMarkAllRead: () => void;
  onDismissNotification: (id: string) => void;
  setActiveTab: (tab: NavigationTab) => void;
  onSelectLeadById?: (id: string) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications = [],
  onMarkAllRead,
  onDismissNotification,
  setActiveTab,
}) => {
  const [filterType, setFilterType] = useState<string>('All');

  const unreadCount = (notifications || []).filter((n) => !n.read).length;

  const filtered = (notifications || []).filter((n) => {
    if (filterType === 'All') return true;
    if (filterType === 'Action Required') return n.actionRequired;
    return n.type === filterType.toLowerCase();
  });

  const handleActionClick = (notif: AppNotification) => {
    if (notif.targetTab) {
      setActiveTab(notif.targetTab);
    }
  };

  return (
    <div className="space-y-8 pb-16 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Notifications & Action Center
            </h1>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 text-xs font-bold font-mono bg-rose-100 text-rose-800 border border-rose-200 rounded-full">
                {unreadCount} Unread
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Real-time escrow alerts, VIP lead assignments, and showing status updates
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onMarkAllRead}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-2 transition-colors shadow-2xs"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Mark All as Read</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Action Required', 'Urgent', 'Lead', 'Deal', 'Visit'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilterType(tab)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              filterType === tab
                ? 'bg-slate-900 text-white font-bold shadow-xs'
                : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notifications Stream */}
      <div className="space-y-3">
        {filtered.map((notif) => {
          const isUrgent = notif.type === 'urgent';

          return (
            <div
              key={notif.id}
              className={`p-4 rounded-2xl border transition-all space-y-3 shadow-xs ${
                notif.read
                  ? 'bg-white border-slate-200'
                  : 'bg-amber-50/30 border-amber-300 ring-1 ring-amber-300/50'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`p-2 rounded-xl flex-shrink-0 mt-0.5 ${
                      isUrgent
                        ? 'bg-rose-100 text-rose-700 border border-rose-200'
                        : notif.type === 'deal'
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : notif.type === 'visit'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-blue-100 text-blue-800 border border-blue-200'
                    }`}
                  >
                    {isUrgent ? (
                      <AlertCircle className="w-4 h-4" />
                    ) : notif.type === 'deal' ? (
                      <DollarSign className="w-4 h-4" />
                    ) : notif.type === 'visit' ? (
                      <Calendar className="w-4 h-4" />
                    ) : (
                      <UserPlus className="w-4 h-4" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-900">
                        {notif.title}
                      </h4>
                      {!notif.read && (
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      {notif.message}
                    </p>
                    <span className="text-[10px] text-slate-400 font-mono block">
                      {notif.timestamp}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onDismissNotification(notif.id)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                  title="Dismiss"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Action Button */}
              {notif.actionRequired && notif.actionText && (
                <div className="pt-2 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => handleActionClick(notif)}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <span>{notif.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-700" />
                  </button>
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="p-12 text-center text-slate-400 text-xs rounded-2xl bg-white border border-slate-200 font-medium">
            No notifications in this category.
          </div>
        )}
      </div>
    </div>
  );
};
