'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Globe,
  Plane,
  ShieldCheck,
  Package,
  Clock,
  Check,
  Sparkles,
  ArrowRight,
  ThermometerSnowflake,
  FileCheck,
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

interface CountryZone {
  id: string;
  country: string;
  hubCities: string;
  transitDays: string;
  courier: string;
  baseRatePerKg: number;
  customsNote: string;
}

const COUNTRY_ZONES: CountryZone[] = [
  {
    id: 'uae',
    country: 'United Arab Emirates & GCC',
    hubCities: 'Dubai, Abu Dhabi, Sharjah, Doha, Riyadh',
    transitDays: '2–3 Business Days',
    courier: 'DHL Express Priority',
    baseRatePerKg: 1150,
    customsNote: 'Pre-cleared UAE ESMA food import manifest included',
  },
  {
    id: 'uk',
    country: 'United Kingdom & Europe',
    hubCities: 'London, Birmingham, Manchester, Paris, Berlin',
    transitDays: '3–4 Business Days',
    courier: 'DHL Express Medical/Food Grade',
    baseRatePerKg: 1450,
    customsNote: 'UK Border Force shelf-stable dairy clearance tags attached',
  },
  {
    id: 'usa',
    country: 'United States of America',
    hubCities: 'New York, New Jersey, Bay Area, Chicago, Dallas',
    transitDays: '3–5 Business Days',
    courier: 'FedEx International Priority',
    baseRatePerKg: 1650,
    customsNote: 'US FDA Prior Notice (PN) filing handled automatically by our desk',
  },
  {
    id: 'canada',
    country: 'Canada',
    hubCities: 'Toronto, Brampton, Vancouver, Calgary',
    transitDays: '4–5 Business Days',
    courier: 'FedEx International Priority',
    baseRatePerKg: 1690,
    customsNote: 'CFIA compliant vacuum-sealed metallic barrier packaging',
  },
  {
    id: 'singapore',
    country: 'Singapore & Malaysia',
    hubCities: 'Singapore, Kuala Lumpur, Penang',
    transitDays: '2–3 Business Days',
    courier: 'DHL Express Air',
    baseRatePerKg: 1100,
    customsNote: 'SFA personal consumption food permit exempt up to 5kg',
  },
  {
    id: 'australia',
    country: 'Australia & New Zealand',
    hubCities: 'Sydney, Melbourne, Brisbane, Auckland',
    transitDays: '4–6 Business Days',
    courier: 'DHL Express Bio-Cleared',
    baseRatePerKg: 1850,
    customsNote: 'Australian Biosecurity thermally processed & sealed declaration included',
  },
];

interface PardesHamper {
  id: string;
  name: string;
  weightLabel: string;
  shelfLife: string;
  priceInr: number;
  image: string;
  description: string;
  contents: string[];
  badge: string;
}

const PARDES_HAMPERS: PardesHamper[] = [
  {
    id: 'nri-1',
    name: 'The Pardes Homecoming Vacuum Trunk',
    weightLabel: '1.5 kg Air-Tight Master Tin',
    shelfLife: '30 Days Ambient Freshness',
    priceInr: 2490,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=700',
    description: 'Specifically curated dry-fruit and pure ghee delicacies tested to endure 40,000-ft cargo pressure and customs transit without losing tenderness.',
    contents: [
      '24K Silver Vark Kaju Katli (500g Vacuum Tin)',
      'Roasted Besan & Magaj Desi Ghee Ladoo (500g)',
      'Sugar-Free Afghani Anjeer Roll (250g)',
      'Artisanal Ratlami Laung Sev Crunch Pouch (250g)',
    ],
    badge: 'Most Shipped to USA & UK',
  },
  {
    id: 'nri-2',
    name: 'Global Shagun Festive Family Vault',
    weightLabel: '2.5 kg Grand Heritage Trunk',
    shelfLife: '28 Days Ambient Freshness',
    priceInr: 3890,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
    description: 'Generous celebration chest ideal for Diwali, Rakhi, or housewarming gifts across continents, sealed with oxygen-absorbent food sachets.',
    contents: [
      'Swarna Kesar Kaju Pista Roll (500g)',
      'Desi Cow Ghee Motichoor & Atta Gond Ladoo (750g)',
      'Badam Pinni & Kashmiri Walnut Halwa Tin (500g)',
      'Bikaneri Bhujia & Kaju Masala Dalmoth (750g)',
    ],
    badge: 'Best Value Per Kg',
  },
  {
    id: 'nri-3',
    name: 'NRI Elder Wellness & Sattvic Crate',
    weightLabel: '1.2 kg Sugar-Free Nitrogen Tin',
    shelfLife: '35 Days Ambient Freshness',
    priceInr: 2150,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=700',
    description: 'Zero refined-sugar dry fruit & roasted grain bites sweetened naturally with dates and wild figs for parents and elders living abroad.',
    contents: [
      'Date-Sweetened Kaju Anjeer Barfi (400g)',
      'Roasted Makhana & Almond Dry Fruit Bites (400g)',
      'Pure A2 Ghee Moong Dal Roasted Burfi (400g)',
    ],
    badge: '100% Refined Sugar-Free',
  },
];

function GlobalShippingContent() {
  const { addCustomHamperToCart } = useCart();
  const [selectedZone, setSelectedZone] = useState<CountryZone>(COUNTRY_ZONES[2]); // Default USA
  const [weightKg, setWeightKg] = useState<number>(2);
  const [recipientCity, setRecipientCity] = useState<string>('');
  const [addedId, setAddedId] = useState<string | null>(null);

  const estimatedFreight = Math.round(
    selectedZone.baseRatePerKg * weightKg * (weightKg >= 5 ? 0.85 : weightKg >= 3 ? 0.92 : 1)
  );

  const handleAddHamper = (hamper: PardesHamper) => {
    addCustomHamperToCart({
      name: `${hamper.name} [Global Air-Express: ${selectedZone.country}]`,
      boxSize: `${hamper.weightLabel} • Transit: ${selectedZone.transitDays}`,
      boxTheme: `Nitrogen-Flushed Vacuum Tin (${selectedZone.courier})`,
      price: hamper.priceInr + estimatedFreight,
      slots: hamper.contents,
      giftMessage: `International express to ${recipientCity || selectedZone.hubCities.split(',')[0]}, ${selectedZone.country}. ${selectedZone.customsNote}.`,
      recipientName: `NRI Recipient (${selectedZone.country})`,
      image: hamper.image,
    });

    setAddedId(hamper.id);
    setTimeout(() => setAddedId(null), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#2B1B17] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-saffron/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-saffron/20 border border-saffron/40 text-saffron text-xs font-semibold uppercase tracking-wider mb-6">
              <Plane className="w-3.5 h-3.5 text-gold" />
              3–5 Day Doorstep Worldwide Air Express
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Send Home&apos;s Warmth Across Every Ocean
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Nitrogen-flushed triple-layer metallic vacuum tins keep our freshly churned cow ghee mithai immaculate from our Varanasi & Delhi hearths to doorsteps in the USA, UK, Canada, UAE, Singapore & Australia.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-gold">
              <span className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                Pre-Cleared FDA & Customs Paperwork
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <ThermometerSnowflake className="w-4 h-4 text-saffron" />
                Multi-Layer Thermal Barrier Tins
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Zero Artificial Preservatives
              </span>
            </div>
          </div>
        </section>

        {/* Interactive International Freight & Customs Estimator */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-200/80 mb-16">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-amber-100 pb-6 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                  Live Tariff & Customs Desk
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown">
                  International Air-Express Calculator
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                <Globe className="w-4 h-4 text-emerald-600" />
                Shipping to 38+ Countries Directly from India
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Country Selector */}
              <div className="lg:col-span-7 space-y-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80">
                  1. Choose Destination Country Zone
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COUNTRY_ZONES.map((zone) => {
                    const isSelected = selectedZone.id === zone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setSelectedZone(zone)}
                        className={`text-left p-4 rounded-2xl border transition-all ${
                          isSelected
                            ? 'border-saffron bg-saffron/10 ring-2 ring-saffron/20'
                            : 'border-amber-200/70 bg-cream/40 hover:border-saffron/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-serif font-bold text-sm text-dark-brown">{zone.country}</h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-saffron border border-saffron/30">
                            {zone.transitDays}
                          </span>
                        </div>
                        <p className="text-[11px] text-dark-brown/65 line-clamp-1">{zone.hubCities}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Weight & Quote Panel */}
              <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-orange-50/60 rounded-2xl p-6 border border-amber-200 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                      2. Parcel Weight Tier ({weightKg} kg)
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 5].map((kg) => (
                        <button
                          key={kg}
                          type="button"
                          onClick={() => setWeightKg(kg)}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                            weightKg === kg
                              ? 'bg-dark-brown text-gold shadow-sm'
                              : 'bg-white text-dark-brown border border-amber-200'
                          }`}
                        >
                          {kg} kg
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                      3. Destination City / Zip (Optional)
                    </label>
                    <input
                      type="text"
                      value={recipientCity}
                      onChange={(e) => setRecipientCity(e.target.value)}
                      placeholder={`e.g. ${selectedZone.hubCities.split(',')[0]}`}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs bg-white text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-amber-200 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-dark-brown/70">Assigned Carrier:</span>
                    <span className="font-bold text-dark-brown">{selectedZone.courier}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-dark-brown/70">Estimated Doorstep Transit:</span>
                    <span className="font-bold text-emerald-700">{selectedZone.transitDays}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/80 border border-amber-200/70 text-[11px] text-dark-brown/80 flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{selectedZone.customsNote}</span>
                  </div>
                  <div className="pt-2 flex items-baseline justify-between">
                    <span className="text-xs font-semibold text-dark-brown/70">Estimated Air Freight:</span>
                    <span className="text-3xl font-serif font-bold text-dark-brown">
                      ₹{estimatedFreight}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Curated Pardes Vacuum-Tin Hampers */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-2">
              Air-Travel Engineered Delicacies
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-brown">
              Pardes Homecoming Vacuum Tins
            </h2>
            <p className="mt-3 text-sm text-dark-brown/70">
              All prices below dynamically bundle our {selectedZone.country} {weightKg}kg express air freight (₹{estimatedFreight}) so checkout has zero surprise tariffs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PARDES_HAMPERS.map((hamper) => {
              const totalWithShipping = hamper.priceInr + estimatedFreight;
              const isAdded = addedId === hamper.id;
              return (
                <div
                  key={hamper.id}
                  className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-amber-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-saffron/10 text-saffron border border-saffron/20">
                        {hamper.badge}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {hamper.shelfLife}
                      </span>
                    </div>

                    <div className="relative h-52 rounded-2xl overflow-hidden mb-5 bg-cream">
                      <Image
                        src={hamper.image}
                        alt={hamper.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute bottom-3 left-3 bg-black/65 backdrop-blur-md px-3 py-1 rounded-lg text-[11px] font-bold text-gold flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5" />
                        {hamper.weightLabel}
                      </div>
                    </div>

                    <h3 className="text-xl font-serif font-bold text-dark-brown mb-2">
                      {hamper.name}
                    </h3>
                    <p className="text-xs text-dark-brown/75 leading-relaxed mb-4">
                      {hamper.description}
                    </p>

                    <ul className="space-y-1.5 pt-3 border-t border-amber-100 mb-6">
                      {hamper.contents.map((item, idx) => (
                        <li key={idx} className="text-xs text-dark-brown/80 flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-amber-100 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-dark-brown/60 block">
                        Box ₹{hamper.priceInr} + Air Freight ₹{estimatedFreight}
                      </span>
                      <div className="text-2xl font-serif font-bold text-dark-brown">
                        ₹{totalWithShipping}
                      </div>
                    </div>

                    <button
                      onClick={() => handleAddHamper(hamper)}
                      disabled={isAdded}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added!
                        </>
                      ) : (
                        <>
                          Ship to {selectedZone.id.toUpperCase()}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />

      {/* Global Overlays */}
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <OrderTrackerModal />
      <Toast />
    </div>
  );
}

export default function GlobalShippingClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <GlobalShippingContent />
      </WishlistProvider>
    </CartProvider>
  );
}
