'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ChefHat,
  Flame,
  Clock,
  Sparkles,
  Scale,
  Check,
  Plus,
  BookOpen,
  AlertCircle,
  Thermometer,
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

interface RecipeIngredient {
  item: string;
  baseAmount: number; // for 500g yield
  unit: string;
  note?: string;
}

interface HeirloomRecipe {
  id: string;
  title: string;
  hindiTitle: string;
  origin: string;
  prepTime: string;
  syrupStage: string;
  kadhaiTemp: string;
  difficulty: 'Apprentice' | 'Craftsman' | 'Master Ustad';
  image: string;
  readyBatchPrice500g: number;
  summary: string;
  ingredients: RecipeIngredient[];
  steps: { title: string; detail: string; duration: string }[];
  ustadSecret: string;
}

const YIELD_OPTIONS = [
  { label: '500g Home Batch', multiplier: 1 },
  { label: '1 kg Family Box', multiplier: 2 },
  { label: '2 kg Celebration', multiplier: 4 },
  { label: '5 kg Feast Lot', multiplier: 10 },
];

const RECIPES: HeirloomRecipe[] = [
  {
    id: 'rec-kaju-katli',
    title: 'Royal Goan Cashew Kaju Katli',
    hindiTitle: 'शाही काजू कतली',
    origin: 'Old Delhi Courtyard Edition',
    prepTime: '45 Mins',
    syrupStage: '1-Tar (Single Thread)',
    kadhaiTemp: '104°C Moderate Flame',
    difficulty: 'Craftsman',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800',
    readyBatchPrice500g: 480,
    summary: 'Feather-light diamond fudge rolled thin between parchment sheets, relying solely on chilled stone-milled cashew flour so the natural oils never separate.',
    ingredients: [
      { item: 'Chilled W180 Goan Cashews (Pulsed Fine)', baseAmount: 300, unit: 'g', note: 'Freeze 2 hrs before pulsing' },
      { item: 'Double-Refined Sulphur-Free Sugar', baseAmount: 180, unit: 'g' },
      { item: 'Filtered Spring Water', baseAmount: 90, unit: 'ml' },
      { item: 'Pure A2 Bilona Cow Ghee', baseAmount: 15, unit: 'g', note: 'For kneading sheen' },
      { item: 'Edible 99.99% Vegetarian Silver Vark', baseAmount: 2, unit: 'sheets' },
      { item: 'Green Cardamom Seed Dust', baseAmount: 2, unit: 'g' },
    ],
    steps: [
      {
        title: 'Pulse Chilled Cashews in Short Bursts',
        detail: 'Blend frozen cashews for 3-second pulses and sift through a 40-mesh sieve. Avoid continuous grinding or butter forms.',
        duration: '10 mins',
      },
      {
        title: 'Bring Chashni to Single-Thread Stage',
        detail: 'Simmer sugar and water until a drop between thumb and forefinger pulls cleanly into a single unbroken hairline thread.',
        duration: '8 mins',
      },
      {
        title: 'Fold & Pull Non-Sticky Dough',
        detail: 'Fold sifted cashew flour on the lowest flame for 6 minutes until the paste leaves the heavy brass kadhai walls cleanly.',
        duration: '12 mins',
      },
      {
        title: 'Marble Knead & Precision Diamond Cut',
        detail: 'Knead warm paste on greased marble with ghee until satin smooth, roll to 4mm, apply chandi vark, and slice diamonds.',
        duration: '15 mins',
      },
    ],
    ustadSecret: 'Never add rose water while the dough is piping hot; drizzle 3 drops only while kneading on the marble slab so floral notes remain crisp.',
  },
  {
    id: 'rec-motichoor',
    title: 'Varanasi Desi Ghee Motichoor Ladoo',
    hindiTitle: 'देसी घी मोतीचूर लड्डू',
    origin: 'Dashashwamedh Ghat Tradition',
    prepTime: '65 Mins',
    syrupStage: '0.5-Tar Sticky Gloss',
    kadhaiTemp: '175°C Ghee Fry / 98°C Syrup',
    difficulty: 'Master Ustad',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=800',
    readyBatchPrice500g: 380,
    summary: 'Pinhead-sized golden pearls dropped from an 00-gauge copper jhari into bubbling Gir cow ghee, steeped slowly in saffron-cardamom nectar.',
    ingredients: [
      { item: 'Superfine Chana Dal Besan', baseAmount: 180, unit: 'g' },
      { item: 'Vedic A2 Cow Desi Ghee (For Frying)', baseAmount: 450, unit: 'ml' },
      { item: 'Sulphur-Free Cane Sugar', baseAmount: 240, unit: 'g' },
      { item: 'Pampore Mongra Saffron Strands', baseAmount: 15, unit: 'strands', note: 'Bloomed in 1 tbsp warm water' },
      { item: 'Toasted Melon Seeds (Magaj)', baseAmount: 25, unit: 'g' },
      { item: 'Crushed Idukki Cardamom', baseAmount: 4, unit: 'pods' },
    ],
    steps: [
      {
        title: 'Whisk Silky Ribbon-Consistency Batter',
        detail: 'Whisk sieved besan with chilled water for 8 minutes until airy ribbons fall without lumps.',
        duration: '10 mins',
      },
      {
        title: 'Jhari Perforation Over Bubbling Ghee',
        detail: 'Tap a 00-gauge perforated ladle 6 inches above hot ghee for exactly 25 seconds per batch so micro-pearls stay tender, never crispy.',
        duration: '25 mins',
      },
      {
        title: 'Saffron Syrup Absorption Steep',
        detail: 'Transfer drained warm boondi directly into lukewarm saffron syrup and simmer covered for 3 minutes until every pearl swells.',
        duration: '15 mins',
      },
      {
        title: 'Magaj Toss & Warm Hand-Shaping',
        detail: 'Fold in toasted melon seeds, rest 10 minutes until touch-warm, and shape tightly with damp palms.',
        duration: '15 mins',
      },
    ],
    ustadSecret: 'Boondi for Motichoor must never crackle when squeezed; lift it out the instant the ghee bubbles slow down.',
  },
  {
    id: 'rec-mathura-peda',
    title: 'Caramelized Braj Mathura Khoya Peda',
    hindiTitle: 'मथुरा का लाल पेड़ा',
    origin: 'Braj Bhoomi Sanctum Recipe',
    prepTime: '75 Mins',
    syrupStage: 'Dry Boora Crumb Coat',
    kadhaiTemp: '115°C Slow Ember Roast',
    difficulty: 'Apprentice',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800',
    readyBatchPrice500g: 440,
    summary: 'Slow-browned whole buffalo milk khoya roasted patiently with cow ghee until rich toasted-caramel notes emerge, finished in crystalline Tagar (Boora).',
    ingredients: [
      { item: 'Fresh Danedar Whole-Milk Khoya (Mawa)', baseAmount: 380, unit: 'g' },
      { item: 'Tagar / Boora (Crystalline Desi Sugar)', baseAmount: 140, unit: 'g' },
      { item: 'Pure Bilona Cow Ghee', baseAmount: 30, unit: 'g' },
      { item: 'Freshly Cracked Green Cardamom', baseAmount: 6, unit: 'pods' },
      { item: 'Nutmeg (Jaiphal) Fine Grating', baseAmount: 1, unit: 'pinch' },
    ],
    steps: [
      {
        title: 'Crumble & Slow-Roast Fresh Khoya',
        detail: 'Stir crumbled khoya with ghee continuously in a thick cast-iron kadhai over low heat for 25 minutes until deep walnut-amber color forms.',
        duration: '30 mins',
      },
      {
        title: 'De-Lump & Cool to Lukewarm',
        detail: 'Spread caramelized mawa onto a cool bronze thali until temperature drops to 40°C so Tagar retains its sandy crunch.',
        duration: '20 mins',
      },
      {
        title: 'Spice Infusion & Boora Knead',
        detail: 'Rub in cardamom, nutmeg, and 80% of the Tagar sugar until cohesive.',
        duration: '10 mins',
      },
      {
        title: 'Thumb-Dimpled Discs & Tagar Dust',
        detail: 'Shape irregular organic mounds, press lightly with thumb, and tumble in remaining crystalline Tagar.',
        duration: '15 mins',
      },
    ],
    ustadSecret: 'Mixing Tagar while mawa is too hot melts the crystals into syrup—always let the roasted khoya cool until comfortable to touch.',
  },
  {
    id: 'rec-jalebi',
    title: 'Old Delhi Kurkuri Kesar Ghee Jalebi',
    hindiTitle: 'कुरकुरी केसर जलेबी',
    origin: 'Chandni Chowk Morning Breakfast',
    prepTime: '35 Mins (+12h Ferment)',
    syrupStage: '1-Tar Hot Dip',
    kadhaiTemp: '185°C Flat Tawa',
    difficulty: 'Craftsman',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800',
    readyBatchPrice500g: 340,
    summary: 'Overnight-fermented sourdough spirals piped straight onto a wide shallow ghee tawa and plunged sizzling into saffron-lime nectar.',
    ingredients: [
      { item: 'Unbleached Stone-Milled Maida', baseAmount: 160, unit: 'g' },
      { item: 'Tangy Curd Starter (Dahi)', baseAmount: 45, unit: 'g' },
      { item: 'Pure Cow Ghee (Shallow Tawa)', baseAmount: 350, unit: 'ml' },
      { item: 'Cane Sugar', baseAmount: 260, unit: 'g' },
      { item: 'Fresh Lime Juice', baseAmount: 5, unit: 'ml', note: 'Prevents sugar crystallization' },
      { item: 'Pampore Saffron Strands', baseAmount: 10, unit: 'strands' },
    ],
    steps: [
      {
        title: '12-Hour Natural Lacto-Fermentation',
        detail: 'Whisk flour, curd starter, and lukewarm water into a pouring batter and ferment covered overnight until fine bubbles appear.',
        duration: '10 mins',
      },
      {
        title: 'Prepare Saffron-Lime Chashni',
        detail: 'Boil sugar, water, saffron, and lime juice to 1-tar consistency and keep warm in a wide vessel next to the stove.',
        duration: '10 mins',
      },
      {
        title: 'Pipe Concentric Spirals in Shallow Ghee',
        detail: 'Pipe tight 3-ring spirals from a muslin cloth cone into hot shallow ghee on a flat tawa; flip once golden crisp.',
        duration: '10 mins',
      },
      {
        title: '20-Second Sizzling Syrup Plunge',
        detail: 'Lift crisp spirals straight from ghee into lukewarm syrup for 20 seconds so syrup locks inside hollow tubes without softening the crust.',
        duration: '5 mins',
      },
    ],
    ustadSecret: 'Hot jalebi goes into lukewarm syrup (around 55°C). If both jalebi and syrup are boiling hot, the spirals turn limp immediately.',
  },
];

function RecipesContent() {
  const { addCustomHamperToCart } = useCart();
  const [selectedRecipe, setSelectedRecipe] = useState<HeirloomRecipe>(RECIPES[0]);
  const [yieldIdx, setYieldIdx] = useState<number>(0);
  const [addedId, setAddedId] = useState<string | null>(null);

  const activeYield = YIELD_OPTIONS[yieldIdx];

  const handleOrderReadyBatch = (recipe: HeirloomRecipe) => {
    const scaledPrice = Math.round(recipe.readyBatchPrice500g * activeYield.multiplier);
    addCustomHamperToCart({
      name: `${recipe.title} (Fresh Morning Halwai Batch)`,
      boxSize: `${activeYield.label} • Crafted by Ustad Ramkishan`,
      boxTheme: recipe.origin,
      price: scaledPrice,
      slots: [recipe.title, `Syrup Stage: ${recipe.syrupStage}`, '100% Bilona Cow Ghee'],
      giftMessage: `Freshly cooked morning batch of ${recipe.title} (${activeYield.label}).`,
      recipientName: 'Culinary Traditionalist',
      image: recipe.image,
    });
    setAddedId(recipe.id);
    setTimeout(() => setAddedId(null), 2200);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#3D241C] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 left-0 w-[550px] h-[550px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-6">
              <BookOpen className="w-3.5 h-3.5 text-saffron" />
              Open-Source Halwai Culinary Manuscripts
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Generational Recipe Vault &amp; Portion Scaler
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Great craft grows when shared. Unlock our gram-exact ratios, exact sugar-thread physics, and kadhai temperatures — or have our Ustads cook it fresh for you at dawn.
            </p>
          </div>
        </section>

        {/* Main Interactive Recipe Explorer */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Recipe Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {RECIPES.map((rec) => {
              const isActive = rec.id === selectedRecipe.id;
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => setSelectedRecipe(rec)}
                  className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                    isActive
                      ? 'bg-dark-brown text-cream border-gold shadow-xl'
                      : 'bg-white text-dark-brown border-amber-200 hover:border-saffron/50 shadow-sm'
                  }`}
                >
                  <div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${isActive ? 'text-gold' : 'text-saffron'}`}>
                      {rec.difficulty} &bull; {rec.prepTime}
                    </span>
                    <h2 className="font-serif font-bold text-base leading-snug">
                      {rec.title}
                    </h2>
                    <span className={`text-xs block mt-1 ${isActive ? 'text-cream/70' : 'text-dark-brown/60'}`}>
                      {rec.hindiTitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Recipe Workbench */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-200/80">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Visual, Telemetry & Scaled Ingredients */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative h-64 rounded-2xl overflow-hidden bg-cream shadow-inner">
                  <Image
                    src={selectedRecipe.image}
                    alt={selectedRecipe.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gold">
                    {selectedRecipe.origin}
                  </div>
                </div>

                {/* Telemetry Pills */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/70">
                    <span className="text-[10px] font-bold uppercase text-saffron flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      Chashni / Stage
                    </span>
                    <p className="text-xs font-bold text-dark-brown mt-0.5">
                      {selectedRecipe.syrupStage}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/70">
                    <span className="text-[10px] font-bold uppercase text-saffron flex items-center gap-1">
                      <Thermometer className="w-3 h-3" />
                      Kadhai Temp
                    </span>
                    <p className="text-xs font-bold text-dark-brown mt-0.5">
                      {selectedRecipe.kadhaiTemp}
                    </p>
                  </div>
                </div>

                {/* Portion Yield Scaler */}
                <div className="p-5 rounded-2xl bg-cream border border-gold/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-dark-brown flex items-center gap-1.5">
                      <Scale className="w-4 h-4 text-saffron" />
                      Batch Yield Scaler
                    </span>
                    <span className="text-[11px] font-mono font-bold text-saffron">
                      {activeYield.multiplier}x Scale
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {YIELD_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setYieldIdx(idx)}
                        className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                          yieldIdx === idx
                            ? 'bg-dark-brown text-gold shadow-sm'
                            : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Scaled Ingredient Ledger */}
                  <div className="space-y-2 pt-2 border-t border-gold/20">
                    {selectedRecipe.ingredients.map((ing, i) => (
                      <div key={i} className="flex items-start justify-between text-xs py-1 border-b border-amber-100/80 last:border-0">
                        <div>
                          <span className="font-semibold text-dark-brown">{ing.item}</span>
                          {ing.note && (
                            <span className="text-[10px] text-dark-brown/60 block">{ing.note}</span>
                          )}
                        </div>
                        <span className="font-mono font-bold text-saffron shrink-0 ml-3">
                          {ing.baseAmount * activeYield.multiplier} {ing.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Steps, Ustad Secret & Ready Order CTA */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-saffron">
                      {selectedRecipe.hindiTitle} &bull; Precision Craft Guide
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-serif font-bold text-dark-brown mt-1">
                      {selectedRecipe.title}
                    </h2>
                    <p className="text-sm text-dark-brown/75 mt-2 leading-relaxed font-sans">
                      {selectedRecipe.summary}
                    </p>
                  </div>

                  {/* Step-by-Step Kadhai Procedure */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-dark-brown/80 flex items-center gap-1.5">
                      <ChefHat className="w-4 h-4 text-saffron" />
                      Step-by-Step Hearth Execution
                    </h3>
                    {selectedRecipe.steps.map((step, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/70 flex gap-4"
                      >
                        <div className="w-8 h-8 rounded-full bg-dark-brown text-gold font-serif font-bold text-sm flex items-center justify-center shrink-0">
                          {i + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h4 className="font-serif font-bold text-sm text-dark-brown">
                              {step.title}
                            </h4>
                            <span className="text-[11px] font-mono text-saffron flex items-center gap-1 shrink-0">
                              <Clock className="w-3 h-3" />
                              {step.duration}
                            </span>
                          </div>
                          <p className="text-xs text-dark-brown/75 leading-relaxed">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Ustad Troubleshooting Secret */}
                  <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block">
                        Ustad Ramkishan&apos;s Golden Rule
                      </span>
                      <p className="text-xs text-emerald-950/85 mt-1 leading-relaxed italic">
                        &ldquo;{selectedRecipe.ustadSecret}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                {/* Skip Cooking CTA */}
                <div className="p-5 rounded-2xl bg-gradient-to-r from-dark-brown to-[#4A2E25] text-cream flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Short on Time Today?
                    </span>
                    <h4 className="font-serif font-bold text-lg text-cream mt-0.5">
                      Order Fresh Morning Batch ({activeYield.label})
                    </h4>
                    <span className="text-xs text-cream/70">
                      Cooked at 5:30 AM in our copper hearths &bull; ₹{selectedRecipe.readyBatchPrice500g * activeYield.multiplier}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOrderReadyBatch(selectedRecipe)}
                    className={`shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md ${
                      addedId === selectedRecipe.id
                        ? 'bg-emerald-500 text-white'
                        : 'bg-saffron hover:bg-gold hover:text-dark-brown text-white'
                    }`}
                  >
                    {addedId === selectedRecipe.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        Added Morning Batch!
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        Order Ready Box
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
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

export default function RecipesClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <RecipesContent />
      </WishlistProvider>
    </CartProvider>
  );
}
