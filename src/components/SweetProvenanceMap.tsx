'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, MapPin, Compass, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface ProvenanceItem {
  id: string;
  name: string;
  state: string;
  region: string;
  centuryOrigin: string;
  image: string;
  halwaiSecret: string;
  lore: string;
  price: number;
  sweetWeight: string;
}

const REGIONS = ['All India', 'Uttar Pradesh & Awadh', 'Rajasthan & Marwar', 'Bengal & East', 'Madhya Pradesh & Malwa'];

const PROVENANCE_DATA: ProvenanceItem[] = [
  {
    id: 'prov-1',
    name: 'Kashi Kesar Malai Peda',
    state: 'Uttar Pradesh & Awadh',
    region: 'Varanasi Ghats & Mathura',
    centuryOrigin: '16th Century Braj Tradition',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=600',
    halwaiSecret: 'Buffalo milk slow-simmered over wood embers for 6 hours until golden caramel khoya forms.',
    lore: 'Offered at early dawn prayers along the sacred ghats of Varanasi for spiritual shubh beginnings.',
    price: 440,
    sweetWeight: '500g Box',
  },
  {
    id: 'prov-2',
    name: 'Bespoke Mewari Kesar Ghewar',
    state: 'Rajasthan & Marwar',
    region: 'Jaipur & Jodhpur Royals',
    centuryOrigin: '17th Century Rajputana Court',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=600',
    halwaiSecret: 'Honeycombed disc fried precisely in bubbling ghee, drenched in saffron-cardamom syrup & clotted malai.',
    lore: 'Prepared traditionally during monsoon Teej to honor cloudbursts and royal queens in the Thar palace.',
    price: 680,
    sweetWeight: '700g Royal Disc',
  },
  {
    id: 'prov-3',
    name: 'Shaptahik Nolen Gur Sondesh',
    state: 'Bengal & East',
    region: 'Nadia & Kolkata Lanes',
    centuryOrigin: '18th Century Zamindar Kitchens',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
    halwaiSecret: 'Fresh cow chhena kneaded with wild date-palm jaggery sap collected before sunrise.',
    lore: 'Celebrated as Bengal&apos;s winter crown jewel, delicately stamped with wooden conch and lotus dies.',
    price: 520,
    sweetWeight: '400g Hand-Stamped Box',
  },
  {
    id: 'prov-4',
    name: 'Malwa Shahi Gulab Jamun & Sev',
    state: 'Madhya Pradesh & Malwa',
    region: 'Indore & Ratlam Hearth',
    centuryOrigin: '19th Century Holkar Era',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600',
    halwaiSecret: 'Paneer-khoya spheres soaked in rose water paired with crispy spicy clove-dusted Ratlami Sev.',
    lore: 'Born out of the legendary midnight Sarafa Bazaar tradition combining intense sweet and spicy harmony.',
    price: 480,
    sweetWeight: '600g Duet Platter',
  },
];

export default function SweetProvenanceMap() {
  const { addCustomHamperToCart } = useCart();
  const [activeRegion, setActiveRegion] = useState('All India');
  const [selectedItem, setSelectedItem] = useState<ProvenanceItem>(PROVENANCE_DATA[0]);
  const [addedItem, setAddedItem] = useState<string | null>(null);

  const filteredItems = activeRegion === 'All India'
    ? PROVENANCE_DATA
    : PROVENANCE_DATA.filter((item) => item.state === activeRegion);

  const handleAddOriginDelicacy = (item: ProvenanceItem) => {
    addCustomHamperToCart({
      name: `${item.name} (${item.region} Heritage)`,
      boxSize: item.sweetWeight,
      boxTheme: `${item.region} Royal Seal`,
      price: item.price,
      slots: [item.name, 'Artisanal Batch', 'Regional Heritage Certificate'],
      giftMessage: `Origin delicacy from ${item.region} (${item.centuryOrigin}).`,
      recipientName: 'Connoisseur of Heritage Sweets',
      image: item.image,
    });

    setAddedItem(item.id);
    setTimeout(() => {
      setAddedItem(null);
    }, 2200);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50/40 via-cream to-amber-50/30 border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/20 text-saffron text-xs font-semibold uppercase tracking-wider mb-4">
            <Compass className="w-3.5 h-3.5" />
            Geographical Indication & Regional Roots
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
            The Interactive Mithai Provenance Map
          </h2>
          <p className="mt-4 text-base md:text-lg text-dark-brown/70 font-sans leading-relaxed">
            Every sweet in our kadhai carries the geographical terroir of India&apos;s ancient kingdoms. Explore where your favorite recipe was born and the royal courts that perfected it.
          </p>
        </div>

        {/* Region Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {REGIONS.map((region) => (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeRegion === region
                  ? 'bg-dark-brown text-gold shadow-md'
                  : 'bg-white text-dark-brown/80 border border-amber-200 hover:border-saffron/40 hover:bg-cream'
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Interactive Dual Split Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Cards List */}
          <div className="lg:col-span-5 space-y-4">
            {filteredItems.map((item) => {
              const isSelected = selectedItem.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 flex items-center gap-4 bg-white shadow-sm hover:shadow-md ${
                    isSelected
                      ? 'border-saffron ring-2 ring-saffron/20 bg-amber-50/50'
                      : 'border-amber-200/70 hover:border-amber-300'
                  }`}
                >
                  <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-cream">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] text-saffron font-bold uppercase tracking-wider mb-1">
                      <MapPin className="w-3 h-3" />
                      {item.region}
                    </div>
                    <h3 className="font-serif font-bold text-base text-dark-brown truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-dark-brown/60 mt-0.5 truncate">
                      {item.centuryOrigin}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-serif font-bold text-sm text-dark-brown block">
                      ₹{item.price}
                    </span>
                    <span className="text-[10px] text-dark-brown/50">
                      {item.sweetWeight}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Deep Terroir Spotlight Feature */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-200/80">
            <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden mb-6 shadow-inner bg-cream">
              <Image
                src={selectedItem.image}
                alt={selectedItem.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-gold flex items-center gap-2 border border-gold/30">
                <Compass className="w-3.5 h-3.5 text-saffron" />
                <span>Terroir: {selectedItem.region}</span>
              </div>
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-dark-brown shadow-md">
                {selectedItem.centuryOrigin}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-saffron uppercase tracking-wider">
                    {selectedItem.state}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown mt-0.5">
                    {selectedItem.name}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-serif font-bold text-dark-brown">
                    ₹{selectedItem.price}
                  </div>
                  <span className="text-xs text-dark-brown/50">{selectedItem.sweetWeight}</span>
                </div>
              </div>

              {/* Lore Quote */}
              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/60 text-xs sm:text-sm text-dark-brown/85 font-serif italic leading-relaxed">
                &ldquo;{selectedItem.lore}&rdquo;
              </div>

              {/* Halwai Secret */}
              <div className="pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-dark-brown flex items-center gap-1.5 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-saffron" />
                  Generational Halwai Secret
                </span>
                <p className="text-xs sm:text-sm text-dark-brown/70 leading-relaxed font-sans">
                  {selectedItem.halwaiSecret}
                </p>
              </div>

              {/* Add Delicacy to Cart CTA */}
              <div className="pt-4 border-t border-amber-100 flex items-center justify-between">
                <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Authentic Origin Certified
                </span>

                <button
                  onClick={() => handleAddOriginDelicacy(selectedItem)}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all shadow-sm ${
                    addedItem === selectedItem.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
                  }`}
                >
                  {addedItem === selectedItem.id ? (
                    'Added Heritage Box!'
                  ) : (
                    <>
                      Order From This Terroir
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
