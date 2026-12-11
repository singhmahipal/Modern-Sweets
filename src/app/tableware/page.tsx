import { Metadata } from 'next';
import TablewareClient from './TablewareClient';

export const metadata: Metadata = {
  title: 'Moradabad Brass Thalis, Kansa Katoris & Shagun Serveware | Modern Sweets',
  description:
    'Elevate your festive hosting with hand-hammered Jaipur Kansa bronze bowls, Moradabad solid brass mithai thalis, pure brass puja diyas, and carved rosewood gifting chests.',
  openGraph: {
    title: 'Modern Sweets Royal Serveware & Brassware Atelier',
    description: 'Heirloom artisanal Indian serveware handcrafted to present pure cow ghee mithai and temple offerings.',
    images: ['https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function TablewarePage() {
  return <TablewareClient />;
}
