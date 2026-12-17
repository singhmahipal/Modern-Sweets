'use client';

import React, { useState } from 'react';
import { X, Sparkles, Plus, Minus, Check, ShieldCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface DryFruitBarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MewahOption {
  id: string;
  name: string;
  origin: string;
  price150g: number;
}

const MEWAH_OPTIONS: MewahOption[] = [
  { id: 'mw-1', name: 'Kashmiri Kesar Roasted W180 Cashews', origin: 'North Goa + Pampore', price150g: 320 },
  { id: 'mw-2', name: 'Black-Pepper & Rock Salt Mamra Almonds', origin: 'Kashmir Valley', price150g: 360 },
  { id: 'mw-3', name: 'Lightly Salted Iranian Akbari Pistachios', origin: 'Single-Estate Roast', price150g: 390 },
  { id: 'mw-4', name: 'Gulkand Rose-Dusted Pecan & Walnut Halves', origin: 'Pushkar Rose Reserve', price150g: 340 },
  { id: 'mw-5', name: 'Wild Honey & White Til Pine Nuts (Chilgoza)', origin: 'Kinnaur Mountains', price150g: 520 },
  { id: 'mw-6', name: 'Spiced Hing-Jeera Foxnuts & Seed Crunch', origin: 'Mithila Harvest', price150g: 220 },
];

export default function DryFruitBarModal({ isOpen, onClose }: DryFruitBarModalProps) {
  const { addCustomHamperToCart, showToast } = useCart();
  const [selectedIds, setSelectedIds] = useState<string[]>(['mw-1', 'mw-2', 'mw-3', 'mw-6']);
  const [roastStyle, setRoastStyle] = useState<'A2 Cow Ghee Slow Roast' | 'Zero-Oil Cold Air Dry Roast'>('A2 Cow Ghee Slow Roast');
  const [isAdded, setIsAdded] = useState(false);

  if (!isOpen) return null;

  const toggleMewah = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds((prev) => prev.filter((x) => x !== id));
    } else {
      if (selectedIds.length >= 4) {
        showToast('Your Crystal Dry-Fruit Platter holds 4 compartments (4 x 150g). Remove one first.');
        return;
      }
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  const selectedItems = MEWAH_OPTIONS.filter((m) => selectedIds.includes(m.id));
  const rawTotal = selectedItems.reduce((sum, m) => sum + m.price150g, 0);
  const platterFee = 180; // Glass partitioned brass-rim tray
  const grandTotal = rawTotal + platterFee;

  const handleAddPlatter = () => {
    if (selectedItems.length < 4) {
      showToast(`Please pick ${4 - selectedItems.length} more dry-fruit variety to fill all 4 tray chambers.`);
      return;
    }

    addCustomHamperToCart({
      name: 'Shahi 4-Chamber Roasted Dry-Fruit Platter (600g)',
      boxSize: `4 × 150g Gourmet Mewah • ${roastStyle}`,
      boxTheme: 'Brass-Rim Glass Partitioned Gift Tray',
      price: grandTotal,
      slots: selectedItems.map((m) => m.name),
      giftMessage: `Hand-roasted dry-fruit platter crafted in ${roastStyle}.`,
      recipientName: 'Royal Mewah Connoisseur',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600',
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gold/30 flex flex-col">
        <div className="relative bg-gradient-to-r from-dark-brown via-[#4E342E] to-dark-brown p-6 text-cream rounded-t-3xl border-b border-gold/30">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            Shahi Roasted Mewah Bar
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Build Your 4-Chamber Roasted Dry-Fruit Tray
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Select 4 artisanal nut harvests (600g total) packed inside a reusable brass-rim glass partitioned platter.
          </p>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Roast Style Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
              1. Choose Slow-Roasting Method
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(['A2 Cow Ghee Slow Roast', 'Zero-Oil Cold Air Dry Roast'] as const).map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setRoastStyle(style)}
                  className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                    roastStyle === style
                      ? 'border-saffron bg-saffron/10 text-dark-brown ring-2 ring-saffron/20'
                      : 'border-amber-200 bg-cream/30 text-dark-brown/80'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* 4-Slot Preview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[0, 1, 2, 3].map((slotIdx) => {
              const item = selectedItems[slotIdx];
              return (
                <div
                  key={slotIdx}
                  className={`p-3 rounded-xl border flex flex-col justify-between min-h-[78px] ${
                    item
                      ? 'bg-amber-50/70 border-saffron/40'
                      : 'bg-gray-50 border-dashed border-amber-300 text-dark-brown/45'
                  }`}
                >
                  {item ? (
                    <>
                      <div className="flex items-start justify-between gap-1">
                        <span className="text-[10px] font-bold text-saffron">Chamber {slotIdx + 1}</span>
                        <button
                          type="button"
                          onClick={() => toggleMewah(item.id)}
                          className="text-dark-brown/60 hover:text-red-600"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-[11px] font-serif font-bold text-dark-brown line-clamp-2">
                        {item.name}
                      </span>
                    </>
                  ) : (
                    <span className="text-[11px] m-auto">Empty #{slotIdx + 1}</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mewah Pick List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-1">
            {MEWAH_OPTIONS.map((opt) => {
              const isSelected = selectedIds.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleMewah(opt.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'border-saffron bg-saffron/10 ring-1 ring-saffron/30'
                      : 'border-amber-200/80 bg-white hover:border-amber-300'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-saffron uppercase block">{opt.origin}</span>
                    <span className="font-serif font-bold text-xs text-dark-brown block truncate">
                      {opt.name}
                    </span>
                    <span className="text-[11px] text-dark-brown/60 font-mono">150g Chamber &bull; ₹{opt.price150g}</span>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-saffron text-white' : 'bg-cream text-dark-brown'
                    }`}
                  >
                    {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[11px] text-dark-brown/60 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Includes ₹{platterFee} Reusable Brass-Rim Platter
              </span>
              <div className="text-2xl font-serif font-bold text-dark-brown mt-0.5">
                ₹{grandTotal.toLocaleString('en-IN')}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddPlatter}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md ${
                isAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  Dry-Fruit Tray Added!
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Add 600g Mewah Tray to Bag
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
