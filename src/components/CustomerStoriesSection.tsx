'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Star, Plus, Check, MapPin, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface PatronStory {
  id: string;
  hostName: string;
  city: string;
  occasion: 'Weddings' | 'Diwali & Festivals' | 'Homecomings' | 'Griha Pravesh';
  headline: string;
  quote: string;
  boxName: string;
  boxPrice: number;
  image: string;
}

const STORIES: PatronStory[] = [
  {
    id: 'st-1',
    hostName: 'The Rathore Family',
    city: 'Udaipur',
    occasion: 'Weddings',
    headline: '220 Gold-Embossed Velvet Hampers at Jagmandir',
    quote: 'Every guest asked where the Kaju Katli came from. The monogrammed crimson velvet sleeves matched our wedding invites flawlessly.',
    boxName: 'Rathore Wedding Classic 24-pc Velvet Box',
    boxPrice: 1650,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
  },
  {
    id: 'st-2',
    hostName: 'Dr. Kavita & Sanjay Rao',
    city: 'Bengaluru',
    occasion: 'Diwali & Festivals',
    headline: 'Sugar-Free Diwali That Elders Actually Loved',
    quote: 'Our parents never touch regular mithai. The Anjeer & Medjool Khajur boxes disappeared on Laxmi Puja evening itself.',
    boxName: 'Zero-Sugar Festive Wellness Assortment (750g)',
    boxPrice: 890,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=700',
  },
  {
    id: 'st-3',
    hostName: 'Meera & Siddharth Nair',
    city: 'London / Mumbai',
    occasion: 'Homecomings',
    headline: 'Varanasi Taste Carried Straight to Heathrow',
    quote: 'Two nitrogen-flushed Motichoor & Dalmoth tins arrived completely intact after our 9-hour flight. Pure ghee fragrance filled the flat!',
    boxName: 'NRI Vacuum-Sealed Nostalgia Duo (1.2 kg)',
    boxPrice: 1850,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=700',
  },
  {
    id: 'st-4',
    hostName: 'Arvind & Nidhi Tiwari',
    city: 'Varanasi',
    occasion: 'Griha Pravesh',
    headline: 'Dawn Chappan Bhog Delivered Before 7:00 AM',
    quote: 'Our priest praised the purity of the Mathura Peda and Makhan Mishri pot. Knowing it was prepared barefoot in bronze kadhais brought peace.',
    boxName: 'Griha Pravesh Chappan Bhog & Peda Platter',
    boxPrice: 1490,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=700',
  },
];

const FILTERS = ['All', 'Weddings', 'Diwali & Festivals', 'Homecomings', 'Griha Pravesh'] as const;

export default function CustomerStoriesSection() {
  const { addCustomHamperToCart } = useCart();
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [addedId, setAddedId] = useState<string | null>(null);

  const visibleStories =
    activeFilter === 'All'
      ? STORIES
      : STORIES.filter((story) => story.occasion === activeFilter);

  const handleRecreateBox = (story: PatronStory) => {
    addCustomHamperToCart({
      name: story.boxName,
      boxSize: `Inspired by ${story.hostName} (${story.occasion})`,
      boxTheme: `Patron Story • ${story.city}`,
      price: story.boxPrice,
      slots: [story.boxName, `Occasion: ${story.occasion}`, 'Signature Pure Cow Ghee'],
      giftMessage: `Recreated from ${story.hostName}'s ${story.occasion} celebration.`,
      recipientName: 'Modern Sweets Patron',
      image: story.image,
    });
    setAddedId(story.id);
    setTimeout(() => setAddedId(null), 2200);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-cream via-white to-amber-50/40 border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/25 text-saffron text-xs font-semibold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5" />
            Shared Around Family Tables
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
            Royal Patron Celebrations &amp; Stories
          </h2>
          <p className="mt-3 text-sm md:text-base text-dark-brown/70 font-sans">
            See how families across India and abroad brought Modern Sweets to their proudest milestones — and recreate their exact box in one click.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeFilter === filter
                  ? 'bg-dark-brown text-gold shadow-md'
                  : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-50'
              }`}
            >
              {filter === 'All' ? 'All Celebrations' : filter}
            </button>
          ))}
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleStories.map((story) => {
            const isAdded = addedId === story.id;
            return (
              <div
                key={story.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-amber-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-cream">
                    <Image
                      src={story.image}
                      alt={story.headline}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-dark-brown/85 backdrop-blur-md text-[10px] font-bold text-gold">
                      {story.occasion}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-dark-brown/65">
                      <span className="flex items-center gap-1 font-semibold">
                        <MapPin className="w-3 h-3 text-saffron" />
                        {story.city}
                      </span>
                      <span className="flex items-center gap-0.5 text-gold">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-base text-dark-brown leading-snug">
                      {story.headline}
                    </h3>

                    <p className="text-xs text-dark-brown/75 italic leading-relaxed">
                      &ldquo;{story.quote}&rdquo;
                    </p>

                    <div className="text-[11px] font-bold text-saffron">
                      — {story.hostName}
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-3 border-t border-amber-100 bg-cream/40 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-dark-brown truncate pr-2 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-saffron shrink-0" />
                      {story.boxName}
                    </span>
                    <span className="font-serif font-bold text-dark-brown shrink-0">
                      ₹{story.boxPrice}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRecreateBox(story)}
                    className={`w-full py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Added to Bag!
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        Recreate This Box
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
