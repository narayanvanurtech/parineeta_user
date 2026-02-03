'use client'; // Required for client components
import { useRouter } from 'next/navigation';
import ProductGrid from './ProductGrid';
import { Product } from './types/product';

const festivalProducts: Product[] = [
  {
    id: 9,
    name: 'Pareenita Diwali Kurta Set',
    brand: 'Pareenita',
    description: 'Diwali Kurta Set',
    price: 1999,
    originalPrice: 2999,
    image: '/Images/sarees/saree-2.jpg',
    category: 'kurtas',
    tags: ['festival', 'diwali']
  },
  {
    id: 10,
    name: 'Pareenita Navratri Lehenga',
    brand: 'Pareenita',
    description: 'Navratri Lehenga',
    price: 3299,
    originalPrice: 4999,
    image: '/Images/sarees/saree-3.jpg',
    category: 'lehengas',
    tags: ['festival', 'navratri']
  },
  {
    id: 11,
    name: 'Pareenita Durga Puja Saree',
    brand: 'Pareenita',
    description: 'Durga Puja Saree',
    price: 2799,
    originalPrice: 4299,
    image: '/Images/sarees/saree-7.webp',
    category: 'sarees',
    tags: ['festival', 'puja']
  },
  {
    id: 12,
    name: 'Pareenita Holi Kurta Set',
    brand: 'Pareenita',
    description: 'Holi Kurta Set',
    price: 1699,
    originalPrice: 2499,
    image: '/Images/sarees/saree-8.webp',
    category: 'kurtas',
    tags: ['festival', 'holi']
  }
];

interface FestivalPageProps {
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: number) => void;
  onProductClick: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
}

export default function FestivalPage({ 
  onAddToCart, 
  onToggleWishlist, 
  onProductClick, 
  isInWishlist 
}: FestivalPageProps) {
  const router = useRouter();

  // Handler for product click - all products go to the same page
  const handleProductClick = (product: Product) => {
    // All products navigate to the same page
    router.push('/saree/saree-section');
  };

  return (
    <ProductGrid
      products={festivalProducts}
      onAddToCart={onAddToCart}
      onToggleWishlist={onToggleWishlist}
      onProductClick={handleProductClick} // All products go to same page
      isInWishlist={isInWishlist}
    />
  );
}