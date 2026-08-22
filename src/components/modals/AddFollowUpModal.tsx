import React, { useState } from 'react';
import { X, CheckSquare, Clock, User, Building } from 'lucide-react';
import { Agent, FollowUp, FollowUpType, Lead, PriorityLevel, Property } from '../../types';

interface AddFollowUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddFollowUp: (followUp: Partial<FollowUp>) => void;
  leads: Lead[];
  properties: Property[];
  agents: Agent[];
}

export const AddFollowUpModal: React.FC<AddFollowUpModalProps> = ({
  isOpen,
  onClose,
  onAddFollowUp,
  leads,
  properties,
  agents,
}) => {
  const [leadId, setLeadId] = useState<string>(leads[0]?.id || '');
  const [propertyId, setPropertyId] = useState<string>(properties[0]?.id || '');
  const [type, setType] = useState<FollowUpType>('Call');
  const [priority, setPriority] = useState<PriorityLevel>('Hot');
  const [dueDate, setDueDate] = useState('2026-08-23');
  const [dueTime, setDueTime] = useState('02:00 PM');
  const [notes, setNotes] = useState('Review term sheets and updated counter-offer with legal counsel.');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lead = leads.find((l) => l.id === leadId) || leads[0];
    const property = properties.find((p) => p.id === propertyId);

    const newFollowUp: Partial<FollowUp> = {
      leadId: lead.id,
      leadName: lead.name,
      leadAvatar: lead.avatar,
      leadPhone: lead.phone,
      leadEmail: lead.email,
      propertyName: property?.name,
      type,
      priority,
      status: 'Pending',
      dueDate,
      dueTime,
      notes,
    };

    onAddFollowUp(newFollowUp);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/95">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-100 text-slate-900 border border-slate-200">
              <CheckSquare className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900">
                Log Follow-up Task
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Schedule a client touchpoint or contract review
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">Client / Lead</label>
            <select
              value={leadId}
              onChange={(e) => setLeadId(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-amber-500 focus:bg-white font-medium"
            >
              {leads.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">Related Property (Optional)</label>
            <select
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
            >
              <option value="">None / General Inquiry</option>
              {properties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Task Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as FollowUpType)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              >
                <option value="Call">Call</option>
                <option value="Email">Email</option>
                <option value="Private Meeting">Private Meeting</option>
                <option value="Document Review">Document Review</option>
                <option value="Offer Presentation">Offer Presentation</option>
                <option value="Site Tour Prep">Site Tour Prep</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              >
                <option value="Hot">Hot</option>
                <option value="Warm">Warm</option>
                <option value="Cold">Cold</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-700">Time</label>
              <input
                type="text"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white font-medium"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-700">Action Notes & Brief</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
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
              Save Follow-up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
