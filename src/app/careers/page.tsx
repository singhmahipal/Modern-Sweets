import { Metadata } from 'next';
import CareersClient from './CareersClient';

export const metadata: Metadata = {
  title: 'Careers & Halwai Apprenticeships | Modern Sweets',
  description:
    'Join India’s purest heritage confectionery guild. Explore open roles in our copper-kadhai kitchens, tasting lounges, wedding concierge desk, and cold-chain operations.',
  openGraph: {
    title: 'Careers at Modern Sweets Heritage Guild',
    description: 'Apprentice under 4th-generation Master Halwais or build the future of artisanal Indian gifting.',
    images: ['https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function CareersPage() {
  return <CareersClient />;
}
