'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  ChefHat,
  MapPin,
  Clock,
  Check,
  Send,
  Sparkles,
  Award,
  Heart,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';
import CheckoutModal from '@/components/CheckoutModal';
import OrderTrackerModal from '@/components/OrderTrackerModal';
import Toast from '@/components/Toast';
import { CartProvider, useCart } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';

interface JobOpening {
  id: string;
  title: string;
  department: 'Kitchen & Craft' | 'Hospitality & Boutiques' | 'Operations & Gifting';
  location: string;
  type: string;
  compensation: string;
  summary: string;
  requirements: string[];
}

const OPENINGS: JobOpening[] = [
  {
    id: 'job-apprentice',
    title: 'Apprentice Halwai (Copper Kadhai & Boondi)',
    department: 'Kitchen & Craft',
    location: 'Chandni Chowk, New Delhi',
    type: 'Full-Time • Morning Shift',
    compensation: '₹28k – ₹42k / month + Lodging',
    summary: 'Train directly beside Ustad Ramkishan to master 00-gauge perforated jhari frying, A2 bilona ghee handling, and 1-tar saffron syrups.',
    requirements: [
      'Passion for traditional Indian sweets & disciplined dawn hours',
      'Zero-shortcut commitment to hygiene & food safety',
      'Prior bakery/mithai kitchen exposure is a plus',
    ],
  },
  {
    id: 'job-chhena',
    title: 'Senior Chhena & Bengali Misti Artisan',
    department: 'Kitchen & Craft',
    location: 'Dashashwamedh, Varanasi',
    type: 'Full-Time',
    compensation: '₹45k – ₹65k / month',
    summary: 'Lead our daily fresh cow-milk chhena reduction, crack-free Rasgulla boiling, and wooden-mould Nolen Gur Sondesh production.',
    requirements: [
      '4+ years hands-on experience in traditional Bengali misti',
      'Precision in whey separation & moisture balance',
      'Ability to mentor junior apprentice halwais',
    ],
  },
  {
    id: 'job-sommelier',
    title: 'Tasting Lounge Host & Mithai Sommelier',
    department: 'Hospitality & Boutiques',
    location: 'MI Road, Jaipur',
    type: 'Full-Time',
    compensation: '₹32k – ₹48k / month + Incentives',
    summary: 'Guide guests through our 5-course bronze katori tasting flights, tea pairings, and custom wedding monogram box selections.',
    requirements: [
      'Warm hospitality presence & fluent English/Hindi communication',
      'Interest in regional culinary storytelling & luxury retail',
      'Weekend availability for private lounge bookings',
    ],
  },
  {
    id: 'job-wedding',
    title: 'Bespoke Wedding & Corporate Account Manager',
    department: 'Operations & Gifting',
    location: 'South Mumbai / Hybrid',
    type: 'Full-Time',
    compensation: '₹55k – ₹85k / month + Commission',
    summary: 'Own relationships with destination wedding planners, corporate HR teams, and diplomatic protocol desks for bulk festive trunks.',
    requirements: [
      '3+ years in luxury gifting, events, or B2B hospitality sales',
      'Strong eye for packaging aesthetics & foil monogram proofs',
      'Experience managing high-value multi-city dispatches',
    ],
  },
  {
    id: 'job-coldchain',
    title: 'Cold-Chain & Dispatch Fleet Coordinator',
    department: 'Operations & Gifting',
    location: 'Gurugram Hub, Delhi NCR',
    type: 'Full-Time',
    compensation: '₹36k – ₹52k / month',
    summary: 'Oversee 90-minute electric van dispatches, nitrogen-flushed NRI tin packing, and phase-change cooling compliance.',
    requirements: [
      'Background in perishable food logistics or QSR hub ops',
      'Familiarity with DHL/FedEx international food manifest workflows',
      'Calm problem-solver during peak Diwali & Rakhi surges',
    ],
  },
];

const PERKS = [
  {
    icon: ChefHat,
    title: 'Ustad Mentorship',
    desc: 'Structured 4th-generation craft training and annual guild certification bonuses.',
  },
  {
    icon: Heart,
    title: 'Daily Sattvic Meals',
    desc: 'Wholesome home-style vegetarian breakfast and lunch cooked fresh in our staff kitchen.',
  },
  {
    icon: ShieldCheck,
    title: 'Family Health Cover',
    desc: 'Comprehensive medical insurance covering employees, spouses, and dependent parents.',
  },
  {
    icon: Award,
    title: 'Festive Profit Share',
    desc: 'Generous Diwali shagun bonuses and complimentary family mithai trunks every season.',
  },
];

function CareersContent() {
  const { showToast } = useCart();
  const [activeDept, setActiveDept] = useState<string>('All');
  const [selectedRole, setSelectedRole] = useState<JobOpening>(OPENINGS[0]);
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [candidatePhone, setCandidatePhone] = useState('');
  const [candidateNote, setCandidateNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const departments = ['All', 'Kitchen & Craft', 'Hospitality & Boutiques', 'Operations & Gifting'];
  const visibleOpenings =
    activeDept === 'All'
      ? OPENINGS
      : OPENINGS.filter((job) => job.department === activeDept);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim() || !candidatePhone.trim() || !candidateEmail.trim()) return;
    setSubmitted(true);
    showToast(`Application received for ${selectedRole.title}!`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#3A2218] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gold/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-6">
              <Briefcase className="w-3.5 h-3.5 text-saffron" />
              Grow With a 40-Year Heritage Guild
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Careers &amp; Halwai Apprenticeships
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Whether you want to master a 00-gauge copper jhari at dawn, host five-course royal tastings, or scale zero-adulteration logistics across oceans, there is a hearth for you here.
            </p>
          </div>
        </section>

        {/* Perks */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {PERKS.map((perk) => {
              const IconComp = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="bg-white p-6 rounded-2xl border border-amber-200/80 shadow-sm space-y-2.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-saffron/10 border border-saffron/25 flex items-center justify-center text-saffron">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif font-bold text-base text-dark-brown">{perk.title}</h2>
                  <p className="text-xs text-dark-brown/70 leading-relaxed">{perk.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Department Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {departments.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setActiveDept(dept)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                  activeDept === dept
                    ? 'bg-dark-brown text-gold shadow-md'
                    : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-50'
                }`}
              >
                {dept === 'All' ? 'All Open Positions' : dept}
              </button>
            ))}
          </div>

          {/* Split Roles + Application Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {visibleOpenings.map((job) => {
                const isSelected = job.id === selectedRole.id;
                return (
                  <div
                    key={job.id}
                    onClick={() => {
                      setSelectedRole(job);
                      setSubmitted(false);
                    }}
                    className={`cursor-pointer bg-white rounded-3xl p-6 border-2 transition-all ${
                      isSelected
                        ? 'border-saffron ring-4 ring-saffron/10 shadow-xl'
                        : 'border-amber-200/80 hover:border-saffron/40 shadow-sm'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="px-3 py-0.5 rounded-full bg-saffron/10 text-saffron border border-saffron/20 text-[11px] font-bold">
                        {job.department}
                      </span>
                      <span className="text-xs font-bold text-emerald-700">{job.compensation}</span>
                    </div>

                    <h3 className="text-xl font-serif font-bold text-dark-brown mb-2">
                      {job.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-dark-brown/65 mb-3">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-saffron" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-saffron" />
                        {job.type}
                      </span>
                    </div>

                    <p className="text-xs text-dark-brown/75 leading-relaxed mb-3">
                      {job.summary}
                    </p>

                    <div className="space-y-1.5 pt-3 border-t border-amber-100">
                      {job.requirements.map((req, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-dark-brown/80">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Application Form */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 bg-gradient-to-br from-dark-brown via-[#3D241C] to-dark-brown text-cream rounded-3xl p-6 sm:p-8 shadow-2xl border border-gold/30">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-400 text-emerald-300 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-gold">
                    Application Submitted!
                  </h3>
                  <p className="text-xs sm:text-sm text-cream/80 max-w-sm mx-auto">
                    Thank you, <strong>{candidateName}</strong>. Our People &amp; Craft Guild desk will review your interest in <strong>{selectedRole.title}</strong> and reach out via <strong>{candidatePhone}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setCandidateName('');
                      setCandidateEmail('');
                      setCandidatePhone('');
                      setCandidateNote('');
                    }}
                    className="px-6 py-2.5 rounded-full bg-gold text-dark-brown text-xs font-bold uppercase tracking-wider"
                  >
                    Apply to Another Role
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gold flex items-center gap-1.5 mb-1">
                      <Sparkles className="w-3.5 h-3.5 text-saffron" />
                      Quick Application
                    </span>
                    <h3 className="text-xl font-serif font-bold text-cream leading-snug">
                      {selectedRole.title}
                    </h3>
                    <span className="text-xs text-cream/70">{selectedRole.location}</span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/80 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={candidateName}
                      onChange={(e) => setCandidateName(e.target.value)}
                      placeholder="e.g. Arjun Verma"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-gold/30 text-xs sm:text-sm text-cream placeholder:text-cream/45 focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/80 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={candidateEmail}
                        onChange={(e) => setCandidateEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-gold/30 text-xs sm:text-sm text-cream placeholder:text-cream/45 focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/80 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={candidatePhone}
                        onChange={(e) => setCandidatePhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-gold/30 text-xs sm:text-sm text-cream placeholder:text-cream/45 focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/80 mb-1">
                      Brief Experience / Craft Note
                    </label>
                    <textarea
                      rows={3}
                      value={candidateNote}
                      onChange={(e) => setCandidateNote(e.target.value)}
                      placeholder="Share your culinary or hospitality experience, or link to your resume..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-gold/30 text-xs sm:text-sm text-cream placeholder:text-cream/45 focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-saffron hover:bg-gold text-white hover:text-dark-brown text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <OrderTrackerModal />
      <Toast />
    </div>
  );
}

export default function CareersClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <CareersContent />
      </WishlistProvider>
    </CartProvider>
  );
}
