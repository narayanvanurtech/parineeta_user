
"use client";
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import CartOverlay from './CartOverlay';
import { getCartAPI } from '@/app/api/cart.api';
import { getWishlist } from '@/app/api/wishlist.api'; // ✅ Import wishlist API
import { isLoggedIn } from '@/utils/auth';
import Link from 'next/link';

// Define TypeScript interfaces
interface CartItem {
  _id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  color?: string;
  size?: string;
}

interface WishlistItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
}

const Header = () => {
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isZivaBoutique, setIsZivaBoutique] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

const router = useRouter();
const pathname = usePathname();

  const navItems = [
    { id: 1, name: 'SAREES', href: '/saree/saree-section' },
    { id: 2, name: 'KURTIS', href: '/kurtis' },
    { id: 3, name: 'LEHENGAS', href: '/lehenga' },
    { id: 4, name: 'JEWELLERY', href: '/jewellery' },
    { id: 5, name: 'HANDBAGS', href: '/handbags' },
    { id: 6, name: 'ZIVA BOUTIQUE', href: '/ziva-boutique' },
  ];

  // ✅ FIXED: Load wishlist from backend API
  const fetchWishlistItems = async () => {
    try {
      // Check if user is logged in
      if (!isLoggedIn()) {
        console.log('User not logged in, showing empty wishlist in header');
        setWishlistItems([]);
        return;
      }

      const result = await getWishlist();
      console.log('Header wishlist API response:', result);

      if (result.success && Array.isArray(result.wishlist)) {
        // Transform API response to match frontend interface
        const transformedItems: WishlistItem[] = result.wishlist.map((item: any) => {
          const product = item.product || item;
          return {
            id: item._id,
            productId: product._id || product.productId,
            name: product.name || 'Unknown Product',
            price: product.price || 0,
            image: product.images?.[0] || product.image || ''
          };
        });
        
        console.log('Header wishlist items loaded:', transformedItems);
        setWishlistItems(transformedItems);
      } else {
        console.log('No wishlist items found or invalid response');
        setWishlistItems([]);
      }
    } catch (error) {
      console.error('Error fetching wishlist in header:', error);
      setWishlistItems([]);
    }
  };

  // ✅ Load cart from backend API
const fetchCartItems = async () => {
  try {
    if (!isLoggedIn()) {
      setCartItems([]);
      return;
    }

    const res = await getCartAPI();

    console.log(res)
    if (res.success) {
      const rawItems = res.data?.cart || [];

      const normalized: CartItem[] = rawItems.map((item: any) => ({
        _id: item._id,
        productId: item.product?._id,
        name: item.product?.name || 'Product',
        price: Number(item.variant?.price) || 0,
        quantity: Number(item.quantity) || 1,
        image: item.variant?.images?.[0] || '/Images/placeholder.jpg',
        color: item.variant?.color,
        size: item.product?.sizes?.[0],
      }));

      setCartItems(normalized);
    } else {
      setCartItems([]);
    }
  } catch (error) {
    console.error('Error fetching cart in header:', error);
    setCartItems([]);
  }
};

console.log(cartItems)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ✅ FIXED: Initial wishlist load
  useEffect(() => {
    fetchWishlistItems();
  }, []);

  // ✅ Listen for wishlist updates
  useEffect(() => {
    const handleWishlistUpdate = () => {
      console.log('Header: Wishlist update event received');
      fetchWishlistItems();
    };

    window.addEventListener('wishlistUpdated', handleWishlistUpdate);
    return () => window.removeEventListener('wishlistUpdated', handleWishlistUpdate);
  }, []);

  // ✅ Listen for cart updates
  useEffect(() => {
    const handleCartUpdate = () => {
      console.log('Header: Cart update event received');
      fetchCartItems();
    };

    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  // Initial cart load
  useEffect(() => {
    fetchCartItems();
  }, []);

  // Calculate total quantities
  const totalCartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalWishlistQuantity = wishlistItems.length;

  // Focus search input when search opens
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isSearchOpen && !(event.target as Element).closest('.search-container')) {
        setIsSearchOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSearchOpen]);

  // Prevent body scroll when mobile menu or cart is open
  useEffect(() => {
    if (isMobileMenuOpen || isCartOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('no-scroll');
    } else {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('no-scroll');
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('no-scroll');
    };
  }, [isMobileMenuOpen, isCartOpen]);

  // Navigation handlers
  const handleNavItemClick = (itemId: number, href: string) => {
    setActiveButton(href);
    
    if (itemId === 6) {
      setIsZivaBoutique(true);
    } else {
      setIsZivaBoutique(false);
    }
    
    router.push(href);
  };

  const handleSearchClick = () => {
    setIsSearchOpen(true);
  };

  const handleSearchClose = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleWishlistClick = () => {
    router.push('/wishlist');
  };

  // Cart click handler - opens overlay
  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };

  const handleProfileClick = () => {
    router.push('/auth/login');
  };

  const handleLogoClick = () => {
    setActiveButton(null);
    setIsZivaBoutique(false);
    router.push('/');
  };

  const handleMobileNavClick = (itemId: number, href: string) => {
    setActiveButton(itemId);
    
    if (itemId === 6) {
      setIsZivaBoutique(true);
    } else {
      setIsZivaBoutique(false);
    }
    
    router.push(href);
    setIsMobileMenuOpen(false);
  };

const getButtonClass = (href: string) => {
  const baseClass =
    "px-2 py-1 sm:px-3 md:px-4 font-medium text-gray-700 transition-all duration-300 ease-out hover:bg-amber-200 hover:text-gray-900 hover:rounded-none focus:outline-none focus:ring-2 focus:ring-amber-300 text-xs sm:text-sm md:text-base h-6 sm:h-7 md:h-8 flex items-center justify-center cursor-pointer whitespace-nowrap";

  // ⭐ Check if current route matches
  const isActive = pathname.startsWith(href);

  if (isActive) {
    return `${baseClass} bg-amber-200 text-gray-900 rounded-none hover:bg-amber-200`;
  }

  return `${baseClass} bg-transparent rounded-md`;
};

 const getMobileButtonClass = (href: string) => {
  const baseClass =
    "w-full text-left px-4 py-3 font-medium text-gray-700 transition-all duration-300 ease-out hover:bg-amber-200 hover:text-gray-900 border-b border-gray-200 h-12 flex items-center text-sm sm:text-base";

  const isActive = pathname.startsWith(href);

  if (isActive) {
    return `${baseClass} bg-amber-200 text-gray-900 hover:bg-amber-200`;
  }

  return `${baseClass} bg-white`;
};

  // Determine which logo to display
const getLogoPath = () => {
  if (pathname.startsWith('/ziva-boutique')) {
    return "/Images/logo/Pareenita-logo.png";
  }
  return "/Images/logo/Pareenita-logo.png";
};
  // Determine logo alt text
  const getLogoAlt = () => {
    if (isZivaBoutique) {
      return "Ziva Boutique Logo";
    } else {
      return "Pareenita Logo";
    }
  };

  return (
    <>
      <header className={`bg-white h-14 sm:h-16 md:h-20 lg:h-24 relative flex items-center justify-between px-3 xs:px-4 sm:px-6 lg:px-8 shadow-md transition-all duration-300 ${
        isScrolled ? 'shadow-lg' : 'shadow-md'
      }`}>
        {/* Mobile menu button - left side */}
        <div className="flex items-center">
          <button
            className="lg:hidden p-1 sm:p-2 text-gray-700 hover:bg-amber-200 rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>
        </div>

        {/* Logo in the center */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-14 sm:h-16 md:h-20 lg:h-24 flex items-center justify-center">
          <button 
            onClick={handleLogoClick}
            className="flex items-center justify-center cursor-pointer"
            aria-label="Home"
          >
            <div className="relative w-20 h-8 xs:w-22 xs:h-9 sm:w-24 sm:h-10 md:w-28 md:h-12 lg:w-32 lg:h-14 xl:w-36 xl:h-16">
              <Image 
                src={getLogoPath()} 
                alt={getLogoAlt()} 
                fill
                style={{ objectFit: 'contain' }}
                priority 
                sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, (max-width: 1024px) 112px, 128px"
              />
            </div>
          </button>
        </div>

        {/* Search Bar (visible when search is open) */}
        {isSearchOpen && (
          <div className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2 w-[90vw] max-w-md sm:max-w-lg md:max-w-xl search-container z-50">
            <form onSubmit={handleSearchSubmit} className="flex items-center">
              <div className="relative w-full">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchInputChange}
                  placeholder="Search for sarees, kurtis, jewellery..."
                  className="w-full py-2 px-4 text-gray-900 placeholder-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm shadow-lg"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 bg-amber-500 text-white rounded-full hover:bg-amber-600 transition-colors"
                  aria-label="Submit search"
                >
                  <Search className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleSearchClose}
                  className="absolute right-8 top-1/2 transform -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 transition-colors"
                  aria-label="Close search"
                >
                  <X className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Icons on the right */}
        <div className="flex items-center gap-1 xs:gap-2 sm:gap-3 lg:gap-4">
          {/* Search Button - Hidden when search is open */}
          {!isSearchOpen && (
            <button 
              onClick={handleSearchClick}
              className="cursor-pointer bg-none border-none p-1 sm:p-2 flex items-center justify-center transition-transform duration-300 ease-in-out text-gray-800 hover:scale-110 hover:text-maroon"
              aria-label="Search"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )}

          {/* ✅ FIXED: Wishlist with Quantity Badge - Now shows actual backend data */}
          <button 
            onClick={handleWishlistClick}
            className="cursor-pointer bg-none border-none p-1 sm:p-2 flex items-center justify-center transition-transform duration-300 ease-in-out text-gray-800 hover:scale-110 hover:text-maroon relative"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
            {totalWishlistQuantity > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-medium text-[10px] sm:text-xs">
                {totalWishlistQuantity > 99 ? '99+' : totalWishlistQuantity}
              </span>
            )}
          </button>

          {/* Shopping Cart with Quantity Badge - Shows backend data */}
          <button 
            onClick={handleCartClick}
            className="cursor-pointer bg-none border-none p-1 sm:p-2 flex items-center justify-center transition-transform duration-300 ease-in-out text-gray-800 hover:scale-110 hover:text-maroon relative"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {totalCartQuantity > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-medium text-[10px] sm:text-xs">
                {totalCartQuantity > 99 ? '99+' : totalCartQuantity}
              </span>
            )}
          </button>

          <button 
            onClick={handleProfileClick}
            className="cursor-pointer bg-none border-none p-1 sm:p-2 flex items-center justify-center transition-transform duration-300 ease-in-out text-gray-800 hover:scale-110 hover:text-maroon"
            aria-label="User Profile"
          >
            <User className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Golden gradient line at the bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-400"></div>
      </header>

      {/* Desktop Navigation - Always visible */}
      <nav className="hidden lg:flex h-12 w-full items-center justify-center px-4 xl:px-8 font-courier bg-white shadow-sm">
        <div className="flex items-center gap-2 xl:gap-4 2xl:gap-6 max-w-7xl mx-auto overflow-x-auto">
         {navItems.map((item) => (
  <button
    key={item.id}
    onClick={() => handleNavItemClick(item.id, item.href)}
    className={getButtonClass(item.href)} 
  >
    <Link href={item.href}>{item.name}</Link>
  </button>
))}
        </div>
      </nav>

      {/* Tablet Navigation */}
      <div className="hidden md:flex lg:hidden w-full justify-center px-3 sm:px-4 py-2 bg-white border-t border-gray-100">
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto w-full max-w-4xl mx-auto">
          {navItems.slice(0, 4).map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavItemClick(item.id, item.href)}
              className={getButtonClass(item.href)}
            >
              {item.name}
            </button>
          ))}
          <button
            onClick={() => handleNavItemClick(5, '/handbags')}
            className={getButtonClass(5)}
          >
            BAGS
          </button>
          <button
            onClick={() => handleNavItemClick(6, '/ziva-boutique')}
            className={getButtonClass(6)}
          >
            ZIVA
          </button>
        </div>
      </div>

      {/* Small Tablet Navigation (hidden on mobile, shown on sm) */}
      <div className="hidden sm:flex md:hidden w-full justify-center px-3 py-1 bg-white border-t border-gray-100">
        <div className="flex items-center gap-1 overflow-x-auto w-full max-w-2xl mx-auto">
          {navItems.slice(0, 3).map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavItemClick(item.id, item.href)}
              className="px-2 py-1 font-medium text-gray-700 transition-all duration-300 ease-out hover:bg-amber-200 hover:text-gray-900 text-xs h-6 flex items-center justify-center cursor-pointer whitespace-nowrap rounded-md"
            >
              {item.name === 'JEWELLERY' ? 'JEWEL' : 
               item.name === 'HANDBAGS' ? 'BAGS' : 
               item.name === 'ZIVA BOUTIQUE' ? 'ZIVA' : item.name}
            </button>
          ))}
          <button
            onClick={() => handleNavItemClick(4, '/jewellery')}
            className="px-2 py-1 font-medium text-gray-700 transition-all duration-300 ease-out hover:bg-amber-200 hover:text-gray-900 text-xs h-6 flex items-center justify-center cursor-pointer whitespace-nowrap rounded-md"
          >
            JEWEL
          </button>
          <button
            onClick={() => handleNavItemClick(6, '/ziva-boutique')}
            className="px-2 py-1 font-medium text-gray-700 transition-all duration-300 ease-out hover:bg-amber-200 hover:text-gray-900 text-xs h-6 flex items-center justify-center cursor-pointer whitespace-nowrap rounded-md"
          >
            ZIVA
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black bg-opacity-50" 
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Menu Panel */}
          <div className="absolute top-0 left-0 w-4/5 max-w-xs h-full bg-white shadow-xl transform transition-transform duration-300 ease-in-out overflow-y-auto">
            <div className="p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
              <div className="flex items-center justify-between">
                <div className="relative w-20 h-8">
                  <Image 
                    src={getLogoPath()} 
                    alt={getLogoAlt()} 
                    fill
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                <button
                  className="p-2 text-gray-700 hover:bg-amber-200 rounded-md transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleMobileNavClick(item.id, item.href)}
                  className={getMobileButtonClass(item.id)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            
            {/* Mobile Footer in Menu */}
            <div className="border-t border-gray-200 mt-4 p-4">
              <div className="flex items-center justify-center gap-4 mb-4">
                <button 
                  onClick={handleProfileClick}
                  className="p-2 text-gray-600 hover:text-amber-600 transition-colors"
                  aria-label="Account"
                >
                  <User className="w-5 h-5" />
                </button>
                {/* ✅ FIXED: Updated wishlist button in mobile menu */}
                <button 
                  onClick={handleWishlistClick}
                  className="p-2 text-gray-600 hover:text-amber-600 transition-colors relative"
                  aria-label="Wishlist"
                >
                  <Heart className="w-5 h-5" />
                  {totalWishlistQuantity > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {totalWishlistQuantity}
                    </span>
                  )}
                </button>
                <button 
                  onClick={handleCartClick}
                  className="p-2 text-gray-600 hover:text-amber-600 transition-colors relative"
                  aria-label="Cart"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {totalCartQuantity > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {totalCartQuantity}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Overlay */}
      {isCartOpen && (
        <CartOverlay onClose={handleCloseCart} />
      )}
    </>
  );
};

export default Header;