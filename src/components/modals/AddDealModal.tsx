import React, { useState } from 'react';
import { X, DollarSign, Building2, User, Calendar, Plus } from 'lucide-react';
import { Agent, Deal, DealStage, Lead, Property } from '../../types';

interface AddDealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddDeal: (deal: Partial<Deal>) => void;
  leads: Lead[];
  properties: Property[];
  agents: Agent[];
}

export const AddDealModal: React.FC<AddDealModalProps> = ({
  isOpen,
  onClose,
  onAddDeal,
  leads,
  properties,
  agents,
}) => {
  const [leadId, setLeadId] = useState<string>(leads[0]?.id || '');
  const [propertyId, setPropertyId] = useState<string>(properties[0]?.id || '');
  const [agentId, setAgentId] = useState<string>(agents[0]?.id || '');
  const [dealValue, setDealValue] = useState<number>(properties[0]?.price || 28500000);
  const [commissionRate, setCommissionRate] = useState<number>(2.5);
  const [stage, setStage] = useState<DealStage>('Offer & Terms');
  const [expectedCloseDate, setExpectedCloseDate] = useState('2026-09-30');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedLead = leads.find((l) => l.id === leadId) || leads[0];
    const selectedProp = properties.find((p) => p.id === propertyId) || properties[0];
    const selectedAgent = agents.find((a) => a.id === agentId) || agents[0];

    const estimatedCommission = (dealValue * commissionRate) / 100;

    const newDeal: Partial<Deal> = {
      title: `${selectedProp.name} Acquisition`,
      leadId: selectedLead.id,
      leadName: selectedLead.name,
      leadAvatar: selectedLead.avatar,
      propertyId: selectedProp.id,
      propertyName: selectedProp.name,
      propertyImage: selectedProp.images[0],
      propertyLocation: `${selectedProp.city}, ${selectedProp.state}`,
      assignedAgentId: selectedAgent.id,
      assignedAgentName: selectedAgent.name,
      assignedAgentAvatar: selectedAgent.avatar,
      dealValue,
      commissionRate,
      estimatedCommission,
      stage,
      probability: stage === 'Under Contract' ? 90 : stage === 'Offer & Terms' ? 75 : 50,
      expectedCloseDate,
      escrowDaysRemaining: stage === 'Under Contract' ? 14 : undefined,
      notes,
    };

    onAddDeal(newDeal);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/95">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-100 text-slate-900 border border-slate-200">
              <DollarSign className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900">
                New Transaction & Escrow
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Create a high-value real estate transaction
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">Property Listing</label>
            <select
              value={propertyId}
              onChange={(e) => {
                const pId = e.target.value;
                setPropertyId(pId);
                const p = properties.find((item) => item.id === pId);
                if (p) setDealValue(p.price);
              }}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-amber-500 focus:bg-white font-medium"
            >
              {properties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — ${ (p.price / 1000000).toFixed(1) }M ({p.city})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Client / Buyer</label>
              <select
                value={leadId}
                onChange={(e) => setLeadId(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              >
                {leads.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Assigned Broker</label>
              <select
                value={agentId}
                onChange={(e) => setAgentId(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              >
                {agents.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Deal Value ($)</label>
              <input
                type="number"
                step="100000"
                value={dealValue}
                onChange={(e) => setDealValue(Number(e.target.value))}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:outline-none focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Commission %</label>
              <input
                type="number"
                step="0.1"
                value={commissionRate}
                onChange={(e) => setCommissionRate(Number(e.target.value))}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:outline-none focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Stage</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as DealStage)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              >
                <option value="Discovery">Discovery</option>
                <option value="Private Showing">Private Showing</option>
                <option value="Offer & Terms">Offer & Terms</option>
                <option value="Under Contract">Under Contract / Escrow</option>
                <option value="Closed Won">Closed Won</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">Target Close Date</label>
            <input
              type="date"
              value={expectedCloseDate}
              onChange={(e) => setExpectedCloseDate(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl shadow-sm transition-all"
            >
              Create Deal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
