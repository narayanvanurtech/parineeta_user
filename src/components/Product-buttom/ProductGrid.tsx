import { Product } from './types/product';
import ProductCard from '@/components/Product-buttom/ProductCard';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: number) => void;
  onProductClick: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
}

export default function ProductGrid({
  products,
  onAddToCart,
  onToggleWishlist,
  onProductClick,
  isInWishlist
}: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
          onProductClick={onProductClick}
          isInWishlist={isInWishlist}
        />
      ))}
    </div>
  );
}