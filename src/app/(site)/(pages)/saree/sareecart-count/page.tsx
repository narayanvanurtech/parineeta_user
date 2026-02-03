"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Minus, Plus } from 'lucide-react';
import Image from 'next/image';

export default function ShoppingCart() {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [orderNote, setOrderNote] = useState('');
  const pricePerItem = 2299.00;

  const handleIncrement = () => setQuantity(quantity + 1);
  const handleDecrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleCheckout = () => {
    // Redirect to checkout page
    router.push('/saree/sareeby-now');
  };

  const handleContinueShopping = () => {
    // Redirect back to products page
    router.push('/saree');
  };

  const totalPrice = (pricePerItem * quantity).toFixed(2);

  return (
    <div className="min-h-screen bg-white">
      {/* Cart Header */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <h1 className="text-lg sm:text-xl font-normal tracking-wider text-gray-900">CART</h1>
            <button 
              onClick={handleContinueShopping}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Cart Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Cart Item */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pb-6 border-b border-gray-100">
          {/* Product Image */}
          <div className="w-full sm:w-32 md:w-36 flex-shrink-0">
            <div className="aspect-[3/4] bg-gray-100 rounded overflow-hidden">
              <Image
                src="/sareecart.png"
                alt="Women Cotton Off White Embroidered Kurta Sharara Dupatta"
                width={144}
                height={192}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col h-full">
              <div className="flex-1">
                <h2 className="text-sm sm:text-base text-gray-900 mb-2 leading-relaxed">
                  Women Cotton Off White Embroidered Kurta Sharara Dupatta
                </h2>
                <p className="text-lg sm:text-xl font-normal text-gray-900 mb-3">
                  Rs. {pricePerItem.toFixed(2)}
                </p>
                <p className="text-xs text-gray-500 tracking-wide mb-4">
                  XS/36 / OFF WHITE
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded">
                  <button
                    onClick={handleDecrement}
                    className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} className="text-gray-600" />
                  </button>
                  <span className="w-10 sm:w-12 text-center text-sm text-gray-900">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} className="text-gray-600" />
                  </button>
                </div>
                <button className="text-xs sm:text-sm text-gray-700 hover:text-gray-900 underline underline-offset-2">
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Order Note Section */}
        <div className="mt-6 sm:mt-8">
          <label htmlFor="orderNote" className="block text-sm text-gray-700 mb-2">
            Add order note
          </label>
          <textarea
            id="orderNote"
            value={orderNote}
            onChange={(e) => setOrderNote(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400 resize-none"
            rows={3}
            placeholder="Special instructions for your order..."
          />
        </div>

        {/* Shipping Note */}
        <p className="text-xs sm:text-sm text-gray-500 mt-4">
          Taxes and shipping calculated at checkout
        </p>
      </div>

      {/* Checkout Button - Fixed at bottom on mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 sm:relative sm:border-t-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button 
            onClick={handleCheckout}
            className="w-full bg-gray-900 text-white py-4 rounded hover:bg-gray-800 transition-colors flex items-center justify-center gap-3 text-sm sm:text-base tracking-wider"
          >
            <span className='cursor-pointer'>CHECKOUT</span>
            <span className="flex items-center gap-1">
              <span className="text-xl">•</span>
              <span>RS. {totalPrice}</span>
            </span>
          </button>
        </div>
      </div>

      {/* Spacer for fixed button on mobile */}
      <div className="h-20 sm:hidden"></div>
    </div>
  );
}