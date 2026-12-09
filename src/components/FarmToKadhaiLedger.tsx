'use client';

import React, { useState } from 'react';
import { Sprout, MapPin, ShieldCheck, CheckCircle2, Calendar, Award } from 'lucide-react';

interface SourcingLot {
  id: string;
  ingredient: string;
  lotCode: string;
  originFarm: string;
  harvestDate: string;
  qualityMetric: string;
  qualityScore: string;
  testingNote: string;
}

const DAILY_LOTS: SourcingLot[] = [
  {
    id: 'lot-ghee',
    ingredient: 'A2 Gir Cow Bilona Ghee',
    lotCode: 'MS-BG-904',
    originFarm: 'Deshnoke Free-Range Goshala, Bikaner',
    harvestDate: 'Churned Today, 4:30 AM',
    qualityMetric: 'Reichert-Meissl (RM) Aroma Value',
    qualityScore: '31.4 (Benchmark > 28)',
    testingNote: 'Slow curd-churned in earthen matkas; zero palm oil, zero separator cream.',
  },
  {
    id: 'lot-saffron',
    ingredient: 'Grade-A1 Mongra Kesar (Saffron)',
    lotCode: 'MS-KS-412',
    originFarm: 'Pampore Karewa Terraces, Kashmir',
    harvestDate: 'Autumn Crop • Sealed Vault Lot',
    qualityMetric: 'Crocin Coloring Strength (ISO 3632)',
    qualityScore: '248 Absorbance (Category I)',
    testingNote: 'Pure crimson stigma tips only, zero yellow floral styles or artificial dye.',
  },
  {
    id: 'lot-cashew',
    ingredient: 'W180 Jumbo Ivory Cashews',
    lotCode: 'MS-GC-771',
    originFarm: 'Valpoi Growers Collective, North Goa',
    harvestDate: 'Roasted Small-Batch • 48 hrs ago',
    qualityMetric: 'Natural Moisture & Sweetness Index',
    qualityScore: '3.8% Optimal Crunch',
    testingNote: 'Hand-graded jumbo whole kernels milled cold so cashew oils stay delicate.',
  },
  {
    id: 'lot-cardamom',
    ingredient: '8mm Bold Green Alleppey Cardamom',
    lotCode: 'MS-IC-209',
    originFarm: 'Idukki Spice Hills, Kerala',
    harvestDate: 'Freshly Dehusked This Morning',
    qualityMetric: 'Essential Volatile Oil Content',
    qualityScore: '7.4% Aromatic Extract',
    testingNote: 'Crushed daily inside stone mortars just minutes before sweet finishing.',
  },
];

export default function FarmToKadhaiLedger() {
  const [selectedLot, setSelectedLot] = useState<SourcingLot>(DAILY_LOTS[0]);

  return (
    <section className="py-16 bg-cream border-b border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-900 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sprout className="w-3.5 h-3.5 text-emerald-700" />
              Farm-to-Kadhai Traceability Ledger
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-dark-brown">
              Today&apos;s Verified Single-Origin Harvest Lots
            </h2>
          </div>
          <span className="text-xs font-mono text-dark-brown/70 bg-white px-3.5 py-2 rounded-full border border-amber-200 shadow-sm">
            Ledger Audited Daily at 06:00 AM IST
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Lot Tabs */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {DAILY_LOTS.map((lot) => {
              const isSelected = lot.id === selectedLot.id;
              return (
                <button
                  key={lot.id}
                  type="button"
                  onClick={() => setSelectedLot(lot)}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-dark-brown text-cream border-gold shadow-md'
                      : 'bg-white text-dark-brown border-amber-200/80 hover:border-saffron/40'
                  }`}
                >
                  <div className="min-w-0">
                    <span className={`text-[10px] font-mono font-bold block ${isSelected ? 'text-gold' : 'text-saffron'}`}>
                      LOT #{lot.lotCode}
                    </span>
                    <h3 className="font-serif font-bold text-base truncate mt-0.5">
                      {lot.ingredient}
                    </h3>
                  </div>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${isSelected ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </button>
              );
            })}
          </div>

          {/* Lot Inspection Detail Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-amber-200/80 shadow-md flex flex-col justify-between space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-amber-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-saffron">
                  VERIFIED BATCH LOT #{selectedLot.lotCode}
                </span>
                <h3 className="text-2xl font-serif font-bold text-dark-brown mt-0.5">
                  {selectedLot.ingredient}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                NABL Cleared
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/60">
                <span className="text-[11px] font-bold uppercase text-dark-brown/60 flex items-center gap-1.5 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-saffron" />
                  Origin Cooperative
                </span>
                <p className="font-bold text-dark-brown text-sm">{selectedLot.originFarm}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/60">
                <span className="text-[11px] font-bold uppercase text-dark-brown/60 flex items-center gap-1.5 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-saffron" />
                  Harvest / Churn Timestamp
                </span>
                <p className="font-bold text-dark-brown text-sm">{selectedLot.harvestDate}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-cream border border-gold/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase text-dark-brown/65 block">
                  {selectedLot.qualityMetric}
                </span>
                <span className="text-base font-mono font-bold text-emerald-800 flex items-center gap-1.5 mt-0.5">
                  <Award className="w-4 h-4 text-saffron" />
                  {selectedLot.qualityScore}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-dark-brown/75 leading-relaxed font-sans">
              <strong className="text-dark-brown">Halwai Sourcing Standard:</strong> {selectedLot.testingNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
