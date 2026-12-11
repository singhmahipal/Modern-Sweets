'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Check, Plus, ShieldCheck, Gift } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface TrialPiece {
  id: string;
  name: string;
  note: string;
  image: string;
}

const TRIAL_PIECES: TrialPiece[] = [
  { id: 'tr-1', name: '24K Silver Kaju Katli Diamond', note: 'Goan W180 cashew fudge', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=400' },
  { id: 'tr-2', name: 'Varanasi Kesar Motichoor Ladoo', note: '00-gauge cow ghee boondi', image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=400' },
  { id: 'tr-3', name: 'Sugar-Free Anjeer Badam Roll', note: 'Sun-dried Afghani figs', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400' },
  { id: 'tr-4', name: 'Mathura Caramel Khoya Peda', note: 'Slow-ember whole milk', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=400' },
  { id: 'tr-5', name: 'Iranian Pista Shahi Barfi', note: 'Pistachio & cardamom', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=400' },
  { id: 'tr-6', name: 'Gulkand Rose Cashew Paan', note: 'Damask rose petal filling', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=400' },
  { id: 'tr-7', name: 'Roasted Atta Gond Ladoo', note: 'Winter edible gum & almonds', image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=400' },
  { id: 'tr-8', name: 'Bikaneri Crisp Moong Dal Burfi', note: 'Ghee-roasted split lentils', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=400' },
];

export default function TastingSamplerSection() {
  const { addCustomHamperToCart, showToast } = useCart();
  const [selectedIds, setSelectedIds] = useState<string[]>(['tr-1', 'tr-2', 'tr-3', 'tr-4', 'tr-5', 'tr-6']);
  const [isAdded, setIsAdded] = useState(false);

  const togglePiece = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    } else {
      if (selectedIds.length >= 6) {
        showToast('Trial Sampler holds 6 tasting pieces. Remove one first to swap.');
        return;
      }
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  const selectedNames = TRIAL_PIECES.filter((p) => selectedIds.includes(p.id)).map((p) => p.name);

  const handleOrderSampler = () => {
    if (selectedIds.length !== 6) {
      showToast(`Please select ${6 - selectedIds.length} more piece(s) to complete your 6-piece tasting flight.`);
      return;
    }

    addCustomHamperToCart({
      name: 'Royal 6-Piece Trial & Wedding Tasting Sampler',
      boxSize: '6 Individual Signature Tasting Pieces (240g) + ₹299 Bulk Credit',
      boxTheme: 'Try-Before-You-Gift Velvet Sampler',
      price: 299,
      slots: selectedNames,
      giftMessage: 'Includes ₹299 redeemable voucher towards your next festive or wedding hamper order.',
      recipientName: 'Mithai Taster',
      image: TRIAL_PIECES[0].image,
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2400);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50/50 via-cream to-white border-t border-b border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/25 text-saffron text-xs font-semibold uppercase tracking-wider mb-4">
            <Gift className="w-3.5 h-3.5" />
            Try 6 Before You Gift 100
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
            ₹299 Curated Tasting Sampler Box
          </h2>
          <p className="mt-4 text-base md:text-lg text-dark-brown/70 font-sans">
            Hosting a wedding or corporate Diwali gifting drive? Taste our cow ghee purity at home first. Every ₹299 sampler comes with a <strong>₹299 full-credit voucher</strong> toward your main order.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-200/80">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {TRIAL_PIECES.map((piece) => {
              const isSelected = selectedIds.includes(piece.id);
              return (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => togglePiece(piece.id)}
                  className={`text-left p-3 rounded-2xl border transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-saffron bg-saffron/10 ring-2 ring-saffron/20 shadow-sm'
                      : 'border-amber-200/70 bg-cream/30 hover:border-amber-300'
                  }`}
                >
                  <div>
                    <div className="relative h-28 rounded-xl overflow-hidden mb-3 bg-cream">
                      <Image
                        src={piece.image}
                        alt={piece.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, 25vw"
                      />
                      <div
                        className={`absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow ${
                          isSelected ? 'bg-saffron' : 'bg-black/45'
                        }`}
                      >
                        {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                    <h3 className="font-serif font-bold text-xs sm:text-sm text-dark-brown leading-snug">
                      {piece.name}
                    </h3>
                    <p className="text-[11px] text-dark-brown/60 mt-0.5">{piece.note}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-5 border-t border-amber-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="px-3.5 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{selectedIds.length}/6 Selected &bull; Includes ₹299 Future Order Credit</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-[11px] text-dark-brown/55 block">Sampler + Overnight Dispatch</span>
                <span className="text-2xl font-serif font-bold text-dark-brown">₹299</span>
              </div>

              <button
                type="button"
                onClick={handleOrderSampler}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md ${
                  isAdded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    Sampler Added!
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Order 6-Piece Trial (₹299)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
