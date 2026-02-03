'use client'
import { Menu } from 'lucide-react'
import ProductFilterSidebar from '@/components/ProductFilterSidebar'
import ProductGrid from '@/components/ProductGrid'
import { useProductFilter } from '@/hooks/useProductFilter'
import { useRouter } from 'next/navigation'

const sareeProducts = [
  // Consistent ID field - all using 'id'
  {
    id: "6912ecccbb27f902785bc2d6",
    name: 'Pareenita Olive Serenity Kurta Set',
    price: 899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree.png',
    category: 'Sarees',
    occasion: 'Wedding',
    color: 'Red'
  },
  {
    id: "66912ecccbb27f902785bc2d6",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree-2.jpg',
    category: 'Sarees',
    occasion: 'Party',
    color: 'Yellow'
  },
  {
    id: "691c3660745ee6918aecd533",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree-3.jpg',
    category: 'Sarees',
    occasion: 'Festival',
    color: 'Maroon'
  },
  {
    id: "691c3648745ee6918aecd52f",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree-4.webp',
    category: 'Lehengas',
    occasion: 'Wedding',
    color: 'Green'
  },
  {
    id: "691c362e745ee6918aecd52b",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree-5.jpg',
    category: 'Sarees',
    occasion: 'Party',
    color: 'Blue'
  },
  {
    id: "6912ecccbb27f902785bc2d6",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree-6.jpg',
    category: 'Kurtha Set',
    occasion: 'Everyday',
    color: 'Green'
  },
  {
    id: "691c0452c73d14fffc8e85b7",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree-7.webp',
    category: 'Sarees',
    occasion: 'Festival',
    color: 'White'
  },
  {
    id: "691c0452c73d14fffc8e85b8",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree-8.webp',
    category: 'Jewellery',
    occasion: 'Wedding',
    color: 'Maroon'
  },
  {
    id: "691c0452c73d14fffc8e85b9",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree-9.jpg',
    category: 'Sarees',
    occasion: 'Party',
    color: 'Blue'
  },
  {
    id: "691c0452c73d14fffc8e85ba",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree-4.webp',
    category: 'Jewellery',
    occasion: 'Wedding',
    color: 'Maroon'
  },
  {
    id: "691c0452c73d14fffc8e85bb",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree-2.jpg',
    category: 'Jewellery',
    occasion: 'Wedding',
    color: 'Maroon'
  },
  {
    id: "691c0452c73d14fffc8e85bc",
    name: 'Pareenita Golden Hour Silk Saree',
    price: 3899,
    originalPrice: 4399,
    discount: 500,
    image: '/Images/sarees/saree.png',
    category: 'Jewellery',
    occasion: 'Wedding',
    color: 'Maroon'
  },
]

const categories = [
  { name: 'All', count: 302 },
  { name: 'Sarees', count: 1047 },
  { name: 'Kurtha Set', count: 302 },
  { name: 'Lehengas', count: 302 },
  { name: 'Jewellery', count: 302 },
  { name: 'Handbags', count: 302 }
]

const occasions = [
  { name: 'All', count: 302 },
  { name: 'Wedding', count: 1047 },
  { name: 'Party', count: 302 },
  { name: 'Everyday', count: 302 },
  { name: 'Festival', count: 302 }
]

const colors = [
  { name: 'White', count: 24, color: '#FFFFFF' },
  { name: 'Black', count: 32, color: '#000000' },
  { name: 'Maroon', count: 12, color: '#800000' },
  { name: 'Green', count: 19, color: '#22C55E' },
  { name: 'Red', count: 64, color: '#DC2626' },
  { name: 'Yellow', count: 18, color: '#EAB308' },
  { name: 'Blue', count: 37, color: '#3B82F6' }
] 

export default function SareePage() {
  const filterState = useProductFilter(sareeProducts)
  

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile Filter Header */}
      <div className="lg:hidden flex items-center justify-between mb-4 px-4 pt-4">
        <h1 className="text-xl font-bold text-gray-900">Sarees</h1>
        <button
          onClick={() => filterState.setIsMobileFiltersOpen(true)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          <Menu className="w-4 h-4" />
          Filters
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Mobile Filters */}
        {filterState.isMobileFiltersOpen && (
          <ProductFilterSidebar
            categories={categories}
            occasions={occasions}
            colors={colors}
            selectedCategories={filterState.selectedCategories}
            selectedOccasions={filterState.selectedOccasions}
            selectedColors={filterState.selectedColors}
            priceRange={filterState.priceRange}
            isPriceFilterEnabled={filterState.isPriceFilterEnabled}
            onCategoryChange={filterState.handleCategoryChange}
            onOccasionChange={filterState.handleOccasionChange}
            onColorChange={filterState.handleColorChange}
            onPriceRangeChange={filterState.handlePriceRangeChange}
            onTogglePriceFilter={filterState.togglePriceFilter}
            onClearAllFilters={filterState.clearAllFilters}
            isMobile={true}
            onCloseMobile={() => filterState.setIsMobileFiltersOpen(false)}
          />
        )}

        {/* Desktop Filters */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <ProductFilterSidebar
            categories={categories}
            occasions={occasions}
            colors={colors}
            selectedCategories={filterState.selectedCategories}
            selectedOccasions={filterState.selectedOccasions}
            selectedColors={filterState.selectedColors}
            priceRange={filterState.priceRange}
            isPriceFilterEnabled={filterState.isPriceFilterEnabled}
            onCategoryChange={filterState.handleCategoryChange}
            onOccasionChange={filterState.handleOccasionChange}
            onColorChange={filterState.handleColorChange}
            onPriceRangeChange={filterState.handlePriceRangeChange}
            onTogglePriceFilter={filterState.togglePriceFilter}
            onClearAllFilters={filterState.clearAllFilters}
          />
        </aside>

        {/* Products Grid */}
        <main className="flex-1">
          <ProductGrid
            products={sareeProducts}
            filteredProducts={filterState.filteredProducts}
            sortedProducts={filterState.sortedProducts}
            sortBy={filterState.sortBy}
            onSortChange={filterState.setSortBy}
            pageTitle="Sarees"
            breadcrumbItems={['Home','Sarees']}
          />
        </main>
      </div>
    </div>
  )
}