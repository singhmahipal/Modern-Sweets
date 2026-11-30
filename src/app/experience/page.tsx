import { Metadata } from 'next';
import TastingTourClient from './TastingTourClient';

export const metadata: Metadata = {
  title: 'Royal Halwai Tasting Flights & Kitchen Tours | Modern Sweets Experience',
  description:
    'Book an exclusive 5-course artisanal mithai tasting session or private copper-kadhai kitchen heritage walk guided by our 3rd-generation Master Halwais in Varanasi, Jaipur, and Delhi.',
  openGraph: {
    title: 'Modern Sweets Tasting Lounge & Kitchen Walk',
    description: 'Immerse your senses in warm malai, fragrant saffron vark, and live jhari frying at our flagship heritage boutiques.',
    images: ['https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function ExperiencePage() {
  return <TastingTourClient />;
}
