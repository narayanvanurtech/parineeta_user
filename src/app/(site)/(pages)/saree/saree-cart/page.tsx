
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Heart, Minus, Plus, ShoppingBag, Ruler } from 'lucide-react';
import { getProductsBySize, getProductsByColor, Product } from "@/app/api/productFilter.api";
// Add this import
import { getCartAPI, addToCartAPI } from "@/app/api/cart.api";
import { isLoggedIn } from "@/utils/auth";

const ProductDetailPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const productId = searchParams.get('productId') as string;
  const source = searchParams.get('source') as string;
  
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Maroon');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [cartMessage, setCartMessage] = useState<{type: 'success' | 'error', message: string} | null>(null);
  
  const [currentProduct, setCurrentProduct] = useState<any>(null);

  const sizes = [
    { id: 'S', label: 'S' },
    { id: 'M', label: 'M', stock: 2 },
    { id: 'L', label: 'L' },
    { id: 'XL', label: 'XL' }
  ];

  const colors = [
    { id: 'maroon', label: 'Maroon', hex: '#8B2635' },
    { id: 'navy', label: 'Navy', hex: '#1E3A8A' },
    { id: 'emerald', label: 'Emerald', hex: '#047857' },
    { id: 'pink', label: 'Pink', hex: '#DB2777' },
    { id: 'rust', label: 'Rust', hex: '#92400E' }
  ];

  // ✅ FIXED: Enhanced product data loading
  useEffect(() => {
    const loadProductData = () => {
      if (!isLoggedIn()) {
        alert("Please log in to view product details");
        router.push("/auth/login");
        return;
      }

      let productData = null;

      // Source 1: Check localStorage for pending cart item (from product grid)
      const pendingCartItem = localStorage.getItem('pendingCartItem');
      if (pendingCartItem) {
        try {
          productData = JSON.parse(pendingCartItem);
          console.log("📦 Loaded product from localStorage:", productData);
          localStorage.removeItem('pendingCartItem'); // Clean up
        } catch (error) {
          console.error("Error parsing pendingCartItem:", error);
        }
      }

      // Source 2: Check URL parameters (fallback)
      if (!productData && productId) {
        productData = {
          productId: productId,
          name: searchParams.get('name') || "Pareenita Embroidered Lehenga Set",
          price: Number(searchParams.get('price')) || 2199,
          originalPrice: 3799,
          image: searchParams.get('image') || "/Images/sarees/pareenita-style-2.png",
          size: selectedSize,
          color: selectedColor
        };
        console.log("📦 Loaded product from URL params:", productData);
      }

      // Source 3: Default fallback
      if (!productData) {
        productData = {
          productId: productId || 'default-product',
          name: "Pareenita Embroidered Lehenga Set",
          price: 2199,
          originalPrice: 3799,
          image: "/Images/sarees/pareenita-style-2.png",
          size: selectedSize,
          color: selectedColor
        };
        console.log("📦 Using default product data");
      }

      setCurrentProduct(productData);
    };

    loadProductData();
  }, [productId, searchParams, router, selectedSize, selectedColor]);

  // Combined filter function: size + color
  const fetchFilteredProducts = async (size: string, color: string) => {
    setIsLoading(true);
    try {
      const sizeFiltered = await getProductsBySize(size);
      const colorFiltered = await getProductsByColor(color);
      const combined = sizeFiltered.filter(s => colorFiltered.some(c => c._id === s._id));
      setFilteredProducts(combined);
    } catch (err) {
      console.error('Error filtering products:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSizeFilter = (size: string) => {
    setSelectedSize(size);
    fetchFilteredProducts(size, selectedColor);
  };

  const handleColorFilter = (color: string) => {
    setSelectedColor(color);
    fetchFilteredProducts(selectedSize, color);
  };

  useEffect(() => {
    if (currentProduct?.productId) {
      fetchFilteredProducts(selectedSize, selectedColor);
    }
  }, [currentProduct]);

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  // ✅ UPDATED: Enhanced Add to Cart function - redirects to SHOPPING CART page
 const handleAddToCart = async () => {
  if (!currentProduct?.productId) {
    setCartMessage({
      type: 'error',
      message: 'Product information is missing. Please try again.'
    });
    return;
  }

  setIsAddingToCart(true);
  setCartMessage(null);

  try {
    console.log("🛒 Add to Cart - Starting process for product:", currentProduct);
    
    // ✅ CALL addToCartAPI to add product to cart
    const addResult = await addToCartAPI(
  currentProduct.productId,
  quantity,
  selectedSize,
  selectedColor
);

    
    console.log("🛒 Add to Cart API response:", addResult);

    if (addResult.success) {
      console.log("✅ Product added to cart successfully");
      
      // ✅ NEW: Fetch the updated cart after adding item
      console.log("🛒 Fetching updated cart...");
      const cartResult = await getCartAPI();
      
      if (cartResult.success) {
        console.log("✅ Cart fetched successfully:", cartResult.data);
        // You can store cart data in state or localStorage if needed
        localStorage.setItem('cartData', JSON.stringify(cartResult.data));
      } else {
        console.warn("⚠️ Cart fetched but with issues:", cartResult.error);
      }
      
      setCartMessage({
        type: 'success',
        message: 'Product added to cart successfully! Redirecting to cart...'
      });

      // ✅ Notify other components that cart was updated
      window.dispatchEvent(new CustomEvent('cartUpdated'));
      
      // ✅ Redirect to SHOPPING CART page after success
      setTimeout(() => {
        router.push('/shoping-cart');
        console.log("🛒 Redirecting to shopping cart page...");
      }, 1500);
      
    } else {
      console.error("❌ Failed to add product to cart:", addResult.error);
      
      // Handle specific error cases
      if (addResult.status === 401) {
        setCartMessage({
          type: 'error',
          message: 'Please log in to add products to cart'
        });
        setTimeout(() => {
          router.push('/auth/login');
        }, 1000);
        return;
      } else if (addResult.status === 503) {
        setCartMessage({
          type: 'error',
          message: 'Server is unavailable. Please try again later.'
        });
      } else {
        setCartMessage({
          type: 'error',
          message: addResult.error || 'Failed to add product to cart'
        });
      }
    }
  } catch (error) {
    console.error('❌ Unexpected error in handleAddToCart:', error);
    setCartMessage({
      type: 'error',
      message: 'An unexpected error occurred while adding to cart'
    });
  } finally {
    setIsAddingToCart(false);
  }
};

  // Use actual product data if available, otherwise use fallback
  const productName = currentProduct?.name || "Pareenita Embroidered Lehenga Set";
  const productPrice = currentProduct?.price || 2199;
  const originalPrice = currentProduct?.originalPrice || 3799;
  const discount = originalPrice - productPrice;
  const productImage = currentProduct?.image || "/Images/sarees/pareenita-style-2.png";

  if (!currentProduct) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 py-3 xs:py-4 sm:py-5 lg:py-6">
        {/* Cart Message */}
        {cartMessage && (
          <div className={`mb-4 p-3 rounded-lg ${
            cartMessage.type === 'success' 
              ? 'bg-green-50 border border-green-200 text-green-800' 
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}>
            {cartMessage.message}
          </div>
        )}

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 xs:gap-4 sm:gap-5 lg:gap-6 xl:gap-8">
          {/* Product Image Section */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[240px] xs:max-w-[280px] sm:max-w-[300px] md:max-w-[320px] lg:max-w-[300px] xl:max-w-[340px] 
                          h-[200px] xs:h-[250px] sm:h-[280px] md:h-[320px] lg:h-[340px] xl:h-[380px] 
                          bg-gray-100 rounded-lg overflow-hidden">
              {/* Wishlist Button */}
              <button 
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="absolute top-2 xs:top-2 sm:top-3 right-2 xs:right-2 sm:right-3 w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 
                         bg-white rounded-full shadow-lg flex items-center justify-center z-10 
                         hover:bg-gray-50 transition-colors"
              >
                <Heart 
                  className={`w-3 h-3 xs:w-3 xs:h-3 sm:w-4 sm:h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                />
              </button>

              {/* Product Image */}
              <img
                src={productImage}
                alt={productName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Details Section */}
          <div className="flex flex-col px-2 xs:px-3 sm:px-0 lg:pl-3 xl:pl-4 2xl:pl-5">
            {/* Product Title */}
            <h1 className="text-base xs:text-lg sm:text-xl lg:text-xl xl:text-2xl font-bold text-gray-900 mb-1 xs:mb-2 sm:mb-3">
              {productName}
            </h1>

            {/* Price Section */}
            <div className="flex flex-wrap items-center gap-1 xs:gap-2 mb-2 xs:mb-3 sm:mb-4">
              <span className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900">₹{productPrice.toLocaleString()}</span>
              <span className="text-xs xs:text-sm sm:text-base text-gray-400 line-through">₹{originalPrice.toLocaleString()}</span>
              <span className="bg-yellow-400 text-gray-900 text-xs font-semibold px-1 xs:px-2 py-0.5 rounded">
                Save ₹{discount.toLocaleString()}
              </span>
            </div>

            {/* Size Selection */}
            <div className="mb-2 xs:mb-3 sm:mb-4">
              <div className="flex flex-col xs:flex-row xs:items-center justify-between mb-1 xs:mb-2 gap-1 xs:gap-0">
                <h3 className="text-xs font-semibold text-gray-900">Select Size</h3>
                <button className="flex items-center gap-1 text-amber-600 text-xs font-medium hover:text-amber-700">
                  <Ruler className="w-3 h-3 xs:w-3 xs:h-3" />
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-1 xs:gap-2">
                {sizes.map(size => (
                  <button
                    key={size.id}
                    onClick={() => handleSizeFilter(size.id)}
                    className={`relative w-10 h-8 xs:w-12 xs:h-9 sm:w-14 sm:h-10 rounded-lg border-2 font-medium transition-all ${
                      selectedSize === size.id
                        ? 'border-amber-600 text-gray-900 bg-amber-50'
                        : 'border-gray-300 text-gray-700 hover:border-gray-400'
                    } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={isLoading}
                  >
                    {size.label}
                    {size.stock && (
                      <span className="absolute -top-1 -right-1 xs:-top-1 xs:-right-1 sm:-top-1 sm:-right-1 
                                    bg-amber-600 text-white text-[9px] xs:text-[10px] px-1 py-0.5 rounded">
                        {size.stock}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-2 xs:mb-3 sm:mb-4">
              <h3 className="text-xs font-semibold text-gray-900 mb-1 xs:mb-2">Select Color</h3>
              <div className="flex flex-wrap gap-1 xs:gap-2 sm:gap-3">
                {colors.map(color => (
                  <div key={color.id} className="flex flex-col items-center gap-1">
                    <button
                      onClick={() => handleColorFilter(color.label)}
                      className={`w-7 h-7 xs:w-8 xs:h-8 sm:w-10 sm:h-10 rounded-full border-3 transition-all ${
                        selectedColor === color.label
                          ? 'border-gray-900 scale-110'
                          : 'border-transparent hover:border-gray-300'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className={`text-[9px] xs:text-[10px] ${
                      selectedColor === color.label ? 'font-semibold text-gray-900' : 'text-gray-600'
                    }`}>
                      {color.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="mb-2 xs:mb-3 sm:mb-4">
              <h3 className="text-xs font-semibold text-gray-900 mb-1 xs:mb-2">Quantity</h3>
              <div className="flex items-center border-2 border-gray-300 rounded-lg w-[120px] xs:w-[140px] sm:w-[160px] md:w-[180px]">
                <button
                  onClick={decreaseQuantity}
                  className="flex items-center justify-center w-7 h-7 xs:w-8 xs:h-8 sm:w-10 sm:h-10 hover:bg-gray-100 transition-colors"
                >
                  <Minus className="w-3 h-3 xs:w-3 xs:h-3 sm:w-4 sm:h-4 text-gray-600" />
                </button>
                <div className="flex-1 flex items-center justify-center h-7 xs:h-8 sm:h-10 border-x-2 border-gray-300">
                  <span className="text-xs xs:text-sm sm:text-base font-medium text-gray-900">{quantity}</span>
                </div>
                <button
                  onClick={increaseQuantity}
                  className="flex items-center justify-center w-7 h-7 xs:w-8 xs:h-8 sm:w-10 sm:h-10 hover:bg-gray-100 transition-colors"
                >
                  <Plus className="w-3 h-3 xs:w-3 xs:h-3 sm:w-4 sm:h-4 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart}
              disabled={isAddingToCart || !currentProduct.productId}
              className={`w-full max-w-[200px] xs:max-w-[240px] sm:max-w-[260px] md:max-w-[280px] 
                         font-semibold py-1 xs:py-2 sm:py-3 px-3 xs:px-4 rounded-lg flex items-center justify-center 
                         gap-1 transition-colors shadow-lg mb-2 xs:mb-3 ${
                           isAddingToCart || !currentProduct.productId
                             ? 'bg-gray-400 cursor-not-allowed text-white'
                             : 'bg-amber-600 hover:bg-amber-700 text-white cursor-pointer'
                         }`}
            >
              {isAddingToCart ? (
                <>
                  <div className="animate-spin rounded-full h-3 w-3 xs:h-4 xs:w-4 border-b-2 border-white"></div>
                  Adding...
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3 h-3 xs:w-3 xs:h-3 sm:w-4 sm:h-4" />
                  Add to Cart
                </>
              )}
            </button>

            {/* In Stock Badge */}
            <div className="flex items-center justify-center gap-1 text-green-600">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              <span className="text-xs font-medium">In stock</span>
            </div>
          </div>
        </div>

        {/* Filtered Products Section */}
        <div className="mt-8 border-t pt-6">
          <h2 className="text-lg font-bold mb-4">
            Similar Products in Size {selectedSize} & Color {selectedColor}
          </h2>
          
          {isLoading ? (
            <div className="text-center py-4">Loading products...</div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filteredProducts.map((product) => (
                <div key={product._id} className="p-4 border rounded-lg">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-40 object-cover mb-2 rounded-md"
                  />
                  <h2 className="font-semibold text-sm">{product.name}</h2>
                  <p className="text-gray-500 text-xs">Size: {product.size}</p>
                  <p className="font-bold">₹{product.price}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500">
              No products found for selected size and color
            </div>
          )}
        </div>
      </div> 
    </div>
  );
};

export default ProductDetailPage;
