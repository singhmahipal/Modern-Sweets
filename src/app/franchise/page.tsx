import { Metadata } from 'next';
import FranchiseClient from './FranchiseClient';

export const metadata: Metadata = {
  title: 'Heritage Franchise & Boutique Partnership | Modern Sweets',
  description:
    'Partner with Modern Sweets to open a Royal Mithai Boutique, Airport Tasting Kiosk, or Flagship Haveli Lounge. Explore investment formats, central kadhai supply, and ROI timelines.',
  openGraph: {
    title: 'Modern Sweets Franchise & Partnership Portal',
    description: 'Bring 40+ years of pure A2 cow ghee Indian confectionery craft to your city with full turnkey support.',
    images: ['https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function FranchisePage() {
  return <FranchiseClient />;
}
