import { Metadata } from 'next';
import SavoriesClient from './SavoriesClient';

export const metadata: Metadata = {
  title: 'Royal Namkeen, Artisanal Mathri & High-Tea Farsan | Modern Sweets',
  description:
    'Discover cold-pressed groundnut oil Bikaneri Bhujia, clove-spiced Ratlami Sev, Desi Ghee Kaju Dalmoth, Mini Samosas, and build custom 1kg High-Chai Farsan Trunks.',
  openGraph: {
    title: 'Modern Sweets Royal Namkeen & Farsan Archive',
    description: 'Crispy generational Indian savories fried strictly in zero-palmolein cold-pressed oils and Vedic desi ghee.',
    images: ['https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function SavoriesPage() {
  return <SavoriesClient />;
}
