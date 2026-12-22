'use client';

import React, { useState } from 'react';
import { X, QrCode, Mic, Video, Sparkles, Check, Plus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface VoiceGreetingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CARD_DESIGNS = [
  { id: 'lotus-gold', name: 'Sacred Lotus & Gold Foil', bg: 'from-amber-900 via-[#4E2A1A] to-dark-brown' },
  { id: 'royal-crimson', name: 'Udaipur Velvet Crimson', bg: 'from-rose-950 via-[#6B1D2F] to-[#3A0C18]' },
  { id: 'emerald-peacock', name: 'Nawabi Emerald Peacock', bg: 'from-emerald-950 via-[#0E4A3F] to-[#082B25]' },
];

const GREETING_PRESETS = [
  'Warm Shubh Deepawali blessings from our home to yours!',
  'Heartfelt congratulations on your wedding — wishing lifelong sweetness.',
  'Missing you from miles away — enjoy these warm cow ghee treats!',
  'Shubh Griha Pravesh — may abundance always grace your new home.',
];

export default function VoiceGreetingModal({ isOpen, onClose }: VoiceGreetingModalProps) {
  const { addCustomHamperToCart } = useCart();
  const [format, setFormat] = useState<'Voice Blessing' | 'HD Video Note'>('Voice Blessing');
  const [design, setDesign] = useState(CARD_DESIGNS[0]);
  const [senderName, setSenderName] = useState('The Verma Family');
  const [recipientName, setRecipientName] = useState('Dadu & Dadi Ji');
  const [blessingText, setBlessingText] = useState(GREETING_PRESETS[0]);
  const [isAttached, setIsAttached] = useState(false);

  if (!isOpen) return null;

  const cardPrice = format === 'HD Video Note' ? 149 : 99;
  const qrToken = `MS-QR-${senderName.replace(/[^A-Z0-9]/gi, '').slice(0, 4).toUpperCase() || 'LOVE'}-26`;

  const handleAttachCard = () => {
    addCustomHamperToCart({
      name: `QR ${format} Keepsake Card (${design.name})`,
      boxSize: `Printed Cotton Card • Code: ${qrToken}`,
      boxTheme: `From ${senderName} to ${recipientName}`,
      price: cardPrice,
      slots: [
        `Format: ${format}`,
        `Design: ${design.name}`,
        `Scan Token: ${qrToken}`,
      ],
      giftMessage: blessingText,
      recipientName,
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600',
    });

    setIsAttached(true);
    setTimeout(() => {
      setIsAttached(false);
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
            <QrCode className="w-3.5 h-3.5 text-gold" />
            Interactive QR Blessing Studio
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Attach a Voice or Video Greeting Card
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            We print a gold-foiled QR card inside your mithai lid so your loved ones hear or watch your personal blessing the moment they unbox.
          </p>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Live Card Preview */}
          <div className={`rounded-2xl p-6 bg-gradient-to-br ${design.bg} text-cream border-2 border-gold/40 shadow-xl flex flex-col sm:flex-row items-center gap-5`}>
            <div className="w-24 h-24 rounded-2xl bg-white text-dark-brown flex flex-col items-center justify-center shrink-0 shadow-lg border-2 border-gold">
              <QrCode className="w-12 h-12" />
              <span className="text-[8px] font-mono font-bold mt-1">{qrToken}</span>
            </div>
            <div className="text-center sm:text-left space-y-1.5 min-w-0">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-gold">
                {format === 'Voice Blessing' ? <Mic className="w-3 h-3" /> : <Video className="w-3 h-3" />}
                Scan To Play {format}
              </span>
              <h3 className="font-serif font-bold text-xl text-cream truncate">
                Dear {recipientName || 'Loved One'},
              </h3>
              <p className="text-xs italic text-cream/90 font-serif line-clamp-2">
                &ldquo;{blessingText}&rdquo;
              </p>
              <span className="text-[11px] font-semibold text-gold/90 block pt-1">
                With warmth, {senderName || 'Your Family'}
              </span>
            </div>
          </div>

          {/* Format Toggle */}
          <div className="grid grid-cols-2 gap-3">
            {([
              { key: 'Voice Blessing', icon: Mic, price: 99, desc: 'Up to 60s audio greeting card' },
              { key: 'HD Video Note', icon: Video, price: 149, desc: 'Up to 90s private video playback' },
            ] as const).map((opt) => {
              const IconComp = opt.icon;
              const isSelected = format === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFormat(opt.key)}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'border-saffron bg-saffron/10 ring-2 ring-saffron/20'
                      : 'border-amber-200 bg-cream/30'
                  }`}
                >
                  <IconComp className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                  <div>
                    <span className="font-serif font-bold text-sm text-dark-brown block">
                      {opt.key} (₹{opt.price})
                    </span>
                    <span className="text-[11px] text-dark-brown/65">{opt.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Design Chips */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
              Printed Card Foil Design
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {CARD_DESIGNS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDesign(d)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all ${
                    design.id === d.id
                      ? 'bg-dark-brown text-gold border-dark-brown'
                      : 'bg-white text-dark-brown border-amber-200'
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>
          </div>

          {/* Personalization Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1">
                From (Sender)
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-amber-200 text-xs font-semibold text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1">
                To (Recipient)
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-amber-200 text-xs font-semibold text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1">
              Printed Fallback Blessing Message
            </label>
            <textarea
              rows={2}
              value={blessingText}
              onChange={(e) => setBlessingText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 text-xs text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {GREETING_PRESETS.slice(0, 2).map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setBlessingText(preset)}
                  className="text-[10px] px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-dark-brown/80 flex items-center gap-1"
                >
                  <Sparkles className="w-2.5 h-2.5 text-saffron" />
                  Preset {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-amber-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-dark-brown/60 block">Cotton QR Card Add-On</span>
              <span className="text-2xl font-serif font-bold text-dark-brown">₹{cardPrice}</span>
            </div>

            <button
              type="button"
              onClick={handleAttachCard}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md ${
                isAttached
                  ? 'bg-emerald-600 text-white'
                  : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
              }`}
            >
              {isAttached ? (
                <>
                  <Check className="w-4 h-4" />
                  QR Card Attached!
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Attach QR Card to Bag
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
