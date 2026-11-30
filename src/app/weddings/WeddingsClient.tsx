'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Heart,
  Crown,
  Check,
  Calendar,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ShieldCheck,
  Flame,
  ArrowRight,
  Gift,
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

interface TrousseauTier {
  id: string;
  name: string;
  tagline: string;
  boxStyle: string;
  pieces: string;
  pricePerBox: number;
  minOrder: number;
  image: string;
  includes: string[];
}

const TROUSSEAU_TIERS: TrousseauTier[] = [
  {
    id: 'shahi-zamindar',
    name: 'The Shahi Zamindar Velvet Hamper',
    tagline: 'Deep crimson French velvet box with hand-stamped 24K gold foil couple monogram',
    boxStyle: 'Crimson Velvet & Brass Latch Box',
    pieces: '24-Piece Royal Confectionery Selection',
    pricePerBox: 1650,
    minOrder: 25,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=800',
    includes: [
      'Swarna 24K Edible Gold Leaf Kaju Katli (6 pcs)',
      'Royal Saffron Pistachio Diamond Barfi (6 pcs)',
      'Afghani Anjeer & Roasted Pine Nut Medallions (6 pcs)',
      'Desi Bilona Cow Ghee Motichoor Ladoo (6 pcs)',
      'Ivory deckle-edge wedding blessing invitation insert card',
    ],
  },
  {
    id: 'rajputana-zari',
    name: 'The Mewari Zari Keepsake Chest',
    tagline: 'Lacquered brass-inlay wooden chest designed to be retained as a jewelry keepsake',
    boxStyle: 'Carved Sheesham Wood & Zari Ribbon',
    pieces: '36-Piece Imperial Grand Platter',
    pricePerBox: 2450,
    minOrder: 15,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800',
    includes: [
      'Artisanal Kesar Ghewar Cake Centerpiece (1 pc)',
      'Single-Estate Iranian Pistachio Peda (10 pcs)',
      'Vedic Bilona Ghee Besan Ladoo with Gold Dust (10 pcs)',
      'Hand-cut Walnut & Khoya Shahi Halwa Cubes (10 pcs)',
      'Silver-plated Shagun coin & miniature ganga jal flask',
    ],
  },
  {
    id: 'emerald-nawabi',
    name: 'The Nawabi Emerald Garden Box',
    tagline: 'Forest-emerald silk-linen box adorned with golden peacocks and pearl tassels',
    boxStyle: 'Emerald Silk & Pearl Ribbon Tassel',
    pieces: '16-Piece Minimalist Gourmet Selection',
    pricePerBox: 1150,
    minOrder: 50,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800',
    includes: [
      'Rose Petal & Gulkand Cashew Barfi (4 pcs)',
      'Mathura Browned Khoya Peda (4 pcs)',
      'Dry-Fruit Roasted Almond Kaju Roll (4 pcs)',
      'Silver Vark Boondi Laddoo (4 pcs)',
      'Custom wax-sealed wedding crest greeting sleeve',
    ],
  },
];

const LIVE_COUNTERS = [
  {
    title: 'Live Malai Rabdi & Angoori Jamun Kadhai',
    desc: 'Simmering hot gulab jamun plunged into iced cardamom-scented whole milk rabdi right before your wedding guests.',
    icon: Flame,
  },
  {
    title: 'Centrifugal Boondi & Kesar Jalebi Station',
    desc: 'Veteran halwais frying paper-crisp golden spirals in pure cow ghee and drizzling saffron syrup.',
    icon: Sparkles,
  },
  {
    title: 'Seasonal Live Ghewar Atelier',
    desc: 'Artisanal honeycomb ghewar garnishing bar with fresh pistachio shavings, mawa cream, and silver leaf.',
    icon: Crown,
  },
  {
    title: 'Royal Kulhad Masala Chai & Savory Bar',
    desc: 'Clay-cup Assam high chai served with piping hot mini samosas, kachoris, and artisanal Ratlami sev.',
    icon: Gift,
  },
];

function WeddingsContent() {
  const { addCustomHamperToCart } = useCart();
  const [selectedTier, setSelectedTier] = useState<TrousseauTier>(TROUSSEAU_TIERS[0]);
  const [boxCount, setBoxCount] = useState(50);
  const [coupleNames, setCoupleNames] = useState('Aakash & Meera');
  const [weddingDate, setWeddingDate] = useState('');
  const [weddingCity, setWeddingCity] = useState('Udaipur (Destination Wedding)');
  const [contactPhone, setContactPhone] = useState('');
  const [includeLiveBar, setIncludeLiveBar] = useState(true);
  const [isReserved, setIsReserved] = useState(false);

  // Bulk tier pricing calculation
  const baseBoxPrice = selectedTier.pricePerBox;
  const bulkDiscountPercent = boxCount >= 100 ? 15 : boxCount >= 50 ? 10 : 0;
  const effectivePricePerBox = Math.round(baseBoxPrice * (1 - bulkDiscountPercent / 100));
  const subtotalBoxes = effectivePricePerBox * boxCount;
  const liveBarFee = includeLiveBar ? 35000 : 0;
  const grandTotal = subtotalBoxes + liveBarFee;

  const handleBookWeddingTrousseau = (e: React.FormEvent) => {
    e.preventDefault();
    if (!weddingDate || !contactPhone || !coupleNames) {
      alert('Please fill out couple names, wedding date, and contact telephone.');
      return;
    }

    addCustomHamperToCart({
      name: `Wedding Trousseau: ${selectedTier.name} (${boxCount} Boxes)`,
      boxSize: `${selectedTier.pieces} • ${boxCount} Custom Boxes`,
      boxTheme: `${coupleNames} Wedding (${weddingCity})`,
      price: grandTotal,
      slots: [
        `Couple: ${coupleNames}`,
        `Date: ${weddingDate} (${weddingCity})`,
        `Includes: ${selectedTier.boxStyle}`,
        includeLiveBar ? 'Includes Live Halwai Dessert Bar' : 'Trousseau Hampers Only',
      ],
      giftMessage: `Bespoke wedding hampers for ${coupleNames}. Contact: ${contactPhone}.`,
      recipientName: coupleNames,
      image: selectedTier.image,
    });

    setIsReserved(true);
    setTimeout(() => {
      setIsReserved(false);
    }, 3500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 bg-gradient-to-b from-[#2E1810] via-dark-brown to-[#20100A] text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-6">
              <Crown className="w-4 h-4 text-saffron" />
              Royal Indian Wedding Atelier
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Bespoke Wedding Mithai Hampers & Live Dessert Bars
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-3xl mx-auto font-sans leading-relaxed">
              From gold-foiled invitation keepsake boxes to live simmering kadhai counters at destination palazzos in Udaipur, Jaipur, and Goa. We sweeten the most sacred celebrations of your lifetime.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-gold">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Over 1,200+ Royal Weddings Served
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-saffron" />
                Custom Gold Crest Embossing
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-saffron" />
                Live On-Site Halwai Brigade
              </span>
            </div>
          </div>
        </section>

        {/* Trousseau Collections Showcase */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-2">
              Curated Imperial Trousseaus
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
              Heirloom Wedding Favor Hampers
            </h2>
            <p className="mt-4 text-sm md:text-base text-dark-brown/70 font-sans">
              Designed to match your wedding invitation card aesthetic. Each box is packed hours before dispatch with 100% pure desi ghee delicacies that stay immaculate for up to 25 days.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {TROUSSEAU_TIERS.map((tier) => {
              const isSelected = selectedTier.id === tier.id;
              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTier(tier)}
                  className={`cursor-pointer bg-white rounded-3xl p-6 sm:p-8 border-2 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between ${
                    isSelected
                      ? 'border-saffron ring-4 ring-saffron/15 shadow-xl'
                      : 'border-amber-200/80 hover:border-saffron/40'
                  }`}
                >
                  <div>
                    <div className="relative h-56 rounded-2xl overflow-hidden mb-6 bg-cream shadow-inner">
                      <Image
                        src={tier.image}
                        alt={tier.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute top-3 left-3 bg-dark-brown/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gold">
                        Min. {tier.minOrder} Boxes
                      </div>
                    </div>

                    <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                      {tier.boxStyle}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-dark-brown mb-2">
                      {tier.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-dark-brown/70 mb-5 leading-relaxed">
                      {tier.tagline}
                    </p>

                    {/* Includes List */}
                    <div className="space-y-2 border-t border-amber-100 pt-4 mb-6">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        {tier.pieces}:
                      </h4>
                      {tier.includes.map((inc, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-dark-brown/75">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-amber-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-dark-brown/50 block">Base Price</span>
                      <div className="text-2xl font-serif font-bold text-dark-brown">
                        ₹{tier.pricePerBox}
                        <span className="text-xs font-sans font-normal text-dark-brown/60"> /box</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                        isSelected
                          ? 'bg-saffron text-white shadow-sm'
                          : 'bg-cream text-dark-brown hover:bg-amber-100'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Halwai Dessert Counters Section */}
          <div className="bg-gradient-to-r from-dark-brown via-[#381F15] to-dark-brown text-cream rounded-3xl p-8 sm:p-14 mb-20 border border-gold/30">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-2">
                On-Site Destination Wedding Experience
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-cream">
                Live Halwai Kadhai Counters at Your Venue
              </h3>
              <p className="mt-3 text-sm sm:text-base text-cream/75 leading-relaxed font-sans">
                Our master halwais travel with traditional copper vessels, Vedic bilona cow ghee, and single-origin ingredients to set up interactive live dessert stations at sangeet, mehendi, and reception banquets.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {LIVE_COUNTERS.map((counter, idx) => {
                const IconComponent = counter.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-saffron/20 border border-saffron/40 flex items-center justify-center text-saffron mb-4">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h4 className="font-serif font-bold text-base text-gold mb-2">
                        {counter.title}
                      </h4>
                      <p className="text-xs text-cream/70 leading-relaxed font-sans">
                        {counter.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Wedding Customization & Quotation Studio */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50/50 rounded-3xl p-6 sm:p-12 border border-amber-200/90 shadow-lg">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                  Wedding Hamper & Live Bar Studio
                </span>
                <h3 className="text-3xl font-serif font-bold text-dark-brown">
                  Customize Your Royal Wedding Order
                </h3>
                <p className="text-xs sm:text-sm text-dark-brown/70 mt-1">
                  Selected: <strong className="text-dark-brown">{selectedTier.name}</strong>
                </p>
              </div>

              {isReserved ? (
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-200 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-dark-brown">
                    Wedding Trousseau Reserved in Bag!
                  </h4>
                  <p className="text-sm text-dark-brown/70 max-w-md mx-auto">
                    Your bespoke wedding hamper request for <strong>{coupleNames}</strong> ({boxCount} boxes) has been added to your bag. Our Wedding Concierge will reach out via WhatsApp at <strong>{contactPhone}</strong> for monogram foil proofing.
                  </p>
                  <Link
                    href="/"
                    className="inline-block mt-4 px-6 py-2.5 rounded-full bg-dark-brown hover:bg-saffron text-white text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    View Bag & Complete Reservation
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleBookWeddingTrousseau} className="space-y-6">
                  {/* Couple Names & Destination City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        Bride & Groom Monogram Names *
                      </label>
                      <input
                        type="text"
                        required
                        value={coupleNames}
                        onChange={(e) => setCoupleNames(e.target.value)}
                        placeholder="e.g. Aakash & Meera"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs sm:text-sm bg-white text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        Wedding / Destination City *
                      </label>
                      <input
                        type="text"
                        required
                        value={weddingCity}
                        onChange={(e) => setWeddingCity(e.target.value)}
                        placeholder="e.g. Udaipur, Jaipur, Mumbai, Goa, Bangkok"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs sm:text-sm bg-white text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>
                  </div>

                  {/* Wedding Date & Contact Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        Wedding Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={weddingDate}
                        onChange={(e) => setWeddingDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs sm:text-sm bg-white text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        Family Concierge WhatsApp Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs sm:text-sm bg-white text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>
                  </div>

                  {/* Box Quantity Selector */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-dark-brown/80">
                        Number of Invitation Favors: <strong>{boxCount} Boxes</strong>
                      </label>
                      {bulkDiscountPercent > 0 && (
                        <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300">
                          {bulkDiscountPercent}% Bulk Privilege Discount Applied!
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[25, 50, 100, 200, 500].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setBoxCount(num)}
                          className={`flex-1 min-w-[70px] py-2 rounded-xl text-xs font-bold transition-all ${
                            boxCount === num
                              ? 'bg-dark-brown text-gold shadow-sm'
                              : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-100/50'
                          }`}
                        >
                          {num} Boxes
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Add On: Live Counter Switch */}
                  <div className="p-4 rounded-2xl bg-white border border-amber-200 flex items-center justify-between">
                    <div>
                      <h4 className="font-serif font-bold text-sm text-dark-brown">
                        Include On-Site Master Halwai Live Dessert Station?
                      </h4>
                      <p className="text-xs text-dark-brown/70 mt-0.5">
                        Setup of live Rabdi-Jalebi or Kesar Ghewar station with 2 veteran ustads (+₹35,000 package).
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIncludeLiveBar(!includeLiveBar)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        includeLiveBar
                          ? 'bg-emerald-600 text-white'
                          : 'bg-cream text-dark-brown border border-amber-200'
                      }`}
                    >
                      {includeLiveBar ? 'Included ✓' : 'Add Station'}
                    </button>
                  </div>

                  {/* Total & Submit */}
                  <div className="pt-6 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-serif font-bold text-dark-brown">
                          ₹{grandTotal}
                        </span>
                        {bulkDiscountPercent > 0 && (
                          <span className="text-xs text-emerald-700 font-semibold">
                            (Saved ₹{(baseBoxPrice - effectivePricePerBox) * boxCount})
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-dark-brown/60 block">
                        Estimated package quote for {boxCount} boxes {includeLiveBar ? '+ Live Station' : ''}
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-saffron hover:bg-saffron/90 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
                    >
                      Lock Wedding Order & Request Proofs
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Global Drawers & Modals */}
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <OrderTrackerModal />
      <Toast />
    </div>
  );
}

export default function WeddingsClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <WeddingsContent />
      </WishlistProvider>
    </CartProvider>
  );
}
