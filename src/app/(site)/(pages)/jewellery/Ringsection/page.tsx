"use client";
import React, { useState, useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiShoppingBag } from "react-icons/fi"

// Define TypeScript interfaces
interface Product {
  id: number;
  name: string;
  image: string;
  originalPrice: number;
  salePrice: number;
  discount: number;
  type: string;
  look: string;
  priceRange: string;
  occasion: string;
  category: string;
}

export default function ShopPage() {
  const router = useRouter();

  // Product data
  const products: Product[] = [
    {
      id: 1,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-1.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Engagement Ring',
      look: 'Gold',
      priceRange: '2000 & above',
      occasion: 'Party Wear',
      category: 'Ring'
    },
    {
      id: 2,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-2.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Band',
      look: 'Gold',
      priceRange: '2000 & above',
      occasion: 'Daily Wear',
      category: 'Ring'
    },
    {
      id: 3,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-3.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Cocktail',
      look: 'Gold',
      priceRange: '2000 & above',
      occasion: 'Party Wear',
      category: 'Ring'
    },
    {
      id: 4,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-4.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Solitaire',
      look: 'Gold',
      priceRange: '2000 & above',
      occasion: 'Office Wear',
      category: 'Ring'
    },
    {
      id: 5,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-5.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Band',
      look: 'Silver',
      priceRange: '1500-1999',
      occasion: 'Daily Wear',
      category: 'Ring'
    },
    {
      id: 6,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-6.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Engagement Ring',
      look: 'American Diamond',
      priceRange: '2000 & above',
      occasion: 'Party Wear',
      category: 'Ring'
    },
    {
      id: 7,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-7.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Cocktail',
      look: 'Pearl',
      priceRange: '1000-1499',
      occasion: 'Office Wear',
      category: 'Ring'
    },
    {
      id: 8,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-8.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Band',
      look: 'Gold',
      priceRange: '2000 & above',
      occasion: 'Party Wear',
      category: 'Ring'
    },
    {
      id: 9,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-5.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Cocktail',
      look: 'Pearl',
      priceRange: '1000-1499',
      occasion: 'Office Wear',
      category: 'Ring'
    },
    {
      id: 10,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-1.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Cocktail',
      look: 'Pearl',
      priceRange: '1000-1499',
      occasion: 'Office Wear',
      category: 'Ring'
    },
    {
      id: 11,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-3.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Cocktail',
      look: 'Pearl',
      priceRange: '1000-1499',
      occasion: 'Office Wear',
      category: 'Ring'
    },
    {
      id: 12,
      name: 'Kundan Crescent Ring',
      image: '/Images/jewellery/Ring-gold-2.png',
      originalPrice: 60300,
      salePrice: 43500,
      discount: 16700,
      type: 'Cocktail',
      look: 'Pearl',
      priceRange: '1000-1499',
      occasion: 'Office Wear',
      category: 'Ring'
    }
  ];

  // Filter states with proper types
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLooks, setSelectedLooks] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [itemsPerPage, setItemsPerPage] = useState<string>('24');
  const [sortBy, setSortBy] = useState<string>('Featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  // Toggle filter function with proper types
  const toggleFilter = (
    filterArray: string[], 
    setFilterArray: React.Dispatch<React.SetStateAction<string[]>>, 
    value: string
  ): void => {
    setFilterArray(prev =>
      prev.includes(value)
        ? prev.filter(item => item !== value)
        : [...prev, value]
    );
  };

  // Handle Add to Cart click - UPDATED FUNCTION
  const handleAddToCart = (product: Product): void => {
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.salePrice,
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
  };

  // Filter products with proper types
  const filteredProducts = useMemo((): Product[] => {
    return products.filter((product: Product) => {
      if (selectedTypes.length > 0 && !selectedTypes.includes(product.type)) return false;
      if (selectedLooks.length > 0 && !selectedLooks.includes(product.look)) return false;
      if (selectedPriceRanges.length > 0 && !selectedPriceRanges.includes(product.priceRange)) return false;
      if (selectedOccasions.length > 0 && !selectedOccasions.includes(product.occasion)) return false;
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false;
      return true;
    });
  }, [products, selectedTypes, selectedLooks, selectedPriceRanges, selectedOccasions, selectedCategories]);

  return (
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
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setItemsPerPage(e.target.value)}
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
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortBy(e.target.value)}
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
            {mobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}
          </button>

          {/* Sidebar - Filters */}
          <aside className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:block w-full lg:w-64 bg-white p-6 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto`}>
            
            {/* SHOP BY TYPE */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Shop by Type</h2>
              </div>
              <div className="space-y-2.5 pl-4">
                {['Engagement Ring', 'Cocktail', 'Band', 'Solitaire'].map((type: string) => (
                  <label key={type} className="flex items-center cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={() => toggleFilter(selectedTypes, setSelectedTypes, type)}
                      className="w-3.5 h-3.5 text-gray-600 border border-gray-400 rounded-sm focus:ring-0"
                    />
                    <span className="ml-2.5 text-sm text-gray-700 group-hover:text-gray-900">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* SHOP BY LOOK */}
            <div className="mb-8">
              <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4">Shop by Look</h2>
              <div className="space-y-2.5 pl-4">
                {['Gold', 'Silver', 'Pearl', 'Kundan', 'American Diamond', 'Oxidised'].map((look: string) => (
                  <label key={look} className="flex items-center cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedLooks.includes(look)}
                      onChange={() => toggleFilter(selectedLooks, setSelectedLooks, look)}
                      className="w-3.5 h-3.5 text-gray-600 border border-gray-400 rounded-sm focus:ring-0"
                    />
                    <span className="ml-2.5 text-sm text-gray-700 group-hover:text-gray-900">{look}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* SHOP BY PRICE */}
            <div className="mb-8">
              <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4">Shop by Price</h2>
              <div className="space-y-2.5 pl-4">
                {['0-499', '500-999', '1000-1499', '1500-1999', '2000 & above'].map((range: string) => (
                  <label key={range} className="flex items-center cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedPriceRanges.includes(range)}
                      onChange={() => toggleFilter(selectedPriceRanges, setSelectedPriceRanges, range)}
                      className="w-3.5 h-3.5 text-gray-600 border border-gray-400 rounded-sm focus:ring-0"
                    />
                    <span className="ml-2.5 text-sm text-gray-700 group-hover:text-gray-900">{range}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* SHOP BY OCCASION */}
            <div className="mb-8">
              <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4">Shop by Occasion</h2>
              <div className="space-y-2.5 pl-4">
                {['Party Wear', 'Daily Wear', 'Office Wear'].map((occasion: string) => (
                  <label key={occasion} className="flex items-center cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedOccasions.includes(occasion)}
                      onChange={() => toggleFilter(selectedOccasions, setSelectedOccasions, occasion)}
                      className="w-3.5 h-3.5 text-gray-600 border border-gray-400 rounded-sm focus:ring-0"
                    />
                    <span className="ml-2.5 text-sm text-gray-700 group-hover:text-gray-900">{occasion}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* SHOP BY CATEGORY */}
            <div className="mb-8">
              <h2 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4">Shop by Category</h2>
              <div className="space-y-2.5 pl-4">
                {['Ring', 'Studs'].map((category: string) => (
                  <label key={category} className="flex items-center cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleFilter(selectedCategories, setSelectedCategories, category)}
                      className="w-3.5 h-3.5 text-gray-600 border border-gray-400 rounded-sm focus:ring-0"
                    />
                    <span className="ml-2.5 text-sm text-gray-700 group-hover:text-gray-900">{category}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content - Products Grid */}
          <main className="flex-1 p-4 lg:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product: Product) => (
                <div key={product.id} className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  {/* Product Image */}
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover w-full group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/placeholder-product.png';
                      }}
                    />
                  </div>

                  {/* Product Info Container */}
                  <div className="p-4">
                    {/* Product Title and Add to Cart Button in same row */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">Rings</h3>
                        <p className="text-sm text-gray-600 truncate">{product.name}</p>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="h-8 w-27 flex-shrink-0 bg-[#AF8B15] text-white p-2 rounded-sm flex items-center justify-center transition-colors hover:bg-amber-700 cursor-pointer"
                        title="Add to Cart"
                      >
                        <FiShoppingBag className="w-3 h-3 sm:w-4 sm:h-4" />
                        Add tocart
                      </button>
                    </div>

                    {/* Pricing */}
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-gray-400 line-through">
                        ₹{product.originalPrice.toLocaleString()}
                      </span>
                      <span className="text-lg font-bold text-gray-900">
                        ₹{product.salePrice.toLocaleString()}
                      </span>
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded font-semibold">
                        Save ₹{product.discount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-600 text-lg mb-4">No products found matching your filters</p>
                <button
                  onClick={() => {
                    setSelectedTypes([]);
                    setSelectedLooks([]);
                    setSelectedPriceRanges([]);
                    setSelectedOccasions([]);
                    setSelectedCategories([]);
                  }}
                  className="text-yellow-600 hover:text-yellow-700 font-semibold underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}