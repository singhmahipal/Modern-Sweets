'use client';

import React, { useState } from 'react';
import {
  Building2,
  TrendingUp,
  ShieldCheck,
  Check,
  Send,
  Sparkles,
  Award,
  Truck,
  ChefHat,
  MapPin,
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

interface FranchiseFormat {
  id: string;
  name: string;
  areaSqFt: string;
  investment: string;
  roiTimeline: string;
  bestLocations: string;
  features: string[];
  badge: string;
}

const FORMATS: FranchiseFormat[] = [
  {
    id: 'fmt-kiosk',
    name: 'Express Mithai & Chai Kiosk',
    areaSqFt: '180 – 320 sq. ft.',
    investment: '₹18L – ₹26L',
    roiTimeline: '14 – 18 Months',
    bestLocations: 'International Airports, Luxury Malls & Corporate Tech Parks',
    badge: 'High Footfall Express',
    features: [
      'Zero heavy kitchen exhaust required — daily cold-chain restock from central hearth',
      'Curated gifting boxes, ₹299 samplers, kulhad masala chai & seasonal jars',
      'Brass-finish modular display counters installed in 21 days',
    ],
  },
  {
    id: 'fmt-boutique',
    name: 'High-Street Heritage Boutique',
    areaSqFt: '650 – 1,100 sq. ft.',
    investment: '₹42L – ₹60L',
    roiTimeline: '18 – 24 Months',
    bestLocations: 'Premier High Streets, Affluent Residential Hubs & Tier-1 Cities',
    badge: 'Most Popular Format',
    features: [
      'Dedicated wedding trousseau & custom monogramming counter inside store',
      'Live finishing bar for warm Angoori Gulab Jamun, Jalebi & Rabdi',
      'Full integration with pan-India online delivery & corporate bulk leads',
    ],
  },
  {
    id: 'fmt-haveli',
    name: 'Flagship Haveli Tasting Lounge',
    areaSqFt: '2,200 – 4,000 sq. ft.',
    investment: '₹1.1Cr – ₹1.6Cr',
    roiTimeline: '24 – 30 Months',
    bestLocations: 'Heritage Districts, State Capitals & International Metros (Dubai, London)',
    badge: 'Royal Experience Hub',
    features: [
      'Seated 5-course royal mithai tasting flights & regional savory dining',
      'Glass-walled live copper kadhai kitchen showcasing veteran ustads',
      'Exclusive territory rights for weddings, diplomatic orders & academy workshops',
    ],
  },
];

const SUPPORT_PILLARS = [
  {
    icon: Truck,
    title: 'Central Kadhai Cold-Chain',
    desc: 'Base khoya, Bilona A2 ghee, and pre-cleared saffron spice blends arrive daily to guarantee identical heirloom taste.',
  },
  {
    icon: ChefHat,
    title: 'Ustad Training & Placement',
    desc: 'Two-week intensive certification at our Chandni Chowk academy for your store chefs, managers, and hospitality hosts.',
  },
  {
    icon: Award,
    title: 'Bespoke Architecture & Boxes',
    desc: 'Complete store interiors, Moradabad brassware fixtures, and seasonal wedding packaging supplied at guild pricing.',
  },
  {
    icon: ShieldCheck,
    title: 'FSSAI & ISO 22000 Playbook',
    desc: 'Turnkey food safety SOPs, daily chemical purity test kits, and automated inventory dashboards built in.',
  },
];

function FranchiseContent() {
  const { showToast } = useCart();
  const [selectedFormat, setSelectedFormat] = useState<FranchiseFormat>(FORMATS[1]);
  const [applicantName, setApplicantName] = useState('');
  const [targetCity, setTargetCity] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('Retail / F&B Operator');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !targetCity.trim() || !phone.trim()) return;
    setIsSubmitted(true);
    showToast(`Franchise dossier request logged for ${targetCity}.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#3B2118] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gold/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-6">
              <Building2 className="w-3.5 h-3.5 text-saffron" />
              Expand India&apos;s Purest Confectionery Lineage
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Heritage Franchise &amp; Boutique Partnerships
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Partner with Modern Sweets to open a profitable, heirloom-grade mithai boutique or tasting lounge backed by 40+ years of recipes, central ghee sourcing, and wedding gifting demand.
            </p>
          </div>
        </section>

        {/* Format Cards */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
              Turnkey Partnership Models
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-brown">
              Choose Your Boutique Format
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {FORMATS.map((fmt) => {
              const isSelected = fmt.id === selectedFormat.id;
              return (
                <div
                  key={fmt.id}
                  onClick={() => setSelectedFormat(fmt)}
                  className={`cursor-pointer bg-white rounded-3xl p-6 sm:p-8 border-2 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-xl ${
                    isSelected
                      ? 'border-saffron ring-4 ring-saffron/15 shadow-xl'
                      : 'border-amber-200/80 hover:border-saffron/40'
                  }`}
                >
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-saffron/10 text-saffron border border-saffron/20 mb-4">
                      {fmt.badge}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-dark-brown mb-2">
                      {fmt.name}
                    </h3>
                    <p className="text-xs text-dark-brown/65 flex items-start gap-1.5 mb-5">
                      <MapPin className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
                      <span>{fmt.bestLocations}</span>
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-5">
                      <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60">
                        <span className="text-[10px] font-bold uppercase text-dark-brown/60 block">
                          Space Required
                        </span>
                        <span className="text-xs font-bold text-dark-brown">{fmt.areaSqFt}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/60">
                        <span className="text-[10px] font-bold uppercase text-emerald-700 block">
                          Target ROI
                        </span>
                        <span className="text-xs font-bold text-emerald-900 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {fmt.roiTimeline}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-amber-100 mb-6">
                      {fmt.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-dark-brown/80">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-amber-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-dark-brown/55 block">
                        Indicative Investment
                      </span>
                      <span className="text-2xl font-serif font-bold text-dark-brown">
                        {fmt.investment}
                      </span>
                    </div>

                    <span
                      className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                        isSelected ? 'bg-saffron text-white' : 'bg-cream text-dark-brown'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Support Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {SUPPORT_PILLARS.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white p-6 rounded-2xl border border-amber-200/70 shadow-sm space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-saffron/10 border border-saffron/25 flex items-center justify-center text-saffron">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-base text-dark-brown">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-dark-brown/70 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Inquiry Form */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50/60 rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-lg max-w-3xl mx-auto">
            {isSubmitted ? (
              <div className="bg-white p-8 rounded-2xl border border-emerald-200 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-dark-brown">
                  Partnership Application Received!
                </h3>
                <p className="text-sm text-dark-brown/70 max-w-md mx-auto">
                  Thank you, <strong>{applicantName}</strong>. Our Expansion Desk will send the <strong>{selectedFormat.name}</strong> financial deck for <strong>{targetCity}</strong> to <strong>{phone}</strong> within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setApplicantName('');
                    setTargetCity('');
                    setPhone('');
                  }}
                  className="px-6 py-2.5 rounded-full bg-dark-brown text-gold text-xs font-bold uppercase tracking-wider"
                >
                  Submit Another Territory
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="text-center mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                    Request Financial Deck &amp; Territory Audit
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown">
                    Apply for {selectedFormat.name}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                      Applicant / Group Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="e.g. Rajeshwar Hospitality Group"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                      Proposed City / Neighbourhood *
                    </label>
                    <input
                      type="text"
                      required
                      value={targetCity}
                      onChange={(e) => setTargetCity(e.target.value)}
                      placeholder="e.g. Indiranagar, Bengaluru"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                      Direct Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                      Background Profile
                    </label>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-saffron"
                    >
                      <option value="Retail / F&B Operator">Retail / F&amp;B Operator</option>
                      <option value="Commercial Property Owner">Commercial Property Owner</option>
                      <option value="Multi-Unit Investor">Multi-Unit Investor</option>
                      <option value="First-Time Entrepreneur">First-Time Entrepreneur</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-amber-200">
                  <span className="text-xs text-dark-brown/70 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-saffron" />
                    Selected Investment Band: <strong>{selectedFormat.investment}</strong>
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-dark-brown hover:bg-saffron text-gold hover:text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Request Franchise Dossier
                  </button>
                </div>
              </form>
            )}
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

export default function FranchiseClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <FranchiseContent />
      </WishlistProvider>
    </CartProvider>
  );
}
