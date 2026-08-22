import React, { useState, useEffect } from 'react';
import {
  Search,
  Plus,
  Bell,
  Clock,
  Sparkles,
  Command,
  CheckCircle2,
  Calendar,
  Briefcase,
  UserPlus,
  Building2,
  ChevronDown,
  Sun,
  Moon,
  Compass,
} from 'lucide-react';
import { Agent, AppNotification, Deal, Lead, NavigationTab, Property, UserProfile } from '../types';

interface HeaderProps {
  activeTab?: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  openQuickAddModal: (type?: 'lead' | 'visit' | 'deal' | 'followup') => void;
  openGlobalSearchModal?: () => void;
  notifications?: AppNotification[];
  leads?: Lead[];
  properties?: Property[];
  deals?: Deal[];
  agents?: Agent[];
  onSelectLead?: (lead: Lead) => void;
  onSelectProperty?: (property: Property) => void;
  userProfile?: UserProfile;
  unreadCount?: number;
  theme?: string;
  setTheme?: (theme: 'light' | 'dark' | 'sand') => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  openQuickAddModal,
  openGlobalSearchModal,
  notifications = [],
  leads = [],
  properties = [],
  deals = [],
  agents = [],
  onSelectLead,
  onSelectProperty,
  userProfile,
  theme = 'light',
  setTheme,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentMarket, setCurrentMarket] = useState<'PST' | 'EST' | 'GMT'>('EST');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showQuickMenu, setShowQuickMenu] = useState(false);
  const [agentStatus, setAgentStatus] = useState<'Available' | 'In Showing' | 'Closing Escrow'>('Available');
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const unreadNotifications = (notifications || []).filter((n) => !n.read);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(now);
      setCurrentTime(timeStr);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filtered results for instant header search
  const filteredLeads = searchQuery.trim()
    ? (leads || []).filter(
        (l) =>
          l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          l.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (l.preferredLocations || []).some((loc) => loc.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 3)
    : [];

  const filteredProperties = searchQuery.trim()
    ? (properties || []).filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.type.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 3)
    : [];

  const filteredDeals = searchQuery.trim()
    ? (deals || []).filter(
        (d) =>
          d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.leadName.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 2)
    : [];

  const hasSearchResults =
    filteredLeads.length > 0 || filteredProperties.length > 0 || filteredDeals.length > 0;

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-3.5 flex items-center justify-between gap-4 transition-colors">
      {/* Global Search Bar */}
      <div className="relative flex-1 max-w-lg">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            id="global-search-input"
            type="text"
            placeholder="Search VIP leads, luxury estates, active deals, brokers... (⌘K)"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchResults(true);
            }}
            onFocus={() => setShowSearchResults(true)}
            className="w-full pl-10 pr-16 py-2 bg-slate-50 hover:bg-slate-100/80 focus:bg-white border border-slate-200 focus:border-amber-500 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all shadow-xs"
          />
          <button
            onClick={openGlobalSearchModal}
            className="absolute right-2 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 bg-white border border-slate-200 rounded flex items-center gap-0.5 shadow-2xs"
          >
            <Command className="w-2.5 h-2.5" />K
          </button>
        </div>

        {/* Instant Search Dropdown */}
        {showSearchResults && searchQuery.trim() && (
          <div
            className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50 p-2 space-y-3"
            onMouseLeave={() => setShowSearchResults(false)}
          >
            {hasSearchResults ? (
              <>
                {filteredLeads.length > 0 && (
                  <div>
                    <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                      <span>VIP Leads</span>
                      <span className="text-amber-600 font-bold">{filteredLeads.length}</span>
                    </div>
                    <div className="space-y-1">
                      {filteredLeads.map((lead) => (
                        <div
                          key={lead.id}
                          onClick={() => {
                            setShowSearchResults(false);
                            setSearchQuery('');
                            if (onSelectLead) onSelectLead(lead);
                          }}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors"
                        >
                          <img
                            src={lead.avatar}
                            alt={lead.name}
                            className="w-8 h-8 rounded-full object-cover border border-slate-200"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-slate-900 truncate">
                                {lead.name}
                              </span>
                              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                                {lead.status}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-500 truncate block">
                              {lead.email} • Budget: ${(lead.budgetMax / 1000000).toFixed(1)}M
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {filteredProperties.length > 0 && (
                  <div>
                    <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 flex items-center justify-between border-t border-slate-100 pt-2">
                      <span>Exclusive Properties</span>
                      <span className="text-amber-600 font-bold">{filteredProperties.length}</span>
                    </div>
                    <div className="space-y-1">
                      {filteredProperties.map((prop) => (
                        <div
                          key={prop.id}
                          onClick={() => {
                            setShowSearchResults(false);
                            setSearchQuery('');
                            if (onSelectProperty) onSelectProperty(prop);
                          }}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors"
                        >
                          <img
                            src={prop.images[0]}
                            alt={prop.name}
                            className="w-10 h-10 rounded-lg object-cover border border-slate-200"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-slate-900 truncate">
                                {prop.name}
                              </span>
                              <span className="text-xs font-bold text-amber-700">
                                ${(prop.price / 1000000).toFixed(1)}M
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-500 truncate block">
                              {prop.city}, {prop.state} • {prop.beds} Beds • {prop.sqft.toLocaleString()} SqFt
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="p-4 text-center text-xs text-slate-500">
                No matching leads or properties found for &quot;{searchQuery}&quot;.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right Controls: Market Time, Theme Switcher, Agent Status, Quick Add, Notifications */}
      <div className="flex items-center gap-2.5">
        {/* Luxury Market Clock */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs shadow-2xs">
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-700">
            <span>{currentTime || '11:42 AM'}</span>
            <span className="text-slate-300">•</span>
            <button
              onClick={() => {
                const next = currentMarket === 'EST' ? 'PST' : currentMarket === 'PST' ? 'GMT' : 'EST';
                setCurrentMarket(next);
              }}
              className="text-amber-700 font-bold hover:underline"
            >
              {currentMarket}
            </button>
          </div>
        </div>

        {/* Theme Mode Switcher */}
        {setTheme && (
          <div className="relative">
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 transition-colors shadow-2xs"
              title="Change Aesthetic Theme"
            >
              {theme === 'light' ? (
                <Sun className="w-3.5 h-3.5 text-amber-500" />
              ) : theme === 'dark' ? (
                <Moon className="w-3.5 h-3.5 text-indigo-500" />
              ) : (
                <Compass className="w-3.5 h-3.5 text-amber-700" />
              )}
              <span className="hidden md:inline capitalize">{theme === 'sand' ? 'Champagne' : theme}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showThemeMenu && (
              <div
                className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl p-1.5 z-50 space-y-1"
                onMouseLeave={() => setShowThemeMenu(false)}
              >
                <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Theme Palette
                </div>
                <button
                  onClick={() => {
                    setTheme('light');
                    setShowThemeMenu(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold text-left transition-colors ${
                    theme === 'light' ? 'bg-amber-50 text-amber-800' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                    <span>Editorial Light (Crisp)</span>
                  </div>
                  {theme === 'light' && <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />}
                </button>
                <button
                  onClick={() => {
                    setTheme('sand');
                    setShowThemeMenu(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold text-left transition-colors ${
                    theme === 'sand' ? 'bg-amber-50 text-amber-800' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Compass className="w-3.5 h-3.5 text-amber-700" />
                    <span>Champagne Sand</span>
                  </div>
                  {theme === 'sand' && <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />}
                </button>
                <button
                  onClick={() => {
                    setTheme('dark');
                    setShowThemeMenu(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold text-left transition-colors ${
                    theme === 'dark' ? 'bg-slate-100 text-slate-900' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Moon className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Executive Onyx Dark</span>
                  </div>
                  {theme === 'dark' && <CheckCircle2 className="w-3.5 h-3.5 text-slate-900" />}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Agent Live Status Selector */}
        <div className="relative">
          <button
            onClick={() => setShowStatusMenu(!showStatusMenu)}
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 transition-colors shadow-2xs"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                agentStatus === 'Available'
                  ? 'bg-emerald-500'
                  : agentStatus === 'In Showing'
                  ? 'bg-amber-500'
                  : 'bg-indigo-500'
              }`}
            />
            <span className="hidden sm:inline font-semibold">{agentStatus}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showStatusMenu && (
            <div
              className="absolute right-0 top-full mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-xl p-1 z-50"
              onMouseLeave={() => setShowStatusMenu(false)}
            >
              {(['Available', 'In Showing', 'Closing Escrow'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => {
                    setAgentStatus(status);
                    setShowStatusMenu(false);
                  }}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg text-left transition-colors ${
                    agentStatus === status ? 'bg-amber-50 text-amber-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      status === 'Available'
                        ? 'bg-emerald-500'
                        : status === 'In Showing'
                        ? 'bg-amber-500'
                        : 'bg-indigo-500'
                    }`}
                  />
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions Button */}
        <div className="relative">
          <button
            id="quick-add-btn"
            onClick={() => setShowQuickMenu(!showQuickMenu)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Quick Add</span>
          </button>

          {showQuickMenu && (
            <div
              className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-2xl p-1.5 z-50 space-y-1"
              onMouseLeave={() => setShowQuickMenu(false)}
            >
              <button
                onClick={() => {
                  setShowQuickMenu(false);
                  openQuickAddModal('lead');
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors text-left"
              >
                <div className="p-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-200">
                  <UserPlus className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">New VIP Lead</div>
                  <div className="text-[10px] text-slate-500">Register high-net-worth client</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowQuickMenu(false);
                  openQuickAddModal('visit');
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors text-left"
              >
                <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <Calendar className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Schedule Site Visit</div>
                  <div className="text-[10px] text-slate-500">Book private showing</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowQuickMenu(false);
                  openQuickAddModal('deal');
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors text-left"
              >
                <div className="p-1.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
                  <Briefcase className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Create Deal / Escrow</div>
                  <div className="text-[10px] text-slate-500">Log new transaction</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowQuickMenu(false);
                  openQuickAddModal('followup');
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors text-left"
              >
                <div className="p-1.5 rounded-lg bg-purple-50 text-purple-700 border border-purple-200">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Log Follow-up</div>
                  <div className="text-[10px] text-slate-500">Set call or review</div>
                </div>
              </button>
            </div>
          )}
        </div>

        {/* Notifications Bell */}
        <button
          id="notif-bell-btn"
          onClick={() => setActiveTab('notifications')}
          className="relative p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors shadow-2xs"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadNotifications.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">
              {unreadNotifications.length}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
