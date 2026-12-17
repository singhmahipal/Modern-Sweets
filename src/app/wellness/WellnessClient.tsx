'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Leaf,
  ShieldCheck,
  Check,
  Plus,
  Sparkles,
  HeartPulse,
  Flame,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';
import CheckoutModal from '@/components/CheckoutModal';
import OrderTrackerModal from '@/components/OrderTrackerModal';
import Toast from '@/components/Toast';
import { CartProvider, useCart } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';

interface WellnessSweet {
  id: string;
  name: string;
  doshaFocus: 'Diabetic-Friendly Low GI' | 'Maternal & Joint Vitality' | 'Clean Protein & Seeds' | 'Vrat & Spiritual Fasting';
  sweetener: string;
  giScore: string;
  proteinPerPiece: string;
  price500g: number;
  image: string;
  description: string;
  botanicals: string;
}

const WELLNESS_CATALOG: WellnessSweet[] = [
  {
    id: 'wel-1',
    name: 'Sugar-Free Afghani Anjeer & Pista Barfi',
    doshaFocus: 'Diabetic-Friendly Low GI',
    sweetener: '0% Sugar — Sun-Dried Figs Only',
    giScore: 'Low GI (~34)',
    proteinPerPiece: '3.2g Plant Protein',
    price500g: 620,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=700',
    description: 'Slow-cooked fig paste folded with dry-roasted Goan cashews, Iranian pistachios, and crushed green cardamom without a single crystal of cane sugar.',
    botanicals: 'Herat Figs, Roasted Pistachio, Cardamom, A2 Ghee Glaze',
  },
  {
    id: 'wel-2',
    name: 'Medjool Khajur & Walnut Energy Roll',
    doshaFocus: 'Diabetic-Friendly Low GI',
    sweetener: '100% Pure Medjool Date Nectar',
    giScore: 'Low GI (~38)',
    proteinPerPiece: '3.6g Omega-Rich Protein',
    price500g: 640,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=700',
    description: 'Soft pitted Medjool dates bound with Kashmiri walnut halves, roasted almond slivers, toasted white poppy seeds (khus-khus), and nutmeg.',
    botanicals: 'Jordanian Medjool Dates, Kashmir Akhrot, Poppy Seeds',
  },
  {
    id: 'wel-3',
    name: 'Ragi, Pumpkin Seed & Ashwagandha Bites',
    doshaFocus: 'Clean Protein & Seeds',
    sweetener: 'Organic Palm Coconut Sugar',
    giScore: 'Low GI (~35)',
    proteinPerPiece: '4.4g High Protein',
    price500g: 560,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
    description: 'Calcium-dense sprouted finger millet roasted in cow ghee with pumpkin seeds, flaxseed, sesame, and mild Nagori Ashwagandha root extract.',
    botanicals: 'Sprouted Ragi, Pumpkin & Flax Seeds, Ashwagandha Root',
  },
  {
    id: 'wel-4',
    name: 'Postpartum Ajwain, Dry Ginger & Gond Ladoo',
    doshaFocus: 'Maternal & Joint Vitality',
    sweetener: 'Aged Desi Kakvi Jaggery',
    giScore: 'Moderate Whole Jaggery',
    proteinPerPiece: '2.9g Iron-Rich Botanical',
    price500g: 610,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=700',
    description: 'Traditional Ayurvedic sutika formulation packed with puffed acacia gond, roasted carom seeds (ajwain), dried ginger powder, and lotus seeds.',
    botanicals: 'Acacia Gond, Carom Seeds, Dry Ginger, Makhana, A2 Ghee',
  },
  {
    id: 'wel-5',
    name: 'Ekadashi Rajgira (Amaranth) & Makhana Barfi',
    doshaFocus: 'Vrat & Spiritual Fasting',
    sweetener: 'Pure Vedic Crystal Mishri',
    giScore: 'Unbleached Rock Mishri',
    proteinPerPiece: '3.1g Complete Grain-Free',
    price500g: 520,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=700',
    description: 'Popped wild Himalayan amaranth and Mithila foxnuts compressed in fragrant cardamom-saffron mishri syrup for fasts and spiritual retreats.',
    botanicals: 'Popped Amaranth, Makhana, Mongra Saffron, Cow Milk Khoya',
  },
  {
    id: 'wel-6',
    name: 'Kesar Badam Sugar-Free Kalakand Squares',
    doshaFocus: 'Diabetic-Friendly Low GI',
    sweetener: 'Zero-Calorie Stevia + Fig Infusion',
    giScore: 'Ultra Low GI (< 20)',
    proteinPerPiece: '4.1g Milk Chhena Protein',
    price500g: 590,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
    description: 'Moist granular whole-milk paneer cake gently sweetened with herbal stevia leaf extract and crowned with Pampore saffron and blanched almonds.',
    botanicals: 'Fresh A2 Milk Chhena, Stevia Leaf, Mamra Almonds, Saffron',
  },
];

function WellnessContent() {
  const { addCustomHamperToCart } = useCart();
  const [activeDosha, setActiveDosha] = useState<string>('All');
  const [addedId, setAddedId] = useState<string | null>(null);

  const tabs = [
    'All',
    'Diabetic-Friendly Low GI',
    'Clean Protein & Seeds',
    'Maternal & Joint Vitality',
    'Vrat & Spiritual Fasting',
  ];

  const filteredItems =
    activeDosha === 'All'
      ? WELLNESS_CATALOG
      : WELLNESS_CATALOG.filter((item) => item.doshaFocus === activeDosha);

  const handleAddWellness = (item: WellnessSweet) => {
    addCustomHamperToCart({
      name: `${item.name} [Wellness Apothecary]`,
      boxSize: `500g Box • ${item.giScore} • ${item.sweetener}`,
      boxTheme: item.doshaFocus,
      price: item.price500g,
      slots: [item.botanicals, item.proteinPerPiece, item.sweetener],
      giftMessage: item.description,
      recipientName: 'Clean Wellness Connoisseur',
      image: item.image,
    });
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 2100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-emerald-950 via-[#193328] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              0% Refined White Sugar &bull; Ayurvedic Botanicals
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Sattvic, Low-GI &amp; Sugar-Free Wellness Mithai
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Every elder, fitness enthusiast, and expecting mother deserves festive sweetness without refined sugar spikes. Sweetened naturally with Herat figs, Medjool dates, sprouts, and crystal mishri.
            </p>
          </div>
        </section>

        {/* Main Apothecary Grid */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveDosha(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeDosha === tab
                    ? 'bg-emerald-800 text-white shadow-md'
                    : 'bg-white text-dark-brown border border-amber-200 hover:bg-emerald-50'
                }`}
              >
                {tab === 'All' ? 'All Clean Formulations' : tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => {
              const isAdded = addedId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-amber-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                        <HeartPulse className="w-3 h-3" />
                        {item.giScore}
                      </span>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-saffron border border-saffron/20">
                        {item.proteinPerPiece}
                      </span>
                    </div>

                    <div className="relative h-52 rounded-2xl overflow-hidden mb-5 bg-cream">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold text-emerald-300 flex items-center gap-1.5">
                        <ShieldCheck className="w-3 h-3" />
                        {item.sweetener}
                      </div>
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block mb-1">
                      {item.doshaFocus}
                    </span>
                    <h2 className="text-xl font-serif font-bold text-dark-brown mb-2">
                      {item.name}
                    </h2>
                    <p className="text-xs text-dark-brown/75 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-start gap-2 mb-5">
                      <Sparkles className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
                      <span className="text-[11px] text-dark-brown/80">{item.botanicals}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-amber-100 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-dark-brown/60 block">500g Wellness Tin</span>
                      <div className="text-2xl font-serif font-bold text-dark-brown">
                        ₹{item.price500g}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddWellness(item)}
                      className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-dark-brown hover:bg-emerald-800 text-gold hover:text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added!
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Add to Bag
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 p-6 rounded-3xl bg-gradient-to-r from-emerald-50 to-amber-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Flame className="w-6 h-6 text-emerald-700 shrink-0" />
              <p className="text-xs sm:text-sm text-dark-brown/85">
                <strong>Dedicated Zero-Sugar Copper Hearth:</strong> Sugar-free date &amp; fig sweets are prepared on isolated slabs to guarantee zero cross-contamination with refined syrup.
              </p>
            </div>
            <span className="shrink-0 px-4 py-1.5 rounded-full bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider">
              Low-GI Verified
            </span>
          </div>
        </section>
      </main>

      <Footer />

      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <OrderTrackerModal />
      <Toast />
    </div>
  );
}

export default function WellnessClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <WellnessContent />
      </WishlistProvider>
    </CartProvider>
  );
}
