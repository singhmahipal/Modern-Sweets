'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Package, Layers, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface BoxVessel {
  id: string;
  name: string;
  tagline: string;
  finish: string;
  image: string;
  layers: { layer: string; spec: string }[];
  bestFor: string;
}

const VESSELS: BoxVessel[] = [
  {
    id: 'ves-sheesham',
    name: 'Saharanpur Carved Sheesham Jewel Chest',
    tagline: 'Hand-carved solid rosewood exterior with velvet mithai tray insert',
    finish: 'Matte Waxed Sheesham + Brass Clasp',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
    layers: [
      { layer: 'Outer Keepsake Shell', spec: 'Seasoned Sheesham wood inlaid with lotus brass filigree' },
      { layer: 'Removable Mithai Cradle', spec: 'Food-grade crimson velvet partition insert converts cleanly into a bangle/jewelry box' },
      { layer: 'Inner Freshness Barrier', spec: 'BPA-free vacuum tray sealed with natural Sal-leaf aroma parchment' },
      { layer: 'Blessing Scroll Sleeve', spec: 'Deckle-edge cotton card tucked under satin ribbon inside lid' },
    ],
    bestFor: 'Milestone Weddings, Anniversary Keepsakes & C-Suite Gifting',
  },
  {
    id: 'ves-brocade',
    name: 'Banarasi Zari Silk Shagun Trunk',
    tagline: 'Woven Varanasi brocade silk wrapped over rigid archival millboard',
    finish: 'Crimson & Gold Zari Brocade',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=700',
    layers: [
      { layer: 'Outer Textile Wrap', spec: 'Authentic power-loom Banarasi jacquard cloth with stain-resistant shield' },
      { layer: 'Magnetic Closure Flap', spec: 'Hidden neodymium locks for effortless ceremonial unveiling' },
      { layer: 'Airtight Food Chamber', spec: 'Nitrogen-buffered silver-barrier cavity locking 25-day softness' },
      { layer: 'Custom Crest Badge', spec: 'Laser-etched brass family emblem mounted cleanly atop center silk' },
    ],
    bestFor: 'Diwali Family Visits, Rakhi Hampers & Destination Trousseaus',
  },
  {
    id: 'ves-ecotin',
    name: 'Royal Botanical Sal-Leaf Steel Tin',
    tagline: 'Zero-plastic reusable food-grade brushed steel tin built for air travel',
    finish: 'Matte Gold & Emerald Brushed Tin',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=700',
    layers: [
      { layer: 'Pressurized Metal Body', spec: 'Crush-proof brushed tin withstanding checked luggage & cargo hops' },
      { layer: 'Natural Sal-Leaf Disc', spec: 'Traditional aromatic forest leaf separator beneath bottom sweet layer' },
      { layer: 'Oxygen-Absorbing Sachet', spec: 'Food-safe iron mineral packet preserving fresh cow-ghee aroma' },
      { layer: 'Tamper-Evident Gold Seal', spec: 'Numbered batch stamp listing time and Ustad signature' },
    ],
    bestFor: 'NRI Air-Express, Everyday Indulgence & Eco Tin Return Exchange',
  },
];

export default function BoxCraftGallery() {
  const [selectedVessel, setSelectedVessel] = useState<BoxVessel>(VESSELS[0]);

  return (
    <section className="py-20 bg-gradient-to-b from-white via-cream to-amber-50/30 border-t border-b border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/25 text-saffron text-xs font-semibold uppercase tracking-wider mb-4">
            <Package className="w-3.5 h-3.5" />
            The Unboxing Ritual
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
            Four-Layer Craft &amp; Keepsake Architecture
          </h2>
          <p className="mt-4 text-base md:text-lg text-dark-brown/70 font-sans">
            Opening a Modern Sweets box feels like unveiling family heirlooms. Inspect every protective and ceremonial layer inside our signature vessels.
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {VESSELS.map((vessel) => (
            <button
              key={vessel.id}
              type="button"
              onClick={() => setSelectedVessel(vessel)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                selectedVessel.id === vessel.id
                  ? 'bg-dark-brown text-gold shadow-md'
                  : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-50'
              }`}
            >
              {vessel.name}
            </button>
          ))}
        </div>

        {/* Vessel Inspector */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-cream shadow-inner">
            <Image
              src={selectedVessel.image}
              alt={selectedVessel.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md p-3 rounded-xl text-cream border border-gold/30">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold block">
                Material Architecture
              </span>
              <span className="text-xs font-semibold">{selectedVessel.finish}</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                Signature Vessel Blueprint
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown">
                {selectedVessel.name}
              </h3>
              <p className="text-xs sm:text-sm text-dark-brown/75 mt-1.5">
                {selectedVessel.tagline}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-dark-brown/80 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-saffron" />
                Inside the 4 Protective &amp; Ceremonial Layers:
              </h4>
              {selectedVessel.layers.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/70 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-dark-brown block">{item.layer}</span>
                    <span className="text-xs text-dark-brown/70">{item.spec}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-amber-100">
              <span className="text-xs font-semibold text-dark-brown flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-saffron" />
                Recommended For: {selectedVessel.bestFor}
              </span>
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                Food-Grade Certified
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
