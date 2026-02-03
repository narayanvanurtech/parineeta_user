"use client";
import { useState } from "react";
import { X } from "lucide-react";

interface Category {
  name: string;
  count: number;
}

interface Color {
  name: string;
  count: number;
  color: string;
}

interface ProductFilterSidebarProps {
  categories: Category[];
  occasions: Category[];
  colors: Color[];
  selectedCategories: string[];
  selectedOccasions: string[];
  selectedColors: string[];
  priceRange: [number, number];
  maxPrice: number;                // ✅ ADD THIS
  isPriceFilterEnabled: boolean;
  onCategoryChange: (category: string) => void;
  onOccasionChange: (occasion: string) => void;
  onColorChange: (color: string) => void;
  onPriceRangeChange: (value: number) => void;
  onTogglePriceFilter: () => void;
  onClearAllFilters: () => void;
  isMobile?: boolean;
  onCloseMobile?: () => void;
}


export default function ProductFilterSidebar({
  categories,
  occasions,
  colors,
  selectedCategories,
  selectedOccasions,
  selectedColors,
  priceRange,
  maxPrice,                 // ✅ ADD THIS
  isPriceFilterEnabled,
  onCategoryChange,
  onOccasionChange,
  onColorChange,
  onPriceRangeChange,
  onTogglePriceFilter,
  onClearAllFilters,
  isMobile = false,
  onCloseMobile,
}: ProductFilterSidebarProps) {

  console.log(colors);
  const FilterContent = () => (
    <div
      className={
        isMobile
          ? "p-3 sm:p-4"
          : "border border-gray-300 rounded-sm p-4 sticky top-6"
      }
    >
      {/* Filter Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">FILTERS</h2>
        <button
          onClick={onClearAllFilters}
          className="text-sm text-red-600 hover:text-red-700 font-medium"
        >
          CLEAR ALL
        </button>
      </div>

      {/* Categories */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category.name} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category.name)}
                onChange={() => onCategoryChange(category.name)}
                className="w-4 h-4 border-gray-300 rounded text-amber-600 focus:ring-amber-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {category.name}
                <span className="text-gray-400 ml-1">({category.count})</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Occasion</h3>
        <div className="space-y-2">
          {occasions.map((occasion) => (
            <label key={occasion.name} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedOccasions.includes(occasion.name)}
                onChange={() => onOccasionChange(occasion.name)}
                className="w-4 h-4 border-gray-300 rounded text-amber-600 focus:ring-amber-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {occasion.name}
                <span className="text-gray-400 ml-1">({occasion.count})</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-900">Price</h3>
          <label className="flex items-center cursor-pointer">
            <span className="text-xs text-gray-600 mr-2">
              {isPriceFilterEnabled ? "Enabled" : "Disabled"}
            </span>
            <div className="relative">
              <input
                type="checkbox"
                checked={isPriceFilterEnabled}
                onChange={onTogglePriceFilter}
                className="sr-only"
              />
              <div
                className={`w-10 h-6 rounded-full transition-colors ${
                  isPriceFilterEnabled ? "bg-[#AF8B15]" : "bg-gray-300"
                }`}
              ></div>
              <div
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  isPriceFilterEnabled
                    ? "transform translate-x-5"
                    : "transform translate-x-1"
                }`}
              ></div>
            </div>
          </label>
        </div>
        <div className="space-y-3">
         <input
  type="range"
  min={0}
  max={maxPrice}
  value={Math.min(priceRange[1], maxPrice)}
  onChange={(e) => onPriceRangeChange(Number(e.target.value))}
  disabled={!isPriceFilterEnabled}
  className={`w-full h-2 rounded-lg appearance-none accent-amber-600 ${
    !isPriceFilterEnabled
      ? "bg-gray-200 cursor-not-allowed opacity-50"
      : "bg-[#AF8B15]"
  }`}
/>


          <div className="flex justify-between text-sm">
            <span
              className={`${!isPriceFilterEnabled ? "text-gray-400" : "text-gray-700"}`}
            >
              ₹{priceRange[0]}
            </span>
            <span
              className={`${!isPriceFilterEnabled ? "text-gray-400" : "text-gray-700"}`}
            >
              ₹{priceRange[1].toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Color */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Color</h3>
        <div className="space-y-2">
          {colors.map((color) => (
            <label key={color.name} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedColors.includes(color.color)}
                onChange={() => onColorChange(color.color)}
                className="w-4 h-4 border-gray-300 rounded text-amber-600 focus:ring-amber-500"
              />
              <div
                className="ml-2 w-6 h-6 rounded-full border border-gray-300"
                style={{ backgroundColor: color.color }}
              />
              <span className="ml-2 text-sm text-gray-700">
                {color.name}
                <span className="text-gray-400 ml-1">({color.count})</span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <div className="fixed inset-0 z-50 lg:hidden">
        <div
          className="fixed inset-0 bg-black bg-opacity-50"
          onClick={onCloseMobile}
        />
        <div className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white overflow-y-auto">
          <div className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">FILTERS</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={onClearAllFilters}
                  className="text-sm text-red-600 hover:text-red-700 font-medium"
                >
                  CLEAR ALL
                </button>
                <button
                  onClick={onCloseMobile}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <FilterContent />
          </div>
        </div>
      </div>
    );
  }

  return <FilterContent />;
}
