"use client";

import { Menu } from "lucide-react";
import ProductFilterSidebar from "@/components/ProductFilterSidebar";
import ProductGrid from "@/components/ProductGrid";
import { useProductFilter } from "@/hooks/useProductFilter";
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "@/components/ApiUrl";

export default function SareePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [colors, setColors] = useState<any[]>([]);

  /* ================= MAP BACKEND → UI ================= */

  /* ================= MAP BACKEND → UI ================= */

  const mapBackendProductsToUI = (backendProducts: any[]) => {
    return backendProducts.flatMap((product) => {
      if (!product.variants?.length) return [];

      return product.variants
        .map((variant: any) => {
          if (!variant.sizes?.length) return null;

          const prices = variant.sizes.map((s: any) => s.finalPrice);

          const minPrice = Math.min(...prices);
          const maxPrice = Math.max(...prices);

          const defaultSize = variant.sizes[0];

          return {
            id: `${product._id}-${variant._id}`,

            productId: product._id,
            variantId: variant._id,

            name: product.name,
            description: product.description,
            category: product.category,
            subcategory: product.subcategory,

            /* card display price (does NOT affect filtering) */
            price: defaultSize.finalPrice,
            originalPrice: defaultSize.price,
            discount: defaultSize.discount,

            /* 🔥 IMPORTANT FOR FILTER */
            minPrice,
            maxPrice,

            stock: variant.sizes.reduce(
              (total: number, s: any) => total + s.stock,
              0,
            ),

            image: variant.images?.[0] || "",
            images: variant.images || [],

            color: variant.color,

            sizes: variant.sizes.map((s: any) => ({
              id: s._id,
              size: s.size,
              stock: s.stock,
              price: s.price,
              discount: s.discount,
              finalPrice: s.finalPrice,
            })),

            colors: product.colors,
          };
        })
        .filter(Boolean);
    });
  };

  /* ================= FETCH PRODUCTS ================= */

  /* ================= FETCH PRODUCTS ================= */

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/products`);

        const backendProducts = res.data.products || [];

        // ✅ FILTER BY coreCategory = Sarees
        const sareeProducts = backendProducts.filter(
          (p: any) =>
            p.coreCategory && p.coreCategory.toLowerCase() === "sarees",
        );

        // ✅ MAP ONLY SAREE PRODUCTS
        const uiProducts = mapBackendProductsToUI(sareeProducts);

        setProducts(uiProducts);
      } catch (err) {
        console.error("Product fetch error:", err);
      }
    };

    fetchProducts();
  }, []);

  /* ================= FETCH CATEGORIES ================= */

  useEffect(() => {
    if (!products.length) return;

    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/categories`);
        const backendCategories = res.data.categories || [];

     
        const sareeCategories = backendCategories.filter(
          (cat: any) =>
            cat.coreCategory && cat.coreCategory.toLowerCase() === "sarees",
        );

      
        const categoryCountMap: Record<string, number> = {};

        products.forEach((p) => {
          if (!p.category) return;
          categoryCountMap[p.category] =
            (categoryCountMap[p.category] || 0) + 1;
        });

    
        const mappedCategories = sareeCategories.map((cat: any) => ({
          name: cat.name,
          count: categoryCountMap[cat.name] || 0,
        }));

     
        const updatedWithAll = [
          { name: "All", count: products.length },
          ...mappedCategories,
        ];

        setCategories(updatedWithAll);
      } catch (err) {
        console.error("Category fetch error:", err);
      }
    };

    fetchCategories();
  }, [products]);



  useEffect(() => {
    if (!products.length) return;

    const colorMap: Record<string, number> = {};

    products.forEach((p) => {
      if (!p.color) return;
      const key = p.color.toLowerCase();
      colorMap[key] = (colorMap[key] || 0) + 1;
    });

    const result = Object.entries(colorMap).map(([name, count]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      count,
      color: name,
    }));

    setColors(result);
  }, [products]);


  const filterState = useProductFilter(products);

  return (
    <div className="min-h-screen bg-white">
     
      <div className="lg:hidden flex justify-between items-center px-4 py-4 border-b">
        <h1 className="text-xl font-bold">Products</h1>
        <button
          onClick={() => filterState.setIsMobileFiltersOpen(true)}
          className="flex items-center gap-2 border px-4 py-2 rounded"
        >
          <Menu size={16} />
          Filters
        </button>
      </div>

      <div className="flex gap-6">
     
        <aside className="hidden lg:block w-64">
          <ProductFilterSidebar
            categories={categories}
            occasions={[]}
            colors={colors}
            selectedCategories={filterState.selectedCategories}
            selectedOccasions={filterState.selectedOccasions}
            selectedColors={filterState.selectedColors}
            priceRange={filterState.priceRange}
            maxPrice={filterState.maxPrice} // ✅ ADD THIS
            isPriceFilterEnabled={filterState.isPriceFilterEnabled}
            onCategoryChange={filterState.handleCategoryChange}
            onOccasionChange={filterState.handleOccasionChange}
            onColorChange={filterState.handleColorChange}
            onPriceRangeChange={filterState.handlePriceRangeChange}
            onTogglePriceFilter={filterState.togglePriceFilter}
            onClearAllFilters={filterState.clearAllFilters}
          />
        </aside>

        <main className="flex-1">
          <ProductGrid
            products={products}
            filteredProducts={filterState.filteredProducts}
            sortedProducts={filterState.sortedProducts}
            sortBy={filterState.sortBy}
            onSortChange={filterState.setSortBy}
            pageTitle="Products"
            breadcrumbItems={["Home", "Products"]}
          />
        </main>
      </div>

   
      {filterState.isMobileFiltersOpen && (
        <ProductFilterSidebar
          isMobile
          onCloseMobile={() => filterState.setIsMobileFiltersOpen(false)}
          categories={categories}
          occasions={[]}
          colors={colors}
          selectedCategories={filterState.selectedCategories}
          selectedOccasions={filterState.selectedOccasions}
          selectedColors={filterState.selectedColors}
          priceRange={filterState.priceRange}
          maxPrice={filterState.maxPrice} // ✅ ADD THIS
          isPriceFilterEnabled={filterState.isPriceFilterEnabled}
          onCategoryChange={filterState.handleCategoryChange}
          onOccasionChange={filterState.handleOccasionChange}
          onColorChange={filterState.handleColorChange}
          onPriceRangeChange={filterState.handlePriceRangeChange}
          onTogglePriceFilter={filterState.togglePriceFilter}
          onClearAllFilters={filterState.clearAllFilters}
        />
      )}
    </div>
  );
}
