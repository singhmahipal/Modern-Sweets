'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ChefHat,
  Award,
  Flame,
  MapPin,
  Sparkles,
  Check,
  Plus,
  ShieldCheck,
  Clock,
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

interface MasterHalwai {
  id: string;
  name: string;
  title: string;
  lineage: string;
  yearsExperience: number;
  hearthStation: string;
  specialty: string;
  signatureSweet: string;
  signaturePrice: number;
  signatureWeight: string;
  philosophy: string;
  image: string;
  awards: string[];
}

const MASTER_HALWAIS: MasterHalwai[] = [
  {
    id: 'ustad-ramkishan',
    name: 'Ustad Ramkishan Halwai',
    title: 'Grand Master of Copper Kadhai & Boondi',
    lineage: '4th-Generation Dashashwamedh Lineage, Varanasi',
    yearsExperience: 38,
    hearthStation: 'Copper Kadhai #1 (5:00 AM Dawn Shift)',
    specialty: '00-Gauge Perforated Jhari Boondi & Saffron Syrups',
    signatureSweet: 'Ustad Ramkishan Heritage Motichoor Ladoo Reserve',
    signaturePrice: 460,
    signatureWeight: '500g Gold-Sealed Tin',
    philosophy: 'A true motichoor pearl must whisper sweetness on the tongue without clinging to your teeth; timing the jhari tap by the sound of bubbling cow ghee is everything.',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
    awards: ['All-India Heritage Culinary Honour 2019', 'Kashi Bhog Guild Elder'],
  },
  {
    id: 'master-gopi',
    name: 'Master Gopi Chand Gupta',
    title: 'Chief Cashew Confectioner & Vark Specialist',
    lineage: '3rd-Generation Kinari Bazaar Craft, Old Delhi',
    yearsExperience: 32,
    hearthStation: 'Marble Rolling Slab #2',
    specialty: 'Cold-Pulsed W180 Goan Cashew Fudge & Parchment Chandi Vark',
    signatureSweet: 'Master Gopi 24K Gold & Silver Vark Kaju Katli Chest',
    signaturePrice: 680,
    signatureWeight: '500g Jewel Box',
    philosophy: 'Cashews carry delicate mountain oils. Never rush the grinder and never over-boil chashni past a crisp single thread.',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=700',
    awards: ['National Artisan Sweet Award', 'Pure Vegetarian Vark Pioneer'],
  },
  {
    id: 'pandit-jagannath',
    name: 'Pandit Jagannath Sharma',
    title: 'Sanctified Chappan Bhog & Khoya Acharya',
    lineage: 'Braj Bhoomi Temple Kitchen Keeper, Mathura',
    yearsExperience: 35,
    hearthStation: 'Cast-Iron Ember Kadhai #4',
    specialty: 'Slow-Roasted Caramelized Buffalo Khoya & Tagar Pedas',
    signatureSweet: 'Mathura Lal Peda & Makhan Mishri Bhog Duo',
    signaturePrice: 540,
    signatureWeight: '600g Earthen & Sal-Leaf Platter',
    philosophy: 'Milk remembers the patience of the flame. Six hours of rhythmic iron-paddle stirring brings out nuttiness no flavoring bottle can imitate.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=700',
    awards: ['Vrindavan Seva Culinary Citation', 'Zero-Adulteration Custodian'],
  },
  {
    id: 'halwai-subhash',
    name: 'Halwai Subhash Chandra Das',
    title: 'Master of Fresh Cow Chhena & Bengali Sondesh',
    lineage: '3rd-Generation Bagbazar Misti House, Kolkata',
    yearsExperience: 29,
    hearthStation: 'Bronze Chhena Kneading Table #3',
    specialty: 'Wheel-Curd Cow Milk Chhena, Nolen Gur & Wooden Mould Sondesh',
    signatureSweet: 'Bagbazar Nolen Gur Sondesh & Kesar Sponge Platter',
    signaturePrice: 560,
    signatureWeight: '500g Lotus-Stamped Box',
    philosophy: 'Chhena is alive for only four hours after whey separation. Kneading with the heel of the palm gives Rasgulla its weightless bounce.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=700',
    awards: ['Bengal Heritage Misti Fellowship', 'Hand-Carved Mould Keeper'],
  },
];

function ArtisansContent() {
  const { addCustomHamperToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleOrderSignature = (artisan: MasterHalwai) => {
    addCustomHamperToCart({
      name: artisan.signatureSweet,
      boxSize: `${artisan.signatureWeight} • Signed by ${artisan.name}`,
      boxTheme: artisan.lineage,
      price: artisan.signaturePrice,
      slots: [
        `Crafted by: ${artisan.name}`,
        `Hearth: ${artisan.hearthStation}`,
        artisan.specialty,
      ],
      giftMessage: `Handcrafted signature batch by ${artisan.name}: "${artisan.philosophy}"`,
      recipientName: 'Patron of Halwai Craft',
      image: artisan.image,
    });

    setAddedId(artisan.id);
    setTimeout(() => setAddedId(null), 2200);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#38211A] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gold/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-6">
              <ChefHat className="w-3.5 h-3.5 text-saffron" />
              134+ Combined Years of Copper Kadhai Mastery
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              The Master Halwai Guild &amp; Living Lineages
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Every Modern Sweets box carries the unmistakable touch of generational Indian ustads who judge sugar-thread elasticity and khoya caramelization by sight, aroma, and ear.
            </p>
          </div>
        </section>

        {/* Artisans Grid */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {MASTER_HALWAIS.map((artisan) => {
              const isAdded = addedId === artisan.id;
              return (
                <div
                  key={artisan.id}
                  className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-amber-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-saffron/10 text-saffron border border-saffron/20 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {artisan.yearsExperience} Years of Mastery
                      </span>
                      <span className="text-[11px] font-bold text-dark-brown/65 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-saffron" />
                        {artisan.lineage}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center mb-6">
                      <div className="sm:col-span-5 relative h-48 rounded-2xl overflow-hidden bg-cream shadow-inner">
                        <Image
                          src={artisan.image}
                          alt={artisan.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, 240px"
                        />
                        <div className="absolute bottom-2 left-2 right-2 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-gold flex items-center gap-1">
                          <Flame className="w-3 h-3 text-saffron shrink-0" />
                          <span className="truncate">{artisan.hearthStation}</span>
                        </div>
                      </div>

                      <div className="sm:col-span-7 space-y-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-saffron block">
                          {artisan.title}
                        </span>
                        <h2 className="text-2xl font-serif font-bold text-dark-brown">
                          {artisan.name}
                        </h2>
                        <p className="text-xs text-dark-brown/75 leading-relaxed">
                          <strong className="text-dark-brown">Core Craft:</strong> {artisan.specialty}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {artisan.awards.map((award) => (
                            <span
                              key={award}
                              className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-bold text-dark-brown flex items-center gap-1"
                            >
                              <Award className="w-3 h-3 text-saffron" />
                              {award}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <blockquote className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/70 text-xs sm:text-sm font-serif italic text-dark-brown/85 leading-relaxed mb-6">
                      &ldquo;{artisan.philosophy}&rdquo;
                    </blockquote>
                  </div>

                  {/* Signature Batch CTA */}
                  <div className="pt-4 border-t border-amber-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-saffron flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Ustad&apos;s Signature Reserve
                      </span>
                      <div className="text-sm font-serif font-bold text-dark-brown">
                        {artisan.signatureSweet}
                      </div>
                      <span className="text-xs text-dark-brown/60">
                        {artisan.signatureWeight} &bull; <strong className="text-dark-brown">₹{artisan.signaturePrice}</strong>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOrderSignature(artisan)}
                      className={`shrink-0 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-sm ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Signature Box Added!
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Order Signature Box
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Guild Promise Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-50 via-cream to-orange-50 border border-gold/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0" />
              <p className="text-xs sm:text-sm text-dark-brown/85">
                <strong>Signed Batch Provenance Card:</strong> Every handcrafted gift box includes a stamped harvest &amp; kadhai card carrying the signature of the Master Halwai who finished your batch.
              </p>
            </div>
            <span className="shrink-0 px-4 py-1.5 rounded-full bg-dark-brown text-gold text-xs font-bold uppercase tracking-wider">
              Crafted With Honour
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

export default function ArtisansClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <ArtisansContent />
      </WishlistProvider>
    </CartProvider>
  );
}
