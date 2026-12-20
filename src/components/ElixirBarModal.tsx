'use client';

import React, { useState } from 'react';
import { X, Coffee, Sparkles, Check, Plus, ShieldCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface ElixirBarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ElixirItem {
  id: string;
  name: string;
  format: string;
  tastingNote: string;
  ingredients: string;
  price: number;
  tag: string;
}

const ELIXIRS: ElixirItem[] = [
  {
    id: 'elx-thandai',
    name: 'Banarasi Shahi Kesar Badam Thandai Syrup',
    format: '500ml Heavy Apothecary Glass Bottle (20 Servings)',
    tastingNote: 'Creamy cooling almond nectar spiked with black pepper, fennel, rose petals, and Pampore saffron.',
    ingredients: 'Mamra Almonds, Melon Seeds, Rose Petals, Vetiver, Mongra Saffron (Zero Bhang)',
    price: 490,
    tag: 'Serve Chilled',
  },
  {
    id: 'elx-badam-milk',
    name: 'Kashmiri Kesar Pista Instant Badam Milk Mix',
    format: '400g Hermetic Gold Tin (16 Warm Cups)',
    tastingNote: 'Velvety stone-milled roasted almond, pistachio, and cardamom powder ready in warm A2 milk.',
    ingredients: 'Blanched California Almonds, Green Pistachio, Turmeric Pinch, Saffron',
    price: 560,
    tag: 'Winter Immunity',
  },
  {
    id: 'elx-chai',
    name: 'Varanasi Kulhad Royal Masala Chai Blend',
    format: '250g Aroma-Lock Loose Leaf Tin (80 Cups)',
    tastingNote: 'Brisk second-flush Assam CTC blended with freshly pounded green cardamom, ginger, clove, and cinnamon.',
    ingredients: 'Assam Orthodox & CTC, Idukki Cardamom, Dry Ginger, Ceylon Cinnamon',
    price: 360,
    tag: 'High-Chai Pairing',
  },
  {
    id: 'elx-rose',
    name: 'Pushkar Damask Gulkand & Cardamom Cooler Syrup',
    format: '500ml Glass Bottle (22 Servings)',
    tastingNote: 'Sun-cooked Pushkar rose petal preserve blended smoothly for chilled rose milk, lassi, or kulfi topping.',
    ingredients: 'Sun-Cooked Chaiti Rose Petals, Rock Crystal Mishri, Vetiver Extract',
    price: 420,
    tag: 'Zero Artificial Essence',
  },
];

export default function ElixirBarModal({ isOpen, onClose }: ElixirBarModalProps) {
  const { addCustomHamperToCart } = useCart();
  const [sweetnessPref, setSweetnessPref] = useState<'Traditional Rich' | 'Mild Light-Sweet'>('Traditional Rich');
  const [addedId, setAddedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAddElixir = (item: ElixirItem) => {
    addCustomHamperToCart({
      name: `${item.name} [${sweetnessPref}]`,
      boxSize: item.format,
      boxTheme: `Halwai Elixir Bar • ${item.tag}`,
      price: item.price,
      slots: [item.ingredients, `Sweetness Profile: ${sweetnessPref}`],
      giftMessage: item.tastingNote,
      recipientName: 'Royal Beverage Connoisseur',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=600',
    });

    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gold/30 flex flex-col">
        <div className="relative bg-gradient-to-r from-dark-brown via-[#4E342E] to-dark-brown p-6 text-cream rounded-t-3xl border-b border-gold/30">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-2">
            <Coffee className="w-3.5 h-3.5 text-gold" />
            Royal Thandai &amp; Chai Elixir Bar
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Artisanal Kesar Milk, Thandai &amp; Chai Tins
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Crafted with real ground nuts, whole spices, and zero synthetic essences — curated to pour alongside your mithai.
          </p>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200">
            <span className="text-xs font-bold text-dark-brown flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-saffron" />
              Preferred Elixir Sweetness Profile:
            </span>
            <div className="flex gap-2">
              {(['Traditional Rich', 'Mild Light-Sweet'] as const).map((pref) => (
                <button
                  key={pref}
                  type="button"
                  onClick={() => setSweetnessPref(pref)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    sweetnessPref === pref
                      ? 'bg-dark-brown text-gold shadow-sm'
                      : 'bg-white text-dark-brown border border-amber-200'
                  }`}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ELIXIRS.map((item) => {
              const isAdded = addedId === item.id;
              return (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl border border-amber-200/80 bg-cream/30 flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-saffron/10 border border-saffron/20 text-[10px] font-bold text-saffron">
                        {item.tag}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-dark-brown/60">
                        {item.format.split('(')[1]?.replace(')', '')}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-base text-dark-brown mb-1">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-dark-brown/65 mb-2 font-medium">
                      {item.format}
                    </p>
                    <p className="text-xs text-dark-brown/80 leading-relaxed mb-3">
                      {item.tastingNote}
                    </p>
                    <div className="p-2.5 rounded-xl bg-white border border-amber-100 text-[10px] text-dark-brown/75 flex items-start gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item.ingredients}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-amber-200/60 flex items-center justify-between">
                    <span className="text-xl font-serif font-bold text-dark-brown">
                      ₹{item.price}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleAddElixir(item)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added!
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Add Elixir
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
