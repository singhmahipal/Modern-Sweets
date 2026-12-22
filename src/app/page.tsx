'use client';

import React, { useState } from 'react';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import SeasonalBanner from '@/components/SeasonalBanner';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import RecentlyViewed from '@/components/RecentlyViewed';
import CategoriesSection from '@/components/CategoriesSection';
import ProductCatalog from '@/components/ProductCatalog';
import CustomBoxBuilder from '@/components/CustomBoxBuilder';
import BoxCraftGallery from '@/components/BoxCraftGallery';
import HeritageSection from '@/components/HeritageSection';
import HeritageTimelineSection from '@/components/HeritageTimelineSection';
import HalwaiReels from '@/components/HalwaiReels';
import StatsSection from '@/components/StatsSection';
import FestiveGifting from '@/components/FestiveGifting';
import FestiveCalendar from '@/components/FestiveCalendar';
import PurityPromise from '@/components/PurityPromise';
import SweetCareGuide from '@/components/SweetCareGuide';
import TempleBhogSection from '@/components/TempleBhogSection';
import FestivalMuhuratPlanner from '@/components/FestivalMuhuratPlanner';
import PurityCertificationsHub from '@/components/PurityCertificationsHub';
import FarmToKadhaiLedger from '@/components/FarmToKadhaiLedger';
import SustainabilityPledgeSection from '@/components/SustainabilityPledgeSection';
import BulkQuoteEstimator from '@/components/BulkQuoteEstimator';
import ConciergeDeskSection from '@/components/ConciergeDeskSection';
import SweetProvenanceMap from '@/components/SweetProvenanceMap';
import MithaiPairings from '@/components/MithaiPairings';
import TastingSamplerSection from '@/components/TastingSamplerSection';
import LiveBatchTracker from '@/components/LiveBatchTracker';
import HyperlocalDispatchMap from '@/components/HyperlocalDispatchMap';
import PincodeEstimator from '@/components/PincodeEstimator';
import Testimonials from '@/components/Testimonials';
import CustomerStoriesSection from '@/components/CustomerStoriesSection';
import GlossarySection from '@/components/GlossarySection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';
import CheckoutModal from '@/components/CheckoutModal';
import OrderTrackerModal from '@/components/OrderTrackerModal';
import FloatingWhatsAppCTA from '@/components/FloatingWhatsAppCTA';
import Toast from '@/components/Toast';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  return (
    <CartProvider>
      <WishlistProvider>
        <div className="min-h-screen flex flex-col bg-cream text-dark-brown selection:bg-saffron selection:text-white">
          {/* ✨ Day 4: Seasonal Festive Announcement Strip */}
          <SeasonalBanner />

          {/* Navigation Bar (includes wishlist & order tracker triggers) */}
          <Navbar />

          {/* Main Content Sections */}
          <main className="flex-1">
            {/* Hero Section */}
            <Hero />

            {/* ✨ Day 4: Trending / Most-Loved Delicacies Strip */}
            <RecentlyViewed />

            {/* Categories Section */}
            <CategoriesSection onSelectCategory={setSelectedCategory} />

            {/* Full Interactive Product Catalog */}
            <ProductCatalog
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            {/* Royal Mithai & Chai Pairings */}
            <MithaiPairings />

            {/* ₹299 Curated 6-Piece Royal Tasting Sampler */}
            <TastingSamplerSection />

            {/* Custom Box Builder Studio */}
            <CustomBoxBuilder />

            {/* Four-Layer Craft & Keepsake Architecture */}
            <BoxCraftGallery />

            {/* 40-Year Heritage & Story */}
            <HeritageSection />

            {/* Interactive 1985–2026 Heritage Milestones Timeline */}
            <HeritageTimelineSection />

            {/* Animated Heritage & Purity Stats Counter */}
            <StatsSection />

            {/* Live Kadhai Batch Tracker */}
            <LiveBatchTracker />

            {/* Master Halwai Kitchen Reels */}
            <HalwaiReels />

            {/* Mithai Provenance & Regional Roots Map */}
            <SweetProvenanceMap />

            {/* Royal Festive & Corporate Gifting */}
            <FestiveGifting />

            {/* Celebration Bulk Budget & Return-Gift Estimator */}
            <BulkQuoteEstimator />

            {/* Diplomatic & Executive Gifting Concierge */}
            <ConciergeDeskSection />

            {/* ✨ Day 5: Traditional Sweets Across the 6 Indian Seasons */}
            <FestiveCalendar />

            {/* Auspicious Muhurat & Panchang Gifting Planner */}
            <FestivalMuhuratPlanner />

            {/* Sanctified Temple Bhog & Chappan Bhog Platters */}
            <TempleBhogSection />

            {/* Purity & Hygiene Promise */}
            <PurityPromise />

            {/* The Golden Seal of Purity & Lab Reports Hub */}
            <PurityCertificationsHub />

            {/* Farm-to-Kadhai Daily Traceability Ledger */}
            <FarmToKadhaiLedger />

            {/* Zero-Waste Tin Return & Shagun Mango Grove Pledge */}
            <SustainabilityPledgeSection />

            {/* ✨ Day 6: Master Halwai Sweet Care, Storage & Reheating Guide */}
            <SweetCareGuide />

            {/* Active Pan-India Express Dispatch Corridors */}
            <HyperlocalDispatchMap />

            {/* Pincode Delivery Estimator */}
            <section className="py-12 bg-cream">
              <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <PincodeEstimator />
              </div>
            </section>

            {/* Royal Patron Celebrations & Stories */}
            <CustomerStoriesSection />

            {/* Customer Reviews & Social Proof */}
            <Testimonials />

            {/* Interactive Halwai Culinary Glossary */}
            <GlossarySection />

            {/* FAQs Accordion */}
            <FAQSection />
          </main>

          {/* Footer */}
          <Footer />

          {/* ── Global Overlay UI ── */}
          {/* Slide-out Cart Drawer */}
          <CartDrawer />

          {/* Slide-out Wishlist Drawer */}
          <WishlistDrawer />

          {/* Multi-step Checkout Modal */}
          <CheckoutModal />

          {/* Live Order Tracker Modal */}
          <OrderTrackerModal />

          {/* ✨ Day 4: Floating WhatsApp Support CTA */}
          <FloatingWhatsAppCTA />

          {/* Notification Toast */}
          <Toast />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}
