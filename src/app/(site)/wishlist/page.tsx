'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingBag, X, Share2, ArrowLeft, Loader2, Image as ImageIcon, Trash2, Eye } from 'lucide-react';
import { getWishlist, removeFromWishlistAPI, moveWishlistItemToCart, removeAllWishlist } from '@/app/api/wishlist.api';
import { getProductById } from '@/app/api/order.api';
import { FiShoppingBag } from 'react-icons/fi';
import axios from 'axios';
import { API_BASE_URL } from '@/components/ApiUrl';
import { toast } from 'sonner';
import CartOverlay from '@/components/CartOverlay';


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
  const [isCartOpen, setIsCartOpen] = useState(false);
  const quantity=1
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


  console.log("wishlist items",wishlistItems)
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

    const result = await getWishlist();

    if (!result.success || !Array.isArray(result.wishlist)) {
      setWishlistItems([]);
      return;
    }
       
    const mapped: WishlistItem[] = result.wishlist.map((item: any) => {
      const product = item.product;
      
      const variant = product.variants?.[0];
      const size = variant?.sizes?.[0];

      return {
        id: item._id,                     // wishlist id
        productId: product._id,
        name: product.name,
        image: variant?.images?.[0] || '',
        variantId:variant._id,
        category: product.category,
        price: size?.finalPrice ?? size?.price ?? 0,
        originalPrice: size?.price ?? 0,
        discount: size?.discount ?? 0,
        inStock: (size?.stock ?? 0) > 0,
        stockQuantity: size?.stock ?? 0,
      };
    });

    setWishlistItems(mapped);
  } catch (err) {
    console.error(err);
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

  console.log(wishlistItemId)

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
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  // ✅ Move to cart with product validation
   const moveToCart = async (product) => {
  
      const token = localStorage.getItem("token");
  
      try {
       await axios.post(
    `${API_BASE_URL}/cart/add`,
    {
      productId: product.productId,
      variantId: product.variantId,
      quantity,
    },
    {
      headers: { Authorization: `Bearer ${token}` },
      withCredentials: true,
    }
  );
  
  
  
        toast.success("Added to cart");
        
  
        setTimeout(() => openCart(), 300);
      } catch (error: any) {
        toast.error("Failed to add to cart");
        console.error("ADD TO CART ERROR ❌", error.response?.data || error);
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
  if (!wishlistItems.length) return;

  if (!confirm("Are you sure you want to clear your entire wishlist?")) return;

  try {
    setLoading(true);

    await removeAllWishlist(); // ✅ CALL ONLY ONCE

    // ✅ INSTANT UI UPDATE
    setWishlistItems([]);

    // ✅ CLEAR PROCESSING STATE
    setProcessingItems(new Set());

    // ✅ NOTIFY OTHER COMPONENTS
    window.dispatchEvent(new CustomEvent("wishlistUpdated"));

    toast.success("Wishlist cleared successfully");
  } catch (err) {
    console.error("❌ Error clearing wishlist:", err);
    toast.error("Failed to clear wishlist");
  } finally {
    setLoading(false);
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

  const goToProduct = (productId: string, variantId: string) => {
  router.push(`/product/${productId}/${variantId}`);

};




  // ✅ Calculate total savings
  // const calculateTotalSavings = () => {
  //   return wishlistItems.reduce((total, item) => {
  //     return total + (item.originalPrice - item.price);
  //   }, 0);
  // };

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


    const formatPrice = (price: number) =>
    isClient ? price.toLocaleString() : price.toString();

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
              {/* {calculateTotalSavings() > 0 && (
                <p className="text-sm font-medium text-green-600">
                  Total Savings: ₹{calculateTotalSavings().toLocaleString()}
                </p>
              )} */}
            </div>
          </div>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="text-center py-16 md:py-24 bg-white rounded-2xl shadow-sm">
            <Eye className="w-20 h-20 text-gray-300 mx-auto mb-6" />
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
        
<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
 {wishlistItems.map((product) => (
  <div
    key={product.id}
    className="group bg-white relative rounded-md overflow-hidden cursor-pointer
               transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
  >

    {/* ACTION ICONS */}
    <div className="absolute top-2 right-2 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
      <button  onClick={() =>
      
      goToProduct(product.productId, product.variantId)
    }
       
        className="bg-white p-1.5 rounded-full shadow"
      >
        <Eye className="w-4 h-4" />
      </button>

      <button
        onClick={(e) => {
        
          removeFromWishlistHandler(product.productId);
        }}
        className="bg-white p-1.5 rounded-full shadow"
      >
        <X className="w-4 h-4 text-red-600" />
      </button>
    </div>

    {/* IMAGE */}
    <div className="aspect-[3/4] overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
    </div>

    {/* CONTENT */}
    <div className="p-3 space-y-2">
      <h3 className="text-sm font-semibold text-[#AF8B15] line-clamp-2">
        {product.name}
      </h3>

      <div className="flex justify-between items-end gap-2">
        <div>
          <p className="font-bold">₹{formatPrice(product.price)}</p>
          {product.discount > 0 && (
            <p className="text-xs text-gray-400 line-through">
              ₹{formatPrice(product.originalPrice)}
            </p>
          )}
        </div>

        <button
          onClick={() => moveToCart(product)}
          disabled={!product.inStock}
          className="bg-[#AF8B15] text-white px-3 py-1.5 text-xs rounded"
        >
         Move to Cart
        </button>
      </div>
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
                    onClick={()=>openCart()}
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
      {isCartOpen && <CartOverlay onClose={closeCart} />}
    </div>
    
  );
}