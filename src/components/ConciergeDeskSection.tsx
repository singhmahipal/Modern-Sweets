'use client';

import React, { useState } from 'react';
import { Briefcase, Crown, Check, Send, ShieldCheck, Building2, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const CONCIERGE_SERVICES = [
  {
    id: 'embassy',
    title: 'Diplomatic & Protocol Hampers',
    desc: 'Gold-stamped protocol trunks with custom bilingual greeting scrolls and FSSAI international certificates.',
    leadTime: '48-Hour Protocol Turnaround',
  },
  {
    id: 'brass-logo',
    title: 'Laser-Etched Brass Logo Sleeves',
    desc: 'Precision brass emblem embossing your corporate crest or family insignia onto Banarasi silk & rosewood chests.',
    leadTime: 'Minimum 25 Boxes',
  },
  {
    id: 'exec-drop',
    title: 'Multi-City CXO Desk Drops',
    desc: 'Upload an executive mailing roster and let our dispatch desk deliver synchronized gifts across 28 Indian metros.',
    leadTime: 'Single Consolidated GST Invoice',
  },
];

export default function ConciergeDeskSection() {
  const { showToast } = useCart();
  const [selectedServiceId, setSelectedServiceId] = useState<string>('embassy');
  const [orgName, setOrgName] = useState<string>('');
  const [contactNumber, setContactNumber] = useState<string>('');
  const [estimatedBoxes, setEstimatedBoxes] = useState<string>('100–250 Boxes');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleRequestConcierge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !contactNumber.trim()) return;

    setSubmitted(true);
    showToast(`VIP Concierge brief logged for ${orgName}. Dedicated RM assigned!`);
    setTimeout(() => {
      setSubmitted(false);
      setOrgName('');
      setContactNumber('');
    }, 3500);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-dark-brown via-[#361E16] to-dark-brown text-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Narrative & Tiers */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider">
              <Crown className="w-3.5 h-3.5 text-gold" />
              White-Glove Bespoke Desk
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-cream leading-tight">
              Diplomatic &amp; Executive Gifting Concierge
            </h2>

            <p className="text-sm sm:text-base text-cream/80 leading-relaxed font-sans">
              From boardroom milestone boxes with laser-etched brass insignias to embassy protocol hampers, a dedicated Relationship Manager coordinates proofs, tasting boxes, and synchronized multi-city drops.
            </p>

            <div className="space-y-3 pt-2">
              {CONCIERGE_SERVICES.map((srv) => {
                const isSelected = selectedServiceId === srv.id;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-white/15 border-gold shadow-lg'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div>
                      <h3 className="font-serif font-bold text-sm sm:text-base text-gold">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-cream/75 mt-1 leading-relaxed">
                        {srv.desc}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full bg-black/30 text-emerald-300 border border-emerald-400/30">
                      {srv.leadTime}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Instant Brief Card */}
          <div className="lg:col-span-6 bg-white text-dark-brown rounded-3xl p-6 sm:p-8 shadow-2xl border border-gold/40">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-dark-brown">
                  Executive Concierge Brief Logged!
                </h3>
                <p className="text-xs sm:text-sm text-dark-brown/70 max-w-sm mx-auto">
                  Our Senior Corporate &amp; Protocol Desk will share digital sleeve mockups and sample tasting options within 2 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRequestConcierge} className="space-y-4">
                <div className="flex items-center justify-between border-b border-amber-100 pb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-saffron block">
                      Direct Priority Callback
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-dark-brown">
                      Request Custom Proposal &amp; Samples
                    </h3>
                  </div>
                  <Building2 className="w-7 h-7 text-saffron shrink-0" />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                    Company / Family Host Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g. Oberoi Capital Partners / Singhania Family"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                      Direct Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                      Estimated Lot Size
                    </label>
                    <select
                      value={estimatedBoxes}
                      onChange={(e) => setEstimatedBoxes(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-saffron"
                    >
                      <option value="25–100 Boxes">25–100 Boxes</option>
                      <option value="100–250 Boxes">100–250 Boxes</option>
                      <option value="250–1,000+ Boxes">250–1,000+ Boxes</option>
                    </select>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex items-start gap-2.5 text-xs text-dark-brown/80">
                  <Sparkles className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
                  <span>
                    Selected Tier: <strong>{CONCIERGE_SERVICES.find((s) => s.id === selectedServiceId)?.title}</strong> — Includes complimentary physical mockup sample for orders above 50 boxes.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-dark-brown hover:bg-saffron text-gold hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Assign Dedicated Concierge</span>
                  <Send className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-dark-brown/60">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>100% GST Input Tax Credit Compliant B2B Invoicing</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
