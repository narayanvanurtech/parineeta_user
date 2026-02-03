'use client'; // Required for client components
import { useRouter } from 'next/navigation';
import ProductGrid from './ProductGrid';
import { Product } from './types/product';

const allNewProducts: Product[] = [
  {
    id: 1,
    name: 'Pareenita Olive Serenity Kurta Set',
    brand: 'Pareenita',
    description: 'Olive Serenity Kurta Set',
    price: 2599,
    originalPrice: 3999,
    image: '/Images/sarees/pareenita-kurti.png',
    category: 'kurtas',
    tags: ['new', 'trending']
  },
  {
    id: 2,
    name: 'Pareenita Midnight Celebration Lehenga',
    brand: 'Pareenita',
    description: 'Midnight Celebration Lehenga',
    price: 4499,
    originalPrice: 5899,
    image: '/Images/sarees/pareenita-lehenga.png',
    category: 'lehengas',
    tags: ['new', 'festive']
  },
  {
    id: 3,
    name: 'Pareenita Crimson Romance Palazzo Set',
    brand: 'Pareenita',
    description: 'Crimson Romance Palazzo Set',
    price: 2199,
    originalPrice: 3599,
    image: '/Images/sarees/pareenita-silkkurta.png',
    category: 'kurtas',
    tags: ['new', 'casual']
  },
  {
    id: 4,
    name: 'Pareenita Golden Hour Silk Saree',
    brand: 'Pareenita',
    description: 'Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 5299,
    image: '/Images/sarees/pareenita-saree.png',
    category: 'sarees',
    tags: ['new', 'premium']
  }
];

interface AllNewPageProps {
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: number) => void;
  onProductClick: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
}

export default function AllNewPage({ 
  onAddToCart, 
  onToggleWishlist, 
  onProductClick, 
  isInWishlist 
}: AllNewPageProps) {
  const router = useRouter();

  // Handler for product click - all products go to the same page
  const handleProductClick = (product: Product) => {
    // All products navigate to the same page
    router.push('/saree/saree-section');
  };

  return (
    <ProductGrid
      products={allNewProducts}
      onAddToCart={onAddToCart}
      onToggleWishlist={onToggleWishlist}
      onProductClick={handleProductClick} // All products go to same page
      isInWishlist={isInWishlist}
    />
  );
}