import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/views/DashboardView';
import { LeadsView } from './components/views/LeadsView';
import { LeadDetailsView } from './components/views/LeadDetailsView';
import { PipelineView } from './components/views/PipelineView';
import { DealsView } from './components/views/DealsView';
import { FollowUpsView } from './components/views/FollowUpsView';
import { SiteVisitsView } from './components/views/SiteVisitsView';
import { PropertiesView } from './components/views/PropertiesView';
import { AgentsView } from './components/views/AgentsView';
import { ReportsView } from './components/views/ReportsView';
import { NotificationsView } from './components/views/NotificationsView';
import { SettingsView } from './components/views/SettingsView';

import { AddLeadModal } from './components/modals/AddLeadModal';
import { AddDealModal } from './components/modals/AddDealModal';
import { ScheduleVisitModal } from './components/modals/ScheduleVisitModal';
import { AddFollowUpModal } from './components/modals/AddFollowUpModal';
import { PropertyDetailModal } from './components/modals/PropertyDetailModal';

import {
  initialAgents,
  initialDeals,
  initialFollowUps,
  initialLeads,
  initialNotifications,
  initialProperties,
  initialUserProfile,
} from './data/mockData';
import {
  Agent,
  AppNotification,
  Deal,
  DealStage,
  FollowUp,
  Lead,
  LeadStatus,
  NavigationTab,
  Property,
  SiteVisit,
  SiteVisitStatus,
  UserProfile,
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Core application data state
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [followUps, setFollowUps] = useState<FollowUp[]>(initialFollowUps);
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [notifications, setNotifications] = useState<AppNotification[]>(initialNotifications);
  const [userProfile, setUserProfile] = useState<UserProfile>(initialUserProfile);

  // Initial site visits derived from mock data
  const [siteVisits, setSiteVisits] = useState<SiteVisit[]>([
    {
      id: 'visit-1',
      leadId: 'lead-1',
      leadName: 'Lord Alistair Sterling',
      leadAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      leadPhone: '+44 20 7946 0912',
      propertyId: 'prop-1',
      propertyName: 'The Bel-Air Crown Estate',
      propertyAddress: '10771 Bellagio Rd, Bel Air, Los Angeles, CA',
      propertyImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
      assignedAgentId: 'agent-1',
      assignedAgentName: 'Eleanor Vance',
      assignedAgentAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      date: '2026-08-23',
      time: '04:30 PM',
      type: 'Twilight Tour',
      status: 'Confirmed',
      conciergeNotes: 'Private sommelier on-site, sunset infinity terrace illumination.',
      accessCodeOrGate: 'Gate Code: #9182 | Security Guard: Marcus',
    },
    {
      id: 'visit-2',
      leadId: 'lead-2',
      leadName: 'Camilla Dubois',
      leadAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      leadPhone: '+33 1 42 68 55 00',
      propertyId: 'prop-4',
      propertyName: 'The Monaco Horizon Villa',
      propertyAddress: 'Avenue Princesse Grace, Monaco',
      propertyImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      assignedAgentId: 'agent-2',
      assignedAgentName: 'Julian Thorne',
      assignedAgentAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      date: '2026-08-24',
      time: '11:00 AM',
      type: 'Helicopter Arrival',
      status: 'Confirmed',
      conciergeNotes: 'Helipad landing clearance received from Monaco Civil Aviation.',
      accessCodeOrGate: 'Direct Helipad Escort',
    },
    {
      id: 'visit-3',
      leadId: 'lead-3',
      leadName: 'Daisuke Takahashi',
      leadAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      leadPhone: '+81 3 5555 0143',
      propertyId: 'prop-3',
      propertyName: 'Carbon Beach Modern Compound',
      propertyAddress: '22108 Pacific Coast Hwy, Malibu, CA',
      propertyImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      assignedAgentId: 'agent-3',
      assignedAgentName: 'Sarah Jenkins',
      assignedAgentAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
      date: '2026-08-25',
      time: '02:00 PM',
      type: 'Private Showing',
      status: 'Upcoming',
      conciergeNotes: 'Review tide charts for private beach access walkthrough.',
      accessCodeOrGate: 'Guardhouse PCH #4410',
    },
    {
      id: 'visit-4',
      leadId: 'lead-4',
      leadName: 'Elena Rostova',
      leadAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      leadPhone: '+41 22 710 40 00',
      propertyId: 'prop-5',
      propertyName: 'Aspen Snowmass Alpine Chalet',
      propertyAddress: '1420 Red Mountain Rd, Aspen, CO',
      propertyImage: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80',
      assignedAgentId: 'agent-4',
      assignedAgentName: 'Michael Chen',
      assignedAgentAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
      date: '2026-08-21',
      time: '03:30 PM',
      type: 'Private Showing',
      status: 'Completed',
      conciergeNotes: 'Client submitted formal LOI after tour.',
    },
  ]);

  // Modal Visibility States
  const [isAddLeadModalOpen, setIsAddLeadModalOpen] = useState(false);
  const [isAddDealModalOpen, setIsAddDealModalOpen] = useState(false);
  const [isScheduleVisitModalOpen, setIsScheduleVisitModalOpen] = useState(false);
  const [isAddFollowUpModalOpen, setIsAddFollowUpModalOpen] = useState(false);
  const [isPropertyDetailModalOpen, setIsPropertyDetailModalOpen] = useState(false);
  const [selectedPropertyForModal, setSelectedPropertyForModal] = useState<Property | null>(null);

  // Global Search State
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  // Notifications count
  const unreadCount = (notifications || []).filter((n) => !n.read).length;
  const overdueFollowUpsCount = (followUps || []).filter((f) => f.status === 'Overdue').length;

  // Handlers for Leads
  const handleAddLead = (newLeadData: Partial<Lead>) => {
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      name: newLeadData.name || 'New Client',
      email: newLeadData.email || 'client@luxerealty.com',
      phone: newLeadData.phone || '+1 (310) 555-0100',
      avatar:
        newLeadData.avatar ||
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      leadType: newLeadData.leadType || 'Buyer',
      status: newLeadData.status || 'New',
      priority: newLeadData.priority || 'Hot',
      budgetMin: newLeadData.budgetMin || 10000000,
      budgetMax: newLeadData.budgetMax || 25000000,
      preferredLocations: newLeadData.preferredLocations || ['Bel-Air', 'Beverly Hills'],
      preferredPropertyTypes: newLeadData.preferredPropertyTypes || ['Modern Villa'],
      assignedAgentId: newLeadData.assignedAgentId || 'agent-1',
      assignedAgentName: newLeadData.assignedAgentName || 'Eleanor Vance',
      assignedAgentAvatar:
        newLeadData.assignedAgentAvatar ||
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      source: newLeadData.source || 'Private Referral',
      aiEngagementScore: 90,
      aiPurchaseProbability: 85,
      aiRecommendedStrategy:
        newLeadData.aiRecommendedStrategy ||
        'Prepare tailored private lookbook and arrange confidential showing.',
      notes: newLeadData.notes || '',
      timelineMonths: newLeadData.timelineMonths || 3,
      verifiedFunds: true,
      lastActive: 'Just now',
      leadScore: 90,
      createdAt: new Date().toISOString(),
      nextFollowUpDate: '2026-08-25',
      interestedPropertyIds: [],
      tags: ['VIP Client', 'New Inbound'],
      timeline: [
        {
          id: `act-${Date.now()}`,
          type: 'note',
          title: 'Lead Registered into System',
          description: 'Client profile initialized with luxury buying preferences.',
          timestamp: 'Just now',
          author: newLeadData.assignedAgentName || 'Eleanor Vance',
        },
      ],
    };

    setLeads([newLead, ...leads]);

    // Push notification
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: 'New High-Value Lead Registered',
      message: `${newLead.name} (${newLead.leadType || 'Buyer'}) was added with budget up to $${(newLead.budgetMax / 1000000).toFixed(1)}M.`,
      timestamp: 'Just now',
      type: 'lead',
      read: false,
      actionRequired: true,
      actionText: 'View Lead',
      targetTab: 'leads',
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleUpdateLeadStatus = (leadId: string, newStatus: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
    );
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
  };

  // Handlers for Deals
  const handleAddDeal = (newDealData: Partial<Deal>) => {
    const newDeal: Deal = {
      id: `deal-${Date.now()}`,
      title: newDealData.title || 'New Transaction',
      leadId: newDealData.leadId || leads[0].id,
      leadName: newDealData.leadName || leads[0].name,
      leadAvatar: newDealData.leadAvatar || leads[0].avatar,
      propertyId: newDealData.propertyId || properties[0].id,
      propertyName: newDealData.propertyName || properties[0].name,
      propertyImage: newDealData.propertyImage || properties[0].images[0],
      propertyLocation: newDealData.propertyLocation || 'Beverly Hills, CA',
      assignedAgentId: newDealData.assignedAgentId || agents[0].id,
      assignedAgentName: newDealData.assignedAgentName || agents[0].name,
      assignedAgentAvatar: newDealData.assignedAgentAvatar || agents[0].avatar,
      dealValue: newDealData.dealValue || 25000000,
      commissionRate: newDealData.commissionRate || 2.5,
      estimatedCommission: newDealData.estimatedCommission || 625000,
      stage: newDealData.stage || 'Offer & Terms',
      probability: newDealData.probability || 75,
      expectedCloseDate: newDealData.expectedCloseDate || '2026-09-30',
      escrowDaysRemaining: newDealData.escrowDaysRemaining,
      notes: newDealData.notes || '',
      createdAt: '2026-08-22',
      updatedAt: '2026-08-22',
    };

    setDeals([newDeal, ...deals]);

    // Push notification
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: 'New Transaction Created',
      message: `${newDeal.propertyName} ($${(newDeal.dealValue / 1000000).toFixed(1)}M) added to ${newDeal.stage}.`,
      timestamp: 'Just now',
      type: 'deal',
      read: false,
      actionRequired: true,
      actionText: 'View Pipeline',
      targetTab: 'pipeline',
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleUpdateDealStage = (dealId: string, nextStage: DealStage) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id === dealId) {
          return {
            ...d,
            stage: nextStage,
            probability: nextStage === 'Closed Won' ? 100 : nextStage === 'Under Contract' ? 90 : d.probability,
          };
        }
        return d;
      })
    );
  };

  // Handlers for Follow-ups
  const handleToggleFollowUp = (id: string) => {
    setFollowUps((prev) =>
      prev.map((f) => {
        if (f.id === id) {
          const nextStatus = f.status === 'Completed' ? 'Pending' : 'Completed';
          return { ...f, status: nextStatus };
        }
        return f;
      })
    );
  };

  const handleAddFollowUp = (newFollowUpData: Partial<FollowUp>) => {
    const newF: FollowUp = {
      id: `f-${Date.now()}`,
      leadId: newFollowUpData.leadId || leads[0].id,
      leadName: newFollowUpData.leadName || leads[0].name,
      leadAvatar: newFollowUpData.leadAvatar || leads[0].avatar,
      leadPhone: newFollowUpData.leadPhone || leads[0].phone,
      leadEmail: newFollowUpData.leadEmail || leads[0].email,
      propertyName: newFollowUpData.propertyName,
      type: newFollowUpData.type || 'Call',
      priority: newFollowUpData.priority || 'Hot',
      status: 'Pending',
      dueDate: newFollowUpData.dueDate || '2026-08-23',
      dueTime: newFollowUpData.dueTime || '02:00 PM',
      notes: newFollowUpData.notes || '',
      assignedAgentId: newFollowUpData.assignedAgentId || agents[0].id,
      assignedAgentName: newFollowUpData.assignedAgentName || agents[0].name,
      assignedAgentAvatar: newFollowUpData.assignedAgentAvatar || agents[0].avatar,
    };
    setFollowUps([newF, ...followUps]);
  };

  // Handlers for Site Visits
  const handleScheduleVisit = (newVisitData: Partial<SiteVisit>) => {
    const newV: SiteVisit = {
      id: `visit-${Date.now()}`,
      leadId: newVisitData.leadId || leads[0].id,
      leadName: newVisitData.leadName || leads[0].name,
      leadAvatar: newVisitData.leadAvatar || leads[0].avatar,
      leadPhone: newVisitData.leadPhone || leads[0].phone,
      propertyId: newVisitData.propertyId || properties[0].id,
      propertyName: newVisitData.propertyName || properties[0].name,
      propertyAddress: newVisitData.propertyAddress || properties[0].address,
      propertyImage: newVisitData.propertyImage || properties[0].images[0],
      assignedAgentId: newVisitData.assignedAgentId || agents[0].id,
      assignedAgentName: newVisitData.assignedAgentName || agents[0].name,
      assignedAgentAvatar: newVisitData.assignedAgentAvatar || agents[0].avatar,
      date: newVisitData.date || '2026-08-24',
      time: newVisitData.time || '02:00 PM',
      type: newVisitData.type || 'Private Showing',
      status: 'Confirmed',
      conciergeNotes: newVisitData.conciergeNotes,
      accessCodeOrGate: newVisitData.accessCodeOrGate,
    };
    setSiteVisits([newV, ...siteVisits]);
  };

  const handleUpdateVisitStatus = (id: string, status: SiteVisitStatus) => {
    setSiteVisits((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status } : v))
    );
  };

  // Handlers for Notifications
  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleDismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Reset Demo State
  const handleResetData = () => {
    setLeads(initialLeads);
    setDeals(initialDeals);
    setFollowUps(initialFollowUps);
    setProperties(initialProperties);
    setAgents(initialAgents);
    setNotifications(initialNotifications);
    setUserProfile(initialUserProfile);
    setSelectedLead(null);
  };

  // Navigation Helpers
  const handleSelectLead = (lead: Lead) => {
    setSelectedLead(lead);
    setActiveTab('leads');
  };

  const handleSelectLeadById = (leadId: string) => {
    const l = leads.find((lead) => lead.id === leadId);
    if (l) {
      setSelectedLead(l);
      setActiveTab('leads');
    }
  };

  const handleInspectProperty = (property: Property) => {
    setSelectedPropertyForModal(property);
    setIsPropertyDetailModalOpen(true);
  };

  const handleMatchBuyersFromProperty = (property: Property) => {
    setActiveTab('leads');
  };

  const handleBookShowingFromProperty = (property: Property) => {
    setSelectedPropertyForModal(property);
    setIsScheduleVisitModalOpen(true);
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans antialiased overflow-hidden selection:bg-slate-900 selection:text-white">
      {/* Collapsible/Responsive Luxury Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'leads') {
            setSelectedLead(null);
          }
        }}
        unreadCount={unreadCount}
        overdueCount={overdueFollowUpsCount}
        totalLeadsCount={leads.length}
        userProfile={userProfile}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50">
        {/* Global Luxury Header */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          unreadCount={unreadCount}
          notifications={notifications}
          leads={leads}
          properties={properties}
          deals={deals}
          agents={agents}
          onSelectLead={handleSelectLead}
          onSelectProperty={handleInspectProperty}
          userProfile={userProfile}
          openQuickAddModal={() => setIsAddLeadModalOpen(true)}
          openGlobalSearchModal={() => {}}
        />

        {/* Scrollable Viewport */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            {/* View Switching */}
            {activeTab === 'dashboard' && (
              <DashboardView
                leads={leads}
                deals={deals}
                properties={properties}
                siteVisits={siteVisits}
                followUps={followUps}
                agents={agents}
                userProfile={userProfile}
                onSelectLead={handleSelectLead}
                onSelectProperty={handleInspectProperty}
                setActiveTab={setActiveTab}
                openQuickAddModal={() => setIsAddLeadModalOpen(true)}
                onToggleFollowUp={handleToggleFollowUp}
              />
            )}

            {activeTab === 'leads' && (
              <>
                {selectedLead ? (
                  <LeadDetailsView
                    lead={selectedLead}
                    agents={agents}
                    properties={properties}
                    onBack={() => setSelectedLead(null)}
                    onUpdateLead={(updated) => {
                      setLeads((prev) =>
                        prev.map((l) => (l.id === updated.id ? updated : l))
                      );
                      setSelectedLead(updated);
                    }}
                    onScheduleShowing={(lead, propId) => {
                      const found = properties.find((p) => p.id === propId);
                      if (found) setSelectedPropertyForModal(found);
                      setIsScheduleVisitModalOpen(true);
                    }}
                    onSelectProperty={(prop) => {
                      setSelectedPropertyForModal(prop);
                      setIsPropertyDetailModalOpen(true);
                    }}
                  />
                ) : (
                  <LeadsView
                    leads={leads}
                    agents={agents}
                    onSelectLead={handleSelectLead}
                    openAddLeadModal={() => setIsAddLeadModalOpen(true)}
                    onDeleteLead={(id) => setLeads((prev) => prev.filter((l) => l.id !== id))}
                  />
                )}
              </>
            )}

            {activeTab === 'pipeline' && (
              <PipelineView
                deals={deals}
                agents={agents}
                onUpdateDealStage={handleUpdateDealStage}
                openAddDealModal={() => setIsAddDealModalOpen(true)}
                onSelectLeadById={handleSelectLeadById}
              />
            )}

            {activeTab === 'deals' && (
              <DealsView
                deals={deals}
                agents={agents}
                openAddDealModal={() => setIsAddDealModalOpen(true)}
                onUpdateDealStage={handleUpdateDealStage}
              />
            )}

            {activeTab === 'followups' && (
              <FollowUpsView
                followUps={followUps}
                agents={agents}
                onToggleFollowUp={handleToggleFollowUp}
                openAddFollowUpModal={() => setIsAddFollowUpModalOpen(true)}
              />
            )}

            {activeTab === 'sitevisits' && (
              <SiteVisitsView
                siteVisits={siteVisits}
                agents={agents}
                openScheduleVisitModal={() => setIsScheduleVisitModalOpen(true)}
                onUpdateVisitStatus={handleUpdateVisitStatus}
                onSelectPropertyById={(propId) => {
                  const p = properties.find((x) => x.id === propId);
                  if (p) {
                    setSelectedPropertyForModal(p);
                    setIsPropertyDetailModalOpen(true);
                  }
                }}
              />
            )}

            {activeTab === 'properties' && (
              <PropertiesView
                properties={properties}
                agents={agents}
                onSelectProperty={handleInspectProperty}
                openAddPropertyModal={() => {
                  if (properties.length > 0) {
                    setSelectedPropertyForModal(properties[0]);
                    setIsPropertyDetailModalOpen(true);
                  }
                }}
                onMatchBuyers={handleMatchBuyersFromProperty}
              />
            )}

            {activeTab === 'agents' && (
              <AgentsView
                agents={agents}
                leads={leads}
                deals={deals}
                onSelectLead={handleSelectLead}
              />
            )}

            {activeTab === 'reports' && (
              <ReportsView deals={deals} leads={leads} agents={agents} />
            )}

            {activeTab === 'notifications' && (
              <NotificationsView
                notifications={notifications}
                onMarkAllRead={handleMarkAllRead}
                onDismissNotification={handleDismissNotification}
                setActiveTab={setActiveTab}
                onSelectLeadById={handleSelectLeadById}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                userProfile={userProfile}
                onUpdateProfile={setUserProfile}
                onResetData={handleResetData}
              />
            )}
          </div>
        </main>
      </div>

      {/* Global Interactive Modals */}
      <AddLeadModal
        isOpen={isAddLeadModalOpen}
        onClose={() => setIsAddLeadModalOpen(false)}
        onAddLead={handleAddLead}
        agents={agents}
      />

      <AddDealModal
        isOpen={isAddDealModalOpen}
        onClose={() => setIsAddDealModalOpen(false)}
        onAddDeal={handleAddDeal}
        leads={leads}
        properties={properties}
        agents={agents}
      />

      <ScheduleVisitModal
        isOpen={isScheduleVisitModalOpen}
        onClose={() => setIsScheduleVisitModalOpen(false)}
        onScheduleVisit={handleScheduleVisit}
        leads={leads}
        properties={properties}
        agents={agents}
        initialProperty={selectedPropertyForModal}
        initialLead={selectedLead}
      />

      <AddFollowUpModal
        isOpen={isAddFollowUpModalOpen}
        onClose={() => setIsAddFollowUpModalOpen(false)}
        onAddFollowUp={handleAddFollowUp}
        leads={leads}
        properties={properties}
        agents={agents}
      />

      <PropertyDetailModal
        isOpen={isPropertyDetailModalOpen}
        property={selectedPropertyForModal}
        onClose={() => setIsPropertyDetailModalOpen(false)}
        onBookShowing={handleBookShowingFromProperty}
        onMatchBuyers={handleMatchBuyersFromProperty}
        leads={leads}
      />
    </div>
  );
}
