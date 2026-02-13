"use client";

import Image from "next/image";
import { useEffect, useState, useMemo } from "react";
import { Heart } from "lucide-react";
import { FiShoppingBag } from "react-icons/fi";
import CartOverlay from "@/components/CartOverlay";
import axios from "axios";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/components/ApiUrl";
import { toast } from "sonner";

export default function ProductDetailClient({
  product,
  variant: initialVariant,
}: {
  product: any;
  variant: any;
}) {
  const [variant, setVariant] = useState(initialVariant);
  const [mainImage, setMainImage] = useState(initialVariant.images?.[0]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState(
    initialVariant.sizes?.[0] || null,
  );
  const router = useRouter();

  /* ================= MAP BACKEND PRODUCTS ================= */

  const mapBackendProductsToUI = (backendProducts: any[]) => {
    return backendProducts.flatMap((product) => {
      if (!product.variants?.length) return [];

      return product.variants
        .map((variant: any) => {
          if (!variant.sizes?.length) return null;

          const prices = variant.sizes.map((s: any) => s.finalPrice);
          const defaultSize = variant.sizes[0];

          return {
            id: `${product._id}-${variant._id}`,
            productId: product._id,
            variantId: variant._id,

            name: product.name,
            description: product.description,
            category: product.category,

            price: defaultSize.finalPrice,
            originalPrice: defaultSize.price,
            discount: defaultSize.discount,

            image: variant.images?.[0] || "",
          };
        })
        .filter(Boolean);
    });
  };

  /* ================= FETCH PRODUCTS ================= */

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await axios.get(`${API_BASE_URL}/products`);
      const uiProducts = mapBackendProductsToUI(res.data.products);
      setProducts(uiProducts);
    };

    fetchProducts();
  }, []);

  /* ================= SAME CATEGORY PRODUCTS ================= */

  const sameCategoryProducts = useMemo(() => {
    return products.filter(
      (p) =>
        p.category === product.category &&
        !(p.productId === product._id && p.variantId === variant._id),
    );
  }, [products, product.category, product._id, variant._id]);

  /* ================= HANDLERS ================= */

  const handleColorChange = (color: string) => {
    const selectedVariant = product.variants.find(
      (v: any) => v.color === color,
    );
    if (!selectedVariant) return;

    setVariant(selectedVariant);
    setMainImage(selectedVariant.images?.[0]);
    setSelectedSize(selectedVariant.sizes?.[0] || null);
    setQty(1);
  };

  const handleSizeChange = (sizeId: string) => {
    const sizeObj = variant.sizes.find((s: any) => s._id === sizeId);
    if (sizeObj) {
      setSelectedSize(sizeObj);
      setQty(1);
    }
  };

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/auth/login");
      return;
    }

    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }

    try {
      await axios.post(
        `${API_BASE_URL}/cart/add`,
        {
          productId: product._id,
          variantId: variant._id,
          sizeId: selectedSize._id,
          quantity: qty,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      toast.success("Added to cart");
      setTimeout(() => setIsCartOpen(true), 400);
    } catch {
      toast.error("Failed to add to cart");
    }
  };

  const goToProduct = (productId: string, variantId: string) => {
    router.push(`/product/${productId}/${variantId}`);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10 ">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
        <div>
          {/* MAIN IMAGE */}
          <div className="relative w-full aspect-[3/4] bg-white rounded overflow-hidden">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          {/* THUMBNAILS */}
          <div className="flex gap-3 mt-4">
            {variant.images.map((img: string, index: number) => (
              <button
                key={index}
                onClick={() => setMainImage(img)}
                className={`relative w-20 h-28 bg-white border rounded overflow-hidden ${
                  img === mainImage ? "border-black" : "border-gray-300"
                }`}
              >
                <Image src={img} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* ================= RIGHT : PRODUCT INFO ================= */}
        <div className="space-y-5">
          {/* TITLE + WISHLIST */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-semibold text-gray-900">
                {product.name}{" "}
                <span className="text-xl text-red-500/60">
                  (<span>{selectedSize.discount}%</span>)
                </span>
              </h1>
              <p className="text-2xl text-red-700 font-semibold mt-1">
                ₹{selectedSize?.finalPrice || variant.price}.00{" "}
                <span className="text-sm text-gray-400 line-through">
                  {selectedSize.discount !== 0 && selectedSize.price}
                </span>
              </p>
            </div>
            <button className="border p-2 rounded">
              <Heart size={18} />
            </button>
          </div>

          {/* COLORS */}
          <div>
            <p className="font-medium mb-2">Color</p>
            <div className="flex gap-3">
              {product.variants.map((v: any) => (
                <button
                  key={v.color}
                  onClick={() => handleColorChange(v.color)}
                  className={`w-8 h-8 rounded border ${
                    v.color === variant.color
                      ? "ring-2 ring-black"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: v.color }}
                />
              ))}
            </div>
          </div>

          {/* SIZES */}
          <div>
            <p className="font-medium mb-2">Size</p>
            <div className="flex gap-2 flex-wrap">
              {variant.sizes.map((size: any) => (
                <button
                  key={size._id}
                  onClick={() => handleSizeChange(size._id)}
                  className={`px-4 py-2 border rounded text-sm hover:border-black ${
                    selectedSize?._id === size._id
                      ? "border-black font-semibold"
                      : "border-gray-300"
                  }`}
                >
                  {size.size} - ₹{size.finalPrice}
                </button>
              ))}
            </div>
          </div>

          {/* SHIPPING INFO */}
          <div className="text-sm text-gray-600 space-y-1">
            <p>✔ Standard Shipping</p>
            <p>
              Estimated shipping date: <b>14th October</b>
            </p>
          </div>

          {/* QUANTITY */}
          <div className="flex items-center gap-4">
            <div className="flex border rounded">
              <button
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                className="px-3 py-1"
              >
                −
              </button>
              <span className="px-4 py-1 border-x">{qty}</span>
              <button
                onClick={() =>
                  setQty((prev) =>
                    selectedSize
                      ? Math.min(prev + 1, selectedSize.stock)
                      : prev + 1,
                  )
                }
                className="px-3 py-1"
              >
                +
              </button>
            </div>
            <span className="text-sm text-green-600">
              In stock ({selectedSize?.stock || variant.stock})
            </span>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={handleAddToCart}
              className="flex  hover:text-white cursor-pointer hover:bg-[#8b0000] flex-1 items-center justify-center gap-2 border py-3 rounded font-medium"
            >
              <FiShoppingBag className="text-lg" />
              <span>Add to Cart</span>
            </button>

            <button className="flex-1 bg-[#8b0000] text-white py-3 rounded font-medium">
              Buy Now →
            </button>
          </div>

          {/* DESCRIPTION */}
          <div className="pt-6">
            <h3 className="font-medium mb-2">Description</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>
      </div>

      {/* Cart Overlay */}
      {isCartOpen && <CartOverlay onClose={() => setIsCartOpen(false)} />}
      {sameCategoryProducts.length > 0 && (
        <div className="mt-20">
          <h2 className="text-xl text-center text-[#CB0342] font-semibold mb-6">
            PEOPLE ALSO LIKE
          </h2>

          <div
            className="grid 
                        grid-cols-2 
                        sm:grid-cols-2 
                        md:grid-cols-2 
                        lg:grid-cols-3 
                        xl:grid-cols-3 
                        gap-4 sm:gap-6"
          >
            {sameCategoryProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-md  overflow-hidden  cursor-pointer"
                onClick={() =>
                  goToProduct(product.productId, product.variantId)
                }
              >
                {/* IMAGE */}
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-2 sm:p-3 space-y-2">
                  <h3 className="text-xs sm:text-sm font-semibold text-[#AF8B15] line-clamp-2">
                    {product.name}
                  </h3>

                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-bold text-sm">
                        ₹{product.price}
                      </span>
                      {product.discount > 0 && (
                        <div className="text-xs text-gray-400 line-through">
                          ₹{product.originalPrice}
                        </div>
                      )}
                    </div>

                    <button className="bg-[#AF8B15] text-white px-3 py-2 flex items-center  rounded text-xs">
                      <FiShoppingBag className="mr-2" /> <h1>Add to cart</h1>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
