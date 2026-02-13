"use client";
import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiShoppingBag } from "react-icons/fi";
import axios from "axios";
import { API_BASE_URL } from "@/components/ApiUrl";
import { Minus, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { isLoggedIn } from "@/utils/auth";
import CartOverlay from "@/components/CartOverlay";

// Define TypeScript interfaces
interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  originalPrice: number;
  price: number;
  discount: number;
  type: string;
  color: string;
  priceRange: string;
  occasion: string;
  category: string;
  sizes: string;
  productId:string;
  variantId:string;
}

interface Category {
  _id: string;
  name: string;
  count:number;
}
export default function ShopPage() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);

  const [loading, setLoading] = useState(true);

  // Filter states with proper types
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLooks, setSelectedLooks] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [itemsPerPage, setItemsPerPage] = useState<string>("24");
  const [sortBy, setSortBy] = useState<string>("Featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const [allCategory, setAllCategory] = useState<Category[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupImage, setPopupImage] = useState("");
  const [popupPrice, setPopupPrice] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>();
  const token = localStorage.getItem("token");
  const [isClient, setIsClient] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(`${API_BASE_URL}/products`, {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });

        const HandBagsProducts = res.data.products.filter(
          (p: any) => p.coreCategory === "HandBags",
        );

        const mapped: Product[] = HandBagsProducts.map((p: any) => {
          const variant = p.variants?.[0];
          const firstSize = variant?.sizes?.[0];

          return {
            id: p._id,
            name: p.name,
            description: p.description,
            image: variant?.images?.[0] || "",
            productId: p._id,
            variantId: variant._id,
            originalPrice: firstSize?.price || 0,
            price: firstSize?.finalPrice || 0,
            discount: (firstSize?.price || 0) - (firstSize?.finalPrice || 0),
            category: p.category,
            type: p.category,
            color: p.colors?.[0] || "",
            priceRange: "",
            occasion: "",
            sizes: variant.sizes.map((s: any) => ({
              id: s._id,
              size: s.size,
              stock: s.stock,
              price: s.price,
              discount: s.discount,
              finalPrice: s.finalPrice,
            })),
          };
        });

        setProducts(mapped);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    async function fetchCategory() {
      const res = await axios.get(`${API_BASE_URL}/categories`);
      const backendCategories = res.data.categories || [];

      const HandBags = backendCategories.filter(
        (cat: any) =>
          cat.coreCategory && cat.coreCategory.toLowerCase() === "handbags",
      );

      setAllCategory(HandBags);
    }
    fetchCategory();
  }, []);

  console.log("HandBags Categories", allCategory);
  // Toggle filter function with proper types
  const toggleFilter = (
    filterArray: string[],
    setFilterArray: React.Dispatch<React.SetStateAction<string[]>>,
    value: string,
  ): void => {
    setFilterArray((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  };

  // Handle Add to Cart click - UPDATED FUNCTION

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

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
        },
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

  const openPopup = (product: Product) => {
    setSelectedProduct(product);
    setSelectedColor(product.color);

    // show base price only (backend decides actual size)
    setPopupPrice(product.price);

    setPopupImage(product.image);
    setQuantity(1);
    setShowPopup(true);
  };

  console.log("products", products);

  /* const handleAddToCart = (product: Product): void => {
    const cartItem = {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      discount: product.discount,
      quantity: 1
    };
    
    // Get existing cart items
    const existingCart = localStorage.getItem('cartItems');
    let cartItems = [];
    
    if (existingCart) {
      cartItems = JSON.parse(existingCart);
      
      // Check if product already exists in cart
      const existingItemIndex = cartItems.findIndex((item: any) => item.id === product.id);
      
      if (existingItemIndex > -1) {
        // Update quantity if item exists
        cartItems[existingItemIndex].quantity += 1;
      } else {
        // Add new item
        cartItems.push(cartItem);
      }
    } else {
      // Initialize cart with first item
      cartItems = [cartItem];
    }
    
    // Save updated cart
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    
    // Optional: Show confirmation
    alert(`${product.name} added to cart!`);
    
    // Redirect to cart page
    router.push('/Goto-cart');
  }; */

  // Filter products with proper types

  const goToProduct = (productId: string, variantId: string) => {
  router.push(`/product/${productId}/${variantId}`);
};

  const formatPrice = (price: number) =>
    isClient ? price.toLocaleString() : price.toString();

  const filteredProducts = useMemo((): Product[] => {
    return products.filter((product: Product) => {
      if (selectedTypes.length > 0 && !selectedTypes.includes(product.type))
        return false;
      if (selectedLooks.length > 0 && !selectedLooks.includes(product.color))
        return false;
      if (
        selectedPriceRanges.length > 0 &&
        !selectedPriceRanges.includes(product.priceRange)
      )
        return false;
      if (
        selectedOccasions.length > 0 &&
        !selectedOccasions.includes(product.occasion)
      )
        return false;
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      )
        return false;
      return true;
    });
  }, [
    products,
    selectedTypes,
    selectedLooks,
    selectedPriceRanges,
    selectedOccasions,
    selectedCategories,
  ]);


  const categoryCountMap = useMemo(() => {
  const map: Record<string, number> = {};

  products.forEach((product) => {
    if (map[product.category]) {
      map[product.category] += 1;
    } else {
      map[product.category] = 1;
    }
  });

  return map;
}, [products]);

  const ShimmerCard = () => (
    <div className="bg-white border border-gray-300 rounded-lg overflow-hidden animate-pulse">
      {/* Image */}
      <div className="aspect-square bg-gray-300" />

      <div className="p-4 space-y-3">
        {/* Title */}
        <div className=" flex justify-between">
          <div className="w-1/3 space-y-3">
            <div className="h-4 bg-gray-300 rounded w-full" />

            {/* Subtitle */}
            <div className="h-3 bg-gray-300 rounded w-full" />
          </div>

          <div className="flex justify-end">
            <div className="h-8 w-28 bg-gray-300 rounded" />
          </div>
        </div>

        {/* Price row */}
        <div className="flex items-center gap-3">
          <div className="h-4 w-16 bg-gray-300 rounded" />
          <div className="h-5 w-20 bg-gray-300 rounded" />
          <div className="h-5 w-20 bg-gray-300 rounded-md" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Shop Section - Starts directly without banner */}
        <div className="min-h-screen bg-white">
          {/* Top Control Bar */}
          <div className="bg-gray-50 py-4 px-4 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700">Items per page</span>
                <select
                  value={itemsPerPage}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setItemsPerPage(e.target.value)
                  }
                  className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-gray-500"
                >
                  <option value="24">24</option>
                  <option value="48">48</option>
                  <option value="96">96</option>
                </select>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700">Sort by</span>
                <select
                  value={sortBy}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setSortBy(e.target.value)
                  }
                  className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-gray-500"
                >
                  <option value="Featured">Featured</option>
                  <option value="Price: Low to High">Price: Low to High</option>
                  <option value="Price: High to Low">Price: High to Low</option>
                  <option value="Newest">Newest</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden w-full bg-gray-100 border-b border-gray-300 px-4 py-3 text-left font-medium text-gray-700"
            >
              {mobileFiltersOpen ? "Hide Filters" : "Show Filters"}
            </button>

            {/* Sidebar - Filters */}
            <aside
              className={`${mobileFiltersOpen ? "block" : "hidden"} lg:block w-full lg:w-64 bg-white p-6 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto`}
            >
              {/* SHOP BY TYPE */}
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                  <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                    Shop by Type
                  </h2>
                </div>
                <div className="space-y-2.5 pl-4">
                  {allCategory.map((item: Category) => (
                    <label
                      key={item._id}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(item.name)}
                        onChange={() =>
                          toggleFilter(
                            selectedTypes,
                            setSelectedTypes,
                            item.name,
                          )
                        }
                        className="w-3.5 h-3.5 text-gray-600 border border-gray-400 rounded-sm focus:ring-0"
                      />
                      <span className="ml-2.5 text-sm text-gray-700 group-hover:text-gray-900">
                        {item.name} <span className="text-gray-400 ml-1">({categoryCountMap[item.name] || 0})</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* SHOP BY LOOK */}
              <div className="mb-8">
                <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4">
                  Shop by Look
                </h2>
                <div className="space-y-2.5 pl-4">
                  {[
                    "Gold",
                    "Silver",
                    "Pearl",
                    "Kundan",
                    "American Diamond",
                    "Oxidised",
                  ].map((look: string) => (
                    <label
                      key={look}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={selectedLooks.includes(look)}
                        onChange={() =>
                          toggleFilter(selectedLooks, setSelectedLooks, look)
                        }
                        className="w-3.5 h-3.5 text-gray-600 border border-gray-400 rounded-sm focus:ring-0"
                      />
                      <span className="ml-2.5 text-sm text-gray-700 group-hover:text-gray-900">
                        {look}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* SHOP BY PRICE */}
              <div className="mb-8">
                <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4">
                  Shop by Price
                </h2>
                <div className="space-y-2.5 pl-4">
                  {[
                    "0-499",
                    "500-999",
                    "1000-1499",
                    "1500-1999",
                    "2000 & above",
                  ].map((range: string) => (
                    <label
                      key={range}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={selectedPriceRanges.includes(range)}
                        onChange={() =>
                          toggleFilter(
                            selectedPriceRanges,
                            setSelectedPriceRanges,
                            range,
                          )
                        }
                        className="w-3.5 h-3.5 text-gray-600 border border-gray-400 rounded-sm focus:ring-0"
                      />
                      <span className="ml-2.5 text-sm text-gray-700 group-hover:text-gray-900">
                        {range}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* SHOP BY OCCASION */}
              <div className="mb-8">
                <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4">
                  Shop by Occasion
                </h2>
                <div className="space-y-2.5 pl-4">
                  {["Party Wear", "Daily Wear", "Office Wear"].map(
                    (occasion: string) => (
                      <label
                        key={occasion}
                        className="flex items-center cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedOccasions.includes(occasion)}
                          onChange={() =>
                            toggleFilter(
                              selectedOccasions,
                              setSelectedOccasions,
                              occasion,
                            )
                          }
                          className="w-3.5 h-3.5 text-gray-600 border border-gray-400 rounded-sm focus:ring-0"
                        />
                        <span className="ml-2.5 text-sm text-gray-700 group-hover:text-gray-900">
                          {occasion}
                        </span>
                      </label>
                    ),
                  )}
                </div>
              </div>

              {/* SHOP BY CATEGORY */}
              <div className="mb-8">
                <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4">
                  Shop by Category
                </h2>
                <div className="space-y-2.5 pl-4">
                  {["Ring", "Studs"].map((category: string) => (
                    <label
                      key={category}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() =>
                          toggleFilter(
                            selectedCategories,
                            setSelectedCategories,
                            category,
                          )
                        }
                        className="w-3.5 h-3.5 text-gray-600 border border-gray-400 rounded-sm focus:ring-0"
                      />
                      <span className="ml-2.5 text-sm text-gray-700 group-hover:text-gray-900">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Content - Products Grid */}
            <main className="flex-1 p-4 lg:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {loading &&
                  Array.from({ length: 8 }).map((_, i) => (
                    <ShimmerCard key={i} />
                  ))}
                {!loading &&
                  filteredProducts.map((product: Product) => (
                    <div
                      key={product.id}
                      className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
                      onClick={() =>
                        goToProduct(product.productId, product.variantId)
                      }
                    >
                      {/* Product Image */}
                      <div className="relative aspect-square overflow-hidden bg-gray-50">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover w-full group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "/placeholder-product.png";
                          }}
                        />
                      </div>

                      {/* Product Info Container */}
                      <div className="p-4">
                        {/* Product Title and Add to Cart Button in same row */}
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-medium text-gray-900 truncate">
                              {product.name}
                            </h3>
                            <p className="text-sm text-gray-600 truncate">
                              {product.description}
                            </p>
                          </div>
                          <button
                            // onClick={() => handleAddToCart(product)}
                            onClick={(e) => {
                              e.stopPropagation();
                              openPopup(product);
                            }}
                            className="h-8 w-27 flex-shrink-0 text-xs bg-[#AF8B15] text-white p-2 rounded-sm flex items-center justify-center transition-colors hover:bg-amber-700 cursor-pointer"
                            title="Add to Cart"
                          >
                            <FiShoppingBag className="w-3 h-3 sm:w-4 mr-3 sm:h-4" />
                            Add to cart
                          </button>
                        </div>

                        {/* Pricing */}
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-sm text-gray-400 line-through">
                            ₹{product.originalPrice.toLocaleString()}
                          </span>
                          <span className="text-lg font-bold text-gray-900">
                            ₹{product.price.toLocaleString()}
                          </span>
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded font-semibold">
                            Save ₹{product.discount.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </main>
          </div>
        </div>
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
                        <span className="text-xs capitalize">
                          {selectedColor}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* SIZE SELECTION */}
                  {selectedProduct?.sizes && (
                    <div>
                      <p className="text-xs mb-1">Available Sizes</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.sizes?.map((s) => (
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
