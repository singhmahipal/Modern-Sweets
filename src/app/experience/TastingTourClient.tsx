'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Users,
  Check,
  ShieldCheck,
  Flame,
  Coffee,
  Crown,
  ChefHat,
  ArrowRight,
  Star,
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

interface ExperiencePackage {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  pricePerPerson: number;
  location: string;
  image: string;
  badge: string;
  highlights: string[];
  courses: { title: string; desc: string }[];
}

const EXPERIENCES: ExperiencePackage[] = [
  {
    id: 'exp-flight',
    title: 'The Nawabi 5-Course Mithai Flight',
    subtitle: 'Sensory gastronomy session paired with single-estate botanicals & spiced teas',
    duration: '75 Minutes',
    pricePerPerson: 850,
    location: 'Available in Delhi, Jaipur & Varanasi Lounges',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800',
    badge: 'Flagship Tasting Flight',
    highlights: [
      '5 Master Halwai-curated seasonal courses served in royal bronze katori ware',
      'Tea & Ayurvedic Tisane sommelier pairings for each course',
      'Guided aroma and mouthfeel lecture on pure bilona ghee vs commercial fats',
      'Complimentary miniature keepsake box to carry home',
    ],
    courses: [
      { title: 'Course I: Saffron Prelude', desc: 'Warm Malai Rabdi quenelle with crushed Iranian saffron and candied rose petal.' },
      { title: 'Course II: The Golden Crisp', desc: 'Mini Motichoor dome resting upon artisanal savory Ratlami Sev lace.' },
      { title: 'Course III: Pure Silver Jewel', desc: 'Warm fresh-cut 24K edible silver Kaju Katli rolled before your eyes.' },
      { title: 'Course IV: Smoked Mathura Peda', desc: 'Slow-charred khoya peda served over roasted cardamom embers.' },
      { title: 'Course V: Royal Pan Mukhwas Finale', desc: 'Handcrafted beetle-leaf gulkand sphere dusted in edible gold pearl.' },
    ],
  },
  {
    id: 'exp-kitchen-tour',
    title: 'Master Halwai Kitchen Walk & Live Kadhai Workshop',
    subtitle: 'Behind-the-curtains hands-on heritage kitchen tour & Boondi-jhari technique masterclass',
    duration: '120 Minutes',
    pricePerPerson: 1450,
    location: 'Exclusive to Central Heritage Kitchen, Chandni Chowk, Delhi',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=800',
    badge: 'Limited to 8 Guests / Day',
    highlights: [
      'Sanitized apron, halwai chef cap, and heritage kadhai station access',
      'Live demonstration of centrifugal perforated jhari boondi frying in pure desi cow ghee',
      'Hands-on session: Roll your own silver vark Kaju Katli slab and seal your box',
      'Hot Angoori Gulab Jamun fresh out of the simmering syrup handi',
      'Personalized Halwai Apprentice Certificate of Honor signed by Head Ustad',
    ],
    courses: [
      { title: 'Stage 1: The Bilona Ghee Sanctum', desc: 'Understand the traditional curd-churning and khoya reduction science.' },
      { title: 'Stage 2: The Fire & Copper Symphony', desc: 'Stand alongside 38-year veteran ustads at active flame hearths.' },
      { title: 'Stage 3: The Rolling Table', desc: 'Hand-slice diamond katlis using precision steel rulers.' },
      { title: 'Stage 4: Feast & Feast', desc: 'Unlimited tasting of every delicacy simmering that morning.' },
    ],
  },
];

function TastingTourContent() {
  const { addCustomHamperToCart } = useCart();
  const [selectedExp, setSelectedExp] = useState<ExperiencePackage>(EXPERIENCES[0]);
  const [selectedLounge, setSelectedLounge] = useState('Flagship Lounge, Chandni Chowk, Delhi');
  const [bookingDate, setBookingDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('11:30 AM - 12:45 PM (Morning Fresh)');
  const [guestCount, setGuestCount] = useState(2);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  const totalPrice = selectedExp.pricePerPerson * guestCount;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !guestName || !guestPhone) {
      alert('Please complete all guest details and select your preferred date.');
      return;
    }

    // Add reservation pass to cart
    addCustomHamperToCart({
      name: `VIP Experience Pass: ${selectedExp.title} (${guestCount} Guests)`,
      boxSize: `${selectedLounge} • ${bookingDate} at ${selectedTimeSlot}`,
      boxTheme: selectedExp.badge,
      price: totalPrice,
      slots: [
        `Guest: ${guestName} (${guestPhone})`,
        `Experience: ${selectedExp.title}`,
        `Location: ${selectedLounge}`,
        `Slot: ${bookingDate} (${selectedTimeSlot})`,
      ],
      giftMessage: `VIP Experience booking for ${guestName}. Present digital invoice at the boutique concierge.`,
      recipientName: guestName,
      image: selectedExp.image,
    });

    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
    }, 3500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#2A1810] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-saffron/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-saffron/20 border border-saffron/40 text-saffron text-xs font-semibold uppercase tracking-wider mb-6">
              <Crown className="w-3.5 h-3.5 text-gold" />
              Living Confectionery Heritage
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Royal Halwai Tasting Flights & Kitchen Walks
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Step past the glass counters and enter the royal inner sanctum. Experience the theatre of boiling copper kadhais, fragrant saffron steam, and 5-course artisanal tastings.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-gold">
              <span className="flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-saffron" />
                Led by 3rd-Gen Ustads
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-saffron" />
                Live Hearth Demonstrations
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Intimate Small Groups Only
              </span>
            </div>
          </div>
        </section>

        {/* Experience Selection Cards */}
        <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-brown">
              Select Your Signature Experience
            </h2>
            <p className="mt-3 text-sm md:text-base text-dark-brown/70 font-sans">
              Whether you crave an elegant seated culinary flight or a hands-on masterclass at the simmering hearths, our lounge concierges curate unforgettable memories.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {EXPERIENCES.map((exp) => {
              const isSelected = selectedExp.id === exp.id;
              return (
                <div
                  key={exp.id}
                  onClick={() => setSelectedExp(exp)}
                  className={`cursor-pointer rounded-3xl p-6 sm:p-8 transition-all duration-300 border-2 bg-white flex flex-col justify-between shadow-sm hover:shadow-xl ${
                    isSelected
                      ? 'border-saffron ring-4 ring-saffron/15 shadow-xl'
                      : 'border-amber-200/70 hover:border-saffron/40'
                  }`}
                >
                  <div>
                    {/* Header tags */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-saffron/10 text-saffron border border-saffron/20">
                        {exp.badge}
                      </span>
                      <span className="text-xs font-semibold text-dark-brown/60 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-saffron" />
                        {exp.duration}
                      </span>
                    </div>

                    <div className="relative h-60 rounded-2xl overflow-hidden mb-6 bg-cream shadow-inner">
                      <Image
                        src={exp.image}
                        alt={exp.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-medium text-white flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gold" />
                        {exp.location}
                      </div>
                    </div>

                    <h3 className="text-2xl font-serif font-bold text-dark-brown mb-2">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-dark-brown/70 mb-6">
                      {exp.subtitle}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-2 mb-6 border-t border-amber-100 pt-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        What&apos;s Included:
                      </h4>
                      {exp.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-dark-brown/80">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Course Menu Preview */}
                    <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/60 mb-6">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-saffron mb-2.5 flex items-center gap-1.5">
                        <Coffee className="w-3.5 h-3.5" />
                        Course Itinerary Preview:
                      </h4>
                      <div className="space-y-2">
                        {exp.courses.map((c, i) => (
                          <div key={i} className="text-xs">
                            <span className="font-bold text-dark-brown">{c.title}: </span>
                            <span className="text-dark-brown/70">{c.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing and selection trigger */}
                  <div className="pt-4 border-t border-amber-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-dark-brown/50 block">Pricing per guest</span>
                      <div className="text-2xl font-serif font-bold text-dark-brown">
                        ₹{exp.pricePerPerson}
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                        isSelected
                          ? 'bg-saffron text-white shadow-md'
                          : 'bg-cream text-dark-brown hover:bg-amber-100'
                      }`}
                    >
                      {isSelected ? 'Selected Experience' : 'Select Experience'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Booking Reservation Form */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50/40 rounded-3xl p-6 sm:p-12 border border-amber-200/80 shadow-md">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                  Step 2: Reserve Your Seats
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown">
                  Book Your VIP Experience Pass
                </h3>
                <p className="text-xs sm:text-sm text-dark-brown/70 mt-1">
                  Selected: <strong className="text-dark-brown">{selectedExp.title}</strong>
                </p>
              </div>

              {isBooked ? (
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-200 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-dark-brown">VIP Reservation Added to Cart!</h4>
                  <p className="text-sm text-dark-brown/70 max-w-md mx-auto">
                    Your passes for <strong>{guestCount} guest(s)</strong> at <strong>{selectedLounge}</strong> on <strong>{bookingDate}</strong> have been secured. Please complete checkout to lock your private session.
                  </p>
                  <Link
                    href="/"
                    className="inline-block mt-4 px-6 py-2.5 rounded-full bg-dark-brown hover:bg-saffron text-white text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    View Bag & Checkout
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-6">
                  {/* Lounge Location & Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        Boutique Lounge *
                      </label>
                      <select
                        value={selectedLounge}
                        onChange={(e) => setSelectedLounge(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl border border-amber-200 text-xs sm:text-sm bg-white text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                      >
                        <option value="Flagship Lounge, Chandni Chowk, Delhi">Flagship Lounge, Chandni Chowk, Delhi</option>
                        <option value="Royal Haveli Boutique, MI Road, Jaipur">Royal Haveli Boutique, MI Road, Jaipur</option>
                        <option value="Ghat Pavilion, Dashashwamedh, Varanasi">Ghat Pavilion, Dashashwamedh, Varanasi</option>
                        <option value="Colaba Flagship, Mumbai">Colaba Flagship, Mumbai</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl border border-amber-200 text-xs sm:text-sm bg-white text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>
                  </div>

                  {/* Time Slot & Guest Count */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        Available Time Window *
                      </label>
                      <select
                        value={selectedTimeSlot}
                        onChange={(e) => setSelectedTimeSlot(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl border border-amber-200 text-xs sm:text-sm bg-white text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                      >
                        <option value="11:30 AM - 12:45 PM (Morning Fresh)">11:30 AM - 12:45 PM (Morning Fresh)</option>
                        <option value="03:30 PM - 04:45 PM (Afternoon High Chai)">03:30 PM - 04:45 PM (Afternoon High Chai)</option>
                        <option value="06:30 PM - 07:45 PM (Evening Sunset Flight)">06:30 PM - 07:45 PM (Evening Sunset Flight)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        Number of Guests ({guestCount})
                      </label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 4, 6, 8].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setGuestCount(num)}
                            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                              guestCount === num
                                ? 'bg-dark-brown text-gold shadow-sm'
                                : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-100/50'
                            }`}
                          >
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        Lead Guest Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Vikramaditya Rathore"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl border border-amber-200 text-xs sm:text-sm bg-white text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-2">
                        WhatsApp / Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl border border-amber-200 text-xs sm:text-sm bg-white text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>
                  </div>

                  {/* Pricing Summary & Action */}
                  <div className="pt-6 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-dark-brown/60 block">
                        Total for {guestCount} {guestCount === 1 ? 'Guest' : 'Guests'} (Inclusive of Taxes)
                      </span>
                      <div className="text-3xl font-serif font-bold text-dark-brown">
                        ₹{totalPrice}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-saffron hover:bg-saffron/90 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
                    >
                      Add VIP Pass to Bag
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Guest Testimonials for Experiences */}
        <section className="py-16 bg-cream border-t border-amber-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-serif font-bold text-center text-dark-brown mb-10">
              Honored Guest Impressions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100">
                <div className="flex gap-1 text-gold mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-dark-brown/80 italic leading-relaxed mb-4">
                  &ldquo;The 5-course tasting flight changed how our family understands mithai. Tasting Kaju Katli rolled straight from the marble table paired with Makaibari green tea was divine.&rdquo;
                </p>
                <div className="text-xs font-bold text-dark-brown">
                  Dr. Radhika Sen &bull; Kolkata
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100">
                <div className="flex gap-1 text-gold mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-dark-brown/80 italic leading-relaxed mb-4">
                  &ldquo;The kitchen walk in Chandni Chowk is a masterclass in living craft. Watching Ustad Ramkishan create microscopic boondi beads in pure ghee was mesmerizing.&rdquo;
                </p>
                <div className="text-xs font-bold text-dark-brown">
                  Kabir & Ananya Roy &bull; New Delhi
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100">
                <div className="flex gap-1 text-gold mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-dark-brown/80 italic leading-relaxed mb-4">
                  &ldquo;We booked the tasting flight for our anniversary in Jaipur. The personal sommelier and the silver foil ceremony made us feel like royals.&rdquo;
                </p>
                <div className="text-xs font-bold text-dark-brown">
                  Siddharth & Priya Singhal &bull; Jaipur
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <OrderTrackerModal />
      <Toast />
    </div>
  );
}

export default function TastingTourClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <TastingTourContent />
      </WishlistProvider>
    </CartProvider>
  );
}
