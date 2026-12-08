'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Scale, Sparkles, Plus, Check, Star } from 'lucide-react';
import { PRODUCTS, SweetProduct } from '@/data/sweetsData';
import { useCart } from '@/context/CartContext';

interface SweetComparatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function deriveTastingProfile(sweet: SweetProduct) {
  const ing = sweet.ingredients.join(' ').toLowerCase();
  const isNutRich = ing.includes('cashew') || ing.includes('kaju') || ing.includes('pistachio') || ing.includes('almond') || ing.includes('fig');
  const isSyrupBased = sweet.category === 'bengali' || sweet.name.toLowerCase().includes('jamun');
  const sweetness = ing.includes('sugar-free') || ing.includes('fig') ? 'Low (Natural Fig)' : isSyrupBased ? 'Rich Syrup' : 'Balanced Royal';
  const richness = sweet.isPureGhee ? 'High (A2 Cow Ghee)' : isNutRich ? 'Nut-Velvet Rich' : 'Light & Crisp';
  const texture = sweet.category === 'namkeen' ? 'Crispy & Savory' : isSyrupBased ? 'Spongy & Juicy' : isNutRich ? 'Silky Fudge' : 'Melt-in-Mouth Granular';

  return { sweetness, richness, texture };
}

export default function SweetComparatorModal({ isOpen, onClose }: SweetComparatorModalProps) {
  const { addToCart } = useCart();
  const [leftId, setLeftId] = useState<string>(PRODUCTS[0].id);
  const [rightId, setRightId] = useState<string>(PRODUCTS[1]?.id || PRODUCTS[0].id);
  const [addedId, setAddedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const leftSweet = PRODUCTS.find((p) => p.id === leftId) || PRODUCTS[0];
  const rightSweet = PRODUCTS.find((p) => p.id === rightId) || PRODUCTS[1] || PRODUCTS[0];

  const handleQuickAdd = (sweet: SweetProduct) => {
    const defaultWeight = sweet.weightOptions[1]?.label || sweet.weightOptions[0].label;
    addToCart(sweet, defaultWeight, 1);
    setAddedId(sweet.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gold/30 flex flex-col">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-dark-brown via-[#4E342E] to-dark-brown p-6 text-cream rounded-t-3xl border-b border-gold/30">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-2">
            <Scale className="w-3.5 h-3.5 text-gold" />
            Side-by-Side Mithai Tasting Lens
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Compare Sweets &amp; Tasting Profiles
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Not sure which delicacy suits your gifting occasion? Compare sweetness, texture, shelf life, and key ingredients side by side.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { label: 'Selection A', value: leftId, setter: setLeftId, sweet: leftSweet },
            { label: 'Selection B', value: rightId, setter: setRightId, sweet: rightSweet },
          ].map((col, idx) => {
            const profile = deriveTastingProfile(col.sweet);
            const isAdded = addedId === col.sweet.id;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-amber-200/80 bg-cream/30 p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-saffron mb-1.5">
                      {col.label}
                    </label>
                    <select
                      value={col.value}
                      onChange={(e) => col.setter(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm font-bold text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} (₹{p.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="relative h-44 rounded-2xl overflow-hidden bg-cream">
                    <Image
                      src={col.sweet.image}
                      alt={col.sweet.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 45vw"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-white/90 px-2.5 py-1 rounded-full text-xs font-bold text-dark-brown flex items-center gap-1 shadow-sm">
                      <Star className="w-3 h-3 text-gold fill-current" />
                      {col.sweet.rating}
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold text-saffron uppercase tracking-wider">
                      {col.sweet.categoryLabel} &bull; {col.sweet.hindiName}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-dark-brown">
                      {col.sweet.name}
                    </h3>
                  </div>

                  {/* Attribute Comparison Table */}
                  <div className="space-y-2 text-xs bg-white p-3.5 rounded-xl border border-amber-100">
                    <div className="flex justify-between py-1 border-b border-amber-50">
                      <span className="text-dark-brown/60">Base Price (500g)</span>
                      <span className="font-bold text-dark-brown">₹{col.sweet.price}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-amber-50">
                      <span className="text-dark-brown/60">Sweetness Level</span>
                      <span className="font-bold text-dark-brown">{profile.sweetness}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-amber-50">
                      <span className="text-dark-brown/60">Richness Profile</span>
                      <span className="font-bold text-dark-brown">{profile.richness}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-amber-50">
                      <span className="text-dark-brown/60">Mouthfeel Texture</span>
                      <span className="font-bold text-dark-brown">{profile.texture}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-dark-brown/60">Ambient Shelf Life</span>
                      <span className="font-bold text-emerald-700">{col.sweet.shelfLife}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-dark-brown/70 block mb-1.5">
                      Primary Ingredients
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {col.sweet.ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white border border-amber-200 text-dark-brown/80"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleQuickAdd(col.sweet)}
                  className={`w-full py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      Add {col.sweet.name} (₹{col.sweet.price})
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="px-6 pb-6 text-center text-[11px] text-dark-brown/60 flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-saffron" />
          <span>Tip: Pair one Nut-Velvet sweet with one Desi Ghee classic for the ideal festive box balance.</span>
        </div>
      </div>
    </div>
  );
}
