'use client';

import React, { useState } from 'react';
import { X, Briefcase, Check, Plus, ShieldCheck, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface CorporateTastingKitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const KIT_TIERS = [
  {
    id: 'exec-8',
    name: 'Executive 8-Piece Desk Sample Box',
    pieces: '8 Signature Tasting Pieces (320g)',
    price: 499,
    desc: 'Ideal for HR heads or founders sampling Kaju Katli, Motichoor, Anjeer & Pista Barfi.',
  },
  {
    id: 'team-24',
    name: 'Leadership Tasting Platter (24 pcs)',
    pieces: '24 Assorted Pieces + 1 Dry-Fruit Jar',
    price: 1290,
    desc: 'Built for a 6–8 member committee tasting before approving festive corporate bulk orders.',
  },
  {
    id: 'boardroom-chest',
    name: 'Boardroom Velvet Preview Chest',
    pieces: '16 Pieces + Brass Sleeve Swatch Book',
    price: 1850,
    desc: 'Includes physical silk brocade, ribbon, and embossed logo foil swatch cards to inspect quality.',
  },
];

export default function CorporateTastingKitModal({ isOpen, onClose }: CorporateTastingKitModalProps) {
  const { addCustomHamperToCart } = useCart();
  const [selectedKit, setSelectedKit] = useState(KIT_TIERS[1]);
  const [companyName, setCompanyName] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [deliveryWindow, setDeliveryWindow] = useState('Morning Office Hours (10 AM – 1 PM)');
  const [isAdded, setIsAdded] = useState(false);

  if (!isOpen) return null;

  const handleOrderKit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) return;

    addCustomHamperToCart({
      name: `B2B Sample Kit: ${selectedKit.name} (${companyName.trim()})`,
      boxSize: `${selectedKit.pieces} • ${deliveryWindow}`,
      boxTheme: gstNumber.trim() ? `GSTIN: ${gstNumber.trim().toUpperCase()}` : 'Corporate Evaluation Sample',
      price: selectedKit.price,
      slots: [
        `Company: ${companyName.trim()}`,
        '100% Credit Refundable on 50+ Box Bulk Order',
        `Window: ${deliveryWindow}`,
      ],
      giftMessage: `Corporate tasting kit for ${companyName.trim()}.`,
      recipientName: companyName.trim(),
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600',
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
            <Briefcase className="w-3.5 h-3.5 text-gold" />
            Corporate Evaluation Desk
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Order an Office Tasting &amp; Swatch Kit
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Taste purity with your leadership team first. Every sample kit cost is 100% credited back on your bulk Diwali or event order (50+ boxes).
          </p>
        </div>

        <form onSubmit={handleOrderKit} className="p-6 md:p-8 space-y-6">
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80">
              1. Select Sample Kit Tier
            </label>
            {KIT_TIERS.map((kit) => {
              const isSelected = kit.id === selectedKit.id;
              return (
                <button
                  key={kit.id}
                  type="button"
                  onClick={() => setSelectedKit(kit)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'border-saffron bg-saffron/10 ring-2 ring-saffron/20'
                      : 'border-amber-200 bg-cream/30 hover:border-amber-300'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-serif font-bold text-sm text-dark-brown block">
                      {kit.name}
                    </span>
                    <span className="text-[11px] font-semibold text-saffron block mt-0.5">
                      {kit.pieces}
                    </span>
                    <span className="text-xs text-dark-brown/70 block mt-1">{kit.desc}</span>
                  </div>
                  <span className="font-serif font-bold text-lg text-dark-brown shrink-0">
                    ₹{kit.price}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1">
                Company / Organization Name *
              </label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Horizon Ventures India"
                className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1">
                GSTIN (Optional for Tax Invoice)
              </label>
              <input
                type="text"
                value={gstNumber}
                onChange={(e) => setGstNumber(e.target.value)}
                placeholder="e.g. 07AAAAA0000A1Z5"
                className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs sm:text-sm uppercase focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
              Preferred Office Delivery Window
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {['Morning Office Hours (10 AM – 1 PM)', 'Afternoon Boardroom (2 PM – 5 PM)'].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setDeliveryWindow(slot)}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                    deliveryWindow === slot
                      ? 'bg-dark-brown text-gold border-dark-brown'
                      : 'bg-white text-dark-brown border-amber-200'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-900">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              <Sparkles className="w-3.5 h-3.5 inline mr-1 text-saffron" />
              Full <strong>₹{selectedKit.price}</strong> credit voucher automatically issued toward any bulk order of 50+ boxes.
            </span>
          </div>

          <div className="pt-2 border-t border-amber-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-dark-brown/60 block">Refundable Sample Kit</span>
              <span className="text-2xl font-serif font-bold text-dark-brown">
                ₹{selectedKit.price}
              </span>
            </div>

            <button
              type="submit"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md ${
                isAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  Sample Kit Added!
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Order Office Sample Kit
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
