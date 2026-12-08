import { Metadata } from 'next';
import GlobalShippingClient from './GlobalShippingClient';

export const metadata: Metadata = {
  title: 'Worldwide NRI Air-Express Delivery (USA, UK, UAE, Canada) | Modern Sweets',
  description:
    'Send authentic pure desi ghee Indian mithai internationally in 3–5 business days via DHL & FedEx cold-chain air express. Nitrogen-flushed vacuum tins engineered for 30-day freshness.',
  openGraph: {
    title: 'Modern Sweets Global NRI Air-Express',
    description: 'Handcrafted Varanasi & Delhi mithai delivered fresh to London, New York, Toronto, Dubai, Singapore, and Sydney.',
    images: ['https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function GlobalShippingPage() {
  return <GlobalShippingClient />;
}
