'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Flame, ShieldCheck, Check, Plus, Sun } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface BhogPlatter {
  id: string;
  name: string;
  occasion: string;
  itemsCount: string;
  vesselType: string;
  price: number;
  image: string;
  description: string;
  sacredNote: string;
}

const BHOG_PLATTERS: BhogPlatter[] = [
  {
    id: 'bhog-chappan',
    name: 'Maha Chappan Bhog Sacred Thali',
    occasion: 'Griha Pravesh, Satyanarayan Puja & Annakut',
    itemsCount: '56 Miniature Delicacies (2.2 kg)',
    vesselType: 'Sanctified Brass & Leaf Platter',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
    description: 'Traditional 56-item miniature bhog arrangement including Mathura Peda, Makhan Mishri, Panchamrit dry fruits, saffron laddoos, and crisp mathri.',
    sacredNote: 'Prepared barefoot after morning Ganga Jal purification at 5:30 AM.',
  },
  {
    id: 'bhog-ganesh',
    name: '21 Ukadiche & Kesar Mawa Modak Box',
    occasion: 'Sankashti Chaturthi & Ganesh Sthapana',
    itemsCount: '21 Sanctified Modaks (850g)',
    vesselType: 'Banana-Leaf Lined Shagun Box',
    price: 780,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=700',
    description: 'Velvety khoya, organic jaggery, roasted poppy seed, and green cardamom modaks blessed for auspicious beginnings.',
    sacredNote: 'Zero refined sugar variant crafted with Kolhapuri organic jaggery.',
  },
  {
    id: 'bhog-hanuman',
    name: 'Mangalvar Sankat Mochan Besan & Boondi Prasad',
    occasion: 'Tuesday & Saturday Temple Offerings',
    itemsCount: '24 Hand-Rolled Ladoos (1 kg)',
    vesselType: 'Eco-Sattvic Sal Leaf Sealed Box',
    price: 620,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=700',
    description: 'Coarse chana dal besan roasted slowly in pure A2 cow ghee with melon seeds and saffron boondi pearls.',
    sacredNote: 'Cooked in dedicated Sattvic bronze kadhais strictly untouched by savories.',
  },
  {
    id: 'bhog-krishna',
    name: 'Braj Makhan Mishri & Peda Bhog Pot',
    occasion: 'Janmashtami, Ekadashi & Vrat Fasting',
    itemsCount: '800g Matki & Peda Combo',
    vesselType: 'Hand-Painted Clay Matki (Earthen Pot)',
    price: 690,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=700',
    description: 'Fresh hand-churned unsalted white butter studded with rock crystal mishri, tulsi leaves, and caramelized Mathura peda.',
    sacredNote: '100% Vrat & Ekadashi compliant with zero grain or flour.',
  },
];

export default function TempleBhogSection() {
  const { addCustomHamperToCart } = useCart();
  const [addedIds, setAddedIds] = useState<string[]>([]);

  const handleOrderBhog = (bhog: BhogPlatter) => {
    addCustomHamperToCart({
      name: `${bhog.name} [Sanctified Sattvic Bhog]`,
      boxSize: bhog.itemsCount,
      boxTheme: bhog.vesselType,
      price: bhog.price,
      slots: [bhog.occasion, 'Dedicated Sattvic Bronze Hearth', bhog.sacredNote],
      giftMessage: `Sacred Puja Bhog for ${bhog.occasion}. Prepared under strict Sattvic discipline.`,
      recipientName: 'Auspicious Puja Offering',
      image: bhog.image,
    });

    setAddedIds((prev) => [...prev, bhog.id]);
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((id) => id !== bhog.id));
    }, 2400);
  };

  return (
    <section id="temple-bhog" className="py-20 bg-gradient-to-b from-cream via-orange-50/40 to-cream border-t border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/30 text-saffron text-xs font-semibold uppercase tracking-wider mb-4">
            <Sun className="w-3.5 h-3.5" />
            Shuddh Sattvic Temple Discipline
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
            Sanctified Temple Bhog & Chappan Bhog
          </h2>
          <p className="mt-4 text-base md:text-lg text-dark-brown/70 font-sans leading-relaxed">
            Sacred offerings demand uncompromising spiritual and culinary purity. Prepared in isolated bronze kadhais with Vedic A2 Bilona cow ghee, crystal mishri, and zero salt or savory cross-contact.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BHOG_PLATTERS.map((bhog) => {
            const isAdded = addedIds.includes(bhog.id);
            return (
              <div
                key={bhog.id}
                className="bg-white rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 border border-amber-200/80 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-44 rounded-2xl overflow-hidden mb-4 bg-cream">
                    <Image
                      src={bhog.image}
                      alt={bhog.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-dark-brown/85 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-gold flex items-center gap-1">
                      <Flame className="w-3 h-3 text-saffron" />
                      {bhog.itemsCount}
                    </div>
                  </div>

                  <span className="text-[11px] font-bold uppercase tracking-wider text-saffron block mb-1">
                    {bhog.occasion}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-dark-brown mb-2 leading-snug">
                    {bhog.name}
                  </h3>
                  <p className="text-xs text-dark-brown/75 leading-relaxed mb-4">
                    {bhog.description}
                  </p>

                  <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/60 text-[11px] text-dark-brown/80 flex items-start gap-2 mb-5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{bhog.sacredNote}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-amber-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-dark-brown/50 block">{bhog.vesselType}</span>
                    <div className="text-xl font-serif font-bold text-dark-brown">
                      ₹{bhog.price}
                    </div>
                  </div>

                  <button
                    onClick={() => handleOrderBhog(bhog)}
                    disabled={isAdded}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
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
                        Book Bhog
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
