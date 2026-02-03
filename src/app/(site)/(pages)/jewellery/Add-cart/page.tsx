"use client"
import React, { useState } from 'react';
import { Heart, Share2, Minus, Plus, ChevronUp } from 'lucide-react';
import { useRouter } from 'next/navigation';

// Define TypeScript interface for AccordionSection props
interface AccordionSectionProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

export default function ProductPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [expandedSection, setExpandedSection] = useState('about');
  const router = useRouter();

  const images = [
    '/Images/jewellery/Ring-gold-3.png',
    '/Images/jewellery/Ring-gold-4.png',
    '/Images/jewellery/Ring-gold-5.png',
    '/Images/jewellery/Ring-gold-6.png',
  ];

  const frequentlyBoughtProducts = [
    { id: 1, name: 'Fringes Bloom In Fringe Statement Choker Set', price: 1349, checked: true, image: '/Images/jewellery/Ring-gold-5.png'},
    { id: 2, name: 'Fringes Day In Fringe Earrings', price: 739, checked: true, image: '/Images/jewellery/Ring-gold-6.png' },
    { id: 3, name: 'Fringes Dangling Ring', price: 449, checked: true, image: '/Images/jewellery/Ring-gold-7.png' },
  ];

  // Function to handle Buy Now click
  const handleBuyNow = () => {
    router.push('/Payment');
  };

  // Function to handle Add to Cart click
  const handleAddToCart = () => {
    // You can save product data to localStorage, context, or state management here
    const cartItem = {
      name: 'Fringes Bloom In Fringe Statement Choker Set',
      price: 1349,
      originalPrice: 2249,
      discount: 40,
      quantity: quantity,
      image: images[selectedImage]
    };
    
    // Save to localStorage (optional)
    localStorage.setItem('cartItem', JSON.stringify(cartItem));
    
    // Redirect to cart page
    router.push('/Goto-cart');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Image Gallery */}
          <div className="flex gap-4">
            {/* Thumbnail Column */}
            <div className="flex flex-col gap-3">
              <button className="w-14 h-14 border-2 border-transparent hover:border-gray-300 rounded">
                <ChevronUp className="w-full h-full text-gray-400" />
              </button>
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-14 h-14 border-2 rounded overflow-hidden ${
                    selectedImage === idx ? 'border-gray-800' : 'border-gray-200'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 bg-orange-50 rounded-lg overflow-hidden relative" style={{ width: '700px', height: '500px' }}>
              <img
                src={images[selectedImage]}
                alt="Fringes Bloom In Fringe Statement Choker Set"
                className="w-full h-full object-cover"
              />
              
              {/* Wishlist and Share Buttons - Positioned at top right of image */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <button className="bg-white/90 backdrop-blur-sm border border-gray-200 p-2 rounded-full hover:bg-white hover:shadow-md transition-all duration-200 flex items-center justify-center cursor-pointer">
                  <Heart className="w-4 h-4 text-gray-700" />
                </button>
                <button className="bg-white/90 backdrop-blur-sm border border-gray-200 p-2 rounded-full hover:bg-white hover:shadow-md transition-all duration-200 flex items-center justify-center cursor-pointer">
                  <Share2 className="w-4 h-4 text-gray-700" />
                </button>
              </div>
              
              <button className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1.5 rounded text-xs flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Zoom the image with mouse
              </button>
            </div>
          </div>

          {/* Right Column - Product Details */}
          <div className="space-y-4">
            <div>
              <h1 className="text-xl font-semibold text-gray-900 mb-1">
                Fringes Bloom In Fringe Statement Choker Set
              </h1>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl font-bold text-gray-900">₹ 1,349</span>
                <span className="text-base text-gray-400 line-through">MRP: ₹ 2,249</span>
                <span className="text-red-600 font-semibold text-sm">-40%</span>
              </div>
              <p className="text-xs text-gray-500">Inclusive of all taxes</p>
            </div>

            {/* Quantity Selector and Action Buttons in one row */}
            <div className="flex items-center gap-3">
              {/* Quantity Selector */}
              <div className="flex items-center border border-gray-300 rounded">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 hover:bg-gray-50 cursor-pointer" 
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-4 py-1.5 border-x border-gray-300 text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 hover:bg-gray-50 cursor-pointer" 
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>

              {/* Buy Now and Add to Cart Buttons - Side by Side */}
              <div className="flex flex-1 gap-3">
                {/* Buy Now Button - Updated with navigation */}
                <button 
                  onClick={handleBuyNow}
                  className="flex-1 bg-red-900 text-white py-2.5 rounded hover:bg-red-800 transition-colors font-medium text-sm cursor-pointer" 
                >
                  BUY IT NOW
                </button>

                {/* Add to Cart Button - Updated with navigation */}
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-gray-800 text-white py-2.5 rounded hover:bg-gray-700 transition-colors font-medium text-sm cursor-pointer"
                >
                  ADD TO CART
                </button>
              </div>
            </div>

            <p className="text-xs text-gray-600 border-t pt-3">
              This feature is only valid for domestic deliveries. For international deliveries, expect your package within 7-10 days.
            </p>

            {/* Product Information Accordion */}
            <div className="border-t pt-4 space-y-3">
              <AccordionSection
                title="ABOUT PRODUCT"
                isExpanded={expandedSection === 'about'}
                onToggle={() => setExpandedSection(expandedSection === 'about' ? '' : 'about')}
              >
                <div className="space-y-3 text-xs text-gray-700">
                  <p>
                    A harmonious blend of elegance and fluidity, the Bloom in Fringe Statement Choker Set is designed for the woman who sways through life with effortless charm...
                  </p>
                  <ul className="space-y-1 ml-4">
                    <li>• Weight (Gms): 38</li>
                    <li>• Size (LxWxH): 11.68X3.5</li>
                    <li>• Material: Brass</li>
                    <li>• Plating: Oxidized Gold</li>
                    <li>• Color: Gold</li>
                    <li>• SKU: Package: 1 Necklace, 2 Earrings</li>
                    <li>• Product Code: 60010346449</li>
                  </ul>
                </div>
              </AccordionSection>

              <AccordionSection
                title="AVAILABLE OFFERS"
                isExpanded={expandedSection === 'offers'}
                onToggle={() => setExpandedSection(expandedSection === 'offers' ? '' : 'offers')}
              >
                <div className="text-xs text-gray-700">
                  <p>Special offers will be displayed here</p>
                </div>
              </AccordionSection>

              <AccordionSection
                title="SHIPPING POLICY"
                isExpanded={expandedSection === 'shipping'}
                onToggle={() => setExpandedSection(expandedSection === 'shipping' ? '' : 'shipping')}
              >
                <div className="text-xs text-gray-700">
                  <p>Shipping information will be displayed here</p>
                </div>
              </AccordionSection>

              <AccordionSection
                title="RETURNS POLICY"
                isExpanded={expandedSection === 'returns'}
                onToggle={() => setExpandedSection(expandedSection === 'returns' ? '' : 'returns')}
              >
                <div className="text-xs text-gray-700">
                  <p>Returns policy information will be displayed here</p>
                </div>
              </AccordionSection>

              <AccordionSection
                title="IMPORTER/MARKETEER/PACKER DETAILS"
                isExpanded={expandedSection === 'importer'}
                onToggle={() => setExpandedSection(expandedSection === 'importer' ? '' : 'importer')}
              >
                <div className="text-xs text-gray-700">
                  <p>Importer details will be displayed here</p>
                </div>
              </AccordionSection>
            </div>
          </div>
        </div>

        {/* Frequently Bought Together Section */}
        <div className="mt-12 border-t pt-6">
          <h2 className="text-lg font-semibold mb-3">FREQUENTLY BOUGHT TOGETHER</h2>
          <p className="text-xs text-gray-600 mb-4">Save extra 20% buying these products together</p>
          
          <div className="flex flex-wrap gap-3 mb-4">
            {frequentlyBoughtProducts.map((product, idx) => (
              <React.Fragment key={product.id}>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    defaultChecked={product.checked}
                    className="w-3 h-3 cursor-pointer" 
                  />
                  <div className="w-20 h-20 bg-gray-100 rounded">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                </div>
                {idx < frequentlyBoughtProducts.length - 1 && (
                  <Plus className="w-5 h-5 text-gray-400 self-center" /> 
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="text-base">
              Total price: <span className="line-through text-gray-400">₹ 3,500</span>{' '}
              <span className="font-bold text-gray-900">₹ 1,963</span>
            </div>
            <button className="bg-orange-400 text-white px-4 py-1.5 rounded hover:bg-orange-500 transition-colors text-sm cursor-pointer">
              ADD SELECTED TO CART
            </button>
          </div>

          <div className="mt-3 space-y-1">
            {frequentlyBoughtProducts.map((product) => (
              <div key={product.id} className="flex items-center gap-1 text-xs">
                <input type="checkbox" defaultChecked={product.checked} className="w-3 h-3 cursor-pointer" />
                <span className="text-gray-700">{product.name}</span>
                <span className="text-gray-900 font-semibold">₹ {product.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Fixed AccordionSection component with TypeScript
function AccordionSection({ title, isExpanded, onToggle, children }: AccordionSectionProps) {
  return (
    <div className="border-b">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-3 text-left font-medium text-gray-900 hover:text-gray-700 text-sm cursor-pointer" 
      >
        <span>{title}</span>
        <ChevronUp
          className={`w-4 h-4 transition-transform ${isExpanded ? '' : 'rotate-180'}`} 
        />
      </button>
      {isExpanded && <div className="pb-3">{children}</div>}
    </div>
  );
}