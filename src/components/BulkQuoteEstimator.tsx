'use client';

import React, { useState } from 'react';
import { Calculator, Gift, Sparkles, Check, Plus, ShieldCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const OCCASIONS = [
  { id: 'housewarming', label: 'Griha Pravesh / Housewarming' },
  { id: 'baby-shower', label: 'Godh Bharai / Naming Ceremony' },
  { id: 'anniversary', label: '25th / 50th Anniversary Favor' },
  { id: 'society-fest', label: 'RWA / Festive Distribution' },
];

const PACKAGING_TIERS = [
  { id: 'eco-kraft', name: 'Eco-Kraft Brass Foil Box', addonFee: 0, desc: 'Minimalist recyclable gold-stamped craft sleeve' },
  { id: 'silk-brocade', name: 'Banarasi Silk Brocade Box', addonFee: 140, desc: 'Hand-wrapped silk brocade with satin ribbon' },
  { id: 'rosewood', name: 'Heirloom Rosewood Keepsake', addonFee: 320, desc: 'Polished wooden jewel box with custom family nameplate' },
];

const WEIGHT_TIERS = [
  { label: '250g Tasting Box', basePrice: 320 },
  { label: '500g Classic Box', basePrice: 580 },
  { label: '1 kg Imperial Box', basePrice: 1090 },
];

export default function BulkQuoteEstimator() {
  const { addCustomHamperToCart } = useCart();
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [boxCount, setBoxCount] = useState<number>(50);
  const [weightIdx, setWeightIdx] = useState<number>(1);
  const [packTier, setPackTier] = useState(PACKAGING_TIERS[1]);
  const [isLocked, setIsLocked] = useState(false);

  const selectedWeight = WEIGHT_TIERS[weightIdx];
  const rawPerBox = selectedWeight.basePrice + packTier.addonFee;

  // Tiered bulk discount
  const discountRate = boxCount >= 250 ? 0.22 : boxCount >= 100 ? 0.16 : boxCount >= 50 ? 0.1 : 0;
  const discountedPerBox = Math.round(rawPerBox * (1 - discountRate));
  const totalEstimate = discountedPerBox * boxCount;
  const totalSavings = (rawPerBox - discountedPerBox) * boxCount;

  const handleLockBulkLot = () => {
    addCustomHamperToCart({
      name: `Bulk Celebration Lot: ${occasion.label} (${boxCount} Boxes)`,
      boxSize: `${boxCount} × ${selectedWeight.label}`,
      boxTheme: packTier.name,
      price: totalEstimate,
      slots: [
        `Occasion: ${occasion.label}`,
        `Packaging: ${packTier.name}`,
        `Volume Tier Discount: ${Math.round(discountRate * 100)}% Off`,
      ],
      giftMessage: `Custom bulk return-gift lot for ${occasion.label}.`,
      recipientName: `${occasion.label} Hosts`,
      image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=600',
    });

    setIsLocked(true);
    setTimeout(() => setIsLocked(false), 2600);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white via-cream to-amber-50/40 border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/25 text-saffron text-xs font-semibold uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            Instant Event Return-Gift Pricing
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
            Celebration Bulk Budget Estimator
          </h2>
          <p className="mt-4 text-base md:text-lg text-dark-brown/70 font-sans">
            Planning a housewarming, baby shower, or society celebration? Calculate exact tiered savings across packaging styles and lock your production batch instantly.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/75 mb-2.5">
                1. Celebration Occasion
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {OCCASIONS.map((occ) => (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => setOccasion(occ)}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                      occasion.id === occ.id
                        ? 'border-saffron bg-saffron/10 text-dark-brown ring-2 ring-saffron/20'
                        : 'border-amber-200/70 bg-cream/30 text-dark-brown/80 hover:border-amber-300'
                    }`}
                  >
                    {occ.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/75 mb-2.5">
                  2. Box Quantity ({boxCount} Boxes)
                </label>
                <div className="flex flex-wrap gap-2">
                  {[20, 50, 100, 250, 500].map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setBoxCount(qty)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                        boxCount === qty
                          ? 'bg-dark-brown text-gold shadow-sm'
                          : 'bg-cream text-dark-brown border border-amber-200 hover:bg-amber-50'
                      }`}
                    >
                      {qty}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/75 mb-2.5">
                  3. Weight Per Gift Box
                </label>
                <div className="flex flex-col gap-1.5">
                  {WEIGHT_TIERS.map((wt, idx) => (
                    <button
                      key={wt.label}
                      type="button"
                      onClick={() => setWeightIdx(idx)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold text-left flex justify-between transition-all ${
                        weightIdx === idx
                          ? 'bg-dark-brown text-gold'
                          : 'bg-cream text-dark-brown border border-amber-200'
                      }`}
                    >
                      <span>{wt.label}</span>
                      <span>₹{wt.basePrice}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/75 mb-2.5">
                4. Keepsake Packaging Finish
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {PACKAGING_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setPackTier(tier)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      packTier.id === tier.id
                        ? 'border-saffron bg-saffron/10 ring-2 ring-saffron/20'
                        : 'border-amber-200/70 bg-cream/30 hover:border-amber-300'
                    }`}
                  >
                    <span className="font-serif font-bold text-xs text-dark-brown block">
                      {tier.name}
                    </span>
                    <span className="text-[10px] text-saffron font-bold block mt-0.5">
                      {tier.addonFee === 0 ? 'Included' : `+₹${tier.addonFee}/box`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Quotation Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-dark-brown via-[#3D241C] to-dark-brown text-cream rounded-3xl p-6 sm:p-8 border border-gold/30 space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-cream/15 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold block">
                  Live Lot Quotation
                </span>
                <h3 className="font-serif font-bold text-xl text-cream mt-0.5">
                  {occasion.label}
                </h3>
              </div>
              <Gift className="w-7 h-7 text-saffron shrink-0" />
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-cream/80">
                <span>Configuration:</span>
                <span className="font-bold text-cream">{boxCount} &times; {selectedWeight.label}</span>
              </div>
              <div className="flex justify-between text-cream/80">
                <span>Box Finish:</span>
                <span className="font-bold text-cream">{packTier.name}</span>
              </div>
              <div className="flex justify-between text-cream/80">
                <span>Standard Rate / Box:</span>
                <span className="font-mono">₹{rawPerBox}</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>Volume Privilege ({Math.round(discountRate * 100)}% Off):</span>
                <span>₹{discountedPerBox} / box</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-black/30 border border-gold/30">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-cream/70">Estimated Total Lot</span>
                <span className="text-3xl font-serif font-bold text-gold">
                  ₹{totalEstimate.toLocaleString('en-IN')}
                </span>
              </div>
              {totalSavings > 0 && (
                <div className="mt-1.5 text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>You save ₹{totalSavings.toLocaleString('en-IN')} on this bulk batch!</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleLockBulkLot}
              className={`w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg ${
                isLocked
                  ? 'bg-emerald-500 text-white'
                  : 'bg-saffron hover:bg-gold hover:text-dark-brown text-white'
              }`}
            >
              {isLocked ? (
                <>
                  <Check className="w-4 h-4" />
                  Bulk Lot Added to Bag!
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Lock Bulk Quote in Bag
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-cream/65">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>GST Tax Invoice &amp; Custom Monogram Included</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
