import React from 'react';
import {
  LayoutDashboard,
  Users,
  Kanban,
  Briefcase,
  CheckSquare,
  Calendar,
  Building2,
  UserCheck,
  TrendingUp,
  Bell,
  Settings,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { NavigationTab, UserProfile } from '../types';

interface SidebarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  unreadCount?: number;
  overdueCount?: number;
  totalLeadsCount?: number;
  userProfile?: UserProfile;
  isCollapsed?: boolean;
  setIsCollapsed?: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  unreadCount = 0,
  overdueCount = 0,
  totalLeadsCount = 0,
  userProfile,
  isCollapsed = false,
  setIsCollapsed,
}) => {
  const navItems = [
    {
      id: 'dashboard' as NavigationTab,
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'leads' as NavigationTab,
      label: 'Leads & VIPs',
      icon: Users,
      badge: totalLeadsCount > 0 ? totalLeadsCount.toString() : null,
      badgeColor: 'bg-slate-800 text-slate-300 border-slate-700',
    },
    {
      id: 'pipeline' as NavigationTab,
      label: 'Pipeline Board',
      icon: Kanban,
      badge: null,
    },
    {
      id: 'deals' as NavigationTab,
      label: 'Deals & Escrow',
      icon: Briefcase,
      badge: null,
    },
    {
      id: 'followups' as NavigationTab,
      label: 'Follow-ups',
      icon: CheckSquare,
      badge: overdueCount > 0 ? `${overdueCount} due` : null,
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    },
    {
      id: 'sitevisits' as NavigationTab,
      label: 'Site Visits',
      icon: Calendar,
      badge: '2 today',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    },
    {
      id: 'properties' as NavigationTab,
      label: 'Properties',
      icon: Building2,
      badge: null,
    },
    {
      id: 'agents' as NavigationTab,
      label: 'Agents & Teams',
      icon: UserCheck,
      badge: null,
    },
    {
      id: 'reports' as NavigationTab,
      label: 'Analytics & ROI',
      icon: TrendingUp,
      badge: null,
    },
    {
      id: 'notifications' as NavigationTab,
      label: 'Notifications',
      icon: Bell,
      badge: unreadCount > 0 ? unreadCount.toString() : null,
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    },
    {
      id: 'settings' as NavigationTab,
      label: 'Settings',
      icon: Settings,
      badge: null,
    },
  ];

  return (
    <aside
      className={`relative flex flex-col justify-between h-screen bg-[#0d131f] border-r border-slate-800/80 transition-all duration-300 z-30 select-none ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div>
        <div className="flex items-center justify-between px-4 py-5 border-b border-slate-800/70">
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 cursor-pointer group overflow-hidden"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-0.5 shadow-md shadow-amber-500/10 flex-shrink-0 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0d131f] rounded-[10px] flex items-center justify-center">
                <span className="font-serif text-lg font-bold tracking-tighter bg-gradient-to-br from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                  LX
                </span>
              </div>
            </div>
            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif font-bold tracking-wider text-slate-100 text-base uppercase">
                    Luxe Realty
                  </span>
                  <span className="px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-widest bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded">
                    CRM
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium tracking-tight truncate">
                  Premier Real Estate Intel
                </span>
              </div>
            )}
          </div>
          {setIsCollapsed && (
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Navigation List */}
        <div className="px-3 py-4 space-y-1">
          <div className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-500 ${isCollapsed ? 'text-center' : ''}`}>
            {isCollapsed ? '•' : 'Main Navigation'}
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 relative group ${
                  isActive
                    ? 'bg-amber-500/15 text-amber-300 font-semibold shadow-xs border border-amber-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                } ${isCollapsed ? 'justify-center px-0' : ''}`}
                title={isCollapsed ? item.label : undefined}
              >
                {isActive && (
                  <div className="absolute left-0 top-2 bottom-2 w-1 bg-amber-400 rounded-r-full" />
                )}
                <Icon
                  className={`w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                {!isCollapsed && (
                  <span className="truncate flex-1 text-left">{item.label}</span>
                )}
                {!isCollapsed && item.badge && (
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${item.badgeColor || 'bg-slate-800 text-slate-300 border-slate-700'}`}
                  >
                    {item.badge}
                  </span>
                )}
                {isCollapsed && item.badge && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Profile & Agency Status */}
      <div className="p-3 border-t border-slate-800/80 bg-[#090e17]">
        {!isCollapsed && (
          <div className="mb-3 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[11px] font-medium text-amber-200">
                Q3 Volume: $42.8M
              </span>
            </div>
            <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/30">
              78%
            </span>
          </div>
        )}

        {userProfile && (
          <div
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-3 p-2 rounded-xl hover:bg-slate-900/90 cursor-pointer transition-colors group border border-transparent hover:border-slate-800 ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <div className="relative flex-shrink-0">
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-9 h-9 rounded-full object-cover border border-slate-700 ring-2 ring-amber-500/20"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-semibold text-slate-200 truncate">
                    {userProfile.name}
                  </span>
                  <ShieldCheck className="w-3 h-3 text-amber-400 flex-shrink-0" />
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  {userProfile.title}
                </p>
              </div>
            )}
            {!isCollapsed && (
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 flex-shrink-0" />
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
