'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ChefHat,
  Calendar,
  Clock,
  Sparkles,
  Check,
  Package,
  Video,
  Award,
  ArrowRight,
  Users,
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

interface WorkshopSession {
  id: string;
  title: string;
  ustad: string;
  schedule: string;
  duration: string;
  format: 'Live Zoom + Chandni Chowk Hybrid' | 'Weekend Studio Intensive';
  seatsLeft: number;
  seatOnlyPrice: number;
  withKitPrice: number;
  kitContents: string[];
  image: string;
  syllabus: string;
}

const WORKSHOPS: WorkshopSession[] = [
  {
    id: 'wk-katli',
    title: 'Mastering Satin-Smooth Silver Vark Kaju Katli',
    ustad: 'Master Gopi Chand (32 yrs Craft)',
    schedule: 'Next Saturday • 11:00 AM IST',
    duration: '90 Minutes Live',
    format: 'Live Zoom + Chandni Chowk Hybrid',
    seatsLeft: 6,
    seatOnlyPrice: 750,
    withKitPrice: 1650,
    kitContents: [
      '600g Chilled Goan W180 Cashew Flour',
      '4 Edible 99.99% German Parchment Silver Vark Sheets',
      'Brass Thickness Spacer & Stainless Rolling Scale',
    ],
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800',
    syllabus: 'Avoid oily cashew butter separation, test exact 1-tar chashni pull, knead on parchment cleanly, and slice uniform diamonds.',
  },
  {
    id: 'wk-boondi',
    title: '00-Gauge Jhari & Varanasi Motichoor Ladoo Clinic',
    ustad: 'Ustad Ramkishan (38 yrs Craft)',
    schedule: 'Next Sunday • 4:00 PM IST',
    duration: '2 Hours Interactive',
    format: 'Live Zoom + Chandni Chowk Hybrid',
    seatsLeft: 4,
    seatOnlyPrice: 890,
    withKitPrice: 2150,
    kitContents: [
      'Authentic Handcrafted 00-Gauge Copper Boondi Jhari',
      '500ml Vedic Bilona Gir Cow Desi Ghee Tin',
      '1g Pampore Mongra Saffron Vial & Besan Blend',
    ],
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=800',
    syllabus: 'Calibrate besan batter ribbon flow, master the rhythmic wrist tap above hot ghee, and judge syrup soak timing without mushiness.',
  },
  {
    id: 'wk-bengali',
    title: 'Calcutta Chhena Kneading, Rasgulla & Nolen Sondesh',
    ustad: 'Halwai Subhash Chandra Das',
    schedule: 'Dec 20 • 11:30 AM IST',
    duration: '2 Hours Live',
    format: 'Weekend Studio Intensive',
    seatsLeft: 8,
    seatOnlyPrice: 820,
    withKitPrice: 1790,
    kitContents: [
      'Carved Teakwood Lotus & Conch Sondesh Moulds (2 pcs)',
      '500ml Seasonal Bengal Nolen Gur (Date Palm Syrup)',
      'Organic Food-Grade Lemon Whey Coagulant Kit',
    ],
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800',
    syllabus: 'Split whole A2 cow milk without toughening curds, heel-knead satin chhena spheres, and boil crack-free sponges in rolling syrup.',
  },
];

function AcademyContent() {
  const { addCustomHamperToCart } = useCart();
  const [selectedWorkshop, setSelectedWorkshop] = useState<WorkshopSession>(WORKSHOPS[0]);
  const [includeKit, setIncludeKit] = useState<boolean>(true);
  const [studentName, setStudentName] = useState<string>('');
  const [studentCity, setStudentCity] = useState<string>('');
  const [isEnrolled, setIsEnrolled] = useState<boolean>(false);

  const finalFee = includeKit ? selectedWorkshop.withKitPrice : selectedWorkshop.seatOnlyPrice;

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;

    addCustomHamperToCart({
      name: `Academy Seat: ${selectedWorkshop.title} (${includeKit ? 'With Ingredient Kit' : 'Live Seat Only'})`,
      boxSize: `${selectedWorkshop.schedule} • ${selectedWorkshop.duration}`,
      boxTheme: `Instructor: ${selectedWorkshop.ustad}`,
      price: finalFee,
      slots: includeKit
        ? [`Student: ${studentName} (${studentCity || 'Online'})`, ...selectedWorkshop.kitContents]
        : [`Student: ${studentName} (${studentCity || 'Online'})`, 'Digital Recipe Manual + Live Recording Access'],
      giftMessage: `Enrollment for ${studentName}. Zoom link & kit dispatch tracking sent automatically.`,
      recipientName: studentName,
      image: selectedWorkshop.image,
    });

    setIsEnrolled(true);
    setTimeout(() => setIsEnrolled(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#3D241C] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-saffron/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-6">
              <ChefHat className="w-3.5 h-3.5 text-saffron" />
              Learn From 3rd-Generation Master Halwais
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              The Modern Sweets Halwai Academy
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Small-batch weekend masterclasses with optional couriered brass jharis, chilled cashew flour, and Bilona A2 ghee kits delivered before your session begins.
            </p>
          </div>
        </section>

        {/* Workshop Cards */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {WORKSHOPS.map((wk) => {
              const isSelected = wk.id === selectedWorkshop.id;
              return (
                <div
                  key={wk.id}
                  onClick={() => setSelectedWorkshop(wk)}
                  className={`cursor-pointer bg-white rounded-3xl p-6 border-2 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-xl ${
                    isSelected
                      ? 'border-saffron ring-4 ring-saffron/15 shadow-xl'
                      : 'border-amber-200/80 hover:border-saffron/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold mb-4">
                      <span className="px-2.5 py-1 rounded-full bg-saffron/10 text-saffron border border-saffron/20">
                        {wk.format}
                      </span>
                      <span className="text-rose-600 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {wk.seatsLeft} seats left
                      </span>
                    </div>

                    <div className="relative h-48 rounded-2xl overflow-hidden mb-5 bg-cream">
                      <Image
                        src={wk.image}
                        alt={wk.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg text-[11px] font-bold text-gold flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        {wk.schedule}
                      </div>
                    </div>

                    <span className="text-xs font-bold text-saffron block mb-1">{wk.ustad}</span>
                    <h2 className="text-xl font-serif font-bold text-dark-brown mb-2 leading-snug">
                      {wk.title}
                    </h2>
                    <p className="text-xs text-dark-brown/75 leading-relaxed mb-4">
                      {wk.syllabus}
                    </p>

                    <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 space-y-1.5 mb-5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-dark-brown/80 flex items-center gap-1">
                        <Package className="w-3 h-3 text-saffron" />
                        Optional Couriered Tool &amp; Spice Kit:
                      </span>
                      {wk.kitContents.map((item, idx) => (
                        <div key={idx} className="text-[11px] text-dark-brown/75 flex items-start gap-1.5">
                          <Check className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-amber-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-dark-brown/60 block">
                        Seat ₹{wk.seatOnlyPrice} / With Kit ₹{wk.withKitPrice}
                      </span>
                      <span className="text-lg font-serif font-bold text-dark-brown">
                        From ₹{wk.seatOnlyPrice}
                      </span>
                    </div>

                    <span
                      className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                        isSelected ? 'bg-saffron text-white' : 'bg-cream text-dark-brown'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Choose Class'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Registration Desk */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50/60 rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-lg max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                Confirm Your Bench Spot
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown">
                {selectedWorkshop.title}
              </h3>
              <p className="text-xs sm:text-sm text-dark-brown/70 mt-1 flex items-center justify-center gap-3">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-saffron" />
                  {selectedWorkshop.duration}
                </span>
                <span>&bull;</span>
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-saffron" />
                  Includes Signed E-Certificate
                </span>
              </p>
            </div>

            {isEnrolled ? (
              <div className="bg-white p-8 rounded-2xl border border-emerald-200 text-center space-y-3">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-serif font-bold text-dark-brown">
                  Academy Seat Added to Your Bag!
                </h4>
                <p className="text-xs sm:text-sm text-dark-brown/70 max-w-md mx-auto">
                  Seat for <strong>{studentName}</strong> ({includeKit ? 'With Halwai Ingredient & Tool Kit' : 'Live Workshop Pass'}) is ready inside Checkout.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEnroll} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setIncludeKit(false)}
                    className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                      !includeKit
                        ? 'bg-white border-saffron ring-2 ring-saffron/20 shadow-sm'
                        : 'bg-white/60 border-amber-200'
                    }`}
                  >
                    <Video className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                    <div>
                      <span className="font-serif font-bold text-sm text-dark-brown block">
                        Live Workshop Pass Only (₹{selectedWorkshop.seatOnlyPrice})
                      </span>
                      <span className="text-xs text-dark-brown/65">
                        Live Zoom + 30-day HD replay &amp; PDF ratio card
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIncludeKit(true)}
                    className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                      includeKit
                        ? 'bg-white border-saffron ring-2 ring-saffron/20 shadow-sm'
                        : 'bg-white/60 border-amber-200'
                    }`}
                  >
                    <Package className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                    <div>
                      <span className="font-serif font-bold text-sm text-dark-brown block">
                        Workshop + Couriered Halwai Kit (₹{selectedWorkshop.withKitPrice})
                      </span>
                      <span className="text-xs text-dark-brown/65">
                        Pre-measured saffron, A2 ghee &amp; specialty brass tool delivered home
                      </span>
                    </div>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                      Participant Name (For Certificate) *
                    </label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="e.g. Meera Deshmukh"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1.5">
                      City (For Kit Dispatch Timing)
                    </label>
                    <input
                      type="text"
                      value={studentCity}
                      onChange={(e) => setStudentCity(e.target.value)}
                      placeholder="e.g. Mumbai, Bengaluru, Delhi"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 bg-white text-xs sm:text-sm text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-dark-brown/60 block">Workshop Tuition</span>
                    <div className="text-3xl font-serif font-bold text-dark-brown">
                      ₹{finalFee.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-saffron hover:bg-saffron-dark text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    Reserve Academy Seat
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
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

export default function AcademyClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <AcademyContent />
      </WishlistProvider>
    </CartProvider>
  );
}
