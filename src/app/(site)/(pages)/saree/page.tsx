
"use client"
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, MessageCircle, Send, Star, Gift, Users, ShoppingCart } from 'lucide-react';
import { FiShoppingBag } from "react-icons/fi";

// Import page components
import AllNewPage from '@/components/Product-buttom/AllNewPage';
import WeddingPage from '@/components/Product-buttom/WeddingPage';
import FestivalPage from '@/components/Product-buttom/FestivalPage';
import EverydayPage from '@/components/Product-buttom/EverydayPage';
import { Product } from '@/components/Product-buttom/types/product';

export default function CombinedPage() {
  const [wishlistItems, setWishlistItems] = useState<number[]>([]);
  const [currentBanner, setCurrentBanner] = useState(0);
  const [activePage, setActivePage] = useState<'all-new' | 'wedding' | 'festival' | 'everyday'>('all-new');
  const router = useRouter();

  // Banner data with images and content
  const banners = [
    {
      id: 1,
      image: "/Images/sarees/main-banner .png",
      title: "EVERYDAY ELEGANCE",
      subtitle: "Comfort Meets Craftsmanship In Every Thread",
      discount: "UP TO 50% OFF",
      buttonText: "SHOP NOW ›",
      buttonAction: () => router.push('/saree/saree-section'),
    },
    {
      id: 2,
      image: "/Images/sarees/saree.banner-2.jpg",
      title: "NEW COLLECTION",
      subtitle: "Discover Our Latest Designs",
      discount: "UP TO 40% OFF",
      buttonText: "EXPLORE ›",
      buttonAction: () => router.push('/kurtis'),
    },
    {
      id: 3,
      image: "/Images/sarees/pareenita.new.banner.jpg",
      title: "FESTIVAL SPECIAL",
      subtitle: "Celebrate in Style with Traditional Wear",
      discount: "UP TO 60% OFF",
      buttonText: "SHOP FESTIVAL ›",
      buttonAction: () => router.push('/lehenga'),
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [banners.length]);

  // Manual banner navigation
  const goToBanner = (index: number) => {
    setCurrentBanner(index);
  };

  const toggleWishlist = (productId: number) => {
    if (wishlistItems.includes(productId)) {
      setWishlistItems(wishlistItems.filter(id => id !== productId));
    } else {
      setWishlistItems([...wishlistItems, productId]);
    }
  };

  const isInWishlist = (productId: number) => {
    return wishlistItems.includes(productId);
  };

  // Navigation handlers
  const navigateToSarees = () => router.push('/saree/saree-section');
  const navigateToKurtaSets = () => router.push('/kurtis');
  const navigateToLehengas = () => router.push('/lehenga');
  const navigateToCollections = () => router.push('/saree/saree-section');
  const navigateToInstagram = () => window.open('https://instagram.com/pareenitabbsr', '_blank');

  // Updated handleAddToCart function
  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Add to cart:', product.id);
    
    const productData = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    };
    
    localStorage.setItem('addedToCart', JSON.stringify(productData));
    router.push('/shoping-cart');
  };

  const handleProductClick = (product: Product) => {
    // You can implement product detail navigation here
    console.log('Product clicked:', product);
    // router.push(`/product/${product.id}`);
  };

  // Page change handlers
  const handleAllNewClick = () => setActivePage('all-new');
  const handleWeddingClick = () => setActivePage('wedding');
  const handleFestivalClick = () => setActivePage('festival');
  const handleEverydayClick = () => setActivePage('everyday');

  const galleryPosts = [
    {
      id: 1,
      image: "/Images/sarees/pareenita-style-1.png",
      name: "Priya Sharma, Mumbai",
      likes: "10k",
      comments: "3"
    },
    {
      id: 2,
      image: "/Images/sarees/pareenita-style-2.png",
      name: "Shreya Das, Kolkata",
      likes: "10k",
      comments: "3"
    },
    {
      id: 3,
      image: "/Images/sarees/pareenita-style-3.png",
      name: "Rita Agarwal, Bangalore",
      likes: "10k",
      comments: "3"
    }
  ];

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Section with Sliding Banners */}
      <div className="relative w-full h-[250px] xs:h-[300px] sm:h-[350px] md:h-[450px] lg:h-[550px] xl:h-[600px] overflow-hidden">
        {/* Banners Container */}
        <div 
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentBanner * 100}%)` }}
        >
          {banners.map((banner) => (
            <div key={banner.id} className="w-full h-full flex-shrink-0 relative">
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src={banner.image}
                  alt={`Pareenita ${banner.title}`}
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>

              <div className="absolute inset-0 flex items-center justify-center lg:justify-end px-3 xs:px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24">
                <div className="text-center lg:text-right space-y-2 xs:space-y-3 sm:space-y-4 max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
                  <h1 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-serif tracking-wide sm:tracking-wider text-gray-800">
                    {banner.title}
                  </h1>
                  <p className="text-[10px] xs:text-xs sm:text-sm md:text-base tracking-wide sm:tracking-wider text-gray-600 italic">
                    {banner.subtitle}
                  </p>
                  <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl tracking-wide sm:tracking-wider text-gray-800 font-light pt-1 xs:pt-2">
                    {banner.discount}
                  </p>
                  <button 
                    onClick={banner.buttonAction}
                    className="mt-2 xs:mt-3 sm:mt-4 md:mt-6 bg-red-800 hover:bg-red-900 text-white px-4 xs:px-5 sm:px-6 md:px-8 py-1.5 xs:py-2 sm:py-2.5 md:py-3 text-[10px] xs:text-xs sm:text-sm tracking-wide sm:tracking-wider transition-colors duration-300 cursor-pointer"
                  >
                    {banner.buttonText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Banner Navigation Dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => goToBanner(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentBanner ? 'bg-red-800 w-6' : 'bg-white/70 hover:bg-white'
              }`}
              aria-label={`Go to banner ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => goToBanner((currentBanner - 1 + banners.length) % banners.length)}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/50 hover:bg-white/80 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 z-10"
          aria-label="Previous banner"
        >
          ‹
        </button>
        <button
          onClick={() => goToBanner((currentBanner + 1) % banners.length)}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/50 hover:bg-white/80 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 z-10"
          aria-label="Next banner"
        >
          ›
        </button>
      </div>

      {/* Signature Style Section */}
      <div className="py-8 xs:py-10 sm:py-12 md:py-14 lg:py-16 px-3 xs:px-4 sm:px-6 md:px-8">
        <div className="text-center mb-6 xs:mb-8 sm:mb-10 md:mb-12">
          <div className="flex items-center justify-center mb-2">
            <div className="w-2 h-2 rotate-45 bg-[#c9b59a] mx-2 xs:mx-3"></div> 
            <div className="w-[60px] xs:w-[100px] sm:w-[150px] md:w-[170px] h-[0.5px] bg-[#B08366]" />
            <h2 className="mx-2 xs:mx-3 sm:mx-4 md:mx-6 text-xs xs:text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl tracking-[0.05em] xs:tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] lg:tracking-[0.25em] xl:tracking-[0.3em] text-amber-900 font-serif px-1 whitespace-nowrap">
              CELEBRATE YOUR SIGNATURE STYLE
            </h2>
            <div className="w-[60px] xs:w-[100px] sm:w-[150px] md:w-[170px] h-[0.5px] bg-[#B08366]" />
            <div className="w-2 h-2 rotate-45 bg-[#c9b59a] mx-2 xs:mx-3"></div> 
          </div>
          <p className="text-[10px] xs:text-xs sm:text-sm tracking-wide sm:tracking-wider text-amber-800 italic font-serif">
            Explore Pareenitas Most-Loved Categories
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-3 gap-3 xs:gap-4 sm:gap-5 md:gap-8 max-w-7xl mx-auto">
          {[
            { name: 'S A R E E S', image: '/Images/sarees/saree.png', action: navigateToSarees },
            { name: 'K U R T A S E T S', image: '/Images/sarees/kurti.png', action: navigateToKurtaSets },
            { name: 'L E H E N G A S', image: '/Images/sarees/lehenga.png', action: navigateToLehengas }
          ].map((category, index) => (
            <div key={index} onClick={category.action} className="group cursor-pointer">
              <div className="relative w-full aspect-[3/4] bg-gray-100 overflow-hidden mb-2 xs:mb-3 sm:mb-4">
                <img 
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/Images/placeholder.jpg';
                  }}
                />
              </div>
              <h3 className="text-center text-xs xs:text-sm sm:text-base md:text-lg tracking-wide sm:tracking-wider text-gray-800 font-serif">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Fresh From Our Atelier Section */}
      <div className="py-6 xs:py-8 sm:py-10 md:py-12 px-3 xs:px-4 sm:px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-4 xs:mb-6 sm:mb-8">
            <div className="flex items-center justify-center mb-2 xs:mb-3">
              <div className="w-2 h-2 rotate-45 bg-[#c9b59a] mx-3"></div>
              <div className="w-[200px] h-[0.5px] bg-[#B08366]" />
              <h2 className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl tracking-[0.1em] xs:tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.25em] lg:tracking-[0.3em] text-amber-900 font-serif whitespace-nowrap">
                FRESH FROM OUR ATELIER
              </h2>
              <div className="w-[200px] h-[0.5px] bg-[#B08366]" />
              <div className="w-2 h-2 rotate-45 bg-[#c9b59a] mx-3"></div>  
            </div>
            <p className="text-[10px] xs:text-xs sm:text-sm tracking-wide sm:tracking-wider text-amber-800 italic font-serif">
              Handcrafted Pieces That Just Arrived
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 xs:gap-3 sm:gap-4 mb-6 xs:mb-8 sm:mb-10">
            <button
              onClick={handleAllNewClick}
              className={`px-3 xs:px-4 sm:px-5 md:px-6 lg:px-8 py-1.5 xs:py-2 text-[10px] xs:text-xs tracking-[0.1em] xs:tracking-[0.15em] sm:tracking-[0.2em] font-semibold transition-all duration-300 border cursor-pointer ${
                activePage === 'all-new'
                  ? 'bg-red-800 text-white border-red-800'
                  : 'border-red-800 text-red-800 hover:bg-red-800 hover:text-white'
              }`}
            >
              ALL NEW
            </button>
            <button
              onClick={handleWeddingClick}
              className={`px-3 xs:px-4 sm:px-5 md:px-6 lg:px-8 py-1.5 xs:py-2 text-[10px] xs:text-xs tracking-[0.1em] xs:tracking-[0.15em] sm:tracking-[0.2em] font-semibold transition-all duration-300 border cursor-pointer ${
                activePage === 'wedding'
                  ? 'bg-red-800 text-white border-red-800'
                  : 'border-red-800 text-red-800 hover:bg-red-800 hover:text-white'
              }`}
            >
              WEDDING
            </button>
            <button
              onClick={handleFestivalClick}
              className={`px-3 xs:px-4 sm:px-5 md:px-6 lg:px-8 py-1.5 xs:py-2 text-[10px] xs:text-xs tracking-[0.1em] xs:tracking-[0.15em] sm:tracking-[0.2em] font-semibold transition-all duration-300 border cursor-pointer ${
                activePage === 'festival'
                  ? 'bg-red-800 text-white border-red-800'
                  : 'border-red-800 text-red-800 hover:bg-red-800 hover:text-white'
              }`}
            >
              FESTIVAL
            </button>
            <button
              onClick={handleEverydayClick}
              className={`px-3 xs:px-4 sm:px-5 md:px-6 lg:px-8 py-1.5 xs:py-2 text-[10px] xs:text-xs tracking-[0.1em] xs:tracking-[0.15em] sm:tracking-[0.2em] font-semibold transition-all duration-300 border cursor-pointer ${
                activePage === 'everyday'
                  ? 'bg-red-800 text-white border-red-800'
                  : 'border-red-800 text-red-800 hover:bg-red-800 hover:text-white'
              }`}
            >
              EVERYDAY
            </button>
          </div>

          {/* Dynamic Page Content */}
          <div className="mb-6 xs:mb-8 sm:mb-10">
            {activePage === 'all-new' && (
              <AllNewPage
                onAddToCart={handleAddToCart}
                onToggleWishlist={toggleWishlist}
                onProductClick={handleProductClick}
                isInWishlist={isInWishlist}
              />
            )}
            {activePage === 'wedding' && (
              <WeddingPage
                onAddToCart={handleAddToCart}
                onToggleWishlist={toggleWishlist}
                onProductClick={handleProductClick}
                isInWishlist={isInWishlist}
              />
            )}
            {activePage === 'festival' && (
              <FestivalPage
                onAddToCart={handleAddToCart}
                onToggleWishlist={toggleWishlist}
                onProductClick={handleProductClick}
                isInWishlist={isInWishlist}
              />
            )}
            {activePage === 'everyday' && (
              <EverydayPage
                onAddToCart={handleAddToCart}
                onToggleWishlist={toggleWishlist}
                onProductClick={handleProductClick}
                isInWishlist={isInWishlist}
              />
            )}
          </div>

          {/* Explore Collections Button */}
          <div className="flex justify-center">
            <button 
              onClick={navigateToCollections}
              className="bg-[#6B0B00] hover:bg-amber-900 text-white px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10 py-1.5 xs:py-2 sm:py-2.5 md:py-3.5 text-[10px] xs:text-xs tracking-[0.1em] xs:tracking-[0.15em] sm:tracking-[0.2em] font-semibold flex items-center gap-1 xs:gap-2 transition-colors duration-300 cursor-pointer"
            >
              EXPLORE COLLECTIONS
              <span>›</span>
            </button>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="bg-[#faf8f5]">
        {/* Header */}
        <div className="pt-6 xs:pt-8 sm:pt-10 md:pt-12 pb-4 xs:pb-6 sm:pb-8 px-3 xs:px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-base xs:text-lg sm:text-xl md:text-2xl tracking-[0.15em] xs:tracking-[0.2em] sm:tracking-[0.25em] md:tracking-[0.3em] text-amber-800 mb-1" style={{ fontFamily: 'serif' }}>
              YOUR PAREENITA STYLE
            </h1>
            <div className="flex items-center gap-2 xs:gap-3 sm:gap-4">
              <p className="text-[15px] xs:text-xs tracking-wide text-amber-800 italic font-serif">
                RealStories,   RealCelebrations,   RealWomen
              </p>
              <div className="flex-1 h-[0.5px] bg-[#B08366] max-w-[300px]" />
              <div className="w-2 h-2 rotate-45 bg-[#c9b59a]"></div>
            </div>
          </div>
        </div>

        {/* Gallery Grid - ALWAYS 3 COLUMNS */}
        <div className="px-3 xs:px-4 sm:px-6 pb-8 xs:pb-10 sm:pb-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-3 gap-3 xs:gap-4 sm:gap-5 md:gap-6 lg:gap-8">
              {galleryPosts.map((post, index) => (
                <div key={post.id} className="relative group">
                  <div className={`relative mb-2 xs:mb-3 sm:mb-4 overflow-hidden rounded-lg ${
                    index === 0 ? 'aspect-[4/5]' :
                    index === 1 ? 'aspect-[3/4]' :
                    'aspect-[2/3]'
                  }`}>
                    <img
                      src={post.image}
                      alt={post.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/Images/placeholder.jpg';
                      }}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between px-1 xs:px-2">
                    <p className="text-xs xs:text-sm italic text-[#6b5d52] font-serif truncate">
                      {post.name}
                    </p>
                    
                    <div className="flex items-center gap-1 xs:gap-2 sm:gap-3">
                      <div className="flex items-center gap-1">
                        <Heart className="w-3 h-3 xs:w-4 xs:h-4 text-[#6b5d52] hover:text-red-500 transition-colors cursor-pointer" />
                        <span className="text-xs text-[#6b5d52] font-medium">{post.likes}</span>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3 xs:w-4 xs:h-4 text-[#6b5d52] hover:text-blue-500 transition-colors cursor-pointer" />
                        <span className="text-xs text-[#6b5d52] font-medium">{post.comments}</span>
                      </div>
                      
                      <Send className="w-3 h-3 xs:w-4 xs:h-4 text-[#6b5d52] hover:text-green-500 transition-colors cursor-pointer" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Instagram CTA */}
        <div className="text-center pb-8 xs:pb-10 sm:pb-12 md:pb-14 lg:pb-16 px-3 xs:px-4 sm:px-6 md:px-8">
          <h2 className="text-[40px] xs:text-[50px] sm:text-[60px] md:text-[80px] lg:text-[100px] xl:text-[120px] leading-none font-bold text-[#f0e6d2] mb-1 xs:mb-2 tracking-wide sm:tracking-wider font-serif">
            PAREENITA
          </h2>

          <p className="text-sm xs:text-base sm:text-lg md:text-xl text-[#b89968] mb-3 xs:mb-4 leading-[3] font-serif">
            <span className="italic text-[#ad493e]">Follow Us on</span> <span className="italic text-[#6B0B00] text-3xl">Instagram</span>
          </p>
          <div className="flex items-center justify-center gap-1 xs:gap-2">
            <button 
              onClick={navigateToInstagram}
              className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] rounded-lg flex items-center justify-center p-0.5 hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
              <div className="w-full h-full bg-white rounded-lg flex items-center justify-center">
                <svg className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4" fill="url(#instagram-gradient)" viewBox="0 0 24 24">
                  <defs>
                    <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" style={{ stopColor: '#fcb045' }} />
                      <stop offset="50%" style={{ stopColor: '#fd1d1d' }} />
                      <stop offset="100%" style={{ stopColor: '#833ab4' }} />
                    </linearGradient>
                  </defs>
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
            </button>
            <a 
              href="https://www.instagram.com/pareenitabbsr?igsh=djBybHZvc21qYXY0" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-base sm:text-lg font-medium text-gray-900 hover:text-gray-700 transition-colors duration-300"
            >
              @pareenitabbsr
            </a>
            <svg 
              viewBox="0 0 24 24" 
              className="w-5 h-5 text-[#4A9EFF] fill-current flex-shrink-0"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="bg-[#F5EFE7]">
        <div className="container mx-auto px-3 xs:px-4 sm:px-6 py-8 xs:py-10 sm:py-12 md:py-16 lg:py-20">
          {/* Header */}
          <div className="mb-6 xs:mb-8 sm:mb-10 md:mb-12 lg:mb-16 max-w-7xl mx-auto px-3 xs:px-4 sm:px-6">
            <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-[#6B4423] tracking-wide sm:tracking-wider mb-1 xs:mb-2">
              LOVED BY THOUSANDS
            </h1>
            <div className="flex items-center gap-1 xs:gap-2">
              <p className="text-[10px] xs:text-xs sm:text-sm md:text-base text-[#8B6F47] italic font-light">
                Real Experiences From Our Parcenita Family
              </p>
              <div className="h-px bg-[#8B6F47] flex-1 max-w-[200px] xs:max-w-[250px] sm:max-w-[300px] md:max-w-md"></div>
              <div className="w-2 h-2 rotate-45 bg-[#c9b59a]"></div>
            </div>
          </div>

          {/* Testimonial Content */}
          <div className="grid md:grid-cols-2 gap-4 xs:gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-16 items-center mb-6 xs:mb-8 sm:mb-10 md:mb-12">
            {/* Left - Image */}
            <div className="flex justify-center order-2 md:order-1 relative">
              <div className="aspect-square w-full max-w-[250px] xs:max-w-[280px] sm:max-w-[320px] md:max-w-[350px] lg:max-w-[400px] xl:max-w-md overflow-hidden">
                <img
                  src="/Images/sarees/left-lastsection.png"
                  alt="Customer testimonial"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/Images/placeholder.jpg';
                  }}
                />
              </div>
              {/* Progress Indicator */}
              <div className="absolute -bottom-6 xs:-bottom-8 sm:-bottom-10 md:-bottom-12 left-1/2 transform -translate-x-1/2 flex gap-1 xs:gap-2">
                <div className="h-1 w-12 xs:w-16 sm:w-20 md:w-60 ml-103 bg-[#6B0B00] rounded-full"></div>
                <div className="h-1 w-12 xs:w-16 sm:w-20 md:w-50 bg-[#FFEBA8] rounded-full"></div>
              </div>
            </div>

            {/* Right - Quote */}
            <div className="flex flex-col justify-center order-1 md:order-2">
              {/* Quote Icon */}
              <div className="mb-3 xs:mb-4 sm:mb-5 md:mb-6">
                <div className="w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#8B7355] flex items-center justify-center">
                  <svg
                    className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#F5EFE7]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-[#3D2817] font-serif leading-relaxed mb-4 xs:mb-5 sm:mb-6 md:mb-8">
                We believe a saree is more than just an outfit; it is a statement of confidence, culture, and individuality. Our collection is carefully curated to suit every woman who wants to feel elegant, confident, and effortlessly stylish.
              </p>

              {/* Author */}
              <p className="text-xs xs:text-sm sm:text-base md:text-lg text-[#6B4423] font-medium">
                Jenny Wilson
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="h-[0.5px] bg-gradient-to-r from-transparent via-[#800000] to-transparent"></div>
        <div className="container mx-auto px-3 xs:px-4 sm:px-6 py-6 xs:py-8 sm:py-10 md:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {[
              { icon: Star, text: 'TRUSTED BY 2.5M+ FAMILIES' },
              { icon: Gift, text: '7.5M+ PIECES DELIVERED' },
              { icon: Users, text: 'SERVING 2.5M+ FAMILIES' },
              { icon: ShoppingCart, text: 'SECURE SHOPPING' }
            ].map((stat, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <stat.icon className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-10 xl:h-10 text-[#800000] mb-1 xs:mb-2 sm:mb-3" strokeWidth={1.5} />
                <p className="text-[10px] xs:text-xs sm:text-sm text-[#000000] font-medium tracking-wide sm:tracking-wider">
                  {stat.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}