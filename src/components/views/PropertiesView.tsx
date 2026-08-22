import React, { useState } from 'react';
import {
  Building2,
  DollarSign,
  Users,
  Calendar,
  Sparkles,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Eye,
  Plus,
  Filter,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { Agent, Property, PropertyType } from '../../types';
import { formatCurrency } from '../../utils/formatters';

interface PropertiesViewProps {
  properties?: Property[];
  agents?: Agent[];
  onSelectProperty: (property: Property) => void;
  openAddPropertyModal: () => void;
  onMatchBuyers: (property: Property) => void;
}

export const PropertiesView: React.FC<PropertiesViewProps> = ({
  properties = [],
  agents = [],
  onSelectProperty,
  openAddPropertyModal,
  onMatchBuyers,
}) => {
  const [selectedType, setSelectedType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const propertyTypes = [
    'All',
    'Penthouse',
    'Waterfront Estate',
    'Modern Villa',
    'Alpine Chalet',
  ];

  const filteredProperties = (properties || []).filter((p) => {
    const matchesType = selectedType === 'All' || p.type === selectedType;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Luxury Property Portfolio
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Exclusive trophy listings, off-market estates, and buyer engagement metrics
          </p>
        </div>

        <button
          onClick={openAddPropertyModal}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Listing</span>
        </button>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Portfolio Value
          </span>
          <div className="text-2xl font-bold font-serif text-slate-900 mt-1">
            $136.3M
          </div>
          <span className="text-[10px] text-amber-700 font-semibold mt-0.5 block">
            6 Trophy Listings Active
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Active Leads Matched
          </span>
          <div className="text-2xl font-bold font-serif text-amber-800 mt-1">
            98 VIPs
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">
            16.3 avg leads per property
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Site Visits (30d)
          </span>
          <div className="text-2xl font-bold font-serif text-emerald-700 mt-1">
            72 Tours
          </div>
          <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
            Malibu & Bel-Air trending
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Avg Price / SqFt
          </span>
          <div className="text-2xl font-bold font-serif text-blue-700 mt-1">
            $2,602
          </div>
          <span className="text-[10px] text-blue-600 font-semibold mt-0.5 block">
            Prime Tier Real Estate
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {propertyTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedType === type
                  ? 'bg-slate-900 text-white font-bold'
                  : 'bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search by estate name, city, address..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-64 px-3.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:bg-white"
        />
      </div>

      {/* Luxury Property Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((prop) => (
          <div
            key={prop.id}
            onClick={() => onSelectProperty(prop)}
            className="rounded-3xl bg-white border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-md overflow-hidden transition-all group cursor-pointer flex flex-col justify-between"
          >
            {/* Top Photo with Badge & Price */}
            <div>
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <img
                  src={prop.images[0]}
                  alt={prop.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-amber-400 border border-amber-500/30">
                    {prop.type}
                  </span>
                  {prop.exclusiveBadge && (
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-md">
                      {prop.exclusiveBadge}
                    </span>
                  )}
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-3 right-3 text-right">
                  <div className="text-xl font-bold font-serif text-white bg-slate-950/85 backdrop-blur-md px-3 py-1 rounded-xl border border-slate-800 shadow-lg">
                    {formatCurrency(prop.price)}
                  </div>
                </div>

                {/* City */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{prop.city}, {prop.state}</span>
                </div>
              </div>

              {/* Property Details Body */}
              <div className="p-5 space-y-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-800 transition-colors">
                    {prop.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium line-clamp-1 mt-0.5">
                    {prop.headline}
                  </p>
                </div>

                {/* Key Specs Pills */}
                <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-100 text-center">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Beds</span>
                    <span className="text-xs font-bold text-slate-800">{prop.beds}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Baths</span>
                    <span className="text-xs font-bold text-slate-800">{prop.baths}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Sq Ft</span>
                    <span className="text-xs font-bold text-slate-800">{prop.sqft.toLocaleString()}</span>
                  </div>
                </div>

                {/* CRM Metrics Block */}
                <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium block">Matched VIPs</span>
                    <span className="font-bold text-amber-800">{prop.crmMetrics.interestedLeadsCount} Leads</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium block">Showings (30d)</span>
                    <span className="font-bold text-slate-800">{prop.crmMetrics.siteVisitsLast30Days} Tours</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Footer: Agent & Match Button */}
            <div className="px-5 pb-5 pt-1 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <img
                  src={prop.assignedAgentAvatar}
                  alt={prop.assignedAgentName}
                  className="w-6 h-6 rounded-full object-cover border border-slate-200"
                />
                <span className="text-[11px] text-slate-600 font-medium truncate max-w-[100px]">
                  {prop.assignedAgentName}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onMatchBuyers(prop);
                }}
                className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
              >
                <Sparkles className="w-3 h-3 text-amber-700" />
                <span>Match Buyers</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
