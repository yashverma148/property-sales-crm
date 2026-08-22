import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Sparkles, KeyRound } from 'lucide-react';
import { Agent, Lead, Property, SiteVisit, SiteVisitType } from '../../types';

interface ScheduleVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScheduleVisit: (visit: Partial<SiteVisit>) => void;
  leads: Lead[];
  properties: Property[];
  agents: Agent[];
  initialProperty?: Property | null;
  initialLead?: Lead | null;
}

export const ScheduleVisitModal: React.FC<ScheduleVisitModalProps> = ({
  isOpen,
  onClose,
  onScheduleVisit,
  leads,
  properties,
  agents,
  initialProperty,
  initialLead,
}) => {
  const [leadId, setLeadId] = useState<string>(initialLead?.id || leads[0]?.id || '');
  const [propertyId, setPropertyId] = useState<string>(initialProperty?.id || properties[0]?.id || '');
  const [agentId, setAgentId] = useState<string>(agents[0]?.id || '');
  const [date, setDate] = useState('2026-08-24');
  const [time, setTime] = useState('02:00 PM');
  const [type, setType] = useState<SiteVisitType>('Private Showing');
  const [conciergeNotes, setConciergeNotes] = useState('Chilled vintage champagne & estate lookbook ready.');
  const [accessCodeOrGate, setAccessCodeOrGate] = useState('Security Guard Guardhouse Code: #7829');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedLead = leads.find((l) => l.id === leadId) || leads[0];
    const selectedProp = properties.find((p) => p.id === propertyId) || properties[0];
    const selectedAgent = agents.find((a) => a.id === agentId) || agents[0];

    const newVisit: Partial<SiteVisit> = {
      leadId: selectedLead.id,
      leadName: selectedLead.name,
      leadAvatar: selectedLead.avatar,
      leadPhone: selectedLead.phone,
      propertyId: selectedProp.id,
      propertyName: selectedProp.name,
      propertyAddress: selectedProp.address,
      propertyImage: selectedProp.images[0],
      assignedAgentId: selectedAgent.id,
      assignedAgentName: selectedAgent.name,
      assignedAgentAvatar: selectedAgent.avatar,
      date,
      time,
      type,
      status: 'Confirmed',
      conciergeNotes,
      accessCodeOrGate,
    };

    onScheduleVisit(newVisit);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/95">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-100 text-slate-900 border border-slate-200">
              <Calendar className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900">
                Book VIP Private Showing
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Reserve exclusive tour, concierge prep, and access credentials
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">Trophy Estate</label>
            <select
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-amber-500 focus:bg-white font-medium"
            >
              {properties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.city}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">VIP Client</label>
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
              <label className="font-bold text-slate-700">Conducting Broker</label>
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
              <label className="font-bold text-slate-700">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Time</label>
              <input
                type="text"
                placeholder="e.g. 03:00 PM"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Tour Format</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as SiteVisitType)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              >
                <option value="Private Showing">Private Showing</option>
                <option value="Twilight Tour">Twilight Tour</option>
                <option value="Helicopter Arrival">Helicopter / Yacht Tour</option>
                <option value="Virtual Guided">Virtual 4K Guided</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">Gate Access & Concierge Prep</label>
            <input
              type="text"
              value={accessCodeOrGate}
              onChange={(e) => setAccessCodeOrGate(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">Concierge Special Instructions</label>
            <textarea
              rows={2}
              value={conciergeNotes}
              onChange={(e) => setConciergeNotes(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-amber-500 focus:bg-white font-medium"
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
              Confirm VIP Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
