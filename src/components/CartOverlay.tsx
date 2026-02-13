"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import {
  getCartAPI,
  updateCartAPI,
  removeFromCartAPI,
  clearCartAPI,
} from "@/app/api/cart.api";
import { isLoggedIn } from "@/utils/auth";
import { toast } from "sonner";

// Define TypeScript interfaces based on your backend response
interface SizeOption {
  _id: string;
  size: string;
  price: number;
  discount?: number;
  finalPrice?: number;
  stock: number;
}

interface CartItem {
  _id: string;
  productId: string;
  name: string;
  quantity: number;
  image: string;
  color?: string;

  variantId: string;

  sizes: SizeOption[]; // ✅ now only 1 size (selected size)
  selectedSizeId: string; // ✅ matches _id of that size
}


interface CartOverlayProps {
  onClose: () => void;
}

export default function CartOverlay({ onClose }: CartOverlayProps) {
  const router = useRouter();
  const [cartTotal, setCartTotal] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  // State for backend cart
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updatingItem, setUpdatingItem] = useState<string | null>(null);
  const [clearingCart, setClearingCart] = useState(false);

  const fetchCartItems = async () => {
    try {
      setLoading(true);

      if (!isLoggedIn()) {
        setCartItems([]);
        return;
      }

      const res = await getCartAPI();

      const rawItems = res.data.cart || [];

      setCartTotal(Number(res.data.total) || 0);
      setTotalItems(Number(res.data.totalItems) || 0);

      const normalizedItems: CartItem[] = rawItems.map((item: any) => {
  const sizes = item.variant?.sizes || [];
  const selectedSizeId = item.selectedSizeId; // ✅ from backend
  return {
    _id: item._id,
    productId: item.product?._id,
    name: item.product?.name || "Product",
    quantity: Number(item.quantity) || 1,
    image: item.variant?.images?.[0] || "/Images/placeholder.jpg",
    color: item.variant?.color,
    variantId: item.variant?._id,
    sizes,
    selectedSizeId, // ✅ keep backend-selected size
  };
});

      setCartItems(normalizedItems);
    } catch (error) {
      console.error("Error fetching cart:", error);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  const getSelectedSize = (item: CartItem) =>
    item.sizes.find((s) => s._id === item.selectedSizeId);

  const getItemPrice = (item: CartItem) => {
    const size = getSelectedSize(item);
    return Number(size?.finalPrice ?? size?.price ?? 0);
  };

  // Listen for cart updates from other components
  useEffect(() => {
    const handleCartUpdate = () => {
      console.log("🔄 Cart update event received in overlay, refreshing...");
      fetchCartItems();
    };

    window.addEventListener("cartUpdated", handleCartUpdate);
    return () => window.removeEventListener("cartUpdated", handleCartUpdate);
  }, []);

  // Initial load and animation
  useEffect(() => {
    fetchCartItems();

    // Trigger slide-in animation
    setTimeout(() => {
      setIsVisible(true);
    }, 50);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handleContinueShopping = () => {
    handleClose();
  };

  const handleCheckout = () => {
    handleClose();
    setTimeout(() => {
      router.push("/saree/sareeby-now");
    }, 300);
  };

  

  const handleViewFullCart = () => {
    handleClose();
    setTimeout(() => {
      router.push("/shoping-cart");
    }, 300);
  };

  // Update quantity in backend (same as main cart)
 const updateQuantity = async (cartItemId: string, newQuantity: number) => {
  const item = cartItems.find((item) => item._id === cartItemId);
  if (!item) return;

  if (newQuantity < 1) return;

  try {
    setUpdatingItem(cartItemId);

    const payload = {
      quantity: newQuantity,
      sizeId: item.selectedSizeId, // ✅ include current sizeId
    };

    const res = await updateCartAPI(cartItemId, payload);

    if (res.success) {
      fetchCartItems();
      window.dispatchEvent(new CustomEvent("cartUpdated"));
    } else {
      toast.error("Failed to update quantity: " + res.error);
    }
  } catch (error) {
    toast.error("Error updating quantity");
  } finally {
    setUpdatingItem(null);
  }
};


  // Remove item from backend cart (same as main cart)
  const handleRemove = async (id: string) => {
    try {
      setUpdatingItem(id);
      console.log(`🗑️ Removing item ${id} from cart in overlay`);

      const res = await removeFromCartAPI(id);

      if (res.success) {
        console.log("✅ Item removed successfully from overlay");
        toast.success(res.data.message || "Cart Removed Successfully !");

        fetchCartItems();
        window.dispatchEvent(new CustomEvent("cartUpdated"));
      } else {
        console.error("❌ Failed to remove item in overlay:", res.error);
        alert("Failed to remove item: " + res.error);
      }
    } catch (error) {
      console.error("💥 Error removing item in overlay:", error);
      alert("Error removing item");
    } finally {
      setUpdatingItem(null);
    }
  };

  // Clear entire cart (same as main cart)
  const handleClearCart = async () => {
    if (cartItems.length === 0) return;

    if (!confirm("Are you sure you want to clear your entire cart?")) {
      return;
    }

    try {
      setClearingCart(true);
      console.log("🗑️ Clearing cart from overlay...");

      const res = await clearCartAPI();

      if (res.success) {
        console.log("✅ Cart cleared successfully from overlay");
        setCartItems([]);
        window.dispatchEvent(new CustomEvent("cartUpdated"));
        alert("Cart cleared successfully!");
      } else {
        console.error("❌ Failed to clear cart from overlay:", res.error);
        alert("Failed to clear cart: " + res.error);
        fetchCartItems();
      }
    } catch (error) {
      console.error("💥 Error clearing cart from overlay:", error);
      alert("Error clearing cart");
    } finally {
      setClearingCart(false);
    }
  };

  const handleIncrement = (cartItemId: string): void => {
    const item = cartItems.find((item) => item._id === cartItemId);
    if (item) {
      updateQuantity(cartItemId, item.quantity + 1);
    }
  };

const handleSizeChange = async (cartItemId: string, newSizeId: string) => {
  const item = cartItems.find((i) => i._id === cartItemId);
  if (!item) return;

  try {
    setUpdatingItem(cartItemId);

    const payload = {
      sizeId: newSizeId,
      quantity: item.quantity, // ✅ include quantity
    };

    const res = await updateCartAPI(cartItemId, payload);

    if (res.success) {
      fetchCartItems();
      window.dispatchEvent(new CustomEvent("cartUpdated"));
      toast.success("Size updated successfully!");
    } else {
      toast.error(res.error || "Failed to update size");
    }
  } catch (err) {
    toast.error("Error updating size");
  } finally {
    setUpdatingItem(null);
  }
};




  const handleDecrement = (cartItemId: string): void => {
    const item = cartItems.find((item) => item._id === cartItemId);
    if (item && item.quantity > 1) {
      updateQuantity(cartItemId, item.quantity - 1);
    } else if (item && item.quantity === 1) {
      handleRemove(cartItemId);
    }
  };

  // Safe price formatting function
  const formatPrice = (price: number): string => {
    return typeof price === "number" ? price.toLocaleString("en-IN") : "0";
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(getItemPrice(item)) * Number(item.quantity),
    0,
  );
  const shippingEstimate = 5.0;
  const taxEstimate = 56.32;
  const orderTotal = subtotal + shippingEstimate + taxEstimate;
  const totalCartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black z-50 transition-opacity duration-300 ${
          isVisible ? "opacity-40" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      {/* Cart Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out ${
          isVisible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="border-b border-gray-200 bg-white flex-shrink-0">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {/* <button 
                    onClick={handleClose}
                    className="flex items-center text-gray-700 hover:text-gray-900 transition-colors p-2 -ml-2"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    <span className="hidden sm:inline">Continue Shopping</span>
                  </button> */}
                </div>

                <div className="text-center">
                  <h1 className="text-xl font-light tracking-wider">
                    SHOPPING CART
                  </h1>
                  <p className="text-sm text-gray-500 mt-1">
                    {totalCartQuantity} items
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {cartItems.length > 0 && (
                    <button
                      onClick={handleClearCart}
                      disabled={clearingCart}
                      className="text-xs text-gray-500 hover:text-red-500 transition-colors flex items-center gap-1 whitespace-nowrap disabled:opacity-50"
                    >
                      {clearingCart ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Trash2 size={12} />
                      )}
                      <span className="hidden sm:inline">
                        {clearingCart ? "Clearing..." : "Clear All"}
                      </span>
                    </button>
                  )}
                  <button
                    onClick={handleClose}
                    className="p-2 text-gray-500 hover:text-gray-700 transition-colors rounded-full hover:bg-gray-100"
                    aria-label="Close cart"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-[#8B1A1A]" />
                  <span className="ml-2 text-gray-600">Loading cart...</span>
                </div>
              ) : cartItems.length === 0 ? (
                // Empty Cart
                <div className="text-center py-16">
                  <div className="animate-bounce mb-6">
                    <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto" />
                  </div>
                  <h2 className="text-xl font-light text-gray-500 mb-4">
                    Your cart is empty
                  </h2>
                  <p className="text-gray-400 mb-8">
                    Add some beautiful items to get started!
                  </p>
                  <button
                    onClick={handleContinueShopping}
                    className="bg-[#800000] hover:bg-[#6B0B00] text-white px-8 py-3 text-base transition-all duration-300 transform hover:scale-105 rounded-lg font-medium cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Cart Items */}
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item._id || item.productId}
                        className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all duration-200"
                      >
                        <div className="flex gap-4">
                          {/* Product Image */}
                          <div className="w-16 h-20 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                  "/Images/placeholder.jpg";
                              }}
                            />
                          </div>

                          {/* Product Details */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-medium mb-1 line-clamp-2">
                              {item.name}
                            </h3>
                            {item.color && (
                              <p className="text-xs text-gray-500 mb-1">
                                Color:{" "}
                                <span className="capitalize">{item.color}</span>
                              </p>
                            )}
                            <p className="text-base font-semibold text-gray-900 mb-1">
                              ₹{formatPrice(getItemPrice(item))}
                            </p>

                            {/* Size Selector */}
                           {item.sizes.length > 0 && (
  <div className="mb-2">
 
<select
  value={item.selectedSizeId}
  onChange={(e) => handleSizeChange(item._id, e.target.value)}
  className="border border-gray-300 text-xs rounded px-2 py-1 w-full"
>
  {item.sizes.map((s) => (
    <option key={s._id} value={s._id} disabled={s.stock === 0}>
      {s.size} — ₹{formatPrice(s.finalPrice ?? s.price)}
      {s.stock === 0 ? " (Out of stock)" : ""}
    </option>
  ))}
</select>

  </div>
)}


                            {/* Quantity Controls */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                <button
                                  onClick={() => handleDecrement(item._id)}
                                  disabled={updatingItem === item._id}
                                  className="w-6 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="w-8 text-center text-xs font-medium">
                                  {updatingItem === item._id ? (
                                    <Loader2 className="w-3 h-3 animate-spin mx-auto" />
                                  ) : (
                                    item.quantity
                                  )}
                                </span>
                                <button
                                  onClick={() => handleIncrement(item._id)}
                                  disabled={updatingItem === item._id}
                                  className="w-6 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                              <button
                                onClick={() => handleRemove(item._id)}
                                disabled={updatingItem === item._id}
                                className="text-red-500 hover:text-red-700 transition-colors p-1 disabled:opacity-50"
                              >
                                {updatingItem === item._id ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                  <Trash2 size={14} />
                                )}
                              </button>
                            </div>

                            {/* Item Total */}
                            <div className="mt-2 text-right">
                              <p className="text-sm font-semibold">
                                ₹
                                {formatPrice(
                                  getItemPrice(item) * item.quantity,
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary */}
                  <div className="bg-gray-50 rounded-lg p-4 mt-4">
                    {/* <h2 className="text-lg font-semibold mb-3">ORDER SUMMARY</h2> */}

                    {/* <div className="space-y-2 mb-3">
                      <div className="flex justify-between items-center text-sm">
                        <span>Items ({cartItems.length})</span>
                        <span>₹{formatPrice(subtotal)}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-gray-600 text-xs">
                        <span>Shipping</span>
                        <span>₹{formatPrice(shippingEstimate)}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-gray-600 text-xs">
                        <span>Taxes</span>
                        <span>₹{formatPrice(taxEstimate)}</span>
                      </div>
                      
                      <div className="border-t pt-2">
                        <div className="flex justify-between items-center text-base font-semibold">
                          <span>Total</span>
                          <span>₹{formatPrice(orderTotal)}</span>
                        </div>
                      </div>
                    </div> */}

                    {/* Checkout Button */}

                    <button
                      onClick={handleCheckout}
                      className="w-full bg-[#8B1A1A] text-white py-3 text-sm tracking-wider hover:bg-[#721616] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] rounded-lg font-semibold mb-2"
                    >
                      PROCEED TO CHECKOUT • ₹{formatPrice(cartTotal)}
                    </button>

                    {/* View Full Cart Button */}
                    <button
                      onClick={handleViewFullCart}
                      className="w-full border border-gray-300 text-gray-700 py-2 text-sm hover:bg-white transition-all duration-200 rounded-lg"
                    >
                      View Full Cart
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
