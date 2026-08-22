import React, { useState } from 'react';
import { X, Sparkles, UserPlus, DollarSign, Building, Phone, Mail, MapPin } from 'lucide-react';
import { Agent, Lead, LeadStatus, LeadType, PriorityLevel, PropertyType } from '../../types';

interface AddLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddLead: (lead: Partial<Lead>) => void;
  agents: Agent[];
}

export const AddLeadModal: React.FC<AddLeadModalProps> = ({
  isOpen,
  onClose,
  onAddLead,
  agents,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [leadType, setLeadType] = useState<LeadType>('Buyer');
  const [budgetMin, setBudgetMin] = useState<number>(10000000);
  const [budgetMax, setBudgetMax] = useState<number>(25000000);
  const [assignedAgentId, setAssignedAgentId] = useState<string>(agents[0]?.id || 'agent-1');
  const [priority, setPriority] = useState<PriorityLevel>('Hot');
  const [preferredLocations, setPreferredLocations] = useState<string>('Bel-Air, Beverly Hills');
  const [preferredPropertyTypes, setPreferredPropertyTypes] = useState<PropertyType[]>([
    'Modern Villa',
    'Penthouse',
  ]);
  const [notes, setNotes] = useState('');
  const [source, setSource] = useState('Private Referral');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const assignedAgent = agents.find((a) => a.id === assignedAgentId);

    const newLead: Partial<Lead> = {
      name,
      email,
      phone,
      leadType,
      status: 'New' as LeadStatus,
      priority,
      budgetMin,
      budgetMax,
      preferredLocations: preferredLocations.split(',').map((s) => s.trim()),
      preferredPropertyTypes,
      assignedAgentId,
      assignedAgentName: assignedAgent?.name || 'Eleanor Vance',
      assignedAgentAvatar:
        assignedAgent?.avatar ||
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      source,
      aiEngagementScore: 92,
      aiPurchaseProbability: 85,
      aiRecommendedStrategy:
        'Immediate white-glove outreach with curated private lookbook.',
      notes,
      timelineMonths: 3,
      verifiedFunds: true,
      lastActive: 'Just now',
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80`,
    };

    onAddLead(newLead);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-100 text-slate-900 border border-slate-200">
              <UserPlus className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900">
                Register New VIP Client
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Add ultra-high-net-worth buyer or seller profile
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Client Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Lord Alistair Croft"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-amber-500 focus:bg-white font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Email Address *</label>
              <input
                type="email"
                required
                placeholder="e.g. alistair@croftcapital.co.uk"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-amber-500 focus:bg-white font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Direct Phone *</label>
              <input
                type="tel"
                required
                placeholder="e.g. +44 20 7946 0912"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-amber-500 focus:bg-white font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Client Type</label>
              <select
                value={leadType}
                onChange={(e) => setLeadType(e.target.value as LeadType)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-amber-500 focus:bg-white font-medium"
              >
                <option value="Buyer">Buyer</option>
                <option value="Seller">Seller</option>
                <option value="Investor">Investor / Family Office</option>
              </select>
            </div>
          </div>

          {/* Budget Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Budget Min (USD)</label>
              <input
                type="number"
                step="500000"
                value={budgetMin}
                onChange={(e) => setBudgetMin(Number(e.target.value))}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:outline-none focus:border-amber-500 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Budget Max (USD)</label>
              <input
                type="number"
                step="500000"
                value={budgetMax}
                onChange={(e) => setBudgetMax(Number(e.target.value))}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:outline-none focus:border-amber-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Assigned Broker</label>
              <select
                value={assignedAgentId}
                onChange={(e) => setAssignedAgentId(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:bg-white font-medium"
              >
                {agents.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.role})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:bg-white font-medium"
              >
                <option value="Hot">Hot (High Urgency)</option>
                <option value="Warm">Warm</option>
                <option value="Cold">Cold</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Source</label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">Target Locations (Comma-separated)</label>
            <input
              type="text"
              placeholder="e.g. Bel-Air, Beverly Hills, Malibu"
              value={preferredLocations}
              onChange={(e) => setPreferredLocations(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">Client Preferences & Private Brief</label>
            <textarea
              rows={3}
              placeholder="e.g. Requires 12-car subterranean collector garage, ocean views, security guardhouse."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-amber-500 focus:bg-white font-medium"
            />
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>Register Lead</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
