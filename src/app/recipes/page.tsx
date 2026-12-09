import { Metadata } from 'next';
import RecipesClient from './RecipesClient';

export const metadata: Metadata = {
  title: 'Generational Halwai Recipe Vault & Ingredient Scaler | Modern Sweets',
  description:
    'Explore authentic Indian sweet recipes from our Varanasi and Delhi halwais with an interactive portion & sugar-syrup scaler, kadhai temperature guide, and ready-batch ordering.',
  openGraph: {
    title: 'Modern Sweets Heirloom Recipe Vault',
    description: 'Gram-exact generational recipes for Motichoor Ladoo, Kaju Katli, Mathura Peda, and Crisp Ghee Jalebi.',
    images: ['https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=1200'],
  },
};

export default function RecipesPage() {
  return <RecipesClient />;
}
