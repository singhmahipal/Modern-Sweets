'use client';

import React, { useState } from 'react';
import { X, Calculator, Users, Sparkles, Check, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface GuestPortionCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const APPETITE_TIERS = [
  { id: 'light', label: 'Light High-Tea Tasting', pcsPerGuest: 2, desc: 'Ideal alongside savory snacks & dinner' },
  { id: 'classic', label: 'Classic Festive Shagun', pcsPerGuest: 4, desc: 'Balanced 4-piece per guest celebration' },
  { id: 'grand', label: 'Grand Royal Mithai Feast', pcsPerGuest: 6, desc: 'Generous platter + take-home extra' },
];

export default function GuestPortionCalculatorModal({ isOpen, onClose }: GuestPortionCalculatorModalProps) {
  const { addCustomHamperToCart } = useCart();
  const [guests, setGuests] = useState<number>(60);
  const [appetiteId, setAppetiteId] = useState<string>('classic');
  const [isAdded, setIsAdded] = useState<boolean>(false);

  if (!isOpen) return null;

  const activeAppetite = APPETITE_TIERS.find((a) => a.id === appetiteId) || APPETITE_TIERS[1];
  const totalPieces = guests * activeAppetite.pcsPerGuest;
  // Average artisanal Indian sweet piece weighs ~38g (roughly 26 pieces per kg)
  const totalKg = Math.max(1, Math.ceil(totalPieces / 26));
  const gheeKg = Math.max(1, Math.round(totalKg * 0.45));
  const dryFruitKg = Math.max(1, Math.round(totalKg * 0.35));
  const bengaliKg = Math.max(0, totalKg - gheeKg - dryFruitKg);
  const estimatedCost = totalKg * 920;

  const handleAddRecommendedLot = () => {
    addCustomHamperToCart({
      name: `Calculated Event Mithai Assortment (${totalKg} kg for ${guests} Guests)`,
      boxSize: `${gheeKg}kg Desi Ghee + ${dryFruitKg}kg Dry Fruit + ${bengaliKg}kg Milk Chhena`,
      boxTheme: `${activeAppetite.label} (~${totalPieces} Pieces)`,
      price: estimatedCost,
      slots: [
        `${gheeKg}kg Motichoor & Besan Ladoo`,
        `${dryFruitKg}kg Silver Vark Kaju Katli & Pista Barfi`,
        bengaliKg > 0 ? `${bengaliKg}kg Saffron Rasmalai / Sondesh` : 'Extra Dry Fruit Barfi Reserve',
      ],
      giftMessage: `Portion-planned batch for ${guests} guests (${activeAppetite.pcsPerGuest} pcs/guest).`,
      recipientName: `Event Host (${guests} Guests)`,
      image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=600',
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gold/30 flex flex-col">
        <div className="relative bg-gradient-to-r from-dark-brown via-[#4E342E] to-dark-brown p-6 text-cream rounded-t-3xl border-b border-gold/30">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-2">
            <Calculator className="w-3.5 h-3.5 text-gold" />
            Smart Halwai Portion Planner
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            How Much Mithai Do You Need?
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Avoid running short or over-ordering. Calculate exact kilograms across sweet styles for your exact guest count.
          </p>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-dark-brown/80 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-saffron" />
                Expected Guest Headcount
              </label>
              <span className="text-lg font-serif font-bold text-saffron">{guests} Guests</span>
            </div>
            <input
              type="range"
              min={15}
              max={500}
              step={5}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full accent-saffron cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-dark-brown/50 mt-1">
              <span>15 Intimate</span>
              <span>100 Gathering</span>
              <span>250 Banquet</span>
              <span>500 Grand</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2.5">
              Serving Generosity Level
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {APPETITE_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setAppetiteId(tier.id)}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    appetiteId === tier.id
                      ? 'border-saffron bg-saffron/10 ring-2 ring-saffron/20'
                      : 'border-amber-200 bg-cream/30 hover:border-amber-300'
                  }`}
                >
                  <span className="font-serif font-bold text-xs text-dark-brown block">
                    {tier.label}
                  </span>
                  <span className="text-[11px] font-bold text-saffron block mt-0.5">
                    {tier.pcsPerGuest} pieces / guest
                  </span>
                  <span className="text-[10px] text-dark-brown/60 block mt-1 leading-snug">
                    {tier.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Calculated Split */}
          <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-4">
            <div className="flex items-center justify-between border-b border-amber-200/80 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase text-saffron block">
                  Recommended Total Weight
                </span>
                <span className="text-3xl font-serif font-bold text-dark-brown">
                  {totalKg} kg <span className="text-sm font-sans font-normal text-dark-brown/60">(~{totalPieces} pieces)</span>
                </span>
              </div>
              <Sparkles className="w-6 h-6 text-saffron" />
            </div>

            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-white border border-amber-100">
                <span className="font-serif font-bold text-base text-dark-brown block">{gheeKg} kg</span>
                <span className="text-[10px] text-dark-brown/65">Pure Ghee Ladoo</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-amber-100">
                <span className="font-serif font-bold text-base text-dark-brown block">{dryFruitKg} kg</span>
                <span className="text-[10px] text-dark-brown/65">Kaju &amp; Pista Barfi</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-amber-100">
                <span className="font-serif font-bold text-base text-dark-brown block">{bengaliKg} kg</span>
                <span className="text-[10px] text-dark-brown/65">Chhena &amp; Milk</span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-dark-brown/60 block">Assorted Batch Estimate</span>
              <span className="text-2xl font-serif font-bold text-dark-brown">
                ₹{estimatedCost.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAddRecommendedLot}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md ${
                isAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  Assortment Added!
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Add {totalKg}kg Event Lot to Bag
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
