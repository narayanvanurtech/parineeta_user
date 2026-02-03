'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, ShoppingBag, X, Share2, ArrowLeft, Loader2, Image as ImageIcon, Trash2, Eye } from 'lucide-react';
import { getWishlist, removeFromWishlistAPI, moveWishlistItemToCart } from '@/app/api/wishlist.api';
import { getProductById } from '@/app/api/order.api';


// ✅ Define Product Type
interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  category: string;
  occasion: string;
  color: string;
  description?: string;
  inStock?: boolean;
  stockQuantity?: number;
}

// ✅ Define Wishlist Item Type
interface WishlistItem {
  id: string;         // wishlist item id (DB _id of wishlist doc)
  productId: string;  // product id (DB _id of the product)
  name: string;
  price: number;
  image: string;
  category: string;
  occasion?: string;
  color?: string;
  originalPrice: number;
  discount: number;
  inStock: boolean;
  stockQuantity?: number;
  productDetails?: Product;
}

export default function WishlistPage() {
  const router = useRouter();
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingItems, setProcessingItems] = useState<Set<string>>(new Set());
  const [message, setMessage] = useState<{ type: 'success' | 'error' | ''; text: string }>({ type: '', text: '' });
  const [isClient, setIsClient] = useState(false);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  // ✅ Fallback images
  const getFallbackImage = (attempt = 0) => {
    const fallbacks = [
      '/Images/jewellery/Ring-gold-1.png',
      '/Images/jewellery/Ring-gold-2.png',
      '/Images/saree/saree-1.png',
      '/Images/saree/saree-2.png',
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMTc1QzE2Mi44NDMgMTc1IDE3MyAxNjQuODQzIDE3MyAxNTJDMTczIDEzOS4xNTcgMTYyLjg0MyAxMjkgMTUwIDEyOUMxMzcuMTU3IDEyOSAxMjcgMTM5LjE1NyAxMjcgMTUyQzEyNyAxNjQuODQzIDEzNy4xNTcgMTc1IDE1MCAxNzVaIiBmaWxsPSIjOEREOURBIi8+CjxwYXRoIGQ9Ik0xNTAgMjAzQzE3Mi4wOSAyMDMgMTkwIDE4NS4wOSAxOTAgMTYzQzE5MCAxNDAuOTEgMTcyLjA5IDEyMyAxNTAgMTIzQzEyNy45MSAxMjMgMTEwIDE0MC45MSAxMTAgMTYzQzExMCAxODUuMDkgMTI3LjkxIDIwMyAxNTAgMjAzWiIgZmlsbD0iIzlEQUVBRiIvPgo8cGF0aCBkPSJNODUgMjc1SDIxNVYzMTVIMzA1VjM1MEg4NVYyNzVaIiBmaWxsPSIjQzRDN0NCIi8+Cjwvc3ZnPgo='
    ];
    return fallbacks[attempt] || fallbacks[fallbacks.length - 1];
  };

  // ✅ Image error handler
  const handleImageError = (itemId: string, currentSrc: string, attempt = 0) => {
    console.warn(`🖼️ Image failed to load: ${currentSrc} for item ${itemId}, attempt ${attempt}`);
    setFailedImages(prev => new Set(prev).add(itemId));
    
    const nextAttempt = attempt + 1;
    const fallbackSrc = getFallbackImage(nextAttempt);
    
    setWishlistItems(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, image: fallbackSrc }
          : item
      )
    );
  };

  // ✅ Load wishlist with product details
  const loadWishlistItems = async () => {
    try {
      setLoading(true);
      console.log('🔄 Loading wishlist items...');
      
      const result = await getWishlist();
      console.log('📦 Wishlist API response:', result);

      if (result.success && Array.isArray(result.wishlist)) {
        // Transform items and fetch fresh product details
        const transformedItems = await Promise.all(
          result.wishlist.map(async (item: any) => {
            const product = item.product || item;
            const productId = product._id || product.productId;
            
            try {
              // Fetch fresh product details
              const productDetails = await getProductById(productId);
              
              return {
                id: item._id || item.id,
                productId: productId,
                name: productDetails.name || product.name || 'Unknown Product',
                price: productDetails.price || product.price || 0,
                image: productDetails.image || product.images?.[0] || product.image || getFallbackImage(0),
                category: productDetails.category || product.category || 'General',
                originalPrice: productDetails.originalPrice || product.originalPrice || Math.round((productDetails.price || product.price || 0) * 1.2),
                discount: productDetails.discount || product.discount || 0,
                inStock: productDetails.inStock !== undefined ? productDetails.inStock : product.inStock !== undefined ? product.inStock : true,
                stockQuantity: productDetails.stockQuantity || product.stockQuantity,
                occasion: productDetails.occasion || product.occasion || 'Festival',
                color: productDetails.color || product.color || 'Multi',
                productDetails: productDetails
              };
            } catch (error) {
              console.warn(`⚠️ Could not fetch details for product ${productId}:`, error);
              // Fallback to existing data
              return {
                id: item._id || item.id,
                productId: productId,
                name: product.name || 'Unknown Product',
                price: product.price || 0,
                image: product.images?.[0] || product.image || getFallbackImage(0),
                category: product.category || 'General',
                originalPrice: product.originalPrice || Math.round((product.price || 0) * 1.2),
                discount: product.discount || 0,
                inStock: product.inStock !== undefined ? product.inStock : true,
                stockQuantity: product.stockQuantity,
                occasion: product.occasion || 'Festival',
                color: product.color || 'Multi'
              };
            }
          })
        );

        console.log('✅ Transformed wishlist items:', transformedItems);
        setWishlistItems(transformedItems);
      } else {
        console.warn('❌ No wishlist items found or invalid response structure');
        setWishlistItems([]);
      }
    } catch (error) {
      console.error('❌ Error loading wishlist:', error);
      setMessage({ type: 'error', text: 'Failed to load wishlist. Please try again.' });
      setWishlistItems([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Initialize on client
  useEffect(() => {
    setIsClient(true);
    loadWishlistItems();

    const handleWishlistUpdate = () => {
      console.log('🔄 Wishlist update event received');
      loadWishlistItems();
    };

    window.addEventListener('wishlistUpdated', handleWishlistUpdate);
    return () => window.removeEventListener('wishlistUpdated', handleWishlistUpdate);
  }, []);

  // ✅ Auto-hide messages
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message.text]);

  // ✅ Remove from wishlist
 // ✅ Change this function to use wishlist item ID instead of product ID
const removeFromWishlistHandler = async (wishlistItemId: string) => {
  if (processingItems.has(wishlistItemId)) return;
  setProcessingItems((prev) => new Set(prev).add(wishlistItemId));

  try {
    console.log('🗑️ Removing wishlist item:', wishlistItemId);
    const result = await removeFromWishlistAPI(wishlistItemId);
    
    if (result.success) {
      setWishlistItems(prev => prev.filter(item => item.id !== wishlistItemId));
      window.dispatchEvent(new CustomEvent('wishlistUpdated'));
      setMessage({ type: 'success', text: 'Item removed from wishlist' });
      console.log('✅ Item removed successfully');
    } else {
      throw new Error(result.error || 'Failed to remove');
    }
  } catch (err: any) {
    console.error('❌ Error removing item:', err);
    setMessage({ type: 'error', text: 'Failed to remove item from wishlist' });
  } finally {
    setProcessingItems((prev) => {
      const newSet = new Set(prev);
      newSet.delete(wishlistItemId);
      return newSet;
    });
  }
};

  // ✅ Move to cart with product validation
  const moveToCart = async (item: WishlistItem) => {
  console.log("🛒 [FRONTEND] Moving to cart:", {
    wishlistItemId: item.id,     // Wishlist document ID - SEND THIS
    productId: item.productId,   // Product ID - NOT this
    name: item.name
  });
  
  if (processingItems.has(item.id)) return;
  setProcessingItems((prev) => new Set(prev).add(item.id));
  setMessage({ type: '', text: '' });

  try {
    // Check product availability
    let productDetails = item.productDetails;
    if (!productDetails) {
      try {
        productDetails = await getProductById(item.productId);
      } catch (error) {
        console.warn('⚠️ Could not fetch fresh product details');
      }
    }
    
    if (productDetails) {
      if (productDetails.inStock === false) {
        setMessage({ type: 'error', text: 'This product is out of stock' });
        return;
      }
      
      if (productDetails.stockQuantity !== undefined && productDetails.stockQuantity <= 0) {
        setMessage({ type: 'error', text: 'This product is out of stock' });
        return;
      }
    }
    
    // ✅ CORRECT: Send wishlist item ID (item.id), not product ID
    console.log('📤 Sending wishlistItemId to backend:', item.id);
    const result = await moveWishlistItemToCart(item.id); // Changed from item.productId to item.id
    
    if (result.success) {
      // Remove from wishlist
      setWishlistItems(prev => prev.filter(i => i.id !== item.id));
      
      // Trigger updates
      window.dispatchEvent(new CustomEvent('wishlistUpdated'));
      window.dispatchEvent(new CustomEvent('cartUpdated'));
      
      setMessage({ 
        type: 'success', 
        text: `Moved "${item.name}" to cart!` 
      });
      console.log('✅ Successfully moved item to cart');
    } else {
      setMessage({ 
        type: 'error', 
        text: result.error || 'Failed to move item to cart' 
      });
    }
  } catch (err: any) {
    console.error('❌ Error in moveToCart:', err);
    
    let errorMessage = 'Failed to move item to cart';
    if (err.message.includes('stock')) {
      errorMessage = 'Product is out of stock';
    } else if (err.message.includes('already')) {
      errorMessage = 'Item is already in your cart';
    } else if (err.message.includes('unauthorized') || err.message.includes('token')) {
      errorMessage = 'Please login to add items to cart';
      router.push('/auth/login');
    } else if (err.message.includes('404')) {
      errorMessage = 'Item not found in wishlist';
    }
    
    setMessage({ type: 'error', text: errorMessage });
  } finally {
    setProcessingItems((prev) => {
      const newSet = new Set(prev);
      newSet.delete(item.id);
      return newSet;
    });
  }
};

  // ✅ Quick add to cart (alternative to move)
  // const quickAddToCart = async (item: WishlistItem) => {
  //   if (processingItems.has(item.productId)) return;
  //   setProcessingItems((prev) => new Set(prev).add(item.productId));
    
  //   try {
  //     // Validate product
  //     const product = await getProductById(item.productId);
      
  //     if (product.inStock === false || (product.stockQuantity !== undefined && product.stockQuantity <= 0)) {
  //       setMessage({ type: 'error', text: 'Product is out of stock' });
  //       return;
  //     }
      
  //     // Add to cart directly
  //     const result = await addToCart(item.productId, 1);
      
  //     if (result.success) {
  //       // Remove from wishlist
  //       await removeFromWishlistAPI(item.productId);
  //       setWishlistItems(prev => prev.filter(i => i.productId !== item.productId));
        
  //       window.dispatchEvent(new CustomEvent('wishlistUpdated'));
  //       window.dispatchEvent(new CustomEvent('cartUpdated'));
        
  //       setMessage({ type: 'success', text: `Added "${item.name}" to cart!` });
  //     } else {
  //       setMessage({ type: 'error', text: result.error || 'Failed to add to cart' });
  //     }
  //   } catch (error: any) {
  //     console.error('Error adding to cart:', error);
  //     setMessage({ 
  //       type: 'error', 
  //       text: error.message || 'Failed to add to cart' 
  //     });
  //   } finally {
  //     setProcessingItems((prev) => {
  //       const newSet = new Set(prev);
  //       newSet.delete(item.productId);
  //       return newSet;
  //     });
  //   }
  // };

  // ✅ Clear entire wishlist
 const clearAll = async () => {
  if (!confirm('Are you sure you want to clear your entire wishlist?')) return;

  try {
    console.log('🧹 Clearing entire wishlist...');
    // Use wishlist item IDs instead of product IDs
    const removePromises = wishlistItems.map(item => 
      removeFromWishlistAPI(item.id) // Changed from item.productId
    );
    const results = await Promise.all(removePromises);
    } catch (err) {
      console.error('❌ Error clearing wishlist:', err);
      setMessage({ type: 'error', text: 'Failed to clear wishlist' });
    }
  };

  // ✅ Share item
  const shareItem = async (item: WishlistItem) => {
    if (!isClient) return;

    const shareData = {
      title: item.name,
      text: `Check out ${item.name} on Pareenita! Price: ₹${item.price}`,
      url: `${window.location.origin}/product/${item.productId}`,
    };

    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        // Fallback: Copy to clipboard
        await navigator.clipboard.writeText(`${shareData.title} - ${shareData.url}`);
        setMessage({ type: 'success', text: 'Product link copied to clipboard!' });
      }
    } catch (err) {
      console.error('Error sharing:', err);
      // Copy as fallback
      try {
        await navigator.clipboard.writeText(`${shareData.title} - ${shareData.url}`);
        setMessage({ type: 'success', text: 'Product link copied to clipboard!' });
      } catch (clipboardErr) {
        setMessage({ type: 'error', text: 'Failed to share product' });
      }
    }
  };

  // ✅ View product details
  const viewProductDetails = (productId: string) => {
    router.push(`/product/${productId}`);
  };

  // ✅ Calculate total savings
  const calculateTotalSavings = () => {
    return wishlistItems.reduce((total, item) => {
      return total + (item.originalPrice - item.price);
    }, 0);
  };

  // ✅ Go back to shopping
  const goBack = () => router.push('/');

  // ✅ Debug info (remove in production)
  useEffect(() => {
    console.log('📊 Wishlist state:', {
      loading,
      itemCount: wishlistItems.length,
      items: wishlistItems,
      processing: Array.from(processingItems),
      failedImages: Array.from(failedImages)
    });
  }, [wishlistItems, loading, processingItems, failedImages]);

  // ✅ Loading UI
  if (!isClient || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-amber-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your wishlist...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-16">
      {/* Message Alert */}
      {message.text && (
        <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg max-w-md ${
          message.type === 'error' 
            ? 'bg-red-50 text-red-800 border border-red-200' 
            : 'bg-green-50 text-green-800 border border-green-200'
        }`}>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{message.text}</span>
            <button 
              onClick={() => setMessage({ type: '', text: '' })}
              className="ml-2 text-gray-500 hover:text-gray-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <button
              onClick={goBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-2 transition-all group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Continue Shopping</span>
            </button>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              My Wishlist
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">{wishlistItems.length} items</p>
              {calculateTotalSavings() > 0 && (
                <p className="text-sm font-medium text-green-600">
                  Total Savings: ₹{calculateTotalSavings().toLocaleString()}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="text-center py-16 md:py-24 bg-white rounded-2xl shadow-sm">
            <Heart className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Your wishlist is empty
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Save your favorite items here to easily find them later!
            </p>
            <button
              onClick={goBack}
              className="px-8 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition duration-300 font-medium"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Summary Actions */}
            <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-gray-800 font-medium">
                    You have {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Prices and availability are updated in real-time
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={clearAll}
                    className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition font-medium flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear All
                  </button>
                 <button
  onClick={() => {
    // Move all items to cart
    wishlistItems.forEach(item => {
      if (!processingItems.has(item.id) && item.inStock) {
        moveToCart(item);
      }
    });
  }}
  className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition font-medium flex items-center gap-2"
  disabled={processingItems.size > 0}
>
  <ShoppingBag className="w-4 h-4" />
  Move All to Cart
</button>
                </div>
              </div>
            </div>

            {/* Wishlist Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden">
                    {failedImages.has(item.id) ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 p-4">
                        <ImageIcon className="w-12 h-12 text-gray-400 mb-3" />
                        <p className="text-sm text-gray-500 text-center">Image not available</p>
                      </div>
                    ) : (
                      <>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            handleImageError(item.id, target.src, 0);
                          }}
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </>
                    )}
                    
                    {/* Quick actions */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      <button
                        onClick={() => removeFromWishlistHandler(item.id)} // CORRECT - use wishlist item ID
  disabled={processingItems.has(item.id)}
                        className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-red-50 hover:text-red-600 transition disabled:opacity-50"
                        title="Remove from wishlist"
                      >
                        {processingItems.has(item.productId) ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <X className="w-4 h-4" />
                        )}
                      </button>
                      
                      <button
                        onClick={() => viewProductDetails(item.productId)}
                        className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-blue-50 hover:text-blue-600 transition"
                        title="View product details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {/* Stock badge */}
                    {!item.inStock && (
                      <div className="absolute top-3 left-3">
                        <span className="px-2 py-1 bg-red-500 text-white text-xs font-medium rounded-full">
                          Out of Stock
                        </span>
                      </div>
                    )}
                    
                    {/* Discount badge */}
                    {item.discount > 0 && (
                      <div className="absolute bottom-3 left-3">
                        <span className="px-2 py-1 bg-amber-600 text-white text-xs font-bold rounded-full">
                          Save {Math.round((item.discount / item.originalPrice) * 100)}%
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    {/* Category & Color */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {item.category}
                      </span>
                      {item.color && (
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-current" />
                          {item.color}
                        </span>
                      )}
                    </div>
                    
                    {/* Product Name */}
                    <h3 
                      onClick={() => viewProductDetails(item.productId)}
                      className="text-gray-900 font-medium line-clamp-2 mb-2 hover:text-amber-600 transition cursor-pointer"
                    >
                      {item.name}
                    </h3>
                    
                    {/* Price */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-lg font-bold text-gray-900">
                        ₹{isClient ? item.price.toLocaleString() : item.price}
                      </span>
                      {item.originalPrice > item.price && (
                        <>
                          <span className="text-sm text-gray-500 line-through">
                            ₹{isClient ? item.originalPrice.toLocaleString() : item.originalPrice}
                          </span>
                          <span className="text-sm font-medium text-green-600">
                            Save ₹{(item.originalPrice - item.price).toLocaleString()}
                          </span>
                        </>
                      )}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromWishlistHandler(item.productId)}
                        disabled={processingItems.has(item.id)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 hover:text-red-600 transition disabled:opacity-50 text-sm font-medium"
                      >
                        {processingItems.has(item.id) ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <Trash2 className="w-4 h-4" />
                            Remove
                          </>
                        )}
                      </button>
                      
                      {/* Add to Cart Button */}
                    <button
  onClick={() => moveToCart(item)}
  disabled={processingItems.has(item.id) || !item.inStock}
  className="flex-1 bg-amber-600 text-white rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-amber-700 transition disabled:opacity-50 text-sm font-medium"
  title={!item.inStock ? "Out of stock" : "Move to cart"}
>
  {processingItems.has(item.id) ? (
    <Loader2 className="w-4 h-4 animate-spin" />
  ) : (
    <>
      <ShoppingBag className="w-4 h-4" />
      {item.inStock ? "Move to Cart" : "Out of Stock"}
    </>
  )}
</button>
                      
                      {/* Share Button */}
                      <button
                        onClick={() => shareItem(item)}
                        className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                        title="Share product"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {/* Quick View on Mobile */}
                    <button
                      onClick={() => viewProductDetails(item.productId)}
                      className="w-full mt-3 py-2 text-center text-sm text-amber-600 hover:text-amber-700 font-medium border border-amber-200 rounded-lg hover:border-amber-300 transition md:hidden"
                    >
                      Quick View
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Summary */}
            <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-gray-800 font-medium">
                    Ready to purchase your favorites?
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Add items to cart and proceed to checkout
                  </p>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={goBack}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
                  >
                    Continue Shopping
                  </button>
                  <button
                    onClick={() => router.push('/cart')}
                    disabled={wishlistItems.length === 0}
                    className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-black transition font-medium disabled:opacity-50"
                  >
                    View Cart
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Mobile Bottom Bar */}
      {wishlistItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg md:hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{wishlistItems.length} items</p>
              <p className="font-medium">
                Total: ₹{wishlistItems.reduce((sum, item) => sum + item.price, 0).toLocaleString()}
              </p>
            </div>
            <button
              onClick={() => router.push('/cart')}
              className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition font-medium"
            >
              View Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}