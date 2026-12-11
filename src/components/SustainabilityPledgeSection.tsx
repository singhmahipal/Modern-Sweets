'use client';

import React, { useState } from 'react';
import { Recycle, TreePine, Copy, Check, ShieldCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function SustainabilityPledgeSection() {
  const { showToast } = useCart();
  const [tinsReturned, setTinsReturned] = useState<number>(3);
  const [pledged, setPledged] = useState<boolean>(false);

  const plasticAvoidedGrams = tinsReturned * 140;
  const saplingsFunded = Math.max(1, Math.floor(tinsReturned / 2));

  const handleClaimEcoVoucher = () => {
    setPledged(true);
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('ECOSHAGUN50').catch(() => {});
    }
    showToast('Eco-Return Pledge recorded! Code ECOSHAGUN50 copied for ₹50 off.');
  };

  return (
    <section className="py-20 bg-gradient-to-b from-emerald-950 via-[#122D24] to-dark-brown text-cream relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Narrative */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
              <Recycle className="w-3.5 h-3.5 text-emerald-400" />
              Zero Single-Use Plastic Confectionery
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-cream leading-tight">
              The Tin-Return &amp; Shagun Mango Grove Pledge
            </h2>

            <p className="text-sm sm:text-base text-cream/80 leading-relaxed font-sans">
              Every Modern Sweets keepsake box is lined with traditional Sal leaves and food-grade butter paper. Return empty steel festive tins at any flagship boutique or with your next delivery rider to earn instant Shagun credit while funding native mango &amp; neem saplings.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white/5 border border-emerald-400/20">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 block">
                  Sal-Leaf &amp; Glassine Lining
                </span>
                <p className="text-xs text-cream/70 mt-1">
                  100% biodegradable natural liners replace plastic bubble sheets and foam dividers.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-emerald-400/20">
                <span className="text-xs font-bold uppercase tracking-wider text-gold block">
                  24,800+ Tins Circulated
                </span>
                <p className="text-xs text-cream/70 mt-1">
                  Sanitized in steam autoclaves and upcycled into community seed-storage tins.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Impact Calculator */}
          <div className="lg:col-span-6 bg-white/10 backdrop-blur-md border border-emerald-400/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 block">
                  Calculate Your Family Impact
                </span>
                <h3 className="text-xl font-serif font-bold text-cream mt-0.5">
                  Empty Tins to Exchange ({tinsReturned})
                </h3>
              </div>
              <TreePine className="w-7 h-7 text-emerald-400" />
            </div>

            <div className="flex gap-2">
              {[1, 2, 3, 5, 8].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setTinsReturned(count)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    tinsReturned === count
                      ? 'bg-emerald-500 text-dark-brown shadow-md'
                      : 'bg-white/10 text-cream hover:bg-white/20'
                  }`}
                >
                  {count} {count === 1 ? 'Tin' : 'Tins'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-black/25 border border-white/10 text-center">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-emerald-300 block">
                  {plasticAvoidedGrams}g
                </span>
                <span className="text-[11px] text-cream/70">Packaging Waste Diverted</span>
              </div>
              <div className="p-4 rounded-2xl bg-black/25 border border-white/10 text-center">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-gold block">
                  {saplingsFunded} {saplingsFunded === 1 ? 'Tree' : 'Trees'}
                </span>
                <span className="text-[11px] text-cream/70">Varanasi Grove Saplings</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClaimEcoVoucher}
              className={`w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg ${
                pledged
                  ? 'bg-emerald-500 text-dark-brown'
                  : 'bg-gold hover:bg-saffron text-dark-brown hover:text-white'
              }`}
            >
              {pledged ? (
                <>
                  <Check className="w-4 h-4" />
                  Eco Voucher Copied: ECOSHAGUN50
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Pledge Tin Return &amp; Unlock ₹50 Off (ECOSHAGUN50)
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-emerald-200/80">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Valid immediately inside Checkout on orders ₹500+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
