'use client';

import React, { useState } from 'react';
import { X, Sparkles, Phone, MessageCircle, Clock, Heart, Check, HelpCircle } from 'lucide-react';

interface HalwaiDeskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TOPICS = [
  { id: 'custom-sugar', label: 'Sugar-free & Stevia Customization', desc: 'Dial in sweetness levels for diabetic or ketogenic family members.' },
  { id: 'wedding-pairing', label: 'Wedding Trousseau & High Chai Curation', desc: 'Match your royal invitation aesthetic with silver/gold edible embellishments.' },
  { id: 'temple-bhog', label: 'Sanctified Temple Bhog & Puja Prep', desc: 'Strict Sattvic preparation in designated bronze vessels without onion/garlic cross-contamination.' },
  { id: 'interstate-travel', label: 'International & Remote Interstate Travel Packaging', desc: 'Nitrogen-flushed vacuum sealed tins preserving 30-day crunch without artificial agents.' },
];

export default function HalwaiDeskModal({ isOpen, onClose }: HalwaiDeskModalProps) {
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState('Within 30 Minutes');
  const [specialNote, setSpecialNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestPhone) return;

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gold/30 flex flex-col">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-dark-brown via-[#4E342E] to-dark-brown p-6 text-cream rounded-t-3xl border-b border-gold/30">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saffron/20 border border-saffron/30 text-saffron text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Direct Hearth Concierge
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Live Halwai Advisory Desk
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Speak directly with our Chief Culinary Halwais for customized sweetness, wedding trousseaus, and dietary queries.
          </p>
        </div>

        {isSubmitted ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-dark-brown">Advisory Call Scheduled!</h3>
            <p className="text-sm text-dark-brown/70 max-w-md mx-auto">
              Our Master Halwai concierge will call <strong>{guestName}</strong> at <strong>{guestPhone}</strong> {preferredTime.toLowerCase()} to discuss your custom culinary requirements.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
            {/* Consultation Topic */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2.5">
                1. What would you like to consult on?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TOPICS.map((topic) => {
                  const isSelected = selectedTopic.id === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`text-left p-3.5 rounded-2xl border transition-all ${
                        isSelected
                          ? 'border-saffron bg-saffron/10 ring-2 ring-saffron/20'
                          : 'border-amber-200/80 hover:border-saffron/40 bg-cream/30'
                      }`}
                    >
                      <h4 className="font-serif font-bold text-xs sm:text-sm text-dark-brown">
                        {topic.label}
                      </h4>
                      <p className="text-[11px] text-dark-brown/65 mt-1 leading-snug">
                        {topic.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Smt. Gayatri Devi"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron bg-white text-dark-brown"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron bg-white text-dark-brown"
                />
              </div>
            </div>

            {/* Preferred Call Window */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                Preferred Callback Window
              </label>
              <div className="flex flex-wrap gap-2">
                {['Within 30 Minutes', 'Today Evening (5 PM - 8 PM)', 'Tomorrow Morning (10 AM - 1 PM)'].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPreferredTime(slot)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      preferredTime === slot
                        ? 'bg-dark-brown text-gold shadow-sm'
                        : 'bg-cream text-dark-brown border border-amber-200'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Special Instructions */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                Special Dietary or Event Notes (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Sugar-free Kaju Katli for 50 guests, strictly A2 cow ghee only..."
                value={specialNote}
                onChange={(e) => setSpecialNote(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-amber-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron bg-white text-dark-brown"
              />
            </div>

            {/* Footer Buttons */}
            <div className="pt-4 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-dark-brown/60 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-saffron" />
                No consultation charge &bull; 100% Free Culinary Guidance
              </span>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <a
                  href="https://wa.me/919876543210?text=Hello%20Master%20Halwai%20Desk,%20I%20would%20like%20to%20consult%20on%20a%20custom%20order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Instant WhatsApp
                </a>

                <button
                  type="submit"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-saffron hover:bg-saffron/90 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Request Callback
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
