
"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Heart,
  Truck,
  Share2,
  Plus,
  Minus,
  ShoppingCart,
  ShoppingBag,
  Star,
} from "lucide-react";
import Image from "next/image";
import { getProductById } from "@/app/api/order.api";
import { getAddresses } from "@/app/api/address.api";
import { addToCartNewAPI } from "@/app/api/cart.api"; 
import { addToCartAPI } from "@/app/api/cart.api"; 
import axios from "axios";
import { API_BASE_URL } from "@/components/ApiUrl";

interface Product {
  id: string;
  _id?: string; 
  productId?: string; 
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

interface RelatedProduct {
  id: number;
  name: string;
  price: number;
  salePrice: number;
  discount: number;
  image: string;
  tag: string;
  stockQuantity?: number;
}

interface Review {
  id: number;
  name: string;
  rating: number;
  date: string;
  title: string;
  content: string;
}

interface Color {
  name: string;
  value: string;
  hex: string;
}

// Mock product data (fallback)
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Pashmina Silk Saree",
    price: 3499,
    originalPrice: 4499,
    discount: 1000,
    image: "/Images/sarees/saree-2.jpg",
    category: "Saree",
    occasion: "Wedding",
    color: "Red",
    description: "Beautiful handwoven silk saree with intricate embroidery work.",
    inStock: true,
    stockQuantity: 10
  },
  {
    id: "2",
    name: "Banarasi Silk Saree",
    price: 5499,
    originalPrice: 6999,
    discount: 1500,
    image: "/Images/sarees/saree-3.jpg",
    category: "Saree",
    occasion: "Festival",
    color: "Blue",
    description: "Traditional Banarasi silk saree with golden zari work.",
    inStock: true,
    stockQuantity: 5
  }
];

export default function ProductDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const productId = searchParams.get('productId');
  console.log(productId)
  const productDataParam = searchParams.get('productData');

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("black");
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [images, setImages] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Check if user is logged in
  useEffect(() => {
    const checkLoginStatus = () => {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);
    };

    checkLoginStatus();
    
    // Listen for storage changes (in case login happens in another tab)
    window.addEventListener('storage', checkLoginStatus);
    
    return () => {
      window.removeEventListener('storage', checkLoginStatus);
    };
  }, []);


  useEffect(()=>{
        axios.get(`${API_BASE_URL}/products/${productId}`,{withCredentials:true})
        .then(res=>{
          console.log(res.data)
        })
                  
  },[])

  // Load product data from API
  useEffect(() => {
    const loadProductData = async () => {
      if (!productId) {
        setLoadingProduct(false);
        setError("Product ID is required");
        return;
      }

      try {
        setLoadingProduct(true);
        setError(null);
        
        let productData: Product;
        
        // If product data is passed via URL, use it (for quick navigation)
        if (productDataParam) {
          try {
            productData = JSON.parse(decodeURIComponent(productDataParam));
            console.log("Using product data from URL parameters");
          } catch (parseError) {
            console.error("Error parsing product data:", parseError);
            // If parsing fails, fetch from API
            console.log("Fetching product data from API...");
            productData = await getProductById(productId);
          }
        } else {
          // Fetch from API
          console.log("Fetching product data from API...");
          productData = await getProductById(productId);
        }

        if (productData) {
          setProduct(productData);
          console.log("Product data loaded:", productData);
          
          // Process images
          const productImages = [];
          if (productData.image && productData.image.trim() !== '') {
            productImages.push(productData.image);
          }
          
          const fallbackImages = [
            "/Images/sarees/saree-2.jpg",
            "/Images/sarees/saree-3.jpg",
            "/Images/sarees/saree-4.webp",
            "/Images/sarees/saree-5.jpg",
            "/Images/sarees/saree-6.jpg"
          ];
          
          setImages([...productImages, ...fallbackImages]);
        } else {
          setError("Product not found");
        }
      } catch (error: any) {
        console.error("Error loading product data:", error);
        setError(error.message || "Failed to load product");
        
        // Fallback to mock data for development
        const mockProduct = mockProducts.find(p => p.id === productId);
        if (mockProduct) {
          setProduct(mockProduct);
          setImages([
            "/Images/sarees/saree-2.jpg",
            "/Images/sarees/saree-3.jpg",
            "/Images/sarees/saree-4.webp",
            "/Images/sarees/saree-5.jpg",
            "/Images/sarees/saree-6.jpg"
          ]);
          setError(null);
          console.log("Using mock product data as fallback");
        } else {
          setImages([
            "/Images/sarees/saree-2.jpg",
            "/Images/sarees/saree-3.jpg",
            "/Images/sarees/saree-4.webp",
            "/Images/sarees/saree-5.jpg",
            "/Images/sarees/saree-6.jpg"
          ]);
        }
      } finally {
        setLoadingProduct(false);
      }
    };

    loadProductData();
  }, [productId, productDataParam]);

  const handleAddToCart = async () => {
  if (!product) return;
  
  setLoading(true);
  
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to add items to cart");
      router.push("/auth/login");
      return;
    }

    // ✅ ADD THESE DEBUG LOGS TO CHECK PRODUCT DATA
    console.log("🔍 Debug - Add to Cart clicked:");
    console.log("🔍 Debug - Full product object:", product);
    console.log("🔍 Debug - Product ID:", product.id);
    console.log("🔍 Debug - Product ID type:", typeof product.id);
    console.log("🔍 Debug - Quantity:", quantity);
    console.log("🔍 Debug - All product keys:", Object.keys(product));

    // ✅ Check if product.id exists, if not try different properties
    const productIdToUse = product.id || product._id || product.productId;
    console.log("🔍 Debug - Product ID to use:", productIdToUse);

    if (!productIdToUse) {
      throw new Error("Product ID is missing from product data");
    }

    // Optional: re-fetch latest product for stock validation
    let latestProduct = product;
    if (productId && !productDataParam) {
      try {
        latestProduct = await getProductById(productId);
        setProduct(latestProduct);
      } catch {
        console.warn("Using cached product data for stock validation");
      }
    }

    if (latestProduct.inStock === false) {
      alert("This product is currently out of stock");
      return;
    }

    if (latestProduct.stockQuantity && quantity > latestProduct.stockQuantity) {
      alert(`Only ${latestProduct.stockQuantity} items available in stock`);
      return;
    }

    // ✅ ADD TO CART API CALL
    console.log("🛒 Adding product to cart...");
    const addToCartResult = await addToCartNewAPI(productIdToUse, quantity);
    
    if (!addToCartResult.success) {
      if (addToCartResult.status === 401) {
        alert("Your session has expired. Please login again.");
        localStorage.removeItem("token");
        router.push("/auth/login");
        return;
      }
      
      throw new Error(addToCartResult.error || "Failed to add product to cart");
    }

    console.log("✅ Product successfully added to cart");
    alert("Product added to cart successfully!");
    
    // You might want to update cart count in your app state here
    // For example, if you have a cart context:
    // updateCartCount();
    
  } catch (error: any) {
    console.error("Add to Cart Error:", error.message);
    alert(error.message || "Something went wrong while adding to cart");
  } finally {
    setLoading(false);
  }
};

  const colors: Color[] = [
    { name: "Black", value: "black", hex: "#000000" },
    { name: "Grey", value: "grey", hex: "#9CA3AF" },
  ];

  const sizes: string[] = ["XS", "S", "M", "L", "XL"];

  const relatedProducts: RelatedProduct[] = [
    {
      id: 1,
      name: "Pashmina Olive Embroidered Dress",
      price: 3499,
      salePrice: 2799,
      discount: 20,
      image: "/Images/sarees/pareenita-style-1.png",
      tag: "Best Seller",
    },
    {
      id: 2,
      name: "Pashmina Midnight Blue Printed Lehenga",
      price: 4499,
      salePrice: 3599,
      discount: 20,
      image: "/Images/sarees/pareenita-style-3.png",
      tag: "Best Seller",
    },
    {
      id: 3,
      name: "Pashmina Crimson Brocade Pattern Set",
      price: 3499,
      salePrice: 2799,
      discount: 20,
      image: "/Images/sarees/saree.png",
      tag: "44% OFF",
    },
    {
      id: 4,
      name: "Pashmina Golden Floral Embroidered",
      price: 3499,
      salePrice: 2799,
      discount: 20,
      image: "/Images/sarees/pareenita-style-2.png",
      tag: "30% OFF",
    },
  ];

  const reviews: Review[] = [
    {
      id: 1,
      name: "Shalu M",
      rating: 5,
      date: "May 16, 2021",
      title: "Can't go wrong good things",
      content: "I am really pleased with the overall shopping experience. What you see you buy! I liked prewash I found the fabric really, really delighted me. The product is quality, I am totally happy with it! Overall shopping experience is fabulous and awesome too! I have to be honest, Also must have Fabric all in. I actually...",
    },
    {
      id: 2,
      name: "Shalu M",
      rating: 4,
      date: "May 14, 2021",
      title: "Can't go wraxed good things",
      content: "I am really pleased with the overall shopping experience. What you see you buy! I liked prewash I found the fabric really, really delighted me. The product is quality, I am totally happy with it! Overall shopping experience is fabulous and awesome too! I have to be honest, Also must have Fabric all in. I actually...",
    },
    {
      id: 3,
      name: "Shalu M",
      rating: 4,
      date: "May 11, 2021",
      title: "Can't go wraxed good things",
      content: "I am really pleased with the overall shopping experience. What you see you buy! I liked prewash I found the fabric really, really delighted me. The product is quality, I am totally happy with it! Overall shopping experience is fabulous and awesome too! I have to be honest, Also must have Fabric all in. I actually...",
    },
  ];

  const handleLogin = (): void => {
    router.push("/auth/login");
  };



  const handleBuyNow = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login to place an order");
        router.push("/auth/login");
        return;
      }

      if (!product) {
        throw new Error("Product not found");
      }

      // ✅ ADD THESE DEBUG LOGS TO CHECK PRODUCT DATA
      console.log("🔍 Debug - Full product object:", product);
      console.log("🔍 Debug - Product ID:", product.id);
      console.log("🔍 Debug - Product ID type:", typeof product.id);
      console.log("🔍 Debug - Quantity:", quantity);
      console.log("🔍 Debug - All product keys:", Object.keys(product));

      // ✅ Check if product.id exists, if not try different properties
      const productIdToUse = product.id || product._id || product.productId;
      console.log("🔍 Debug - Product ID to use:", productIdToUse);

      if (!productIdToUse) {
        throw new Error("Product ID is missing from product data");
      }

      // Optional: re-fetch latest product
      let latestProduct = product;
      if (productId && !productDataParam) {
        try {
          latestProduct = await getProductById(productId);
          setProduct(latestProduct);
        } catch {
          console.warn("Using cached product data");
        }
      }

      if (latestProduct.inStock === false) {
        alert("This product is currently out of stock");
        return;
      }

      if (latestProduct.stockQuantity && quantity > latestProduct.stockQuantity) {
        alert(`Only ${latestProduct.stockQuantity} items available in stock`);
        return;
      }

      // ✅ ADD TO CART API CALL
      console.log("🛒 Adding product to cart before buy now...");
      const addToCartResult = await addToCartNewAPI(productIdToUse, quantity);
      
      if (!addToCartResult.success) {
        throw new Error(addToCartResult.error || "Failed to add product to cart");
      }

      console.log("✅ Product successfully added to cart");

      // Fetch user addresses
      let addresses = [];
      try {
        addresses = await getAddresses();
        console.log("User addresses:", addresses);
      } catch (err) {
        console.warn("Failed to fetch addresses, proceeding without addresses");
      }

      // Prepare order data
      const orderData = {
        productId: latestProduct.id,
        productName: latestProduct.name,
        price: latestProduct.price,
        originalPrice: latestProduct.originalPrice,
        discount: latestProduct.discount,
        quantity: quantity,
        color: selectedColor,
        size: selectedSize,
        totalAmount: latestProduct.price * quantity,
        image: latestProduct.image,
        category: latestProduct.category,
        occasion: latestProduct.occasion,
        description: latestProduct.description,
        addresses, // Include fetched addresses
        items: [{
          product: latestProduct.id,
          quantity: quantity,
          price: latestProduct.price
        }],
        // ✅ Add cart reference
        cartItemId: addToCartResult.data?._id || addToCartResult.data?.cartItemId,
        fromCart: true
      };

      // Redirect to address page with order data
      router.push(`/saree-adress?orderData=${encodeURIComponent(JSON.stringify(orderData))}`);

    } catch (error: any) {
      console.error("Buy Now Error:", error.message);
      alert(error.message || "Something went wrong while processing your order");
    } finally {
      setLoading(false);
    }
  };

  const handleRelatedProductAddToCart = (product: RelatedProduct): void => {
    console.log("Adding related product to cart:", product);
    alert("Related product added to cart!");
  };

  const handleIncrement = (): void => {
    if (product?.stockQuantity && quantity >= product.stockQuantity) {
      alert(`Only ${product.stockQuantity} items available in stock`);
      return;
    }
    setQuantity(quantity + 1);
  };

  const handleDecrement = (): void => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  if (loadingProduct) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B1A1A] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Product</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={() => router.push('/saree')}
              className="bg-[#8B1A1A] text-white px-6 py-2 rounded hover:bg-[#721616] transition-colors"
            >
              Back to Products
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you are looking for does not exist.</p>
          <button 
            onClick={() => router.push('/saree')}
            className="bg-[#8B1A1A] text-white px-6 py-2 rounded hover:bg-[#721616] transition-colors"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] ">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-3 lg:py-4">
        {/* Error Banner */}
        {error && (
          <div className="mb-4 p-3 bg-yellow-100 border border-yellow-400 rounded text-yellow-700 text-sm">
            <strong>Note:</strong> {error} - Showing available product information.
          </div>
        )}

        {/* Out of Stock Banner */}
        {product.inStock === false && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 rounded text-red-700 text-sm">
            <strong>Out of Stock:</strong> This product is currently unavailable.
          </div>
        )}

        {/* Low Stock Warning */}
        {product.stockQuantity && product.stockQuantity < 10 && product.inStock !== false && (
          <div className="mb-4 p-3 bg-orange-100 border border-orange-400 rounded text-orange-700 text-sm">
            <strong>Low Stock:</strong> Only {product.stockQuantity} items left!
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-6 mb-6 lg:mb-8">
          {/* Left - Images with sticky positioning */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="sticky top-4 w-full max-w-[400px]">
              {/* Main Image */}
              <div className="relative bg-white rounded-lg overflow-hidden w-full aspect-[5/6] mb-2">
                <div className="absolute top-2 right-2 z-10">
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                    disabled={!product}
                  >
                    <Heart
                      size={16}
                      className={
                        isWishlisted
                          ? "fill-red-500 text-red-500"
                          : "text-gray-600"
                      }
                    />
                  </button>
                </div>
                {images.length > 0 ? (
                  <Image
                    src={images[selectedImage]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500">No Image Available</span>
                  </div>
                )}
              </div>

              {/* Thumbnail Images */}
              {images.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 w-full">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative bg-white rounded overflow-hidden border-2 transition-all aspect-[3/4] ${
                        selectedImage === index
                          ? "border-gray-800 scale-105"
                          : "border-transparent hover:border-gray-300"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} - View ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 33vw, (max-width: 768px) 16vw, 8vw"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right - Product Details */}
          <div className="space-y-3 sm:space-y-4">
            <div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-1">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
                  ₹{product.price?.toLocaleString() || '0'}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-gray-500 line-through">
                    ₹{product.originalPrice?.toLocaleString()}
                  </span>
                )}
              </div>
              {product.discount > 0 && (
                <span className="text-xs font-semibold text-[#594600] bg-[#FFE17E] px-2 py-1">
                  Save ₹{product.discount}
                </span>
              )}
              <div className="flex items-center gap-2 flex-wrap mt-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-orange-400 fill-orange-400"
                    />
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-gray-600">
                  See all 415 reviews
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              {product.category && (
                <div>
                  <span className="font-medium">Category:</span> {product.category}
                </div>
              )}
              {product.occasion && (
                <div>
                  <span className="font-medium">Occasion:</span> {product.occasion}
                </div>
              )}
              {product.color && (
                <div>
                  <span className="font-medium">Color:</span> {product.color}
                </div>
              )}
              {product.stockQuantity && (
                <div>
                  <span className="font-medium">Stock:</span> {product.stockQuantity} items
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm sm:text-base font-medium text-gray-900">
                  Color
                </label>
              </div>
              <div className="flex gap-2">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 transition-all ${
                      selectedColor === color.value
                        ? "border-gray-800 scale-110 shadow-md"
                        : "border-gray-300 hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm sm:text-base font-medium text-gray-900">
                  Size
                </label>
                <button className="text-xs sm:text-sm text-gray-600 underline hover:text-gray-800">
                  Size sizing chart
                </button>
              </div>
              <div className="flex flex-wrap gap-1">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium rounded transition-all min-w-[40px] ${
                      selectedSize === size
                        ? "bg-[#8B1A1A] text-white shadow-md"
                        : "bg-white text-gray-700 border border-gray-300 hover:border-gray-400 hover:shadow-sm"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2 p-2 bg-white rounded shadow-sm">
              <Truck size={16} className="mt-0.5 flex-shrink-0 text-gray-500" />
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                <span className="font-medium">Standard Shipping:</span> Free
                standard shipping on orders ₹500 or more.
              </p>
            </div>

            {/* Show login coupon section only if user is not logged in */}
            {!isLoggedIn && (
              <div className="w-full bg-white border border-gray-300 rounded py-2 text-center shadow-sm hover:shadow transition-shadow">
                <button
                  onClick={handleLogin}
                  className="text-xs sm:text-sm text-gray-700 font-medium hover:text-gray-900 cursor-pointer transition-colors"
                >
                  Login to get Coupon free
                </button>
              </div>
            )}

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-sm sm:text-base font-medium text-gray-900">
                  Quantity:
                </span>
                <div className="flex items-center border border-gray-300 rounded bg-white shadow-sm">
                  <button
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                    className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-gray-50 rounded-l transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Minus size={14} className="text-gray-600" />
                  </button>
                  <span className="w-8 text-center text-gray-900 font-medium text-sm sm:text-base">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    disabled={product.stockQuantity ? quantity >= product.stockQuantity : false}
                    className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-gray-50 rounded-r transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus size={14} className="text-gray-600" />
                  </button>
                </div>
                {product.stockQuantity && (
                  <span className="text-xs text-gray-500">
                    {product.stockQuantity} available
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={handleAddToCart}
                  disabled={product.inStock === false}
                  className="flex-1 bg-white border border-gray-300 rounded text-sm sm:text-base font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center gap-1 py-2 cursor-pointer shadow-sm hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add to cart <Share2 size={14} />
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={loading || product.inStock === false}
                  className="flex-1 bg-[#8B1A1A] text-white py-2 rounded font-medium hover:bg-[#721616] transition-all duration-200 flex items-center justify-center gap-1 text-sm sm:text-base cursor-pointer shadow hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Processing..." : <>Buy Now <ShoppingCart size={14} /></>}
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-300">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">
                Description
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-2">
                {product.description || "This beautiful saree features exquisite craftsmanship and premium quality fabric that ensures comfort and elegance."}
              </p>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Perfect for {product.occasion || "various occasions"}, this {product.color || "beautiful"} {product.category || "saree"} will make you stand out with its stunning design and perfect fit.
              </p>
            </div>

            <div className="pt-3 border-t border-gray-300">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">
                Fabric & Care
              </h3>
              <ul className="space-y-1 text-xs sm:text-sm text-gray-600">
                <li className="flex items-start gap-1"><span className="text-[#8B1A1A] mt-0.5">•</span><span>Premium quality fabric for comfort and durability</span></li>
                <li className="flex items-start gap-1"><span className="text-[#8B1A1A] mt-0.5">•</span><span>Exquisite embroidery and design work</span></li>
                <li className="flex items-start gap-1"><span className="text-[#8B1A1A] mt-0.5">•</span><span>Pre-washed and pre-shrunk for perfect fit</span></li>
                <li className="flex items-start gap-1"><span className="text-[#8B1A1A] mt-0.5">•</span><span>Machine wash cold with similar colors</span></li>
              </ul>
            </div>

            <div className="pt-3 border-t border-gray-300">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-3">
                Recent Reviews
              </h3>
              <div className="space-y-3">
                {reviews.map((review) => (
                  <div key={review.id} className="pb-3 border-b border-gray-200 last:border-b-0 last:pb-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-1">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">{review.name}</h4>
                        <div className="flex items-center gap-0.5 mt-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} className={i < review.rating ? "text-orange-400 fill-orange-400" : "text-gray-300"} />
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap">{review.date}</span>
                    </div>
                    <h5 className="text-sm font-medium text-gray-900 mb-1">{review.title}</h5>
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">{review.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 lg:mt-8">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-4 lg:mb-6 text-center">
            PEOPLE ALSO LIKE
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {relatedProducts.map((product) => (
              <div key={product.id} className="group cursor-pointer bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
                <div className="relative bg-gray-100 rounded-t-lg overflow-hidden aspect-[3/4]">
                  <div className="absolute top-2 left-2 z-10">
                    <button className="w-6 h-6 rounded-full bg-white shadow flex items-center justify-center hover:bg-gray-50 transition-colors">
                      <Heart size={12} className="text-gray-600 hover:text-red-500" />
                    </button>
                  </div>
                  {product.tag && (
                    <div className="absolute top-2 right-2 z-10">
                      <span className="px-1.5 py-0.5 bg-[#8B1A1A] text-white text-xs font-medium rounded">
                        {product.tag}
                      </span>
                    </div>
                  )}
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 25vw, 20vw"
                  />
                </div>
                <div className="p-2">
                  <h3 className="text-xs sm:text-sm font-medium text-gray-900 mb-1 line-clamp-2 leading-tight">
                    {product.name}
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-sm font-bold text-gray-900">₹{product.salePrice}</span>
                      <span className="text-xs text-gray-400 line-through">₹{product.price}</span>
                      <span className="text-xs text-orange-600 font-medium">Save {product.discount}%</span>
                    </div>
                   <button
  onClick={handleAddToCart}
  disabled={loading || product.stockQuantity === 0}

  className="flex-1 bg-white border border-gray-300 rounded text-sm sm:text-base font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center gap-1 py-2 cursor-pointer shadow-sm hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
>
  {loading ? "Adding..." : <>Add to cart <Share2 size={14} /></>}
</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}