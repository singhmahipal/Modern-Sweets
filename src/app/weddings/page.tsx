import { Metadata } from 'next';
import WeddingsClient from './WeddingsClient';

export const metadata: Metadata = {
  title: 'Royal Wedding Mithai Trousseau & Luxury Bar Curation | Modern Sweets',
  description:
    'Design bespoke wedding sweets favors, personalized invitation box hampers, live dessert bars (Rabdi, Jalebi, Ghewar counters), and royal shagun platters for luxury Indian destination weddings.',
  openGraph: {
    title: 'Modern Sweets Wedding Mithai Atelier',
    description: 'Gold-embossed royal wedding favors, customized invitation hampers, and live halwai dessert counters across India and abroad.',
    images: ['https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function WeddingsPage() {
  return <WeddingsClient />;
}
