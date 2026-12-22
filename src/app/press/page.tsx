import { Metadata } from 'next';
import PressClient from './PressClient';

export const metadata: Metadata = {
  title: 'Press, Culinary Honours & Brand Media Kit | Modern Sweets',
  description:
    'Explore Modern Sweets features in Forbes India, Condé Nast Traveller, Architectural Digest, and Times Food Guide. Download our official press kit, logos, and media fact sheet.',
  openGraph: {
    title: 'Modern Sweets Press & Awards Archive',
    description: 'Four decades of national recognition for 100% pure A2 cow ghee Indian confectionery and heirloom design.',
    images: ['https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function PressPage() {
  return <PressClient />;
}
