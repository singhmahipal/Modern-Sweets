import { Metadata } from 'next';
import WinterSpecialsClient from './WinterSpecialsClient';

export const metadata: Metadata = {
  title: 'Winter Gajak, Gond Ladoo & Amritsari Pinni | Modern Sweets Winter Atelier',
  description:
    'Discover authentic seasonal winter delicacies crafted with organic Kolhapuri jaggery, roasted white sesame, edible acacia gond, and Vedic A2 cow ghee.',
  openGraph: {
    title: 'Modern Sweets Sardiyon Ka Shahi Khazana',
    description: 'Hand-beaten Morena Gajak, Alwar Gond Ladoo, and Kashmiri Panjiri prepared strictly for the winter solstice.',
    images: ['https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function WinterSpecialsPage() {
  return <WinterSpecialsClient />;
}
