import { Metadata } from 'next';
import ArtisansClient from './ArtisansClient';

export const metadata: Metadata = {
  title: 'Master Halwai Guild & Generational Ustads | Modern Sweets Artisans',
  description:
    'Meet the 3rd and 4th-generation Master Halwais behind Modern Sweets. Explore their heirloom techniques, regional specializations, and order their signature mithai boxes.',
  openGraph: {
    title: 'Modern Sweets Master Halwai Guild',
    description: 'Guardians of traditional Indian confectionery craft from Varanasi, Mathura, Old Delhi, and Kolkata.',
    images: ['https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function ArtisansPage() {
  return <ArtisansClient />;
}
