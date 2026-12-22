'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Award,
  Newspaper,
  Download,
  Check,
  Send,
  Sparkles,
  Calendar,
  ExternalLink,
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

interface PressFeature {
  id: string;
  publication: string;
  category: 'Culinary Awards' | 'Design & Luxury' | 'Heritage & Travel';
  headline: string;
  date: string;
  excerpt: string;
  badge: string;
  image: string;
}

const PRESS_FEATURES: PressFeature[] = [
  {
    id: 'pr-1',
    publication: 'Condé Nast Traveller India',
    category: 'Heritage & Travel',
    headline: 'India’s 10 Finest Heritage Mithai Lounges Worth Crossing Cities For',
    date: 'October 2026',
    excerpt: 'Modern Sweets revives the poise of royal courtyard tastings with bronze katoris, warm saffron rabdi, and zero-adulteration transparency.',
    badge: 'Top Heritage Pick',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=700',
  },
  {
    id: 'pr-2',
    publication: 'Architectural Digest India',
    category: 'Design & Luxury',
    headline: 'Inside the Saharanpur Sheesham & Zari Keepsake Boxes Redefining Diwali Gifting',
    date: 'September 2026',
    excerpt: 'By treating mithai chests as heirloom homeware lined with Sal leaf and crimson velvet, Modern Sweets turns festive boxes into permanent treasures.',
    badge: 'Design Feature',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=700',
  },
  {
    id: 'pr-3',
    publication: 'Forbes India',
    category: 'Culinary Awards',
    headline: 'How Daily NABL Purity Testing Built Trust in a ₹10,000 Crore Unorganized Market',
    date: 'August 2026',
    excerpt: 'From 0.00% vanaspati guarantees to farm-to-kadhai lot codes on every tin, the brand sets a clinical benchmark for traditional confectioners.',
    badge: 'Purity Spotlight',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=700',
  },
  {
    id: 'pr-4',
    publication: 'Times Food & Nightlife Awards',
    category: 'Culinary Awards',
    headline: 'Iconic Heritage Mithai & Artisanal Gifting Brand of the Year (North India)',
    date: 'March 2026',
    excerpt: 'Unanimously awarded for its 00-gauge Varanasi Motichoor Ladoo, pure vegetarian parchment Chandi Vark, and 5-course tasting flights.',
    badge: 'Winner 2026',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=700',
  },
  {
    id: 'pr-5',
    publication: 'Vogue India Weddings',
    category: 'Design & Luxury',
    headline: 'The Destination Wedding Favors That Stole the Show in Udaipur & Jaipur',
    date: 'January 2026',
    excerpt: 'Custom wax-sealed Shagun Lifafas, 24K gold-leaf Kaju Katli, and live Rabdi-Jalebi copper kadhai counters are topping luxury bridal wishlists.',
    badge: 'Bridal Atelier',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=700',
  },
  {
    id: 'pr-6',
    publication: 'National Culinary Heritage Trust',
    category: 'Heritage & Travel',
    headline: 'Citation for Preserving 4th-Generation Jhari & Khoya Craft Lineages',
    date: 'November 2025',
    excerpt: 'Honoured for sustaining master halwai apprenticeships, open-source recipe documentation, and traditional copper vessel fabrication.',
    badge: 'Heritage Honour',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=700',
  },
];

const MEDIA_ASSETS = [
  { id: 'kit-logo', label: 'Official Crest & Wordmark Pack (SVG, PNG)', size: '4.2 MB' },
  { id: 'kit-photos', label: 'High-Res Product & Hearth Photography', size: '38.5 MB' },
  { id: 'kit-fact', label: 'Brand Heritage Fact Sheet & Lab Purity Summary', size: '1.8 MB' },
];

function PressContent() {
  const { showToast } = useCart();
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [downloadedAsset, setDownloadedAsset] = useState<string | null>(null);
  const [mediaName, setMediaName] = useState('');
  const [mediaOutlet, setMediaOutlet] = useState('');
  const [mediaEmail, setMediaEmail] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const filters = ['All', 'Culinary Awards', 'Design & Luxury', 'Heritage & Travel'];
  const visibleFeatures =
    activeFilter === 'All'
      ? PRESS_FEATURES
      : PRESS_FEATURES.filter((item) => item.category === activeFilter);

  const handleDownloadAsset = (assetId: string, label: string) => {
    setDownloadedAsset(assetId);
    showToast(`Preparing download: ${label}`);
    setTimeout(() => setDownloadedAsset(null), 2500);
  };

  const handleMediaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaName.trim() || !mediaOutlet.trim() || !mediaEmail.trim()) return;
    setInquirySent(true);
    showToast(`Media request logged for ${mediaOutlet}.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-dark-brown">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-28 bg-gradient-to-b from-dark-brown via-[#382118] to-dark-brown text-cream overflow-hidden">
          <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gold/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-6">
              <Award className="w-3.5 h-3.5 text-saffron" />
              Nationally Recognized Purity &amp; Craft
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight text-cream max-w-4xl mx-auto leading-tight">
              Press, Culinary Honours &amp; Media Kit
            </h1>

            <p className="mt-6 text-base sm:text-xl text-cream/80 max-w-2xl mx-auto font-sans leading-relaxed">
              Four decades of traditional confectionery preserved with clinical purity and heirloom design — featured across India&apos;s leading food, travel, and architectural journals.
            </p>
          </div>
        </section>

        {/* Press Archive */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                  activeFilter === filter
                    ? 'bg-dark-brown text-gold shadow-md'
                    : 'bg-white text-dark-brown border border-amber-200 hover:bg-amber-50'
                }`}
              >
                {filter === 'All' ? 'All Features & Awards' : filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {visibleFeatures.map((feature) => (
              <article
                key={feature.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-amber-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-cream">
                    <Image
                      src={feature.image}
                      alt={feature.headline}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-dark-brown/85 backdrop-blur-md text-[10px] font-bold text-gold">
                      {feature.badge}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-dark-brown/60">
                      <span className="font-bold text-saffron uppercase tracking-wider flex items-center gap-1">
                        <Newspaper className="w-3.5 h-3.5" />
                        {feature.publication}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {feature.date}
                      </span>
                    </div>

                    <h2 className="font-serif font-bold text-lg text-dark-brown leading-snug">
                      {feature.headline}
                    </h2>

                    <p className="text-xs text-dark-brown/75 leading-relaxed">
                      {feature.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-amber-100 bg-cream/40 flex items-center justify-between text-xs font-bold text-dark-brown">
                  <span>{feature.category}</span>
                  <span className="inline-flex items-center gap-1 text-saffron">
                    Editorial Archive
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Media Kit & Inquiries */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-amber-200/80 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                  Official Brand Resources
                </span>
                <h3 className="text-2xl font-serif font-bold text-dark-brown">
                  Download Press &amp; Media Kit
                </h3>
                <p className="text-xs sm:text-sm text-dark-brown/70 mt-1">
                  Approved high-resolution crests, hearth photography, and verified NABL purity summaries for editorial use.
                </p>
              </div>

              <div className="space-y-3">
                {MEDIA_ASSETS.map((asset) => {
                  const isDone = downloadedAsset === asset.id;
                  return (
                    <div
                      key={asset.id}
                      className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/70 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <span className="text-xs sm:text-sm font-bold text-dark-brown block truncate">
                          {asset.label}
                        </span>
                        <span className="text-[11px] font-mono text-dark-brown/60">
                          {asset.size} Archive
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDownloadAsset(asset.id, asset.label)}
                        className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                          isDone
                            ? 'bg-emerald-600 text-white'
                            : 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
                        }`}
                      >
                        {isDone ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Ready
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5" />
                            Download
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Editorial usage permitted with credit to &ldquo;Modern Sweets Heritage Guild&rdquo;.</span>
              </div>
            </div>

            <div className="lg:col-span-6 bg-gradient-to-br from-dark-brown via-[#3D241C] to-dark-brown text-cream rounded-3xl p-6 sm:p-8 shadow-xl border border-gold/30">
              {inquirySent ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-400 text-emerald-300 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-gold">
                    Press Request Received!
                  </h3>
                  <p className="text-xs sm:text-sm text-cream/80 max-w-sm mx-auto">
                    Thank you, <strong>{mediaName}</strong>. Our Communications Desk will reach out to <strong>{mediaEmail}</strong> with tasting samples and interview slots for <strong>{mediaOutlet}</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleMediaSubmit} className="space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gold flex items-center gap-1.5 mb-1">
                      <Sparkles className="w-3.5 h-3.5 text-saffron" />
                      Journalist &amp; Creator Desk
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-cream">
                      Request Review Box or Interview
                    </h3>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/80 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={mediaName}
                      onChange={(e) => setMediaName(e.target.value)}
                      placeholder="e.g. Rohan Kulkarni"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-gold/30 text-xs sm:text-sm text-cream placeholder:text-cream/45 focus:outline-none focus:ring-2 focus:ring-saffron"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/80 mb-1.5">
                        Publication / Channel *
                      </label>
                      <input
                        type="text"
                        required
                        value={mediaOutlet}
                        onChange={(e) => setMediaOutlet(e.target.value)}
                        placeholder="e.g. Food & Travel Magazine"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-gold/30 text-xs sm:text-sm text-cream placeholder:text-cream/45 focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/80 mb-1.5">
                        Editorial Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={mediaEmail}
                        onChange={(e) => setMediaEmail(e.target.value)}
                        placeholder="editor@publication.in"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-gold/30 text-xs sm:text-sm text-cream placeholder:text-cream/45 focus:outline-none focus:ring-2 focus:ring-saffron"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-saffron hover:bg-gold text-white hover:text-dark-brown text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Media Inquiry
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

export default function PressClient() {
  return (
    <CartProvider>
      <WishlistProvider>
        <PressContent />
      </WishlistProvider>
    </CartProvider>
  );
}
