import React, { useState } from 'react';
import {
  X,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Calendar,
  Sparkles,
  DollarSign,
  Users,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { Lead, Property } from '../../types';
import { formatCurrency } from '../../utils/formatters';

interface PropertyDetailModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  onBookShowing: (property: Property) => void;
  onMatchBuyers: (property: Property) => void;
  leads?: Lead[];
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  isOpen,
  onClose,
  onBookShowing,
  onMatchBuyers,
  leads = [],
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!isOpen || !property) return null;

  const matchedLeads = (leads || []).filter(
    (l) =>
      l.budgetMax >= property.price * 0.85 &&
      l.budgetMin <= property.price * 1.15
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
        {/* Gallery & Header */}
        <div className="relative">
          <div className="h-72 w-full bg-slate-100 overflow-hidden relative">
            <img
              src={property.images[activeImageIdx] || property.images[0]}
              alt={property.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

            {/* Top Bar */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
                  {property.type}
                </span>
                {property.exclusiveBadge && (
                  <span className="px-3 py-1 rounded-xl bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider shadow-lg">
                    {property.exclusiveBadge}
                  </span>
                )}
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-950/80 backdrop-blur-md text-white hover:bg-slate-950 border border-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Title & Price */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold font-serif text-white">
                  {property.name}
                </h2>
                <div className="flex items-center gap-1.5 text-xs text-slate-200 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{property.address}, {property.city}, {property.state} {property.zip}</span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-serif font-black text-white">
                  {formatCurrency(property.price)}
                </div>
                <span className="text-[11px] text-slate-200 font-mono">
                  ${Math.round(property.price / property.sqft).toLocaleString()} / sq ft
                </span>
              </div>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {property.images.length > 1 && (
            <div className="flex items-center gap-2 p-3 bg-slate-50 border-b border-slate-200 overflow-x-auto">
              {property.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                    activeImageIdx === idx
                      ? 'ring-2 ring-slate-900 scale-105'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details & Specs */}
        <div className="px-6 space-y-6 text-xs">
          {/* Key Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Bedrooms</span>
              <span className="text-sm font-bold text-slate-900">{property.beds} Suites</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Bathrooms</span>
              <span className="text-sm font-bold text-slate-900">{property.baths} Luxury Baths</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Living Area</span>
              <span className="text-sm font-bold text-slate-900">{property.sqft.toLocaleString()} Sq Ft</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Lot Size</span>
              <span className="text-sm font-bold text-slate-900">{property.lotSize}</span>
            </div>
          </div>

          {/* Headline & Description */}
          <div className="space-y-2">
            <h3 className="font-bold text-sm text-slate-900">{property.headline}</h3>
            <p className="text-slate-600 leading-relaxed font-medium">{property.description}</p>
          </div>

          {/* Luxury Amenities */}
          <div className="space-y-2.5">
            <h4 className="font-bold uppercase tracking-wider text-slate-400 text-[11px]">
              Estate Amenities & Features
            </h4>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-xl bg-slate-50 text-slate-700 border border-slate-200 font-medium text-xs flex items-center gap-1.5 shadow-2xs"
                >
                  <Sparkles className="w-3 h-3 text-amber-700" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Matched VIP Buyers in CRM */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900">
                Matched VIP Buyers ({matchedLeads.length})
              </span>
              <span className="text-[10px] text-amber-800 font-mono font-bold">
                Budget overlap ±15%
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {matchedLeads.slice(0, 4).map((lead) => (
                <div
                  key={lead.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={lead.avatar}
                      alt={lead.name}
                      className="w-7 h-7 rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <div className="font-bold text-slate-900">{lead.name}</div>
                      <div className="text-[10px] text-emerald-700 font-mono font-semibold">
                        {formatCurrency(lead.budgetMax, true)} Max Budget
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                    {lead.aiPurchaseProbability}% Fit
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 pb-6">
            <div className="flex items-center gap-2.5">
              <img
                src={property.assignedAgentAvatar}
                alt={property.assignedAgentName}
                className="w-8 h-8 rounded-full object-cover border border-slate-200"
              />
              <div>
                <span className="text-[10px] text-slate-400 font-medium block">Listing Broker</span>
                <span className="font-bold text-slate-900">{property.assignedAgentName}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onClose();
                  onMatchBuyers(property);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1.5 transition-colors shadow-2xs"
              >
                <Users className="w-3.5 h-3.5 text-amber-700" />
                <span>View All Matched</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onBookShowing(property);
                }}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold shadow-sm transition-all flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Showing</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
