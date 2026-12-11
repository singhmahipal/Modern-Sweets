'use client';

import React, { useState } from 'react';
import { X, Users, Plus, Trash2, MapPin, Check, Send } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface GroupGiftingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface RecipientEntry {
  id: string;
  name: string;
  city: string;
  pincode: string;
  boxChoice: string;
  note: string;
  price: number;
}

const BOX_CHOICES = [
  { label: '500g Shahi Kaju Katli Box', price: 520 },
  { label: '500g Cow Ghee Motichoor Ladoo', price: 420 },
  { label: '750g Royal Celebration Assorted Trunk', price: 890 },
  { label: '500g Sugar-Free Anjeer & Dry Fruit Box', price: 610 },
];

export default function GroupGiftingModal({ isOpen, onClose }: GroupGiftingModalProps) {
  const { addCustomHamperToCart, showToast } = useCart();
  const [recipients, setRecipients] = useState<RecipientEntry[]>([
    {
      id: 'rec-1',
      name: 'Chacha & Chachi Ji',
      city: 'Jaipur',
      pincode: '302001',
      boxChoice: BOX_CHOICES[2].label,
      note: 'Warm Shubh Deepawali blessings from Delhi!',
      price: BOX_CHOICES[2].price,
    },
    {
      id: 'rec-2',
      name: 'Ananya & Kabir',
      city: 'Bengaluru',
      pincode: '560001',
      boxChoice: BOX_CHOICES[0].label,
      note: 'Sweetest wishes for your new home!',
      price: BOX_CHOICES[0].price,
    },
  ]);

  const [newName, setNewName] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newPincode, setNewPincode] = useState('');
  const [newBoxIdx, setNewBoxIdx] = useState(0);
  const [newNote, setNewNote] = useState('');
  const [isBundled, setIsBundled] = useState(false);

  if (!isOpen) return null;

  const handleAddRecipient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newCity.trim()) return;
    const chosen = BOX_CHOICES[newBoxIdx];
    setRecipients((prev) => [
      ...prev,
      {
        id: `rec-${Date.now()}`,
        name: newName.trim(),
        city: newCity.trim(),
        pincode: newPincode.trim() || '400001',
        boxChoice: chosen.label,
        note: newNote.trim() || 'Sent with heartfelt festive warmth.',
        price: chosen.price,
      },
    ]);
    setNewName('');
    setNewCity('');
    setNewPincode('');
    setNewNote('');
  };

  const handleRemove = (id: string) => {
    setRecipients((prev) => prev.filter((r) => r.id !== id));
  };

  const rawTotal = recipients.reduce((acc, r) => acc + r.price, 0);
  const multiCityDiscount = recipients.length >= 3 ? Math.round(rawTotal * 0.1) : 0;
  const finalTotal = rawTotal - multiCityDiscount;

  const handleConfirmMultiDispatch = () => {
    if (recipients.length === 0) {
      showToast('Please add at least one recipient to dispatch.');
      return;
    }

    addCustomHamperToCart({
      name: `Multi-City Family Gift Dispatch (${recipients.length} Homes)`,
      boxSize: recipients.map((r) => `${r.name} (${r.city})`).join(' • '),
      boxTheme: recipients.length >= 3 ? '10% Multi-City Family Privilege' : 'Pan-India Air Dispatch',
      price: finalTotal,
      slots: recipients.map((r) => `${r.name}, ${r.city} [${r.pincode}]: ${r.boxChoice}`),
      giftMessage: recipients.map((r) => `${r.name}: "${r.note}"`).join(' | '),
      recipientName: `${recipients.length} Festive Households`,
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600',
    });

    setIsBundled(true);
    setTimeout(() => {
      setIsBundled(false);
      onClose();
    }, 2400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gold/30 flex flex-col">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-dark-brown via-[#4E342E] to-dark-brown p-6 text-cream rounded-t-3xl border-b border-gold/30">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5 text-gold" />
            Multi-City Festive Dispatch
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Send Sweets to Multiple Homes in One Checkout
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Add relatives, friends, or clients across different Indian cities. Dispatch 3+ homes together to unlock an automatic 10% Multi-Home discount.
          </p>
        </div>

        {isBundled ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-dark-brown">
              Multi-City Gift List Added to Bag!
            </h3>
            <p className="text-sm text-dark-brown/70 max-w-md mx-auto">
              Individual air-express dispatches for <strong>{recipients.length} households</strong> have been consolidated into one seamless checkout order.
            </p>
          </div>
        ) : (
          <div className="p-6 md:p-8 space-y-6">
            {/* Active Recipients List */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-dark-brown/75">
                  Scheduled Recipient Households ({recipients.length})
                </h3>
                {recipients.length >= 3 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                    10% Multi-Home Discount Unlocked ✓
                  </span>
                )}
              </div>

              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {recipients.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-3.5 rounded-2xl border border-amber-200/80 bg-cream/40 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-sm text-dark-brown">
                          {rec.name}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-white border border-amber-200 text-saffron font-semibold flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {rec.city} ({rec.pincode})
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-dark-brown/80 mt-0.5">
                        {rec.boxChoice}
                      </p>
                      <p className="text-[11px] text-dark-brown/60 italic truncate">
                        &ldquo;{rec.note}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-serif font-bold text-sm text-dark-brown">
                        ₹{rec.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemove(rec.id)}
                        className="p-1.5 rounded-full hover:bg-red-50 text-dark-brown/50 hover:text-red-600 transition-colors"
                        aria-label={`Remove ${rec.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add New Recipient Mini-Form */}
            <form onSubmit={handleAddRecipient} className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-saffron block">
                + Add Another Recipient Address
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Recipient Name *"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                />
                <input
                  type="text"
                  required
                  placeholder="City (e.g. Pune) *"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                />
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Pincode (e.g. 411001)"
                  value={newPincode}
                  onChange={(e) => setNewPincode(e.target.value.replace(/\D/g, ''))}
                  className="px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={newBoxIdx}
                  onChange={(e) => setNewBoxIdx(Number(e.target.value))}
                  className="px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs font-semibold text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                >
                  {BOX_CHOICES.map((box, idx) => (
                    <option key={box.label} value={idx}>
                      {box.label} (₹{box.price})
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Personal gift card message..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-amber-200 bg-white text-xs text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-dark-brown text-dark-brown hover:text-gold border border-amber-300 text-xs font-bold transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Recipient to Dispatch List
              </button>
            </form>

            {/* Footer Summary */}
            <div className="pt-4 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-serif font-bold text-dark-brown">
                    ₹{finalTotal.toLocaleString('en-IN')}
                  </span>
                  {multiCityDiscount > 0 && (
                    <span className="text-xs font-bold text-emerald-700">
                      (Saved ₹{multiCityDiscount}!)
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-dark-brown/60 block">
                  Consolidated checkout across {recipients.length} delivery destinations
                </span>
              </div>

              <button
                type="button"
                onClick={handleConfirmMultiDispatch}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-saffron hover:bg-saffron-dark text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                Confirm Multi-City Bag
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
