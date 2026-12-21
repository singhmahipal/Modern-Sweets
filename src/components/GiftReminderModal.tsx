'use client';

import React, { useState, useEffect } from 'react';
import { X, Bell, Plus, Trash2, Calendar, Sparkles, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface GiftReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ReminderEntry {
  id: string;
  title: string;
  date: string;
  preferredBox: string;
  channel: 'WhatsApp' | 'Email';
}

const DEFAULT_REMINDERS: ReminderEntry[] = [
  {
    id: 'rem-1',
    title: "Maa & Papa's Wedding Anniversary",
    date: '2027-02-14',
    preferredBox: 'Shahi Kaju Katli 1kg Velvet Box',
    channel: 'WhatsApp',
  },
  {
    id: 'rem-2',
    title: 'Maha Shivaratri Puja Bhog',
    date: '2027-03-06',
    preferredBox: 'Braj Makhan Mishri & Peda Pot',
    channel: 'Email',
  },
];

const BOX_PRESETS = [
  'Shahi Kaju Katli 1kg Velvet Box',
  'Varanasi Desi Ghee Motichoor Ladoo (500g)',
  'Sugar-Free Anjeer & Dry-Fruit Box (500g)',
  'Braj Makhan Mishri & Peda Pot',
  'Royal Assorted 24-pc Shagun Chest',
];

export default function GiftReminderModal({ isOpen, onClose }: GiftReminderModalProps) {
  const { showToast } = useCart();
  const [reminders, setReminders] = useState<ReminderEntry[]>(DEFAULT_REMINDERS);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [preferredBox, setPreferredBox] = useState(BOX_PRESETS[0]);
  const [channel, setChannel] = useState<'WhatsApp' | 'Email'>('WhatsApp');
  const [savedFlag, setSavedFlag] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('modern_sweets_reminders');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setReminders(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persist = (next: ReminderEntry[]) => {
    setReminders(next);
    try {
      localStorage.setItem('modern_sweets_reminders', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  if (!isOpen) return null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    const next: ReminderEntry[] = [
      ...reminders,
      {
        id: `rem-${Date.now()}`,
        title: title.trim(),
        date,
        preferredBox,
        channel,
      },
    ];
    persist(next);
    setTitle('');
    setDate('');
    setSavedFlag(true);
    showToast(`Reminder saved for "${title.trim()}" via ${channel}!`);
    setTimeout(() => setSavedFlag(false), 2000);
  };

  const handleDelete = (id: string) => {
    persist(reminders.filter((r) => r.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gold/30 flex flex-col">
        <div className="relative bg-gradient-to-r from-dark-brown via-[#4E342E] to-dark-brown p-6 text-cream rounded-t-3xl border-b border-gold/30">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-2">
            <Bell className="w-3.5 h-3.5 text-gold" />
            Never Miss A Shubh Occasion
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream">
            Auspicious Date &amp; Gift Reminder Vault
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1">
            Save family birthdays, anniversaries, and Puja dates locally to receive timely morning-batch dispatch nudges 3 days before.
          </p>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Saved List */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-dark-brown/75 mb-3">
              Saved Family Occasions ({reminders.length})
            </h3>
            {reminders.length === 0 ? (
              <p className="text-xs text-dark-brown/60 p-4 rounded-2xl bg-cream/60 text-center">
                No occasions saved yet. Add a birthday or Puja date below.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                {reminders.map((rem) => (
                  <div
                    key={rem.id}
                    className="p-3.5 rounded-2xl border border-amber-200/80 bg-cream/40 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif font-bold text-sm text-dark-brown">
                          {rem.title}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-amber-200 text-[10px] font-bold text-saffron flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {rem.date}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-800">
                          {rem.channel} Alert
                        </span>
                      </div>
                      <p className="text-xs text-dark-brown/70 mt-1 truncate">
                        Preferred Box: {rem.preferredBox}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDelete(rem.id)}
                      className="p-1.5 rounded-full hover:bg-red-50 text-dark-brown/45 hover:text-red-600 transition-colors shrink-0"
                      aria-label={`Delete ${rem.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Form */}
          <form onSubmit={handleAdd} className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Add New Occasion Reminder
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Didi's Birthday / Raksha Bandhan"
                className="px-3.5 py-2.5 rounded-xl border border-amber-200 bg-white text-xs text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
              />
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-amber-200 bg-white text-xs text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={preferredBox}
                onChange={(e) => setPreferredBox(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-amber-200 bg-white text-xs font-semibold text-dark-brown focus:outline-none focus:ring-2 focus:ring-saffron"
              >
                {BOX_PRESETS.map((box) => (
                  <option key={box} value={box}>
                    {box}
                  </option>
                ))}
              </select>

              <div className="flex gap-2">
                {(['WhatsApp', 'Email'] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannel(ch)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                      channel === ch
                        ? 'bg-dark-brown text-gold border-dark-brown'
                        : 'bg-white text-dark-brown border-amber-200'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className={`w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md ${
                savedFlag
                  ? 'bg-emerald-600 text-white'
                  : 'bg-saffron hover:bg-saffron-dark text-white'
              }`}
            >
              {savedFlag ? (
                <>
                  <Check className="w-4 h-4" />
                  Occasion Saved!
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Save Reminder in Vault
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
