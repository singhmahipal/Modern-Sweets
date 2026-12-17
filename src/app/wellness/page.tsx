import { Metadata } from 'next';
import WellnessClient from './WellnessClient';

export const metadata: Metadata = {
  title: 'Ayurvedic Zero-Sugar Mithai, Low-GI Date Barfi & Vrat Wellness | Modern Sweets',
  description:
    'Guilt-free traditional Indian sweets crafted with wild Afghani figs, Medjool dates, organic millets, ashwagandha, and sprouted almonds — 100% free of refined white sugar.',
  openGraph: {
    title: 'Modern Sweets Sattvic & Low-GI Wellness Apothecary',
    description: 'Diabetic-friendly dry fruit barfis, postpartum ajwain ladoos, and Vrat fasting confections cooked in A2 Gir cow ghee.',
    images: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function WellnessPage() {
  return <WellnessClient />;
}
