'use client';

import React, { useState } from 'react';
import { X, Sparkles, AlertTriangle, ShieldCheck, Check, Search, Info } from 'lucide-react';
import { PRODUCTS, SweetProduct } from '@/data/sweetsData';
import Image from 'next/image';

interface AllergenDietaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DIETARY_FILTERS = [
  { id: 'all', label: 'All Delicacies' },
  { id: 'gluten-free', label: '100% Gluten-Free' },
  { id: 'nut-free', label: 'Nut-Free Friendly' },
  { id: 'sugar-free', label: 'Sugar-Free (Diabetic Friendly)' },
  { id: 'vegan', label: 'Lactose & Dairy-Free' },
];

export default function AllergenDietaryModal({ isOpen, onClose }: AllergenDietaryModalProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  // Compute allergen tags dynamically based on product ingredients
  const getDietaryProfile = (product: SweetProduct) => {
    const ingredients = product.ingredients.map((i) => i.toLowerCase());
    const hasNuts = ingredients.some((i) => i.includes('kaju') || i.includes('cashew') || i.includes('badam') || i.includes('almond') || i.includes('pista') || i.includes('pistachio') || i.includes('walnut'));
    const isGlutenFree = !ingredients.some((i) => i.includes('maida') || i.includes('atta') || i.includes('wheat') || i.includes('sooji') || i.includes('semolina'));
    const isSugarFree = ingredients.some((i) => i.includes('anjeer') || i.includes('sugar-free') || i.includes('dates') || i.includes('khajur')) || product.name.toLowerCase().includes('sugar-free');
    const isDairyFree = !ingredients.some((i) => i.includes('ghee') || i.includes('milk') || i.includes('khoya') || i.includes('chhena') || i.includes('paneer') || i.includes('malkai'));

    return {
      hasNuts,
      isGlutenFree,
      isSugarFree,
      isDairyFree,
    };
  };

  const filteredProducts = PRODUCTS.filter((product: SweetProduct) => {
    const profile = getDietaryProfile(product);
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeFilter === 'gluten-free') return profile.isGlutenFree;
    if (activeFilter === 'nut-free') return !profile.hasNuts;
    if (activeFilter === 'sugar-free') return profile.isSugarFree;
    if (activeFilter === 'vegan') return profile.isDairyFree;

    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gold/30 flex flex-col">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-dark-brown via-[#3D251E] to-dark-brown p-6 text-cream rounded-t-3xl border-b border-gold/30">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Clinical Allergen Intelligence
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Safe Indulgence: Dietary & Allergen Matrix
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Filter our entire catalog by specific dietary safeguards: celiac-safe gluten-free, nut-free, and natural sweetener diabetic choices.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-dark-brown/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sweet or ingredient..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-amber-200 text-xs text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {DIETARY_FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    activeFilter === f.id
                      ? 'bg-saffron text-white shadow-sm'
                      : 'bg-cream text-dark-brown border border-amber-200 hover:bg-amber-100/50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cross Contamination Disclaimer */}
          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3">
            <Info className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
            <p className="text-xs text-dark-brown/75 leading-relaxed font-sans">
              <strong className="text-dark-brown">Halwai Kitchen Notice:</strong> All pure milk and ghee sweets are crafted in our ISO 22000 certified facility. While dedicated sanitized bronze kadhais are reserved for nut-free sweets, trace elements of cashews, almonds, and pistachios may be present in the kitchen atmosphere.
            </p>
          </div>

          {/* Filtered Sweets Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[50vh] overflow-y-auto pr-1">
            {filteredProducts.map((sweet: SweetProduct) => {
              const profile = getDietaryProfile(sweet);
              return (
                <div
                  key={sweet.id}
                  className="p-4 rounded-2xl border border-amber-100 bg-white shadow-sm flex flex-col justify-between"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-cream">
                      <Image
                        src={sweet.image}
                        alt={sweet.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-serif font-bold text-sm text-dark-brown truncate">
                        {sweet.name}
                      </h4>
                      <span className="text-xs font-mono font-bold text-saffron">
                        ₹{sweet.price} / 500g
                      </span>
                    </div>
                  </div>

                  {/* Dietary Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-amber-100">
                    {profile.isGlutenFree && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        Gluten-Free
                      </span>
                    )}
                    {!profile.hasNuts && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200">
                        Nut-Free
                      </span>
                    )}
                    {profile.isSugarFree && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-50 text-purple-800 border border-purple-200">
                        Sugar-Free
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-amber-50 text-dark-brown/70 border border-amber-200">
                      Shelf: {sweet.shelfLife}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-12 text-center text-xs text-dark-brown/60">
              No sweets matched the selected dietary filter. Try selecting another filter or searching for a general ingredient.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
