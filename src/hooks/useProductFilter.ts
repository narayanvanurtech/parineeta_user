import { useEffect, useMemo, useState } from 'react'

export function useProductFilter(products: any[]) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])

  const [isPriceFilterEnabled, setIsPriceFilterEnabled] = useState(false)

  // 🔹 Price always starts from 0 → max
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0])
  const [maxPrice, setMaxPrice] = useState(0)

  const [sortBy, setSortBy] = useState<string>('')

  /* ================= GLOBAL MAX PRICE ================= */

  const getGlobalMaxPrice = (products: any[]) => {
    let max = 0

    products.forEach((p) => {
      if (p.maxPrice > max) {
        max = p.maxPrice
      }
    })

    return max
  }

  /* ================= INIT PRICE RANGE ================= */

  useEffect(() => {
    if (!products.length) return

    const globalMax = getGlobalMaxPrice(products)

    setMaxPrice(globalMax)
    setPriceRange([0, globalMax])
  }, [products])

  /* ================= FILTER LOGIC ================= */

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // ✅ CATEGORY FILTER
      if (
        selectedCategories.length &&
        !selectedCategories.includes('All') &&
        !selectedCategories.includes(product.category)
      ) {
        return false
      }

      // ✅ COLOR FILTER
      if (
        selectedColors.length &&
        !selectedColors.includes(product.color?.toLowerCase())
      ) {
        return false
      }

      // ✅ PRICE FILTER (SIZE-AWARE)
      if (
        isPriceFilterEnabled &&
        product.minPrice > priceRange[1]
      ) {
        return false
      }

      return true
    })
  }, [
    products,
    selectedCategories,
    selectedColors,
    isPriceFilterEnabled,
    priceRange
  ])

  /* ================= SORT ================= */

  const sortedProducts = useMemo(() => {
    if (!sortBy) return filteredProducts

    if (sortBy === 'price-low') {
      return [...filteredProducts].sort(
        (a, b) => a.minPrice - b.minPrice
      )
    }

    if (sortBy === 'price-high') {
      return [...filteredProducts].sort(
        (a, b) => b.maxPrice - a.maxPrice
      )
    }

    return filteredProducts
  }, [filteredProducts, sortBy])

  /* ================= HANDLERS ================= */

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) => {
      if (category === 'All') return ['All']

      return prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev.filter(c => c !== 'All'), category]
    })
  }

  const handleColorChange = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color)
        ? prev.filter(c => c !== color)
        : [...prev, color]
    )
  }

  // 🔹 Slider controls only upper limit
  const handlePriceRangeChange = (value: number) => {
    setPriceRange([0, value])
  }

  const togglePriceFilter = () => {
    setIsPriceFilterEnabled(prev => !prev)
  }

  const clearAllFilters = () => {
    setSelectedCategories([])
    setSelectedOccasions([])
    setSelectedColors([])
    setIsPriceFilterEnabled(false)
    setPriceRange([0, maxPrice]) // ✅ correct reset
  }

  return {
    selectedCategories,
    selectedOccasions,
    selectedColors,

    priceRange,
    maxPrice,
    isPriceFilterEnabled,

    filteredProducts,
    sortedProducts,

    sortBy,
    setSortBy,

    handleCategoryChange,
    handleOccasionChange: () => {},
    handleColorChange,
    handlePriceRangeChange,
    togglePriceFilter,
    clearAllFilters,

    setIsMobileFiltersOpen: () => {}
  }
}
