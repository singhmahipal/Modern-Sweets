'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Phone, Menu, X, Sparkles, MessageCircle, Heart, Truck, Gift, Compass, Crown, Scale, Users, Calculator, Mail, Leaf, Coffee, Bell, QrCode, Briefcase } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import MithaiRecommenderModal from './MithaiRecommenderModal';
import GiftCardModal from './GiftCardModal';
import ShagunWheelModal from './ShagunWheelModal';
import FestivePreOrderModal from './FestivePreOrderModal';
import BoxPersonalizerModal from './BoxPersonalizerModal';
import HalwaiDeskModal from './HalwaiDeskModal';
import AllergenDietaryModal from './AllergenDietaryModal';
import LoyaltyClubModal from './LoyaltyClubModal';
import SweetComparatorModal from './SweetComparatorModal';
import GroupGiftingModal from './GroupGiftingModal';
import GuestPortionCalculatorModal from './GuestPortionCalculatorModal';
import ShagunLifafaModal from './ShagunLifafaModal';
import DryFruitBarModal from './DryFruitBarModal';
import ElixirBarModal from './ElixirBarModal';
import GiftReminderModal from './GiftReminderModal';
import VoiceGreetingModal from './VoiceGreetingModal';
import CorporateTastingKitModal from './CorporateTastingKitModal';

export default function Navbar() {
  const { totalItems, setIsCartOpen, setIsOrderTrackerOpen } = useCart();
  const { wishlistCount, setIsWishlistOpen } = useWishlist();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isGiftCardOpen, setIsGiftCardOpen] = useState(false);
  const [isWheelOpen, setIsWheelOpen] = useState(false);
  const [isPreOrderOpen, setIsPreOrderOpen] = useState(false);
  const [isPersonalizerOpen, setIsPersonalizerOpen] = useState(false);
  const [isAdvisoryOpen, setIsAdvisoryOpen] = useState(false);
  const [isAllergenOpen, setIsAllergenOpen] = useState(false);
  const [isLoyaltyOpen, setIsLoyaltyOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isGroupGiftingOpen, setIsGroupGiftingOpen] = useState(false);
  const [isPortionCalcOpen, setIsPortionCalcOpen] = useState(false);
  const [isLifafaOpen, setIsLifafaOpen] = useState(false);
  const [isDryFruitBarOpen, setIsDryFruitBarOpen] = useState(false);
  const [isElixirBarOpen, setIsElixirBarOpen] = useState(false);
  const [isReminderOpen, setIsReminderOpen] = useState(false);
  const [isVoiceGreetingOpen, setIsVoiceGreetingOpen] = useState(false);
  const [isSampleKitOpen, setIsSampleKitOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Sweets', href: '/#products' },
    { label: 'Namkeen', href: '/savories' },
    { label: 'Box Studio', href: '/#custom-builder' },
    { label: 'Weddings', href: '/weddings' },
    { label: 'Tours', href: '/experience' },
    { label: 'Global NRI', href: '/global' },
    { label: 'Subscriptions', href: '/subscriptions' },
    { label: 'Corporate', href: '/gifting' },
    { label: 'Journal', href: '/journal' },
    { label: 'Stores', href: '/stores' },
    { label: 'Story', href: '/about' },
    { label: 'Care', href: '/support' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-dark-brown via-[#4E342E] to-dark-brown text-gold-light py-2 px-4 text-xs sm:text-sm font-medium border-b border-gold/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-saffron animate-pulse" />
            <span>
              <strong>Festive Season Special:</strong> Free Express Delivery on orders above ₹999 across India!
            </span>
          </div>
          <div className="hidden md:flex flex-wrap items-center justify-end gap-x-2.5 gap-y-1.5 text-cream/90 text-xs">
            <button
              onClick={() => setIsCompareOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-cream font-bold transition-all border border-gold/30"
              title="Compare Sweets Side-by-Side"
            >
              <Scale className="w-3 h-3 text-gold" />
              <span>Compare Mithai</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsLoyaltyOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold/20 hover:bg-gold text-gold hover:text-dark-brown font-bold transition-all border border-gold/40"
              title="Shahi Parivaar Loyalty Rewards"
            >
              <Crown className="w-3 h-3" />
              <span>Shagun Rewards</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsAllergenOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 hover:bg-emerald-600 text-emerald-300 hover:text-white font-bold transition-all border border-emerald-400/40"
              title="Dietary & Allergen Intelligence"
            >
              <Compass className="w-3 h-3" />
              <span>Allergen Safe</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsAdvisoryOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-saffron/20 hover:bg-saffron text-gold hover:text-white font-bold transition-all border border-saffron/40"
              title="Speak with Master Halwai"
            >
              <Phone className="w-3 h-3" />
              <span>Halwai Desk</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsPreOrderOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500 hover:bg-amber-600 text-dark-brown font-bold transition-all shadow-sm"
              title="Pre-Order Festival Slots"
            >
              <Sparkles className="w-3 h-3 text-dark-brown" />
              <span>Festive Pre-Orders</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsWheelOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-saffron hover:bg-saffron-dark text-white font-bold transition-all shadow-sm"
              title="Spin for Shagun Discount"
            >
              <Sparkles className="w-3 h-3" />
              <span>Spin for Shagun</span>
            </button>
            <span className="text-gold/40">|</span>
            <Link
              href="/recipes"
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Heirloom Halwai Recipe Vault"
            >
              <span>Recipes</span>
            </Link>
            <span className="text-gold/40">|</span>
            <Link
              href="/tableware"
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Moradabad Brass & Kansa Serveware"
            >
              <span>Serveware</span>
            </Link>
            <span className="text-gold/40">|</span>
            <Link
              href="/academy"
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Halwai Culinary Academy"
            >
              <span>Academy</span>
            </Link>
            <span className="text-gold/40">|</span>
            <Link
              href="/winter-specials"
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-saffron/25 hover:bg-saffron text-gold hover:text-white font-bold transition-all border border-saffron/40"
              title="Winter Gajak, Gond Ladoo & Pinni"
            >
              <span>Winter Gajak</span>
            </Link>
            <span className="text-gold/40">|</span>
            <Link
              href="/wellness"
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 hover:bg-emerald-600 text-emerald-300 hover:text-white font-bold transition-all border border-emerald-400/40"
              title="Zero-Sugar & Low-GI Wellness Apothecary"
            >
              <Leaf className="w-3 h-3" />
              <span>Zero-Sugar</span>
            </Link>
            <span className="text-gold/40">|</span>
            <Link
              href="/artisans"
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Meet Our Master Halwais"
            >
              <span>Artisans</span>
            </Link>
            <span className="text-gold/40">|</span>
            <Link
              href="/franchise"
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Heritage Franchise & Boutique Partnerships"
            >
              <span>Franchise</span>
            </Link>
            <span className="text-gold/40">|</span>
            <Link
              href="/press"
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Press, Awards & Media Kit"
            >
              <span>Press</span>
            </Link>
            <span className="text-gold/40">|</span>
            <Link
              href="/careers"
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Careers & Halwai Apprenticeships"
            >
              <span>Careers</span>
            </Link>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsSampleKitOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Order B2B Office Tasting & Swatch Kit"
            >
              <Briefcase className="w-3 h-3" />
              <span>B2B Kit</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsVoiceGreetingOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 hover:bg-amber-400 text-gold hover:text-dark-brown font-bold transition-all border border-gold/40"
              title="Attach QR Voice or Video Greeting Card"
            >
              <QrCode className="w-3 h-3" />
              <span>QR Greeting</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsReminderOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-cream font-bold transition-all border border-gold/30"
              title="Auspicious Date & Gift Reminder Vault"
            >
              <Bell className="w-3 h-3 text-gold" />
              <span>Reminders</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsElixirBarOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Royal Thandai, Kesar Milk & Chai Elixir Bar"
            >
              <Coffee className="w-3 h-3" />
              <span>Elixir Bar</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsDryFruitBarOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Build 4-Chamber Roasted Dry-Fruit Tray"
            >
              <span>Dry Fruit Bar</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsLifafaOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-gold font-bold transition-all border border-gold/30"
              title="Custom Shagun Lifafa & Silver Coin"
            >
              <Mail className="w-3 h-3" />
              <span>Shagun Lifafa</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsPortionCalcOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-cream font-bold transition-all border border-gold/30"
              title="Guest Portion & Kg Planner"
            >
              <Calculator className="w-3 h-3 text-gold" />
              <span>Kg Planner</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsGroupGiftingOpen(true)}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 hover:bg-amber-400 text-gold hover:text-dark-brown font-bold transition-all border border-gold/40"
              title="Multi-City Family Gift Dispatch"
            >
              <Users className="w-3 h-3" />
              <span>Multi-City Gifts</span>
            </button>
            <span className="text-gold/40">|</span>
            <button
              onClick={() => setIsOrderTrackerOpen(true)}
              className="flex items-center gap-1.5 hover:text-saffron transition-colors"
            >
              <Truck className="w-3.5 h-3.5 text-saffron" />
              <span>Track Live Order</span>
            </button>
            <span className="text-gold/40">|</span>
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 hover:text-saffron transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-saffron" />
              <span>Orders: +91 98765 43210</span>
            </a>
            <span className="text-gold/40">|</span>
            <span className="text-saffron font-semibold">100% Shuddh Cow Desi Ghee</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 backdrop-blur-md ${
          isScrolled
            ? 'bg-cream/95 shadow-md border-b border-gold/20 py-3'
            : 'bg-cream/80 border-b border-cream-dark py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-gold shadow-sm bg-white p-0.5 group-hover:scale-105 transition-transform">
              <Image
                src="/images/logo.png"
                alt="Modern Sweets Logo"
                fill
                sizes="44px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-serif font-black tracking-wide text-dark-brown">
                Modern <span className="text-saffron">Sweets</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-gold-dark -mt-1">
                Taste & Purity Since 1985
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-bold whitespace-nowrap text-dark-brown/90 hover:text-saffron transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-saffron hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action Icons & CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Monogram Box Studio Button */}
            <button
              onClick={() => setIsPersonalizerOpen(true)}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream hover:bg-gold/20 text-dark-brown border border-gold/40 text-xs font-bold transition-all shadow-sm"
              title="Customize Gold Foil Monogrammed Box"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
              <span>Bespoke Monogram</span>
            </button>

            {/* Sweet Quiz Button */}
            <button
              onClick={() => setIsQuizOpen(true)}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-saffron/10 hover:bg-saffron text-dark-brown hover:text-white border border-saffron/30 text-xs font-bold transition-all shadow-sm"
              title="Find Your Perfect Sweet"
            >
              <Sparkles className="w-3.5 h-3.5 text-saffron" />
              <span>Sweet Quiz</span>
            </button>

            {/* E-Gift Card Button */}
            <button
              onClick={() => setIsGiftCardOpen(true)}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream hover:bg-gold/20 text-dark-brown border border-gold/40 text-xs font-bold transition-all shadow-sm"
              title="Buy Digital Mithai Gift Voucher"
            >
              <Gift className="w-3.5 h-3.5 text-gold-dark" />
              <span>E-Gift Card</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2.5 rounded-full bg-cream hover:bg-gold/20 text-dark-brown transition-all shadow-sm border border-gold/30"
              aria-label="View Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-saffron/15 hover:bg-saffron text-dark-brown hover:text-white transition-all shadow-sm border border-saffron/40"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-saffron text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white shadow-md">
                  {totalItems}
                </span>
              )}
            </button>

            {/* WhatsApp Quick Order Button */}
            <a
              href="https://wa.me/919876543210?text=Hello%20Modern%20Sweets,%20I%20would%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-dark-brown hover:bg-cream-dark transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-cream-light border-b border-gold/30 px-6 py-5 shadow-xl transition-all">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-dark-brown hover:text-saffron py-2 border-b border-cream-dark/60"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/recipes"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-saffron hover:text-dark-brown py-2 border-b border-cream-dark/60"
              >
                Heirloom Recipe Vault
              </Link>
              <Link
                href="/tableware"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-saffron hover:text-dark-brown py-2 border-b border-cream-dark/60"
              >
                Brassware &amp; Shagun Serveware
              </Link>
              <Link
                href="/academy"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-saffron hover:text-dark-brown py-2 border-b border-cream-dark/60"
              >
                Halwai Culinary Academy
              </Link>
              <Link
                href="/winter-specials"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-saffron hover:text-dark-brown py-2 border-b border-cream-dark/60"
              >
                Winter Gajak, Gond &amp; Pinni
              </Link>
              <Link
                href="/wellness"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-emerald-700 hover:text-dark-brown py-2 border-b border-cream-dark/60"
              >
                Zero-Sugar &amp; Wellness Apothecary
              </Link>
              <Link
                href="/artisans"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-saffron hover:text-dark-brown py-2 border-b border-cream-dark/60"
              >
                Master Halwai Artisans Guild
              </Link>
              <Link
                href="/franchise"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-saffron hover:text-dark-brown py-2 border-b border-cream-dark/60"
              >
                Franchise &amp; Boutique Partnerships
              </Link>
              <Link
                href="/press"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-saffron hover:text-dark-brown py-2 border-b border-cream-dark/60"
              >
                Press, Awards &amp; Media Kit
              </Link>
              <Link
                href="/careers"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-saffron hover:text-dark-brown py-2 border-b border-cream-dark/60"
              >
                Careers &amp; Halwai Apprenticeships
              </Link>
              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsSampleKitOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-cream text-dark-brown border border-gold/40 shadow-sm"
                >
                  <Briefcase className="w-4 h-4 text-saffron" />
                  <span>Office Tasting &amp; Swatch Kit</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsVoiceGreetingOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-amber-50 text-dark-brown border border-gold/40 shadow-sm"
                >
                  <QrCode className="w-4 h-4 text-saffron" />
                  <span>QR Voice &amp; Video Greeting Card</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsReminderOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-cream text-dark-brown border border-gold/40 shadow-sm"
                >
                  <Bell className="w-4 h-4 text-saffron" />
                  <span>Auspicious Date &amp; Gift Reminders</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsElixirBarOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-amber-50 text-dark-brown border border-gold/40 shadow-sm"
                >
                  <Coffee className="w-4 h-4 text-saffron" />
                  <span>Royal Thandai &amp; Chai Elixir Bar</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsDryFruitBarOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-amber-50 text-dark-brown border border-gold/40 shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-saffron" />
                  <span>Build 4-Chamber Dry-Fruit Tray</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsLifafaOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-amber-50 text-dark-brown border border-gold/40 shadow-sm"
                >
                  <Mail className="w-4 h-4 text-saffron" />
                  <span>Custom Shagun Lifafa &amp; Coin</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsPortionCalcOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-cream text-dark-brown border border-gold/40 shadow-sm"
                >
                  <Calculator className="w-4 h-4 text-saffron" />
                  <span>Guest Headcount &amp; Kg Planner</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsGroupGiftingOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-amber-50 text-dark-brown border border-gold/40 shadow-sm"
                >
                  <Users className="w-4 h-4 text-saffron" />
                  <span>Multi-City Family Dispatch</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsCompareOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-cream text-dark-brown border border-gold/40 shadow-sm"
                >
                  <Scale className="w-4 h-4 text-saffron" />
                  <span>Compare Sweets &amp; Profiles</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsLoyaltyOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-dark-brown text-gold border border-gold/40 shadow-sm"
                >
                  <Crown className="w-4 h-4" />
                  <span>Shahi Parivaar Rewards Club</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsWheelOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-saffron to-gold text-white shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Spin Shubh Shagun Wheel</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsQuizOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-saffron/15 text-dark-brown border border-saffron/30"
                >
                  <Sparkles className="w-4 h-4 text-saffron" />
                  <span>Find Your Sweet Match (Quiz)</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsGiftCardOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-cream border border-gold/40 text-dark-brown"
                >
                  <Gift className="w-4 h-4 text-gold-dark" />
                  <span>Send Digital E-Gift Card</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsOrderTrackerOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-cream border border-gold/40 text-dark-brown"
                >
                  <Truck className="w-4 h-4 text-saffron" />
                  <span>Track Live Order</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsWishlistOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-cream border border-gold/40 text-dark-brown"
                >
                  <Heart className="w-4 h-4 text-red-500" />
                  <span>View Wishlist ({wishlistCount})</span>
                </button>
                <a
                  href="https://wa.me/919876543210?text=Hello%20Modern%20Sweets,%20I%20would%20like%20to%20place%20an%20order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp (+91 98765 43210)
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Sweet Sommelier Recommender Modal */}
      <MithaiRecommenderModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
      />

      {/* Digital E-Gift Card Studio Modal */}
      <GiftCardModal
        isOpen={isGiftCardOpen}
        onClose={() => setIsGiftCardOpen(false)}
      />

      {/* Shubh Shagun Festive Reward Wheel */}
      <ShagunWheelModal
        isOpen={isWheelOpen}
        onClose={() => setIsWheelOpen(false)}
      />

      {/* Festival Pre-Order Vault Modal */}
      <FestivePreOrderModal
        isOpen={isPreOrderOpen}
        onClose={() => setIsPreOrderOpen(false)}
      />

      {/* Bespoke Box Monogram Studio Modal */}
      <BoxPersonalizerModal
        isOpen={isPersonalizerOpen}
        onClose={() => setIsPersonalizerOpen(false)}
      />

      {/* Live Master Halwai Advisory Desk */}
      <HalwaiDeskModal
        isOpen={isAdvisoryOpen}
        onClose={() => setIsAdvisoryOpen(false)}
      />

      {/* Dietary & Allergen Matrix Modal */}
      <AllergenDietaryModal
        isOpen={isAllergenOpen}
        onClose={() => setIsAllergenOpen(false)}
      />

      {/* Shahi Parivaar Loyalty & Rewards Club Modal */}
      <LoyaltyClubModal
        isOpen={isLoyaltyOpen}
        onClose={() => setIsLoyaltyOpen(false)}
      />

      {/* Side-by-Side Sweet Tasting Comparator Modal */}
      <SweetComparatorModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
      />

      {/* Multi-City Family & Corporate Group Gifting Modal */}
      <GroupGiftingModal
        isOpen={isGroupGiftingOpen}
        onClose={() => setIsGroupGiftingOpen(false)}
      />

      {/* Smart Guest Headcount & Kg Portion Planner Modal */}
      <GuestPortionCalculatorModal
        isOpen={isPortionCalcOpen}
        onClose={() => setIsPortionCalcOpen(false)}
      />

      {/* Custom Shagun Lifafa & 999 Silver Coin Studio Modal */}
      <ShagunLifafaModal
        isOpen={isLifafaOpen}
        onClose={() => setIsLifafaOpen(false)}
      />

      {/* Shahi 4-Chamber Roasted Dry-Fruit Bar Modal */}
      <DryFruitBarModal
        isOpen={isDryFruitBarOpen}
        onClose={() => setIsDryFruitBarOpen(false)}
      />

      {/* Royal Thandai, Kesar Milk & Chai Elixir Bar Modal */}
      <ElixirBarModal
        isOpen={isElixirBarOpen}
        onClose={() => setIsElixirBarOpen(false)}
      />

      {/* Auspicious Date & Gift Reminder Vault Modal */}
      <GiftReminderModal
        isOpen={isReminderOpen}
        onClose={() => setIsReminderOpen(false)}
      />

      {/* Interactive QR Voice & Video Greeting Card Studio Modal */}
      <VoiceGreetingModal
        isOpen={isVoiceGreetingOpen}
        onClose={() => setIsVoiceGreetingOpen(false)}
      />

      {/* Corporate B2B Office Tasting & Swatch Kit Modal */}
      <CorporateTastingKitModal
        isOpen={isSampleKitOpen}
        onClose={() => setIsSampleKitOpen(false)}
      />
    </header>
  );
}
