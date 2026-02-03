'use client'; // Required for client components
import { useRouter } from 'next/navigation';
import ProductGrid from './ProductGrid';
import { Product } from './types/product';

const everydayProducts: Product[] = [
  {
    id: 13,
    name: 'Pareenita Daily Wear Saree',
    brand: 'Pareenita',
    description: 'Daily Wear Saree',
    price: 1299,
    originalPrice: 1999,
    image: '/Images/kurti/kurti-6.webp',
    category: 'sarees',
    tags: ['everyday', 'casual']
  },
  {
    id: 14,
    name: 'Pareenita Office Kurta Set',
    brand: 'Pareenita',
    description: 'Office Kurta Set',
    price: 1799,
    originalPrice: 2599,
    image: '/Images/kurti/kurti-5.webp',
    category: 'kurtas',
    tags: ['everyday', 'office']
  },
  {
    id: 15,
    name: 'Pareenita Casual Palazzo Set',
    brand: 'Pareenita',
    description: 'Casual Palazzo Set',
    price: 1599,
    originalPrice: 2299,
    image: '/Images/kurti/kurti-9.jpg',
    category: 'kurtas',
    tags: ['everyday', 'casual']
  },
  {
    id: 16,
    name: 'Pareenita Comfort Wear Kurta',
    brand: 'Pareenita',
    description: 'Comfort Wear Kurta',
    price: 1399,
    originalPrice: 2099,
    image: '/Images/kurti/kurti-7.webp',
    category: 'kurtas',
    tags: ['everyday', 'comfort']
  }
];

interface EverydayPageProps {
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: number) => void;
  onProductClick: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
}

export default function EverydayPage({ 
  onAddToCart, 
  onToggleWishlist, 
  onProductClick, 
  isInWishlist 
}: EverydayPageProps) {
  const router = useRouter();

  // Handler for product click - all products go to the same page
  const handleProductClick = (product: Product) => {
    // All products navigate to the same page
    router.push('/kurtis');
  };

  return (
    <ProductGrid
      products={everydayProducts}
      onAddToCart={onAddToCart}
      onToggleWishlist={onToggleWishlist}
      onProductClick={handleProductClick} // All products go to same page
      isInWishlist={isInWishlist}
    />
  );
}