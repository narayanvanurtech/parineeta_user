"use client"
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { FiShoppingBag } from "react-icons/fi"
// Define TypeScript interfaces
interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  tagline: string;
  cta: string;
  quote: string;
  author: string;
}

interface Category {
  title: string;
  image: string;
}

interface PriceRange {
  price: string;
  imageUrl: string;
}

interface Product {
  category: string;
  name: string;
  originalPrice: string;
  salePrice: string;
  savings: string;
  image: string;
}

export default function JewelleryPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const router = useRouter()

  const slides: Slide[] = [
    {
      id: 1,
      image: "/Images/jewellery/banner-pareeniti.png",
      title: "Sparkle",
      subtitle: "Redefined",
      tagline: "From Whispers To Wonders",
      cta: "Shop Now",
      quote: "“Jewellery That Dances With Your Dreams, Far Beyond Ordinary Sparkle”",
      author: "– Pareenita Visionaries",
    },
    {
      id: 2,
      image: "/Images/jewellery/jewellery-banner-3.png",
      title: "Elegance",
      subtitle: "That Speaks",
      tagline: "Every Piece Tells a Story",
      cta: "Explore Now",
      quote: "“Grace in every curve, beauty in every shine”",
      author: "– Pareenita Visionaries",
    },
    {
      id: 3,
      image: "/Images/jewellery/jewellery-banner-4.jpg",
      title: "Timeless",
      subtitle: "Charm",
      tagline: "For Every Beautiful Moment",
      cta: "Discover More",
      quote: "“Crafted with passion, designed to shine forever”",
      author: "– Pareenita Visionaries",
    },
  ]

  const categories: Category[] = [
    { title: 'Necklaces & Pendants', image: '/Images/jewellery/Category-(0).png' },
    { title: 'Earrings', image: '/Images/jewellery/Category-(1).png' },
    { title: 'Bracelets', image: '/Images/jewellery/Category-(2).png' },
    { title: 'Rings', image: '/Images/jewellery/Category-(3).png' },
    { title: 'Engagement Rings', image: '/Images/jewellery/Category-(4).png' },
    { title: 'Bangles', image: '/Images/jewellery/Category-(5).png' }
  ]

  const priceRanges: PriceRange[] = [
    { price: '₹999', imageUrl: '/update-banner.png' },
    { price: '₹1999', imageUrl: '/update-banner.png' },
    { price: '₹2999', imageUrl: '/update-banner.png' },
    { price: '₹3999', imageUrl: '/update-banner.png' }
  ]

  const products: Product[] = [
    {
      category: 'Rings',
      name: 'Randana Crescent Ring',
      originalPrice: '50,000',
      salePrice: '43,500',
      savings: '6,700',
      image: '/Images/jewellery/gold-1.png'
    },
    {
      category: 'Rings',
      name: 'Karishma Diamond Pavé Ring',
      originalPrice: '9,849',
      salePrice: '8,899',
      savings: '950',
      image: '/Images/jewellery/gold-2.png'
    },
    {
      category: 'Earrings',
      name: 'Luna Charm Hoop Earrings',
      originalPrice: '4,399',
      salePrice: '3,899',
      savings: '500',
      image: '/Images/jewellery/gold-3.png'
    },
    {
      category: 'Rings',
      name: 'Aria Minimalist Pendant Necklace',
      originalPrice: '5,699',
      salePrice: '4,899',
      savings: '700',
      image: '/Images/jewellery/gold-4.png'
    },
    {
      category: 'Rings',
      name: 'Hilton 3 Wire Bracelet',
      originalPrice: '5,699',
      salePrice: '3,899',
      savings: '2700',
      image: '/Images/jewellery/gold-5.png'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [slides.length])

  const handleCategoryClick = (title: string): void => {
    router.push('/jewellery/Ringsection')
  }

  // Function to handle Add to Cart button click
  const handleAddToCart = (product: Product): void => {
    const cartItem = {
      name: product.name,
      price: product.salePrice,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      savings: product.savings,
      quantity: 1
    };
    
    // Get existing cart items
    const existingCart = localStorage.getItem('cartItems');
    let cartItems = [];
    
    if (existingCart) {
      cartItems = JSON.parse(existingCart);
      
      // Check if product already exists in cart
      const existingItemIndex = cartItems.findIndex((item: any) => item.name === product.name);
      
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
  }

  // Function to handle Shop New Arrivals button click
  const handleShopNewArrivals = (): void => {
    router.push('/jewellery/Ringsection');
  }

  // Function to handle hero section CTA button click
  const handleHeroCta = (ctaText: string): void => {
    // You can customize this based on the CTA text
    if (ctaText.includes('Shop') || ctaText.includes('Explore') || ctaText.includes('Discover')) {
      router.push('/jewellery/new-arrivals');
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] md:h-[80vh] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              index === currentSlide ? "opacity-100 z-20" : "opacity-0 z-10"
            }`}
          >
            <Image
              src={slide.image || "/placeholder.jpg"}
              alt={slide.title}
              fill
              className="object-cover object-center"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/5 to-transparent" />
            
            {/* Text Content with Playfair Display */}
            <div className="absolute left-[5%] top-[12%] text-black">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif italic" style={{ fontFamily: 'Playfair Display, serif' }}>
                {slide.title}
              </h1>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight" style={{fontFamily: 'Playfair Display, serif'}}>
                {slide.subtitle}
              </h2>
              <p className="mt-3 text-xs md:text-base uppercase tracking-widest text-gray-800" style={{fontFamily: 'Playfair Display, serif'}}>
                {slide.tagline}
              </p>
              <button 
                onClick={() => handleHeroCta(slide.cta)}
                className="mt-4 md:mt-6 px-5 md:px-8 py-1.5 md:py-2.5 border border-black text-black text-xs md:text-base rounded-full transition-all duration-500 hover:bg-black hover:text-white hover:shadow-lg cursor-pointer" 
                style={{fontFamily: 'Playfair Display, serif'}}
              >
                {slide.cta}
              </button>
            </div>
            
            <div className="absolute right-[8%] bottom-[15%] max-w-xs text-right text-black italic leading-relaxed">
              <p className="text-xs md:text-sm" style={{fontFamily: 'Playfair Display, serif'}}>
                {slide.quote}
              </p>
              <p className="mt-1 font-serif text-xs md:text-sm text-gray-800" style={{fontFamily: 'Playfair Display, serif'}}>
                {slide.author}
              </p>
            </div>
          </div>
        ))}
        
        {/* Indicator dots */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "bg-black scale-125"
                  : "bg-gray-300 border border-gray-400"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Shop By Category Section */}
      <div className="py-4 sm:py-10 md:py-14 lg:py-15 px-4 sm:px-6" style={{ backgroundColor: '#FAF6EF' }}>
        <div className="max-w-[1800px] mx-auto w-full">
          <div className="w-full">
            <div className="text-center mb-2 sm:mb-3 md:mb-4">
              <div className="relative flex items-center justify-center mb-0 sm:mb-0">
                <div className="w-[750px] h-[0.5px] bg-[#B08366]" />
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-2xl font-serif text-gray-900 italic mx-3 sm:mx-4 md:mx-5 min-w-max px-2">   
                  Shop By Category
                </h2>
                <div className="w-[750px] h-[0.5px] bg-[#B08366]" />
              </div>
              <p className="text-gray-600 text-sm sm:text-base md:text-lg tracking-wide max-w-xs sm:max-w-sm md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed px-2 sm:px-4 mt-0">
                Brilliant design and unparalleled craftsmanship. 
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6 xl:gap-8 justify-items-center">
              {categories.map((category, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 xl:w-55 xl:h-52 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
                    onClick={() => handleCategoryClick(category.title)}
                  >
                    <img 
                      src={category.image} 
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-gray-800 text-center mt-1 px-1 leading-tight">
                    {category.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Shop By Price Section */}
      <div className="py-8 px-4" style={{ backgroundColor: '#FAF6EF' }}>
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-10">
      <div className="relative flex items-center justify-center mb-4">
        <div className="w-[800px] h-[0.5px] bg-[#B08366]" />
        <div className="relative px-6 mx-4">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-2xl font-serif text-gray-900 italic text-center min-w-max px-1">   
            Shop By <span className="italic">Price</span>
          </h2>
        </div>
        <div className="w-[800px] h-[0.5px] bg-[#B08366]" />
      </div>

      <p className="text-gray-600 text-sm tracking-wide">
        Brilliant designs and unparalleled craftsmanship
      </p>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {priceRanges.map((item, index) => (
        <div key={index} className="overflow-hidden group">
          <div className="relative aspect-[4/3] p-2 sm:p-3 lg:p-4">
            <img 
              src={item.imageUrl} 
              alt={`Products under ${item.price}`}
              className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center bg-[#FAF6EF] bg-opacity-80 sm:bg-opacity-60 lg:bg-opacity-20 rounded-lg p-2 sm:p-3 lg:p-4 backdrop-blur-sm">
                <p className="text-[#800000] text-sm sm:text-base lg:text-lg font-medium mb-1 drop-shadow-lg">Under</p>
                <p className="text-xl sm:text-2xl lg:text-4xl font-bold text-[#800000] drop-shadow-lg">{item.price}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

      {/* Curated Sparks Section */}
      <div className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 cursor-pointer" style={{ backgroundColor: '#FAF6EF' }}>
        <div className="max-w-screen-2xl mx-auto">
          <div className="relative flex items-center justify-center mb-8">
            <div className="w-[600px] h-[0.5px] bg-[#B08366]" />
            <div className="relative px-6 mx-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-2xl font-serif text-gray-900 italic text-center min-w-max px-1">   
                Curated Sparks of <span className="italic">Brilliance</span>
              </h2>
            </div>
            <div className="w-[600px] h-[0.5px] bg-[#B08366]" />
          </div>
          <p className="text-xs text-gray-600 mt-2 max-w-sm mx-auto text-center">
            Innovative designs fusing heritage with contemporary flair
          </p>
          <div className="p-6 md:p-10 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-6 md:gap-8">
              {products.map((product, index) => (
                <div key={index} className="flex flex-col items-center p-4 hover:shadow-lg transition-shadow duration-300 bg-white rounded-lg">
                  <div className="w-44 h-40 sm:w-48 sm:h-44 md:w-52 md:h-48 lg:w-56 lg:h-52 mb-4 flex items-center justify-center bg-white rounded-lg">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="text-left w-full border-t border-gray-200 pt-3">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-gray-800 mb-1">{product.category}</h3>
                        <p className="text-xs text-gray-600 line-clamp-2">{product.name}</p>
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
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-gray-500 line-through">₹{product.originalPrice}</span>
                      <span className="text-sm font-bold text-gray-900">₹{product.salePrice}</span>
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
                        Save ₹{product.savings}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <button 
              onClick={handleShopNewArrivals}
              className="bg-[#FFE9B8] hover:bg-amber-100 text-gray-900 px-8 py-3 text-sm transition-all duration-300 group" 
              style={{ backgroundColor: '#FAF6E6' }}
            >
              <span className="font-medium cursor-pointer">Shop New Arrivals</span>
              <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Jewelry Landing Section */}
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 p-4 sm:p-5 md:p-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-5 sm:mb-6">
            <div className="lg:col-span-2 rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg overflow-hidden h-[180px] sm:h-[220px] md:h-[260px] lg:h-[300px] relative bg-gradient-to-br from-amber-50 to-orange-50">
              <div className="absolute top-1 left-1 z-20 w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px] lg:w-[140px] lg:h-[140px] ml-1">
                <Image
                  src="/Images/jewellery/Group-1.png"
                  alt="Decorative Frame"
                  fill
                  className="object-contain object-top-left"
                  priority
                />
              </div>
              <div className="relative w-full h-full">
                <Image
                  src="/Images/jewellery/frame-add.tsx.png"
                  alt="Main Jewelry Collection"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 480px) 100vw, (max-width: 768px) 80vw, (max-width: 1024px) 66vw, 60vw"
                />
              </div>
              <div className="absolute inset-0 z-10 p-4 sm:p-6 md:p-8 lg:p-10 flex items-center">
                <div className="max-w-md pl-1 sm:pl-4 md:pl-6 lg:pl-8">
                  <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-serif leading-tight text-[#432C26] mb-1">
                    Elevate Your <span className="italic font-light">Glow</span> Where
                  </h1>
                  <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-serif leading-tight text-[#432C26] mb-1 sm:mb-2">
                    heritage <span className="italic font-light">shines</span> with edge
                  </h2>
                  <p className="text-xs text-gray-600 mb-2 sm:mb-3 max-w-sm leading-relaxed">
                    Discover ethnic couture reimagined for modern icons. Limited drops. Unmatched artistry.
                  </p>
                  <button 
                    onClick={handleShopNewArrivals}
                    className="bg-gray-900 hover:bg-gray-800 text-white px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-medium transition-colors flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    Shop New Arrivals
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg overflow-hidden h-[180px] sm:h-[220px] md:h-[260px] lg:h-[300px] relative">
              <div className="relative w-full h-full">
                <Image
                  src="/Images/jewellery/Frame (1).png"
                  alt="New Season Jewelry"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 480px) 100vw, (max-width: 768px) 80vw, (max-width: 1024px) 33vw, 30vw"
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            <div className="lg:col-span-2 rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg overflow-hidden h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px] relative bg-gradient-to-br from-orange-50 to-amber-50">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 w-[140px] h-[20px] sm:w-[160px] sm:h-[24px] md:w-[180px] md:h-[28px] lg:w-[600px] lg:h-[32px]">
                <Image
                  src="/Images/jewellery/Group15.png"
                  alt="Top Decorative Frame"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
                <div className="text-center w-full">
                  <div className="flex justify-between items-center w-full px-2 sm:px-4 md:px-6 lg:px-8 gap-4 sm:gap-6 md:gap-8">
                    <div className="flex-1 text-center">
                      <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#432C26]">3M+</div>
                      <div className="text-xs text-gray-600 mt-1">Women Celebrating<br />in Parsenita</div>
                    </div>
                    <div className="flex-1 text-center">
                      <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#432C26]">15K+</div>
                      <div className="text-xs text-gray-600 mt-1">Handcrafted<br />Products</div>
                    </div>
                    <div className="flex-1 text-center">
                      <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#432C26] flex items-center justify-center gap-1">
                        4.9
                        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 fill-current" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Average Customer<br />Joy</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 w-[140px] h-[20px] sm:w-[160px] sm:h-[24px] md:w-[180px] md:h-[28px] lg:w-[600px] lg:h-[32px]">
                <Image
                  src="/Images/jewellery/Group15.png"
                  alt="Bottom Decorative Frame"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <div className="lg:col-span-1 rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg overflow-hidden h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px]  relative">
              <div className="relative w-full h-full">
                <Image
                  src="/Images/jewellery/Frame (2).png"
                  alt="Elegant Bracelet"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
            <div className="lg:col-span-1 rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg overflow-hidden h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px] relative">
              <div className="relative w-full h-full">
                <Image
                  src="/Images/jewellery/Frame (3).png"
                  alt="Golden Bangle"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}