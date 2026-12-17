'use client';

import React, { useState } from 'react';
import { Truck, Clock, ThermometerSnowflake, MapPin, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface DispatchHub {
  id: string;
  corridor: string;
  dispatchSpeed: string;
  nextVanDeparture: string;
  cutoffRule: string;
  coolingSpec: string;
  coveredZones: string[];
}

const DISPATCH_HUBS: DispatchHub[] = [
  {
    id: 'delhi-ncr',
    corridor: 'Delhi NCR Flagship Cold-Chain',
    dispatchSpeed: '90-Minute Electric Van Express',
    nextVanDeparture: 'Departing Every Hour (8 AM – 9 PM)',
    cutoffRule: 'Instant hot-batch pickup from Connaught Place & Chandni Chowk',
    coolingSpec: 'Insulated Brass-Lined Hot Box (48°C) for Jalebi / Gulab Jamun',
    coveredZones: ['New Delhi', 'Gurgaon', 'Noida', 'Faridabad', 'Ghaziabad'],
  },
  {
    id: 'rajasthan',
    corridor: 'Jaipur, Udaipur & Jodhpur Route',
    dispatchSpeed: 'Same-Day Evening / Next-Morning Drop',
    nextVanDeparture: '06:30 AM & 04:00 PM AC Highway Fleet',
    cutoffRule: 'Order before 2:00 PM for same-evening doorstep arrival in Jaipur',
    coolingSpec: 'Active 14°C–16°C Phase-Change Cooling Sleeve',
    coveredZones: ['MI Road Jaipur', 'Ajmer', 'Pushkar', 'Udaipur', 'Jodhpur'],
  },
  {
    id: 'west-air',
    corridor: 'Mumbai, Pune & Ahmedabad Air Hop',
    dispatchSpeed: '24-Hour Air-Cargo Doorstep',
    nextVanDeparture: 'Evening Cargo Flight #AI-887 & Morning Hub',
    cutoffRule: 'Order before 1:00 PM for morning breakfast delivery across Mumbai',
    coolingSpec: 'Food-Grade Oxygen Barrier Tin + Gel Cooling Pillow',
    coveredZones: ['South Mumbai', 'Bandra / Juhu', 'Thane', 'Pune Koregaon Park', 'Ahmedabad'],
  },
  {
    id: 'south-air',
    corridor: 'Bengaluru, Hyderabad & Chennai Express',
    dispatchSpeed: '24–36 Hour Priority Air Bridge',
    nextVanDeparture: 'Daily Midnight Trunk Air Dispatch',
    cutoffRule: 'Packed straight from evening 5 PM vacuum-tin seal batch',
    coolingSpec: 'Moisture-Lock Nitrogen Seal + Insulated Bubble Shield',
    coveredZones: ['Indiranagar', 'Koramangala', 'Jubilee Hills', 'Banjara Hills', 'Adyar'],
  },
  {
    id: 'east-hub',
    corridor: 'Varanasi Ghat & Kolkata Heritage Line',
    dispatchSpeed: 'Same-Day Morning / Overnight Rail-Air',
    nextVanDeparture: '05:45 AM Dawn Dispatch From Ghat Kitchen',
    cutoffRule: 'Dawn temple bhog orders delivered before 8:30 AM across Varanasi',
    coolingSpec: 'Sal-Leaf Earthen Cooling Crate for Chhena & Milk Delicacies',
    coveredZones: ['Dashashwamedh', 'Lanka Varanasi', 'Park Street Kolkata', 'Salt Lake', 'Patna'],
  },
];

export default function HyperlocalDispatchMap() {
  const [selectedHub, setSelectedHub] = useState<DispatchHub>(DISPATCH_HUBS[0]);

  return (
    <section className="py-16 bg-gradient-to-b from-cream to-amber-50/40 border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/25 text-saffron text-xs font-semibold uppercase tracking-wider mb-3">
            <Truck className="w-3.5 h-3.5" />
            Live Pan-India Cold-Chain Network
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-brown">
            Active Express Dispatch Corridors
          </h2>
          <p className="mt-3 text-sm md:text-base text-dark-brown/70 font-sans">
            See exact thermal-pack protections, flight hops, and daily kitchen departure cutoffs for your region.
          </p>
        </div>

        {/* Corridor Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {DISPATCH_HUBS.map((hub) => (
            <button
              key={hub.id}
              type="button"
              onClick={() => setSelectedHub(hub)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                hub.id === selectedHub.id
                  ? 'bg-dark-brown text-gold shadow-md'
                  : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-50'
              }`}
            >
              {hub.corridor}
            </button>
          ))}
        </div>

        {/* Active Hub Spec Panel */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-200/80 max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-amber-100 pb-5 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-saffron block">
                {selectedHub.dispatchSpeed}
              </span>
              <h3 className="text-2xl font-serif font-bold text-dark-brown mt-0.5">
                {selectedHub.corridor}
              </h3>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Dispatch Fleet Active Today
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60">
              <span className="text-[11px] font-bold uppercase text-saffron flex items-center gap-1.5 mb-1">
                <Clock className="w-3.5 h-3.5" />
                Fleet Schedule
              </span>
              <p className="text-xs font-bold text-dark-brown">{selectedHub.nextVanDeparture}</p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60">
              <span className="text-[11px] font-bold uppercase text-saffron flex items-center gap-1.5 mb-1">
                <ThermometerSnowflake className="w-3.5 h-3.5" />
                Thermal Preservation
              </span>
              <p className="text-xs font-bold text-dark-brown">{selectedHub.coolingSpec}</p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60">
              <span className="text-[11px] font-bold uppercase text-saffron flex items-center gap-1.5 mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Dispatch Cutoff Policy
              </span>
              <p className="text-xs font-bold text-dark-brown">{selectedHub.cutoffRule}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-bold text-dark-brown/70 flex items-center gap-1 mr-1">
              <MapPin className="w-3.5 h-3.5 text-saffron" />
              Priority Zones:
            </span>
            {selectedHub.coveredZones.map((zone) => (
              <span
                key={zone}
                className="px-3 py-1 rounded-full bg-cream border border-gold/25 text-xs font-semibold text-dark-brown"
              >
                {zone}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
