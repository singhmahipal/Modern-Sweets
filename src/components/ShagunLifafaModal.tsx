'use client';

import React, { useState } from 'react';
import { X, Sparkles, Check, Crown, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface ShagunLifafaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LIFAFA_SHADES = [
  { id: 'crimson', name: 'Kesar Crimson Velvet', bg: 'from-rose-900 via-red-950 to-amber-950' },
  { id: 'brocade', name: 'Banarasi Gold Brocade', bg: 'from-amber-700 via-yellow-800 to-amber-950' },
  { id: 'emerald', name: 'Nawabi Panna Emerald', bg: 'from-emerald-900 via-teal-950 to-emerald-950' },
];

const MOTIFS = ['Ganesha Shubh Labh', 'Sacred Padma Lotus', 'Royal Peacock Mayur'];

const COIN_ADDONS = [
  { id: 'none', label: 'Silk Lifafa Card Only', price: 180 },
  { id: 'silver-5g', label: 'Lifafa + 5g Pure 999 Silver Ganesha Coin', price: 780 },
  { id: 'silver-10g', label: 'Lifafa + 10g Pure 999 Silver Lakshmi Coin', price: 1390 },
];

export default function ShagunLifafaModal({ isOpen, onClose }: ShagunLifafaModalProps) {
  const { addCustomHamperToCart } = useCart();
  const [shade, setShade] = useState(LIFAFA_SHADES[0]);
  const [motif, setMotif] = useState(MOTIFS[0]);
  const [coinAddon, setCoinAddon] = useState(COIN_ADDONS[1]);
  const [recipientName, setRecipientName] = useState('Aarav & Diya');
  const [shlokaNote, setShlokaNote] = useState('Shubham Bhavatu — May Sweetness & Prosperity Grace Your Home');
  const [isAdded, setIsAdded] = useState(false);

  if (!isOpen) return null;

  const handleAttachLifafa = () => {
    addCustomHamperToCart({
      name: `Custom Shagun Lifafa (${shade.name})`,
      boxSize: `${coinAddon.label} • Motif: ${motif}`,
      boxTheme: `Gold-Foil Embossed For: ${recipientName}`,
      price: coinAddon.price,
      slots: [
        `Motif: ${motif}`,
        `Enclosure: ${coinAddon.label}`,
        `Inscribed To: ${recipientName}`,
      ],
      giftMessage: shlokaNote,
      recipientName,
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600',
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gold/30 flex flex-col">
        <div className="relative bg-gradient-to-r from-dark-brown via-[#4E342E] to-dark-brown p-6 text-cream rounded-t-3xl border-b border-gold/30">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-2">
            <Crown className="w-3.5 h-3.5 text-gold" />
            Auspicious Shagun Envelope Studio
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Custom Shagun Lifafa &amp; 999 Silver Coin
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Pair any mithai gift box with a wax-sealed silk Shagun envelope and optional hallmarked 999 silver coin.
          </p>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Live Envelope Preview */}
          <div className={`relative rounded-2xl p-6 bg-gradient-to-br ${shade.bg} text-cream shadow-xl border-2 border-gold/50 text-center space-y-2`}>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-black/35 border border-gold/40 text-[10px] font-bold uppercase tracking-widest text-gold">
              <Sparkles className="w-3 h-3" />
              {motif} Gold Emboss
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-gold tracking-wide pt-1">
              For {recipientName || 'Beloved Family'}
            </h3>
            <p className="text-xs italic text-cream/90 font-serif max-w-md mx-auto">
              &ldquo;{shlokaNote}&rdquo;
            </p>
            <span className="inline-block text-[10px] uppercase font-mono text-gold/80 pt-2">
              {coinAddon.label}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                Silk Envelope Shade
              </label>
              <div className="space-y-1.5">
                {LIFAFA_SHADES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setShade(s)}
                    className={`w-full text-left px-3.5 py-2 rounded-xl border text-xs font-bold transition-all ${
                      shade.id === s.id
                        ? 'border-saffron bg-saffron/10 text-dark-brown'
                        : 'border-amber-200 bg-cream/30 text-dark-brown/80'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                Foil Motif &amp; Coin Enclosure
              </label>
              <select
                value={motif}
                onChange={(e) => setMotif(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs font-bold text-dark-brown mb-2 focus:outline-none focus:ring-2 focus:ring-saffron"
              >
                {MOTIFS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              <div className="space-y-1.5">
                {COIN_ADDONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCoinAddon(c)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs transition-all ${
                      coinAddon.id === c.id
                        ? 'border-saffron bg-saffron/10 font-bold text-dark-brown'
                        : 'border-amber-200 bg-white text-dark-brown/75'
                    }`}
                  >
                    <span className="truncate pr-2">{c.label}</span>
                    <span className="font-mono shrink-0">₹{c.price}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                Recipient Name on Seal
              </label>
              <input
                type="text"
                maxLength={35}
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-amber-200 text-xs font-semibold text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                Sanskrit / Blessing Line
              </label>
              <input
                type="text"
                maxLength={85}
                value={shlokaNote}
                onChange={(e) => setShlokaNote(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-amber-200 text-xs text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-amber-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-dark-brown/60 block">Lifafa Studio Total</span>
              <span className="text-2xl font-serif font-bold text-dark-brown">₹{coinAddon.price}</span>
            </div>

            <button
              type="button"
              onClick={handleAttachLifafa}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md ${
                isAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  Added to Bag!
                </>
              ) : (
                <>
                  <Heart className="w-4 h-4" />
                  Attach Shagun Lifafa to Order
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
