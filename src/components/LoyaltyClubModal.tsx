'use client';

import React, { useState, useEffect } from 'react';
import { X, Crown, Sparkles, Gift, Copy, Check, Award, Star } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface LoyaltyClubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface RewardOffer {
  id: string;
  title: string;
  pointsCost: number;
  code: string;
  benefit: string;
  minOrder: string;
}

const REWARDS: RewardOffer[] = [
  {
    id: 'rew-1',
    title: 'Shagun Sweet Savings Voucher',
    pointsCost: 150,
    code: 'SWEET100',
    benefit: 'Flat ₹100 Instant Off on orders above ₹500',
    minOrder: '₹500+',
  },
  {
    id: 'rew-2',
    title: 'Parivaar 10% Festive Privilege',
    pointsCost: 250,
    code: 'SHUBH10',
    benefit: '10% Off across all pure cow ghee & dry fruit collections',
    minOrder: 'No minimum',
  },
  {
    id: 'rew-3',
    title: 'Swarna Parivaar ₹150 Treasure',
    pointsCost: 400,
    code: 'PARIVAAR150',
    benefit: 'Flat ₹150 Off on orders above ₹1,000',
    minOrder: '₹1,000+',
  },
  {
    id: 'rew-4',
    title: 'Maharaja Heera 20% Royal Grant',
    pointsCost: 750,
    code: 'SHAHIGOLD',
    benefit: 'Flat 20% Off entire handcrafted hamper & mithai bag',
    minOrder: '₹1,500+',
  },
];

export default function LoyaltyClubModal({ isOpen, onClose }: LoyaltyClubModalProps) {
  const { orders, showToast } = useCart();
  const [bonusClaimed, setBonusClaimed] = useState(false);
  const [redeemedCode, setRedeemedCode] = useState<string | null>(null);
  const [spentPoints, setSpentPoints] = useState(0);

  useEffect(() => {
    try {
      const claimed = localStorage.getItem('modern_sweets_daily_checkin');
      if (claimed === new Date().toDateString()) {
        setBonusClaimed(true);
      }
      const spent = localStorage.getItem('modern_sweets_spent_points');
      if (spent) setSpentPoints(Number(spent));
    } catch {
      // ignore storage failure
    }
  }, []);

  if (!isOpen) return null;

  // Base 300 welcome Shagun points + 150 pts per order placed + daily check-in
  const totalEarnedPoints = 300 + orders.length * 150 + (bonusClaimed ? 50 : 0);
  const availablePoints = Math.max(0, totalEarnedPoints - spentPoints);

  const currentTier =
    availablePoints >= 800
      ? { name: 'Heera Maharaja', next: null, progress: 100, color: 'text-purple-600 bg-purple-100' }
      : availablePoints >= 450
      ? { name: 'Swarna Royal', next: 'Heera Maharaja (800 pts)', progress: Math.round((availablePoints / 800) * 100), color: 'text-amber-700 bg-amber-100' }
      : { name: 'Rajat Parivaar', next: 'Swarna Royal (450 pts)', progress: Math.round((availablePoints / 450) * 100), color: 'text-slate-700 bg-slate-100' };

  const handleDailyCheckin = () => {
    if (bonusClaimed) return;
    setBonusClaimed(true);
    try {
      localStorage.setItem('modern_sweets_daily_checkin', new Date().toDateString());
    } catch {
      // ignore
    }
    showToast('Added +50 Daily Shagun Mudras to your Parivaar Wallet!');
  };

  const handleRedeem = (reward: RewardOffer) => {
    if (availablePoints < reward.pointsCost) {
      showToast(`Need ${reward.pointsCost - availablePoints} more Shagun Mudras for this reward.`);
      return;
    }

    const updatedSpent = spentPoints + reward.pointsCost;
    setSpentPoints(updatedSpent);
    try {
      localStorage.setItem('modern_sweets_spent_points', String(updatedSpent));
    } catch {
      // ignore
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(reward.code).catch(() => {});
    }
    setRedeemedCode(reward.code);
    showToast(`Coupon ${reward.code} copied! Apply it inside Checkout.`);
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-2">
            <Crown className="w-3.5 h-3.5 text-gold" />
            Shahi Parivaar Rewards
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Royal Shagun Mudras & Privileges
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Earn Shagun Mudras on every mithai box, daily festival check-in, and family celebration.
          </p>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Points & Tier Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-50 via-cream to-orange-50/70 border border-gold/30 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className={`inline-block px-3 py-0.5 rounded-full text-[11px] font-bold mb-1.5 ${currentTier.color}`}>
                  {currentTier.name} Tier
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-serif font-black text-dark-brown">
                    {availablePoints}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-saffron">
                    Shagun Mudras Available
                  </span>
                </div>
              </div>

              <button
                onClick={handleDailyCheckin}
                disabled={bonusClaimed}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  bonusClaimed
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-saffron hover:bg-saffron-dark text-white shadow-sm'
                }`}
              >
                {bonusClaimed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    +50 Daily Check-In Claimed
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Claim +50 Daily Mudras
                  </>
                )}
              </button>
            </div>

            {/* Progress Bar */}
            <div>
              <div className="flex items-center justify-between text-[11px] text-dark-brown/70 mb-1.5">
                <span>Tier Progress</span>
                <span className="font-semibold">
                  {currentTier.next ? `Next: ${currentTier.next}` : 'Highest Royal Status Unlocked!'}
                </span>
              </div>
              <div className="h-2.5 w-full bg-white rounded-full overflow-hidden border border-amber-200">
                <div
                  className="h-full bg-gradient-to-r from-gold to-saffron rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, currentTier.progress)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Redeemable Checkout Vouchers */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-3 flex items-center gap-1.5">
              <Gift className="w-4 h-4 text-saffron" />
              Redeem Mudras for Instant Checkout Codes
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {REWARDS.map((reward) => {
                const canAfford = availablePoints >= reward.pointsCost;
                const isJustRedeemed = redeemedCode === reward.code;
                return (
                  <div
                    key={reward.id}
                    className="p-4 rounded-2xl border border-amber-200/80 bg-cream/30 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                        <span className="text-saffron flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          {reward.pointsCost} Mudras
                        </span>
                        <span className="text-dark-brown/50">Min: {reward.minOrder}</span>
                      </div>
                      <h4 className="font-serif font-bold text-sm text-dark-brown">
                        {reward.title}
                      </h4>
                      <p className="text-xs text-dark-brown/70 mt-1 leading-snug">
                        {reward.benefit}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRedeem(reward)}
                      disabled={!canAfford}
                      className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                        isJustRedeemed
                          ? 'bg-emerald-600 text-white'
                          : canAfford
                          ? 'bg-dark-brown hover:bg-saffron text-gold hover:text-white'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {isJustRedeemed ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Copied: {reward.code}
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Redeem ({reward.code})
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Earning Rules Summary */}
          <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/70 flex items-center gap-3 text-xs text-dark-brown/75">
            <Award className="w-5 h-5 text-saffron shrink-0" />
            <p>
              <strong>How you earn:</strong> 300 Welcome Shagun Mudras upon visit + 150 Mudras per placed order + 50 Mudras per daily check-in. Codes work seamlessly in the Checkout Bag!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
