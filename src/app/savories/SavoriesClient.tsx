'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Flame,
  Sparkles,
  Check,
  Plus,
  Minus,
  ShieldCheck,
  Coffee,
  Package,
  ArrowRight,
  Leaf,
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

interface SavoryItem {
  id: string;
  name: string;
  hindiName: string;
  spiceLevel: 'Mild' | 'Medium Spiced' | 'Teekha Clove-Fired';
  oilBase: 'A2 Cow Desi Ghee' | 'Cold-Pressed Groundnut Oil';
  isFastingFriendly: boolean;
  price250g: number;
  image: string;
  description: string;
  pairing: string;
  shelfLife: string;
}

const SAVORY_CATALOG: SavoryItem[] = [
  {
    id: 'sav-1',
    name: 'Shahi Kaju & Pista Dalmoth',
    hindiName: 'शाही काजू दालमोठ',
    spiceLevel: 'Medium Spiced',
    oilBase: 'A2 Cow Desi Ghee',
    isFastingFriendly: false,
    price250g: 290,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=700',
    description: 'Crispy whole black masoor lentils slow-roasted in cow ghee, tossed with golden fried Goan cashews, green pistachios, and crushed rock salt.',
    pairing: 'Pairs impeccably with Kulhad Masala Chai & Motichoor Ladoo',
    shelfLife: '45 Days',
  },
  {
    id: 'sav-2',
    name: 'Artisanal Ratlami Laung Sev',
    hindiName: 'रतलामी लौंग सेव',
    spiceLevel: 'Teekha Clove-Fired',
    oilBase: 'Cold-Pressed Groundnut Oil',
    isFastingFriendly: false,
    price250g: 180,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=700',
    description: 'Authentic Malwa recipe extruded from stone-ground besan dough spiced with freshly pounded cloves, black peppercorn, ajwain, and hing.',
    pairing: 'Essential salty counterweight to Hot Jalebi & Poha',
    shelfLife: '60 Days',
  },
  {
    id: 'sav-3',
    name: 'Jodhpur Kasuri Methi & Ajwain Mathri',
    hindiName: 'मेथी मसाला मठरी',
    spiceLevel: 'Mild',
    oilBase: 'A2 Cow Desi Ghee',
    isFastingFriendly: false,
    price250g: 210,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
    description: 'Flaky, layered whole-wheat biscuit discs kneaded with fragrant Nagauri fenugreek leaves, cracked black pepper, and hand-churned ghee.',
    pairing: 'Classic afternoon tea partner with mango pickle',
    shelfLife: '35 Days',
  },
  {
    id: 'sav-4',
    name: 'Banarasi Khoya-Dry Fruit Mini Samosa',
    hindiName: 'बनारसी मिनी समोसा',
    spiceLevel: 'Medium Spiced',
    oilBase: 'Cold-Pressed Groundnut Oil',
    isFastingFriendly: false,
    price250g: 230,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=700',
    description: 'Bite-sized crisp pastry triangles stuffed with spiced crushed moong dal, fennel seeds, amchoor, toasted cashews, and plump kishmish.',
    pairing: 'Serve alongside Adrak Elaichi Chai',
    shelfLife: '30 Days',
  },
  {
    id: 'sav-5',
    name: 'Vrat Special Makhana & Badam Farali Chiwda',
    hindiName: 'फलाहारी मखाना चिवड़ा',
    spiceLevel: 'Mild',
    oilBase: 'A2 Cow Desi Ghee',
    isFastingFriendly: true,
    price250g: 320,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=700',
    description: '100% fasting-compliant crispy potato lachha tossed with ghee-popped Mithila foxnuts, roasted almonds, curry leaves, and sendha namak.',
    pairing: 'Perfect for Ekadashi, Navratri & clean guilt-free snacking',
    shelfLife: '40 Days',
  },
  {
    id: 'sav-6',
    name: 'Heritage Bikaneri Moth Bhujia',
    hindiName: 'बीकानेरी मोठ भुजिया',
    spiceLevel: 'Medium Spiced',
    oilBase: 'Cold-Pressed Groundnut Oil',
    isFastingFriendly: false,
    price250g: 195,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=700',
    description: 'Paper-thin desert moth bean & chickpea strands crisp-fried to golden perfection with desert spices, ginger powder, and black cardamom.',
    pairing: 'Sprinkle over chaat or enjoy straight with Darjeeling tea',
    shelfLife: '60 Days',
  },
];

function SavoriesContent() {
  const { addCustomHamperToCart, showToast } = useCart();
  const [spiceFilter, setSpiceFilter] = useState<string>('All');
  const [vratOnly, setVratOnly] = useState<boolean>(false);
  const [platterIds, setPlatterIds] = useState<string[]>(['sav-1', 'sav-2', 'sav-3', 'sav-6']);
  const [addedItemId, setAddedItemId] = useState<string | null>(null);

  const filteredSavories = SAVORY_CATALOG.filter((item) => {
    if (vratOnly && !item.isFastingFriendly) return false;
    if (spiceFilter !== 'All' && item.spiceLevel !== spiceFilter) return false;
    return true;
  });

  const handleTogglePlatter = (id: string) => {
    if (platterIds.includes(id)) {
      setPlatterIds((prev) => prev.filter((x) => x !== id));
    } else {
      if (platterIds.length >= 4) {
        showToast('Your 1kg High-Chai Farsan Trunk holds 4 packs (250g each). Remove one to swap.');
        return;
      }
      setPlatterIds((prev) => [...prev, id]);
    }
  };

  const selectedPlatterItems = SAVORY_CATALOG.filter((s) => platterIds.includes(s.id));
  const rawPlatterSum = selectedPlatterItems.reduce((sum, s) => sum + s.price250g, 0);
  const discountedPlatterPrice = Math.round(rawPlatterSum * 0.88); // 12% savings on 4-pack trunk

  const handleAddSinglePack = (item: SavoryItem) => {
    addCustomHamperToCart({
      name: `${item.name} (250g Crisp Pack)`,
      boxSize: `250g Airtight Foil Pack • ${item.oilBase}`,
      boxTheme: item.spiceLevel,
      price: item.price250g,
      slots: [item.name, item.oilBase, item.pairing],
      giftMessage: item.description,
      recipientName: 'High-Tea Connoisseur',
      image: item.image,
    });
    setAddedItemId(item.id);
    setTimeout(() => setAddedItemId(null), 2000);
  };

  const handleAddCustomTrunk = () => {
    if (selectedPlatterItems.length < 4) {
      showToast('Please select 4 savory packs to lock your 12% Farsan Trunk savings.');
      return;
    }

    addCustomHamperToCart({
      name: '1kg Royal High-Chai Farsan Trunk (4 x 250g)',
      boxSize: '4 Airtight 250g Tins (1kg Total) • 12% Combo Savings',
      boxTheme: 'Cold-Pressed & Cow Ghee Heritage',
      price: discountedPlatterPrice,
      slots: selectedPlatterItems.map((s) => s.name),
      giftMessage: 'Custom High-Chai Namkeen & Mathri Assortment.',
      recipientName: 'Chai & Farsan Assortment',
      image: selectedPlatterItems[0].image,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#361F18] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-saffron/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-saffron/20 border border-saffron/40 text-saffron text-xs font-semibold uppercase tracking-wider mb-6">
              <Flame className="w-3.5 h-3.5 text-gold" />
              Zero Palmolein &bull; Zero Reused Frying Oil
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Royal Namkeen, Mathri &amp; High-Chai Farsan
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              True halwai craft balances sweetness with fiery, flaky savory crunch. Every batch is fried exclusively in fresh cold-pressed groundnut oil or Vedic A2 cow ghee.
            </p>
          </div>
        </section>

        {/* Interactive 4-Pack Farsan Trunk Builder */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-amber-50 to-orange-50/70 rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-lg mb-16">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-amber-200/80 pb-6 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                  Build Your High-Chai Assortment
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown">
                  Custom 1kg Farsan Trunk ({selectedPlatterItems.length}/4 Packs)
                </h2>
                <p className="text-xs sm:text-sm text-dark-brown/70 mt-1">
                  Pick any 4 crisp 250g packs below to unlock a flat <strong>12% High-Chai Trunk Discount</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <span className="text-[11px] text-dark-brown/60 block">Trunk Price (12% Off)</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-serif font-bold text-dark-brown">
                      ₹{discountedPlatterPrice}
                    </span>
                    <span className="text-xs line-through text-dark-brown/45">
                      ₹{rawPlatterSum}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddCustomTrunk}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dark-brown hover:bg-saffron text-gold hover:text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  <Package className="w-4 h-4" />
                  Add 1kg Farsan Trunk
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((slotIdx) => {
                const slotItem = selectedPlatterItems[slotIdx];
                return (
                  <div
                    key={slotIdx}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                      slotItem
                        ? 'bg-white border-saffron/40 shadow-sm'
                        : 'bg-white/40 border-dashed border-amber-300 text-dark-brown/50'
                    }`}
                  >
                    {slotItem ? (
                      <>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase text-saffron block">
                            Pack {slotIdx + 1} (250g)
                          </span>
                          <p className="font-serif font-bold text-xs text-dark-brown truncate">
                            {slotItem.name}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleTogglePlatter(slotItem.id)}
                          className="p-1.5 rounded-full bg-amber-50 hover:bg-red-50 text-dark-brown hover:text-red-600 transition-colors"
                          aria-label={`Remove ${slotItem.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <span className="text-xs font-medium mx-auto py-1">
                        Empty Slot #{slotIdx + 1} — Pick Below
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-center gap-2">
              {['All', 'Mild', 'Medium Spiced', 'Teekha Clove-Fired'].map((level) => (
                <button
                  key={level}
                  onClick={() => setSpiceFilter(level)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    spiceFilter === level
                      ? 'bg-dark-brown text-gold shadow-sm'
                      : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-50'
                  }`}
                >
                  {level === 'All' ? 'All Spice Profiles' : level}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setVratOnly(!vratOnly)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                vratOnly
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                  : 'bg-white text-dark-brown border-amber-200 hover:bg-emerald-50'
              }`}
            >
              <Leaf className="w-3.5 h-3.5" />
              <span>{vratOnly ? 'Showing Vrat / Fasting Only ✓' : 'Filter Vrat / Fasting Friendly'}</span>
            </button>
          </div>

          {/* Savory Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSavories.map((item) => {
              const inTrunk = platterIds.includes(item.id);
              const isAdded = addedItemId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-amber-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-saffron/10 text-saffron border border-saffron/20">
                        {item.spiceLevel}
                      </span>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        {item.oilBase}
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
                      {item.isFastingFriendly && (
                        <div className="absolute top-3 left-3 bg-emerald-700/90 text-white px-2.5 py-1 rounded-full text-[10px] font-bold">
                          Ekadashi &amp; Vrat Safe
                        </div>
                      )}
                    </div>

                    <span className="text-xs font-medium text-saffron block mb-0.5">
                      {item.hindiName} &bull; Shelf Life {item.shelfLife}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-dark-brown mb-2">
                      {item.name}
                    </h3>
                    <p className="text-xs text-dark-brown/75 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-start gap-2 mb-5">
                      <Coffee className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
                      <span className="text-[11px] text-dark-brown/80 italic">{item.pairing}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-amber-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] text-dark-brown/60 block">250g Crisp Pack</span>
                      <div className="text-2xl font-serif font-bold text-dark-brown">
                        ₹{item.price250g}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleTogglePlatter(item.id)}
                        className={`px-3 py-2 rounded-full text-[11px] font-bold border transition-all ${
                          inTrunk
                            ? 'bg-amber-100 border-saffron text-dark-brown'
                            : 'bg-cream border-amber-200 text-dark-brown hover:bg-amber-50'
                        }`}
                      >
                        {inTrunk ? 'In Trunk ✓' : '+ Trunk'}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAddSinglePack(item)}
                        className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            Add
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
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

export default function SavoriesClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <SavoriesContent />
      </WishlistProvider>
    </CartProvider>
  );
}
