'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Crown,
  Sparkles,
  ShieldCheck,
  Check,
  Plus,
  Award,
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

interface ServewarePiece {
  id: string;
  name: string;
  category: 'Kansa & Brass Thalis' | 'Shagun Boxes' | 'Puja Serveware';
  artisanCluster: string;
  material: string;
  dimensions: string;
  price: number;
  image: string;
  description: string;
  careNote: string;
}

const SERVEWARE_PIECES: ServewarePiece[] = [
  {
    id: 'tw-1',
    name: 'Moradabad Scalloped Brass Mithai Thali Set',
    category: 'Kansa & Brass Thalis',
    artisanCluster: 'Moradabad Metal Guild, UP',
    material: 'Heavy-Gauge Food-Safe Virgin Brass',
    dimensions: '12-inch Thali + 2 Hammered Katoris',
    price: 2250,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=700',
    description: 'Hand-beaten 12-inch ceremonial platter etched with lotus borders and paired with twin scalloped sweet bowls for Diwali hosting.',
    careNote: 'Wipe dry with soft muslin; polish monthly with lemon & tamarind paste.',
  },
  {
    id: 'tw-2',
    name: 'Jaipur Pure Kansa (Bronze) Rabdi Katori Set',
    category: 'Kansa & Brass Thalis',
    artisanCluster: 'Thathera Lineage Craft, Rajasthan',
    material: '78% Copper + 22% Pure Tin (Ayurvedic Kansa)',
    dimensions: 'Set of 4 Hand-Hammered Bowls + Spoons',
    price: 2890,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=700',
    description: 'Traditional Ayurvedic bell-metal dessert bowls crafted for serving chilled Malai Rabdi, Kesar Rasmalai, and warm Gulab Jamun.',
    careNote: 'Never clean with abrasive steel wool; gentle dish soap and immediate towel dry.',
  },
  {
    id: 'tw-3',
    name: 'Saharanpur Carved Sheesham 2-Tier Shagun Chest',
    category: 'Shagun Boxes',
    artisanCluster: 'Saharanpur Woodcarvers, UP',
    material: 'Seasoned Sheesham Rosewood & Velvet Lining',
    dimensions: '11 × 8 × 4.5 inches (Brass Lock)',
    price: 1950,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
    description: 'Two-tier heirloom gifting chest lined in deep crimson velvet with removable mithai dividers so recipients reuse it for jewelry.',
    careNote: 'Condition wood annually with pure beeswax or sweet almond oil.',
  },
  {
    id: 'tw-4',
    name: 'Varanasi Akhand Brass Diya & Incense Altar Duo',
    category: 'Puja Serveware',
    artisanCluster: 'Kashi Peetal Carvers, Varanasi',
    material: 'Solid Sand-Cast Temple Brass',
    dimensions: '6-inch Lotus Diya + Matchbox Sleeve',
    price: 1180,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=700',
    description: 'Classic lotus-petalled temple oil lamp crafted for Griha Pravesh and Diwali Lakshmi Puja altars alongside Chappan Bhog platters.',
    careNote: 'Pure brass acquires a warm antique patina over seasons of use.',
  },
  {
    id: 'tw-5',
    name: 'Royal Silver-Plated Pedestal Dry Fruit Tray',
    category: 'Shagun Boxes',
    artisanCluster: 'Old Delhi Silversmith Studio',
    material: '999 Electro-Silver Over Heavy Brass Core',
    dimensions: '10-inch Octagonal Pedestal Platter',
    price: 3450,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=700',
    description: 'Elevated ceremonial tray ideal for presenting Kaju Katli diamonds, wedding shagun envelopes, and saffron dry fruits.',
    careNote: 'Store inside anti-tarnish velvet pouch included with every order.',
  },
  {
    id: 'tw-6',
    name: 'Panchdhatu Temple Bhog Kalash & Spoon',
    category: 'Puja Serveware',
    artisanCluster: 'Swamimalai Artisans, Tamil Nadu',
    material: 'Sacred Five-Metal Panchdhatu Alloy',
    dimensions: '400ml Sanctified Offering Vessel',
    price: 1640,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=700',
    description: 'Traditional lost-wax cast vessel and achamani spoon designed specifically for offering milk sweets and panchamrit prasad.',
    careNote: 'Rinse with lukewarm water and wipe spotless with soft cotton.',
  },
];

function TablewareContent() {
  const { addCustomHamperToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories = ['All', 'Kansa & Brass Thalis', 'Shagun Boxes', 'Puja Serveware'];
  const filteredPieces =
    activeCategory === 'All'
      ? SERVEWARE_PIECES
      : SERVEWARE_PIECES.filter((p) => p.category === activeCategory);

  const handleAddServeware = (piece: ServewarePiece) => {
    addCustomHamperToCart({
      name: `${piece.name} [Heirloom Serveware]`,
      boxSize: `${piece.dimensions} • ${piece.material}`,
      boxTheme: piece.artisanCluster,
      price: piece.price,
      slots: [piece.material, piece.artisanCluster, piece.careNote],
      giftMessage: `Handcrafted ${piece.category} from ${piece.artisanCluster}.`,
      recipientName: 'Heirloom Tableware Collector',
      image: piece.image,
    });
    setAddedId(piece.id);
    setTimeout(() => setAddedId(null), 2200);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#3D261C] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gold/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-6">
              <Crown className="w-3.5 h-3.5 text-saffron" />
              Heirloom Indian Craftsmanship
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Moradabad Brassware, Kansa Katoris &amp; Shagun Serveware
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Royal mithai deserves heirloom vessels. Discover hand-hammered Ayurvedic Kansa bowls, virgin brass thalis, and carved Saharanpur keepsake chests made to outlast generations.
            </p>
          </div>
        </section>

        {/* Catalog */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-dark-brown text-gold shadow-md'
                    : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-50'
                }`}
              >
                {cat === 'All' ? 'All Artisanal Serveware' : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPieces.map((piece) => {
              const isAdded = addedId === piece.id;
              return (
                <div
                  key={piece.id}
                  className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-amber-200/80 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-saffron/10 text-saffron border border-saffron/20">
                        {piece.category}
                      </span>
                      <span className="text-[11px] font-semibold text-dark-brown/65 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-saffron" />
                        {piece.artisanCluster.split(',')[0]}
                      </span>
                    </div>

                    <div className="relative h-56 rounded-2xl overflow-hidden mb-5 bg-cream">
                      <Image
                        src={piece.image}
                        alt={piece.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold text-gold">
                        {piece.dimensions}
                      </div>
                    </div>

                    <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1 mb-1">
                      <Award className="w-3.5 h-3.5 text-saffron" />
                      {piece.material}
                    </span>
                    <h2 className="text-xl font-serif font-bold text-dark-brown mb-2">
                      {piece.name}
                    </h2>
                    <p className="text-xs text-dark-brown/75 leading-relaxed mb-4">
                      {piece.description}
                    </p>

                    <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-start gap-2 mb-5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-[11px] text-dark-brown/80">{piece.careNote}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-amber-100 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-dark-brown/55 block">Artisan Direct Price</span>
                      <div className="text-2xl font-serif font-bold text-dark-brown">
                        ₹{piece.price.toLocaleString('en-IN')}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddServeware(piece)}
                      className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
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
                          <Plus className="w-3.5 h-3.5" />
                          Add Vessel
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 p-6 rounded-3xl bg-gradient-to-r from-amber-50 to-cream border border-gold/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-saffron shrink-0" />
              <p className="text-xs sm:text-sm text-dark-brown/85">
                <strong>Custom Engraved Corporate &amp; Wedding Brassware:</strong> Add family monograms or company insignias on bulk orders of 25+ thalis via our Bespoke Studio.
              </p>
            </div>
            <span className="shrink-0 px-4 py-1.5 rounded-full bg-dark-brown text-gold text-xs font-bold uppercase tracking-wider">
              GI Tagged Craft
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

export default function TablewareClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <TablewareContent />
      </WishlistProvider>
    </CartProvider>
  );
}
