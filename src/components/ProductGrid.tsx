"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, X, Minus, Plus, Heart } from "lucide-react";
import { FiHeart, FiShoppingBag } from "react-icons/fi";
import { isLoggedIn } from "@/utils/auth";
import axios from "axios";
import { API_BASE_URL } from "./ApiUrl";
import CartOverlay from "./CartOverlay";
import { toast } from "sonner";

/* ================= TYPES ================= */

export interface UIProduct {
  id: string;
  productId: string;
  variantId: string;
  sizeId: string;
  name: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice: number;
  discount: number;
  stock: number;
  image: string;
  images: string[];
  color: string;
  sizes?: {
  id: string;
  size: string;
  stock: number;
  price: number;
  discount: number;
  finalPrice: number;
}[];
}

/* ================= PROPS ================= */

interface ProductGridProps {
  products: UIProduct[];
  sortedProducts: UIProduct[];
  sortBy: string;
  onSortChange: (sortBy: string) => void;
  breadcrumbItems: string[];
}

/* ================= COMPONENT ================= */

export default function ProductGrid({
  sortedProducts,
  sortBy,
  onSortChange,
  breadcrumbItems,
}: ProductGridProps) {
  const router = useRouter();

  const [showPopup, setShowPopup] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<UIProduct | null>(
    null
  );
  const [selectedColor, setSelectedColor] = useState<string>();
 
  const [quantity, setQuantity] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [popupImage, setPopupImage] = useState("");
  const [popupPrice, setPopupPrice] = useState(0);
  const [isClient, setIsClient] = useState(false);
const [wishlist, setWishlist] = useState([]);

const toggleWishlist = (id) => {
  setWishlist(prev =>
    prev.includes(id)
      ? prev.filter(x => x !== id)
      : [...prev, id]
  );
};

const goToProduct = (productId: string, variantId: string) => {
  router.push(`/product/${productId}/${variantId}`);
};


  useEffect(() => setIsClient(true), []);

  const formatPrice = (price: number) =>
    isClient ? price.toLocaleString() : price.toString();

  /* ================= NAVIGATION ================= */

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  /* ================= ADD TO CART ================= */
  const handleAddToCart = async () => {
   

    if (!isLoggedIn()) {
      router.push("/auth/login");
      return;
    }

    const token = localStorage.getItem("token");

    try {
     await axios.post(
  `${API_BASE_URL}/cart/add`,
  {
    productId: selectedProduct.productId,
    variantId: selectedProduct.variantId,
    quantity,
  },
  {
    headers: { Authorization: `Bearer ${token}` },
    withCredentials: true,
  }
);



      toast.success("Added to cart");
      setShowPopup(false);
      setQuantity(1);

      setTimeout(() => openCart(), 300);
    } catch (error: any) {
      toast.error("Failed to add to cart");
      console.error("ADD TO CART ERROR ❌", error.response?.data || error);
    }
  };

  /* ================= POPUP OPEN ================= */
const openPopup = (product: UIProduct) => {
  setSelectedProduct(product);
  setSelectedColor(product.color);

  // show base price only (backend decides actual size)
  setPopupPrice(product.price);

  setPopupImage(product.images?.[0] || product.image);
  setQuantity(1);
  setShowPopup(true);
};

const handleWishList =async (productId) =>{
  const token = localStorage.getItem("token")
      try {
        const res =  await axios.post(`${API_BASE_URL}/wishlist/add`,{productId},{
          headers:{
            "Authorization":`Bearer ${token}`
          },
          withCredentials:true
         })
         console.log(res)
      if(res.data.success){
        toast.success(res.data.message || res.error)
      }
      } catch (error) {
        toast.error("Failed to Add Wishlist")
      }
}



  return (
    <>
      <div className="bg-white min-h-screen">
        {/* Breadcrumb */}
        <div className="border-b">
          <div className="container mx-auto px-4 py-3 text-sm text-gray-600">
            {breadcrumbItems.join(" / ")}
          </div>
        </div>

        <div className="container mx-auto px-4 py-6">
          {/* Sort */}
          <div className="flex justify-between mb-6">
            <span className="text-sm text-gray-500">
              Showing {sortedProducts.length} products
            </span>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="border px-4 py-2 pr-8 text-sm"
              >
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4" />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
           {sortedProducts.map((product) => (
  <div
    key={product.id}
    className="
      group
      bg-white relative rounded-md overflow-hidden cursor-pointer
      transition-all duration-300
      hover:-translate-y-1
      hover:shadow-2xl
    "
    onClick={() =>
      goToProduct(product.productId, product.variantId)
    }
  >

    {/* ❤️ HEART BUTTON */}
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleWishlist(product.id);
        handleWishList(product.productId)
      }}
      className="
        absolute bottom-26 right-3 z-10
        bg-white/90 hover:bg-white
        p-2.5 rounded-full shadow-md
        transition hover:scale-110
      "
    >
      <Heart
        size={18}
        className={
          wishlist.includes(product.id)
            ? "text-red-500 fill-red-500"
            : "text-zinc-700"
        }
      />
    </button>

    {/* IMAGE */}
    <div className="aspect-[3/4] overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="
          w-full h-full object-cover
          transition-transform duration-500
          group-hover:scale-110
        "
      />
    </div>

    {/* CONTENT */}
    <div className="p-2 sm:p-3 space-y-1.5 sm:space-y-2">
      <h3 className="text-xs sm:text-sm font-semibold text-[#AF8B15] line-clamp-2">
        {product.name}
      </h3>

      {/* PRICE + DISCOUNT + BUTTON */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm sm:text-base">
              ₹{formatPrice(product.price)}
            </span>
            {product.discount > 0 && (
              <span className="text-xs text-green-600 font-semibold">
                {product.discount}% OFF
              </span>
            )}
          </div>

          {product.discount > 0 && (
            <span className="text-xs text-gray-400 line-through">
              ₹{formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            openPopup(product);
          }}
          className="
            bg-[#AF8B15] text-white
            px-2 sm:px-3 py-1.5
            text-[10px] sm:text-xs
            rounded w-full sm:w-auto
            transition hover:brightness-110
          "
        >
          <div className="flex items-center gap-2 justify-center">
            <FiShoppingBag className="w-3 h-3" />
            <span>Add to Cart</span>
          </div>
        </button>
      </div>
    </div>
  </div>
))}

          </div>
        </div>

        {/* ================= POPUP ================= */}
        {showPopup && selectedProduct && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center">
            <div className="bg-white w-full md:max-w-2xl rounded-t-2xl md:rounded-lg p-4 max-h-[90vh] overflow-y-auto relative">
              {/* CLOSE BUTTON */}
              <button
                onClick={() => setShowPopup(false)}
                className="absolute right-4 top-4 text-gray-600"
              >
                <X size={18} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {/* IMAGE */}
                <div className="flex justify-center">
                  <img
                    src={popupImage}
                    alt={selectedProduct.name}
                    className="w-full max-w-[260px] md:max-w-none aspect-[3/4] object-cover rounded"
                  />
                </div>

                {/* INFO */}
                <div className="space-y-4">
                  <h2 className="text-sm md:text-lg font-semibold leading-snug">
                    {selectedProduct.name}
                  </h2>

                  {/* PRICE + DISCOUNT */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm sm:text-base">
                        ₹{formatPrice(selectedProduct.price)}
                      </span>
                      {selectedProduct.discount > 0 && (
                        <span className="text-xs text-green-600 font-semibold">
                          {selectedProduct.discount}% OFF
                        </span>
                      )}
                    </div>
                    {selectedProduct.discount > 0 && (
                      <span className="text-xs text-gray-400 line-through">
                        ₹{formatPrice(selectedProduct.originalPrice)}
                      </span>
                    )}
                  </div>

                  {/* COLOR */}
                  {selectedColor && (
                    <div>
                      <p className="text-xs mb-1">Color</p>
                      <div className="flex items-center gap-2">
                        <span
                          className="w-5 h-5 rounded-full border"
                          style={{ backgroundColor: selectedColor }}
                        />
                        <span className="text-xs capitalize">{selectedColor}</span>
                      </div>
                    </div>
                  )}

                  {/* SIZE SELECTION */}
              {selectedProduct.sizes && (
  <div>
    <p className="text-xs mb-1">Available Sizes</p>
    <div className="flex flex-wrap gap-2">
      {selectedProduct.sizes.map((s) => (
        <span
          key={s.id}
          className="px-2 py-1 text-xs rounded border border-gray-300"
        >
          {s.size}
        </span>
      ))}
    </div>
  </div>
)}



                  {/* QTY */}
                  <div>
                    <p className="text-xs mb-1">Quantity</p>
                    <div className="flex items-center border h-9 w-fit rounded">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="px-2"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-4 text-sm">{quantity}</span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="px-2"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* ADD TO CART */}
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-[#AF8B15] text-white py-2.5 text-sm rounded flex items-center justify-center gap-2 sticky bottom-0"
                  >
                    <FiShoppingBag />
                    Add to Cart
                  </button>

                  <p className="text-xs text-green-600">● In stock</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Cart Overlay */}
        {isCartOpen && <CartOverlay onClose={closeCart} />}
      </div>
    </>
  );
}
