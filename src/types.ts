export type NavigationTab =
  | 'dashboard'
  | 'leads'
  | 'pipeline'
  | 'deals'
  | 'followups'
  | 'sitevisits'
  | 'properties'
  | 'agents'
  | 'reports'
  | 'notifications'
  | 'settings';

export type LeadStatus =
  | 'New'
  | 'Contacted'
  | 'Qualified'
  | 'Showing'
  | 'Negotiating'
  | 'Under Contract'
  | 'Closed'
  | 'Archived';

export type PriorityLevel = 'Hot' | 'Warm' | 'Cold';

export type PropertyType =
  | 'Penthouse'
  | 'Waterfront Estate'
  | 'Modern Villa'
  | 'Historic Manor'
  | 'High-Rise Residence'
  | 'Alpine Chalet'
  | 'Equestrian Ranch';

export type PropertyStatus =
  | 'Active'
  | 'Exclusive Listing'
  | 'Under Offer'
  | 'VIP Private'
  | 'Sold'
  | 'Off Market';

export interface PropertyMatch {
  propertyId: string;
  propertyName: string;
  price: number;
  matchScore: number;
  image: string;
  location: string;
  specs: {
    beds: number;
    baths: number;
    sqft: number;
  };
}

export interface ActivityTimelineItem {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'showing' | 'note' | 'status_change' | 'offer';
  title: string;
  description: string;
  timestamp: string;
  author: string;
  authorAvatar?: string;
  badgeText?: string;
}

export type LeadType = 'Buyer' | 'Seller' | 'Investor';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  source: 'Private Referral' | 'Ultra-Luxury Portal' | 'Concierge Partner' | 'Private Event' | 'Direct Inbound' | 'Broker Network';
  status: LeadStatus;
  priority: PriorityLevel;
  assignedAgentId: string;
  assignedAgentName: string;
  assignedAgentAvatar: string;
  budgetMin: number;
  budgetMax: number;
  preferredLocations: string[];
  preferredPropertyTypes: PropertyType[];
  leadScore: number; // 0-100
  notes: string;
  createdAt: string;
  nextFollowUpDate: string;
  nextFollowUpNote?: string;
  interestedPropertyIds: string[];
  matchedProperties?: PropertyMatch[];
  timeline: ActivityTimelineItem[];
  companyOrTitle?: string;
  netWorthEstimate?: string;
  tags: string[];
  leadType?: LeadType;
  aiEngagementScore?: number;
  aiPurchaseProbability?: number;
  aiRecommendedStrategy?: string;
  timelineMonths?: number;
  verifiedFunds?: boolean;
  lastActive?: string;
}

export type DealStage =
  | 'Discovery'
  | 'Private Showing'
  | 'Offer & Terms'
  | 'Legal & Escrow'
  | 'Under Contract'
  | 'Closed Won'
  | 'Closed Lost';

export interface Deal {
  id: string;
  title: string;
  leadId: string;
  leadName: string;
  leadAvatar: string;
  propertyId: string;
  propertyName: string;
  propertyImage: string;
  propertyLocation: string;
  assignedAgentId: string;
  assignedAgentName: string;
  assignedAgentAvatar: string;
  stage: DealStage;
  dealValue: number;
  probability: number; // 0-100
  expectedCloseDate: string;
  commissionRate: number; // e.g. 3.0 %
  estimatedCommission: number;
  escrowDaysRemaining?: number;
  contingenciesCount?: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Property {
  id: string;
  name: string;
  headline: string;
  price: number;
  pricePerSqFt: number;
  address: string;
  city: string;
  state: string;
  type: PropertyType;
  status: PropertyStatus;
  beds: number;
  baths: number;
  sqft: number;
  lotSizeAcres?: number;
  yearBuilt: number;
  images: string[];
  description: string;
  features: string[];
  assignedAgentId: string;
  assignedAgentName: string;
  assignedAgentAvatar: string;
  crmMetrics: {
    interestedLeadsCount: number;
    siteVisitsLast30Days: number;
    daysOnMarket: number;
    offersReceived: number;
    virtualTourViews: number;
  };
  exclusiveBadge?: string;
  isFeatured?: boolean;
}

export type FollowUpType = 'Call' | 'Email' | 'Private Meeting' | 'Document Review' | 'Offer Presentation' | 'Site Tour Prep';
export type FollowUpStatus = 'Pending' | 'Completed' | 'Overdue';

export interface FollowUp {
  id: string;
  leadId: string;
  leadName: string;
  leadAvatar: string;
  leadPhone: string;
  leadEmail: string;
  propertyName?: string;
  propertyId?: string;
  type: FollowUpType;
  priority: PriorityLevel;
  status: FollowUpStatus;
  dueDate: string;
  dueTime: string;
  notes: string;
  assignedAgentId: string;
  assignedAgentName: string;
  assignedAgentAvatar: string;
  completedAt?: string;
}

export type SiteVisitType =
  | 'Private In-Person'
  | 'Private Showing'
  | 'VIP Broker Preview'
  | 'Virtual Guided'
  | 'Twilight Tour'
  | 'Helicopter Arrival'
  | 'Helicopter / Yacht Arrival';
export type SiteVisitStatus = 'Upcoming' | 'Confirmed' | 'Completed' | 'Cancelled' | 'Rescheduled';

export interface SiteVisit {
  id: string;
  leadId: string;
  leadName: string;
  leadAvatar: string;
  leadPhone: string;
  propertyId: string;
  propertyName: string;
  propertyImage: string;
  propertyAddress: string;
  assignedAgentId: string;
  assignedAgentName: string;
  assignedAgentAvatar: string;
  date: string;
  time: string;
  type: SiteVisitType;
  status: SiteVisitStatus;
  conciergeNotes?: string;
  accessCodeOrGate?: string;
  feedback?: string;
  rating?: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  avatar: string;
  location: string;
  status: 'Available' | 'In Showing' | 'Closing Escrow' | 'Off Duty';
  metrics: {
    activeLeads: number;
    activeDeals: number;
    dealsWonCount: number;
    siteVisits30d: number;
    conversionRate: number; // e.g. 8.5%
    ytdSalesVolume: number; // e.g. 4200000
    avgDealSize: number;
    sparklineData: number[];
  };
  specialties: string[];
  bio: string;
  isTopPerformer?: boolean;
}

export interface AppNotification {
  id: string;
  type: 'urgent' | 'deal' | 'lead' | 'visit' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionRequired?: boolean;
  actionText?: string;
  targetTab?: NavigationTab;
  targetId?: string;
}

export type AppTheme = 'light' | 'dark' | 'sand';

export interface UserProfile {
  name: string;
  title: string;
  email: string;
  phone: string;
  avatar: string;
  agencyName: string;
  officeLocation: string;
  currency: string;
  theme: AppTheme | string;
  notificationPreferences: {
    emailAlerts: boolean;
    smsAlerts: boolean;
    dealStageAlerts: boolean;
    dailyDigest: boolean;
  };
}
