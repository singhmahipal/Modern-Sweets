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
  Package,
  ArrowRight,
  Snowflake,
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

interface WinterItem {
  id: string;
  name: string;
  hindiName: string;
  benefitTag: 'Joint & Postpartum Strength' | 'Warming Jaggery & Sesame' | 'Saffron & Almond Immunity';
  baseSweetener: string;
  price500g: number;
  image: string;
  description: string;
  keyIngredients: string;
  shelfLife: string;
}

const WINTER_CATALOG: WinterItem[] = [
  {
    id: 'win-1',
    name: 'Morena Hammered Til-Gur Kaju Gajak',
    hindiName: 'मुरैना तिल-गुड़ गजक',
    benefitTag: 'Warming Jaggery & Sesame',
    baseSweetener: 'Organic Kolhapuri Jaggery',
    price500g: 460,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
    description: 'Hand-pounded crisp flaky layers of roasted white til, pure cow ghee, crushed Goan cashews, and molten sugarcane jaggery beaten on stone slabs.',
    keyIngredients: 'Roasted White Sesame, Desi Jaggery, A2 Cow Ghee, W180 Cashews',
    shelfLife: '45 Days',
  },
  {
    id: 'win-2',
    name: 'Alwar Deshi Ghee Gond Dry-Fruit Ladoo',
    hindiName: 'असली गोंद ड्राई-फ्रूट लड्डू',
    benefitTag: 'Joint & Postpartum Strength',
    baseSweetener: 'Unrefined Boora & Khajur',
    price500g: 590,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=700',
    description: 'Puffed Rajasthani acacia tragacanth gum crystals folded into slow-roasted whole wheat flour, pure cow ghee, toasted almonds, and dry ginger (sonth).',
    keyIngredients: 'Edible Acacia Gond, Whole Wheat Atta, California Almonds, Sonth',
    shelfLife: '35 Days',
  },
  {
    id: 'win-3',
    name: 'Amritsari Roasted Moong & Urad Pinni',
    hindiName: 'अमृतसरी देसी घी पिन्नी',
    benefitTag: 'Joint & Postpartum Strength',
    baseSweetener: 'Desi Khandsari Sugar',
    price500g: 540,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=700',
    description: 'Heritage Punjabi winter energy rounds cooked patiently in Bilona ghee with coarsely milled urad dal, crushed cashews, black peppercorn, and cardamom.',
    keyIngredients: 'Split Urad & Moong Dal, Bilona Ghee, Makhana, Nutmeg',
    shelfLife: '30 Days',
  },
  {
    id: 'win-4',
    name: 'Kashmiri Shahi Dry-Fruit & Saffron Panjiri',
    hindiName: 'शाही मेवा पंजीरी',
    benefitTag: 'Saffron & Almond Immunity',
    baseSweetener: 'Organic Crystal Mishri',
    price500g: 680,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=700',
    description: 'Aromatic nutrient-dense dry roast of lotus seeds (makhana), gond, Kashmiri walnuts, charmagaz melon seeds, and Pampore saffron.',
    keyIngredients: 'Ghee-Popped Makhana, Kashmiri Walnuts, Fennel, Mongra Kesar',
    shelfLife: '50 Days',
  },
  {
    id: 'win-5',
    name: 'Jaipur Crisp Til-Gud Chikki & Rewari',
    hindiName: 'जयपुरी तिल-गुड़ रेवड़ी',
    benefitTag: 'Warming Jaggery & Sesame',
    baseSweetener: 'Pure Desi Jaggery (100%)',
    price500g: 390,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=700',
    description: 'Glossy caramel jaggery discs studded thickly with nutty sesame seeds and fragrant rose-cardamom nectar, crafted zero-refined-sugar.',
    keyIngredients: 'Toasted Sesame, Organic Jaggery, Green Cardamom, Rose Water',
    shelfLife: '60 Days',
  },
  {
    id: 'win-6',
    name: 'Warm Kesar Roasted Badam Halwa Jar',
    hindiName: 'केसरिया बादाम हलवा',
    benefitTag: 'Saffron & Almond Immunity',
    baseSweetener: 'Sulphur-Free Cane Sugar',
    price500g: 740,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
    description: 'Blanched Mamra & California almonds stone-ground into coarse paste and slow-cooked in golden A2 cow ghee until fragrant with saffron milk.',
    keyIngredients: 'Blanched Mamra Almonds, Gir Cow Ghee, Saffron Milk, Pistachio',
    shelfLife: '20 Days',
  },
];

function WinterSpecialsContent() {
  const { addCustomHamperToCart, showToast } = useCart();
  const [benefitFilter, setBenefitFilter] = useState<string>('All');
  const [trunkIds, setTrunkIds] = useState<string[]>(['win-1', 'win-2', 'win-4']);
  const [addedId, setAddedId] = useState<string | null>(null);

  const filterTabs = [
    'All',
    'Warming Jaggery & Sesame',
    'Joint & Postpartum Strength',
    'Saffron & Almond Immunity',
  ];

  const filteredItems =
    benefitFilter === 'All'
      ? WINTER_CATALOG
      : WINTER_CATALOG.filter((item) => item.benefitTag === benefitFilter);

  const toggleTrunkItem = (id: string) => {
    if (trunkIds.includes(id)) {
      setTrunkIds((prev) => prev.filter((x) => x !== id));
    } else {
      if (trunkIds.length >= 3) {
        showToast('Winter Warming Trunk holds 3 x 500g boxes (1.5 kg). Remove one to swap.');
        return;
      }
      setTrunkIds((prev) => [...prev, id]);
    }
  };

  const selectedTrunkItems = WINTER_CATALOG.filter((w) => trunkIds.includes(w.id));
  const rawTrunkSum = selectedTrunkItems.reduce((sum, w) => sum + w.price500g, 0);
  const discountedTrunkPrice = Math.round(rawTrunkSum * 0.85); // 15% winter bundle discount

  const handleAddSingleWinter = (item: WinterItem) => {
    addCustomHamperToCart({
      name: `${item.name} (500g Winter Batch)`,
      boxSize: `500g Airtight Tin • ${item.baseSweetener}`,
      boxTheme: item.benefitTag,
      price: item.price500g,
      slots: [item.name, item.keyIngredients, `Shelf Life: ${item.shelfLife}`],
      giftMessage: item.description,
      recipientName: 'Winter Solstice Connoisseur',
      image: item.image,
    });
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  const handleAddWinterTrunk = () => {
    if (selectedTrunkItems.length < 3) {
      showToast('Please select 3 winter delicacies to lock your 15% Winter Trunk Discount.');
      return;
    }

    addCustomHamperToCart({
      name: '1.5kg Sardiyon Ka Shahi Khazana Trunk (3 x 500g)',
      boxSize: '3 x 500g Seasonal Winter Tins • 15% Off',
      boxTheme: 'A2 Cow Ghee & Kolhapuri Jaggery Reserve',
      price: discountedTrunkPrice,
      slots: selectedTrunkItems.map((w) => w.name),
      giftMessage: 'Seasonal Winter Wellness & Gajak Assortment.',
      recipientName: 'Winter Wellness Family Box',
      image: selectedTrunkItems[0].image,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#3D2218] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-saffron/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-saffron/20 border border-saffron/40 text-gold text-xs font-semibold uppercase tracking-wider mb-6">
              <Snowflake className="w-3.5 h-3.5 text-saffron" />
              Limited Dec–Feb Winter Solstice Kitchen
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Sardiyon Ka Shahi Khazana: Gajak, Gond &amp; Pinni
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Crafted strictly when winter winds arrive. Enjoy stone-beaten Morena Til-Gur Gajak, roasted acacia Gond Ladoo, and Amritsari Pinni rich in warming A2 ghee &amp; organic jaggery.
            </p>
          </div>
        </section>

        {/* Winter Trunk Builder */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-amber-50 to-orange-50/70 rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-lg mb-16">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-amber-200/80 pb-6 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                  Winter Family Assortment
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown">
                  Build Your 1.5kg Winter Warming Trunk ({selectedTrunkItems.length}/3 Boxes)
                </h2>
                <p className="text-xs sm:text-sm text-dark-brown/70 mt-1">
                  Combine any 3 seasonal 500g boxes below for a <strong>15% Winter Solstice Bundle Savings</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <span className="text-[11px] text-dark-brown/60 block">Winter Trunk (15% Off)</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-serif font-bold text-dark-brown">
                      ₹{discountedTrunkPrice}
                    </span>
                    <span className="text-xs line-through text-dark-brown/45">
                      ₹{rawTrunkSum}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddWinterTrunk}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dark-brown hover:bg-saffron text-gold hover:text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  <Package className="w-4 h-4" />
                  Add 1.5kg Winter Trunk
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[0, 1, 2].map((slotIdx) => {
                const slotItem = selectedTrunkItems[slotIdx];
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
                            Box {slotIdx + 1} (500g)
                          </span>
                          <p className="font-serif font-bold text-xs text-dark-brown truncate">
                            {slotItem.name}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleTrunkItem(slotItem.id)}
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

          {/* Wellness Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setBenefitFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  benefitFilter === tab
                    ? 'bg-dark-brown text-gold shadow-md'
                    : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-50'
                }`}
              >
                {tab === 'All' ? 'All Winter Delicacies' : tab}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => {
              const inTrunk = trunkIds.includes(item.id);
              const isAdded = addedId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-amber-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-saffron/10 text-saffron border border-saffron/20">
                        {item.benefitTag}
                      </span>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        {item.baseSweetener}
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
                      <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold text-gold flex items-center gap-1.5">
                        <Flame className="w-3 h-3 text-saffron" />
                        Shelf Life: {item.shelfLife}
                      </div>
                    </div>

                    <span className="text-xs font-medium text-saffron block mb-0.5">
                      {item.hindiName}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-dark-brown mb-2">
                      {item.name}
                    </h3>
                    <p className="text-xs text-dark-brown/75 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-start gap-2 mb-5">
                      <Sparkles className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
                      <span className="text-[11px] text-dark-brown/80">{item.keyIngredients}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-amber-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] text-dark-brown/60 block">500g Seasonal Box</span>
                      <div className="text-2xl font-serif font-bold text-dark-brown">
                        ₹{item.price500g}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleTrunkItem(item.id)}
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
                        onClick={() => handleAddSingleWinter(item)}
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

export default function WinterSpecialsClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <WinterSpecialsContent />
      </WishlistProvider>
    </CartProvider>
  );
}
