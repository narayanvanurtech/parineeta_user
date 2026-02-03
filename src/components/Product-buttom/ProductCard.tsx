"use client"
import { useState } from 'react';
import { Heart } from 'lucide-react';
import { FiShoppingBag } from "react-icons/fi";
import { Product } from './types/product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: number) => void;
  onProductClick: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
}

export default function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  onProductClick,
  isInWishlist
}: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div 
      onClick={() => onProductClick(product)}
      className="bg-white group shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer"
    >
      <div className="relative w-full aspect-[3/4] overflow-hidden">
        {/* Enhanced NEW Badge with Animation */}
        <div className="absolute top-0 left-0 z-10">
          <div className="relative">
            {/* Fixed center dot */}
            <div className="w-2 h-2 bg-amber-800 rounded-full z-20"></div>
            
            {/* Rotating text centered around the dot */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-14">
                <svg 
                  className="w-full h-full" 
                  style={{ animation: 'spin 10s linear infinite' }} 
                  viewBox="0 0 100 100"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <path 
                      id={`circlePath${product.id}`} 
                      d="M 10, 50 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" 
                    />
                  </defs>
                  <text 
                    className="text-[5.5px] xs:text-[6px] sm:text-[6.5px] md:text-[7px] lg:text-[14px] fill-amber-800 font-bold tracking-widest uppercase" 
                    style={{ fontFamily: 'Arial, sans-serif' }}
                  >
                    <textPath href={`#circlePath${product.id}`} startOffset="0%">
                      • NEW • NEW • NEW • NEW • NEW • NEW •
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Wishlist Heart */}
        <button
          className="absolute bottom-1 xs:bottom-2 sm:bottom-3 right-1 xs:right-2 sm:right-3 z-10 w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 bg-transparent border border-white flex items-center justify-center hover:scale-110 transition-all duration-300 cursor-pointer rounded-full"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
        >
          {isInWishlist(product.id) ? (
            <Heart className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 text-red-500 fill-red-500" />
          ) : (
            <Heart className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 text-white hover:text-red-500" />
          )}
        </button>

        <img 
          src={imageError ? '/Images/placeholder.jpg' : product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={() => setImageError(true)}
        />
      </div>

      <div className="p-2 xs:p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2 mb-1 xs:mb-2">
          <h3 className="text-yellow-700 text-[10px] xs:text-xs sm:text-sm font-serif">
            {product.brand}
          </h3>
          <button 
            className="bg-[#AF8B15] hover:bg-amber-700 text-white px-2 xs:px-3 py-1 xs:py-1.5 text-[9px] xs:text-[10px] tracking-[0.1em] font-semibold flex items-center justify-center gap-1 transition-colors duration-300 whitespace-nowrap cursor-pointer"
            onClick={(e) => onAddToCart(product, e)}
          >
            <FiShoppingBag className="text-xs" />
            Add To Cart
          </button>
        </div>
        
        <h4 className="text-[#AF8B15] text-xs xs:text-sm sm:text-base md:text-lg font-serif mb-1 xs:mb-2 sm:mb-3">
          {product.description}
        </h4>
        
        <div className="flex items-center gap-1 xs:gap-2 sm:gap-3 flex-wrap">
          <span className="text-gray-400 line-through text-[10px] xs:text-xs">
            ₹{product.originalPrice}
          </span>
          <span className="text-amber-900 font-bold text-sm xs:text-base sm:text-lg">
            ₹{product.price}
          </span>
          <span className="bg-yellow-200 text-amber-900 text-[9px] xs:text-xs px-1 xs:px-2 py-0.5 rounded font-semibold">
            Save ₹{product.originalPrice - product.price}
          </span>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}