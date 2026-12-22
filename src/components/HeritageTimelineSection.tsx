'use client';

import React, { useState } from 'react';
import { History, Sparkles, Award, MapPin } from 'lucide-react';

interface Milestone {
  year: string;
  era: string;
  title: string;
  location: string;
  description: string;
  highlight: string;
}

const MILESTONES: Milestone[] = [
  {
    year: '1985',
    era: 'First Flame',
    title: 'The Single Copper Kadhai Near Dashashwamedh Ghat',
    location: 'Varanasi, Uttar Pradesh',
    description: 'Ustad Ramkishan’s father opens a modest dawn stall serving pure cow ghee Motichoor Ladoo and hot saffron Jalebi to temple pilgrims.',
    highlight: 'Hand-churned Bilona ghee sourced from Braj dairy families',
  },
  {
    year: '1998',
    era: 'Capital Flagship',
    title: 'Kinari Bazaar & Connaught Place Boutique Opening',
    location: 'New Delhi',
    description: 'Expands beyond Varanasi with a dedicated cold-pulsed Goan cashew slab and pure vegetarian parchment Chandi Vark craft room.',
    highlight: 'Introduced 4mm diamond-cut Shahi Kaju Katli',
  },
  {
    year: '2006',
    era: 'Purity Standard',
    title: 'ISO 22000 & Dawn Chemical Milk Testing Lab',
    location: 'Central Kitchen Hub',
    description: 'Formalizes strict zero-adulteration testing before every 5:00 AM milk batch enters the hearths — rejecting starch, urea, and palm oil permanently.',
    highlight: 'First traditional halwai house publishing daily batch proofs',
  },
  {
    year: '2014',
    era: 'Royal Atelier',
    title: 'Destination Wedding Trousseaus & Brassware Guild',
    location: 'Jaipur & Udaipur',
    description: 'Partners with Saharanpur woodcarvers and Moradabad brasssmiths to craft heirloom keepsake boxes and on-site live Rabdi-Jalebi counters.',
    highlight: 'Over 1,200+ luxury Indian weddings catered',
  },
  {
    year: '2020',
    era: 'Global Bridge',
    title: 'Nitrogen-Flushed Vacuum Tins & NRI Air-Express',
    location: 'USA, UK, UAE, Canada & Australia',
    description: 'Engineers triple-layer metallic barrier tins that lock 30-day ambient freshness without a single drop of artificial preservative.',
    highlight: 'Doorstep deliveries across 38+ international destinations',
  },
  {
    year: '2026',
    era: 'Living Heritage',
    title: 'Modern Digital Flagship & Halwai Academy',
    location: 'Pan-India & Online',
    description: 'Launches live kadhai batch tracking, zero-sugar wellness apothecary, QR voice blessing cards, and weekend Ustad-led masterclasses.',
    highlight: '41 years of pure cow ghee craft preserved for the next generation',
  },
];

export default function HeritageTimelineSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const current = MILESTONES[activeIndex];

  return (
    <section className="py-20 bg-gradient-to-b from-cream via-amber-50/40 to-white border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/25 text-saffron text-xs font-semibold uppercase tracking-wider mb-3">
            <History className="w-3.5 h-3.5" />
            Four Decades of Sweet Craft
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
            Our Heritage Journey: 1985 – 2026
          </h2>
          <p className="mt-3 text-sm md:text-base text-dark-brown/70 font-sans">
            Select any milestone year to explore how a single morning kadhai grew into India&apos;s trusted heirloom confectionery house.
          </p>
        </div>

        {/* Interactive Year Track */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
          {MILESTONES.map((ms, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={ms.year}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-serif font-bold transition-all border ${
                  isActive
                    ? 'bg-dark-brown text-gold border-gold shadow-lg scale-105'
                    : 'bg-white text-dark-brown border-amber-200 hover:border-saffron/50'
                }`}
              >
                {ms.year}
              </button>
            );
          })}
        </div>

        {/* Featured Milestone Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-200/80 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-amber-100 pb-6 md:pb-0 md:pr-8">
            <span className="text-xs font-bold uppercase tracking-widest text-saffron block mb-1">
              {current.era}
            </span>
            <div className="text-6xl sm:text-7xl font-serif font-black text-dark-brown tracking-tight">
              {current.year}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-dark-brown/65 mt-3">
              <MapPin className="w-3.5 h-3.5 text-saffron" />
              {current.location}
            </span>
          </div>

          <div className="md:col-span-8 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown leading-snug">
              {current.title}
            </h3>
            <p className="text-sm text-dark-brown/75 leading-relaxed font-sans">
              {current.description}
            </p>
            <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex items-center gap-2.5 text-xs font-semibold text-dark-brown">
              <Award className="w-4 h-4 text-saffron shrink-0" />
              <span>{current.highlight}</span>
            </div>
            <div className="flex items-center justify-between pt-2 text-[11px] text-dark-brown/55">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-saffron" />
                Milestone {activeIndex + 1} of {MILESTONES.length}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev - 1 + MILESTONES.length) % MILESTONES.length)}
                  className="px-3 py-1 rounded-full bg-cream border border-amber-200 font-bold text-dark-brown hover:bg-amber-100"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % MILESTONES.length)}
                  className="px-3 py-1 rounded-full bg-dark-brown text-gold font-bold hover:bg-saffron hover:text-white transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
