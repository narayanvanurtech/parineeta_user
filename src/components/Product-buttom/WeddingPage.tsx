'use client'; // Required for client components
import { useRouter } from 'next/navigation';
import ProductGrid from './ProductGrid';
import { Product } from './types/product';

const weddingProducts: Product[] = [
  {
    id: 5,
    name: 'Pareenita Royal Bridal Lehenga',
    brand: 'Pareenita',
    description: 'Royal Bridal Lehenga',
    price: 8999,
    originalPrice: 12999,
    image: '/Images/lehenga/lehenga-7.jpg',
    category: 'lehengas',
    tags: ['wedding', 'bridal']
  },
  {
    id: 6,
    name: 'Pareenita Wedding Silk Saree',
    brand: 'Pareenita',
    description: 'Wedding Silk Saree',
    price: 5999,
    originalPrice: 8999,
    image: '/Images/lehenga/lehenga-8.jpg',
    category: 'sarees',
    tags: ['wedding', 'silk']
  },
  {
    id: 7,
    name: 'Pareenita Groom Sherwani Set',
    brand: 'Pareenita',
    description: 'Groom Sherwani Set',
    price: 7599,
    originalPrice: 10999,
    image: '/Images/lehenga/lehenga-3.jpg',
    category: 'mens',
    tags: ['wedding', 'premium']
  },
  {
    id: 8,
    name: 'Pareenita Bridal Jewelry Set',
    brand: 'Pareenita',
    description: 'Bridal Jewelry Set',
    price: 4599,
    originalPrice: 6999,
    image: '/Images/lehenga/lehenga-4.jpg',
    category: 'accessories',
    tags: ['wedding', 'jewelry']
  }
];

interface WeddingPageProps {
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: number) => void;
  onProductClick: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
}

export default function WeddingPage({ 
  onAddToCart, 
  onToggleWishlist, 
  onProductClick, 
  isInWishlist 
}: WeddingPageProps) {
  const router = useRouter();

  // Handler for product click - all products go to the same page
  const handleProductClick = (product: Product) => {
    // All products navigate to the same page
    router.push('/lehenga');
  };

  return (
    <ProductGrid
      products={weddingProducts}
      onAddToCart={onAddToCart}
      onToggleWishlist={onToggleWishlist}
      onProductClick={handleProductClick} // All products go to same page
      isInWishlist={isInWishlist}
    />
  );
}