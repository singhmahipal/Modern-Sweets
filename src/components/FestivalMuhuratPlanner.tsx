'use client';

import React, { useState } from 'react';
import { Calendar, Sparkles, Sun, Check, Plus, ShieldCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface MuhuratDate {
  id: string;
  festival: string;
  tithi: string;
  dateStr: string;
  auspiciousWindow: string;
  traditionalSweet: string;
  dietaryRule: string;
  packPrice: number;
  image: string;
}

const PANCHANG_DATES: MuhuratDate[] = [
  {
    id: 'muh-1',
    festival: 'Mokshada Ekadashi & Gita Jayanti',
    tithi: 'Margashirsha Shukla Ekadashi',
    dateStr: 'December 20, 2026',
    auspiciousWindow: 'Brahma Muhurat: 5:35 AM – 7:15 AM',
    traditionalSweet: 'Braj Makhan Mishri & Roasted Badam Barfi',
    dietaryRule: '100% Vrat-Safe (No Grain / Flour / Salt)',
    packPrice: 690,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'muh-2',
    festival: 'Makar Sankranti & Uttarayan',
    tithi: 'Sun Transit into Makara Rashi',
    dateStr: 'January 14, 2027',
    auspiciousWindow: 'Punya Kaal: 7:15 AM – 12:30 PM',
    traditionalSweet: 'Warm Til-Gur Gajak & Dry Fruit Rewari Box',
    dietaryRule: 'Organic Sugarcane Jaggery & White Sesame',
    packPrice: 540,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'muh-3',
    festival: 'Vasant Panchami (Saraswati Puja)',
    tithi: 'Magha Shukla Panchami',
    dateStr: 'February 11, 2027',
    auspiciousWindow: 'Puja Muhurat: 7:05 AM – 12:35 PM',
    traditionalSweet: 'Kashmiri Kesar Rasmalai & Basanti Boondi Ladoo',
    dietaryRule: 'Natural Saffron Golden Offering',
    packPrice: 640,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'muh-4',
    festival: 'Maha Shivaratri',
    tithi: 'Phalguna Krishna Chaturdashi',
    dateStr: 'March 6, 2027',
    auspiciousWindow: 'Nishita Kaal: 12:08 AM – 12:56 AM',
    traditionalSweet: 'Kaju Thandai Barfi & Panchamrit Peda Box',
    dietaryRule: 'Vedic A2 Milk & Rose Petal Thandai Masala',
    packPrice: 720,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=600',
  },
];

export default function FestivalMuhuratPlanner() {
  const { addCustomHamperToCart } = useCart();
  const [selectedId, setSelectedId] = useState<string>(PANCHANG_DATES[0].id);
  const [bookedIds, setBookedIds] = useState<string[]>([]);

  const activeMuhurat = PANCHANG_DATES.find((m) => m.id === selectedId) || PANCHANG_DATES[0];

  const handleReserveMuhurat = (muhurat: MuhuratDate) => {
    addCustomHamperToCart({
      name: `Muhurat Bhog Box: ${muhurat.festival}`,
      boxSize: `${muhurat.traditionalSweet} • Scheduled for ${muhurat.dateStr}`,
      boxTheme: muhurat.tithi,
      price: muhurat.packPrice,
      slots: [muhurat.traditionalSweet, muhurat.auspiciousWindow, muhurat.dietaryRule],
      giftMessage: `Scheduled for ${muhurat.festival} (${muhurat.dateStr}).`,
      recipientName: 'Sacred Panchang Reservation',
      image: muhurat.image,
    });

    setBookedIds((prev) => [...prev, muhurat.id]);
    setTimeout(() => {
      setBookedIds((prev) => prev.filter((id) => id !== muhurat.id));
    }, 2400);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50/40 via-cream to-white border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/25 text-saffron text-xs font-semibold uppercase tracking-wider mb-4">
            <Calendar className="w-3.5 h-3.5" />
            Vedic Panchang &amp; Auspicious Timings
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
            Auspicious Muhurat Gifting Planner
          </h2>
          <p className="mt-4 text-base md:text-lg text-dark-brown/70 font-sans">
            Reserve fresh morning batches timed specifically to upcoming Hindu Panchang dates, Vrat rules, and early dawn puja muhurats.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Date Selector List */}
          <div className="lg:col-span-5 space-y-3">
            {PANCHANG_DATES.map((item) => {
              const isSelected = item.id === activeMuhurat.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-dark-brown text-cream border-gold shadow-lg'
                      : 'bg-white text-dark-brown border-amber-200/80 hover:border-saffron/50'
                  }`}
                >
                  <div>
                    <span className={`text-[11px] font-bold uppercase tracking-wider block mb-1 ${isSelected ? 'text-gold' : 'text-saffron'}`}>
                      {item.dateStr}
                    </span>
                    <h3 className="font-serif font-bold text-base">
                      {item.festival}
                    </h3>
                    <span className={`text-xs block mt-0.5 ${isSelected ? 'text-cream/70' : 'text-dark-brown/60'}`}>
                      {item.tithi}
                    </span>
                  </div>
                  <span className={`text-sm font-serif font-bold shrink-0 ${isSelected ? 'text-gold' : 'text-dark-brown'}`}>
                    ₹{item.packPrice}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detail Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-200/80 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-saffron">
                  {activeMuhurat.tithi}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown mt-0.5">
                  {activeMuhurat.festival}
                </h3>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-dark-brown">
                {activeMuhurat.dateStr}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60">
                <span className="text-[11px] font-bold uppercase tracking-wider text-saffron flex items-center gap-1.5 mb-1">
                  <Sun className="w-3.5 h-3.5" />
                  Puja Muhurat Window
                </span>
                <p className="text-xs sm:text-sm font-bold text-dark-brown">
                  {activeMuhurat.auspiciousWindow}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/60">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Purity &amp; Vrat Standard
                </span>
                <p className="text-xs sm:text-sm font-bold text-emerald-950">
                  {activeMuhurat.dietaryRule}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-cream border border-gold/25">
              <span className="text-xs font-bold uppercase tracking-wider text-dark-brown/70 block mb-1">
                Prescribed Sacred Confection
              </span>
              <h4 className="font-serif font-bold text-lg text-dark-brown flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-saffron" />
                {activeMuhurat.traditionalSweet}
              </h4>
              <p className="text-xs text-dark-brown/70 mt-1.5">
                Prepared strictly before sunrise on the auspicious tithi so early-morning delivery reaches your altar in time for Sankalp &amp; Bhog.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-dark-brown/60 block">Scheduled Fresh Batch Price</span>
                <div className="text-3xl font-serif font-bold text-dark-brown">
                  ₹{activeMuhurat.packPrice}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleReserveMuhurat(activeMuhurat)}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md ${
                  bookedIds.includes(activeMuhurat.id)
                    ? 'bg-emerald-600 text-white'
                    : 'bg-saffron hover:bg-saffron-dark text-white'
                }`}
              >
                {bookedIds.includes(activeMuhurat.id) ? (
                  <>
                    <Check className="w-4 h-4" />
                    Reserved in Bag!
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Reserve Muhurat Batch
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
