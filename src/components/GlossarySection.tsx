'use client';

import React, { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';

interface GlossaryTerm {
  id: string;
  term: string;
  hindi: string;
  category: 'Techniques' | 'Ingredients' | 'Tools';
  meaning: string;
  originNote: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'gl-bilona',
    term: 'Bilona Ghee',
    hindi: 'बिलोना घी',
    category: 'Techniques',
    meaning: 'Hand-churned clarified butter made by setting whole A2 cow milk into curd, churning bi-directionally with a wooden rod, and slow-simmering the white makhan.',
    originNote: 'Vedic dairy craft yielding high aroma RM values above 31.',
  },
  {
    id: 'gl-chashni',
    term: '1-Tar Chashni',
    hindi: 'एक तार चाशनी',
    category: 'Techniques',
    meaning: 'Single-thread sugar syrup stage where a cooled drop pulled between thumb and forefinger stretches cleanly into one unbroken hairline strand.',
    originNote: 'Precision benchmark for satin-smooth Kaju Katli & crisp Jalebi.',
  },
  {
    id: 'gl-vark',
    term: 'Chandi Vark',
    hindi: 'चाँदी वर्क',
    category: 'Ingredients',
    meaning: 'Ultra-thin edible 99.99% fine silver leaf hammered inside sterile food-grade German parchment sheets for 100% vegetarian purity.',
    originNote: 'Adds cooling Ayurvedic prestige to diamond barfis and royal rolls.',
  },
  {
    id: 'gl-khoya',
    term: 'Danedar Khoya',
    hindi: 'दानेदार खोया',
    category: 'Ingredients',
    meaning: 'Slow-reduced whole milk solids with a rich granular texture formed by simmering buffalo milk for hours inside thick cast-iron kadhais.',
    originNote: 'Heart of caramelized Mathura Peda and moist Kalakand.',
  },
  {
    id: 'gl-jhari',
    term: '00-Gauge Jhari',
    hindi: 'बारीक झारी',
    category: 'Tools',
    meaning: 'Finely perforated copper frying ladle tapped rhythmically above bubbling cow ghee to form pinhead-sized pearls of Motichoor boondi.',
    originNote: 'Mastery of wrist rhythm defines Varanasi ladoo tenderness.',
  },
  {
    id: 'gl-nolen',
    term: 'Nolen Gur',
    hindi: 'নোলেন গুড়',
    category: 'Ingredients',
    meaning: 'Aromatic winter date-palm sap harvested strictly before dawn in Bengal and reduced into smoky amber jaggery syrup.',
    originNote: 'Signature seasonal sweetener for heritage Kolkata Sondesh.',
  },
  {
    id: 'gl-tagar',
    term: 'Tagar (Boora)',
    hindi: 'तगार / बूरा',
    category: 'Ingredients',
    meaning: 'Coarse, sandy crystalline desi sugar stirred dry over flame to give ladoos and pedas a delicate melt-on-tongue crunch instead of syrup chewiness.',
    originNote: 'Essential finish for Besan Ladoo and Braj Mathura Peda.',
  },
  {
    id: 'gl-ukadiche',
    term: 'Ukadiche',
    hindi: 'उकडीचे',
    category: 'Techniques',
    meaning: 'Traditional steamed rice-flour dumpling preparation where pleated modaks are filled with fresh grated coconut, organic jaggery, and cardamom.',
    originNote: 'Auspicious Ganesh Chaturthi bhog technique.',
  },
];

const CATEGORIES = ['All', 'Techniques', 'Ingredients', 'Tools'] as const;

export default function GlossarySection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const visibleTerms =
    activeCategory === 'All'
      ? GLOSSARY_TERMS
      : GLOSSARY_TERMS.filter((t) => t.category === activeCategory);

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50/40 via-white to-cream border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/25 text-saffron text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            Language of the Copper Hearth
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
            Interactive Halwai Culinary Glossary
          </h2>
          <p className="mt-3 text-sm md:text-base text-dark-brown/70 font-sans">
            Decode the traditional terms, dairy alchemy, and heirloom tools our ustads mention across every recipe and live batch card.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-dark-brown text-gold shadow-md'
                  : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-50'
              }`}
            >
              {cat === 'All' ? 'All Culinary Terms' : cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleTerms.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-saffron/10 text-saffron border border-saffron/20 text-[10px] font-bold">
                    {entry.category}
                  </span>
                  <span className="text-xs font-medium text-dark-brown/60">{entry.hindi}</span>
                </div>
                <h3 className="font-serif font-bold text-lg text-dark-brown mb-1.5">
                  {entry.term}
                </h3>
                <p className="text-xs text-dark-brown/75 leading-relaxed">
                  {entry.meaning}
                </p>
              </div>

              <div className="pt-3 border-t border-amber-100 text-[11px] text-emerald-800 font-medium flex items-start gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
                <span>{entry.originNote}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
