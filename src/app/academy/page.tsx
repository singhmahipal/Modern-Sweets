import { Metadata } from 'next';
import AcademyClient from './AcademyClient';

export const metadata: Metadata = {
  title: 'Halwai Culinary Academy & Live Mithai Workshops | Modern Sweets',
  description:
    'Learn traditional Indian mithai craft directly from our 3rd-generation Ustads. Reserve weekend virtual or Chandni Chowk studio workshops with pre-measured A2 ghee and brass jhari kits.',
  openGraph: {
    title: 'Modern Sweets Halwai Culinary Academy',
    description: 'Master 1-tar sugar chashni, boondi jhari frying, spongy Bengali chhena, and silver vark katli rolling.',
    images: ['https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function AcademyPage() {
  return <AcademyClient />;
}
