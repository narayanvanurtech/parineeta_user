"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const AddToCartPage = () => {
  const [quantity, setQuantity] = useState(2);
  const [discountCode, setDiscountCode] = useState('');
  const [giftBagAdded, setGiftBagAdded] = useState(false);
  const [organizerAdded, setOrganizerAdded] = useState(false);
  const router = useRouter();

  const pricePerItem = 1349;
  const subtotal = quantity * pricePerItem;

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  // Function to handle Checkout button click
  const handleCheckout = () => {
    router.push('/jewellery/Add-cart');
  };

  // Function to handle Continue Shopping button click
  const handleContinueShopping = () => {
    router.push('/jewellery');
  };

  // Function to handle Cancel/Close button click - redirect to home page
  const handleClose = () => {
    router.push('/jewellery/Ringsection'); // Redirect to home page
  };

  // Function to handle Remove item button click
  // const handleRemoveItem = () => {
  //   router.push('/');
  // };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-white px-8 py-6 flex items-center justify-between border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
          <button 
            onClick={handleClose} // Added click handler for close button
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Close cart and return to home"
          >
            <span className="text-xl leading-none text-gray-600">×</span>
          </button>
        </div>

        <div className="px-8 py-6">
          {/* Cart Item */}
          <div className="flex gap-6 pb-8 border-b border-gray-200 relative">
            {/* <button 
              onClick={handleRemoveItem}
              className="absolute top-0 right-0 text-gray-500 hover:text-gray-700 cursor-pointer w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
              aria-label="Remove item from cart"
            >
              <span className="text-xl">×</span>
            </button> */}
            
            <img 
              src="/Images/jewellery/Ring-gold-3.png"
              alt="Product"
              className="w-24 h-24 object-cover flex-shrink-0 rounded-lg"
            />
            
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 pr-8">
                Fringes Bloom In Fringe Statement Choker Set
              </h3>
              
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button 
                    onClick={decrementQuantity}
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 text-lg cursor-pointer rounded-l-lg transition-colors"
                  >
                    −
                  </button>
                  <span className="w-12 h-10 flex items-center justify-center border-l border-r border-gray-300 text-base font-medium">
                    {quantity}
                  </span>
                  <button 
                    onClick={incrementQuantity}
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 text-lg cursor-pointer rounded-r-lg transition-colors"
                  >
                    +
                  </button>
                </div>
                
                <p className="text-xl font-bold text-gray-900">₹ {subtotal.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Make your order extra special */}
          <div className="mt-8">
            <h2 className="text-center text-gray-800 text-xl mb-6 font-serif italic">
              Make your order <span className="font-bold">extra special</span>
            </h2>

            {/* Gift Bag */}
            <div className="flex items-center gap-4 bg-gray-50 p-4 mb-4 rounded-lg hover:bg-gray-100 transition-colors">
              <img 
                src="/Images/jewellery/Ring-gold-1.png"
                alt="Gift Bag"
                className="w-16 h-16 object-cover flex-shrink-0 rounded-lg"
              />
              <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900">Gift Bag</h3>
                <p className="text-sm text-gray-600 mt-1">₹ 50</p>
              </div>
              <button 
                onClick={() => setGiftBagAdded(!giftBagAdded)}
                className={`cursor-pointer px-6 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  giftBagAdded 
                    ? 'bg-green-600 text-white hover:bg-green-700' 
                    : 'bg-yellow-500 text-white hover:bg-yellow-600'
                }`}
              >
                {giftBagAdded ? 'ADDED' : 'ADD'}
              </button>
            </div>

            {/* Jewellery Organizer */}
            <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors">
              <img 
                src="/Images/jewellery/Ring-gold-2.png"
                alt="Jewellery Organizer"
                className="w-16 h-16 object-cover flex-shrink-0 rounded-lg"
              />
              <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900">Jewellery Organizer</h3>
                <p className="text-sm text-gray-600 mt-1">Keep your jewellery organized and safe</p>
              </div>
              <button 
                onClick={() => setOrganizerAdded(!organizerAdded)}
                className={`cursor-pointer px-6 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  organizerAdded 
                    ? 'bg-green-600 text-white hover:bg-green-700' 
                    : 'bg-yellow-500 text-white hover:bg-yellow-600'
                }`}
              >
                {organizerAdded ? 'ADDED' : 'ADD'}
              </button>
            </div>
          </div>

          {/* Discount Code */}
          <div className="mt-8">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Enter discount code"
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 text-sm placeholder-gray-400 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 rounded-lg"
              />
              <button className="cursor-pointer px-8 py-3 bg-gray-800 text-white text-sm font-semibold hover:bg-gray-900 rounded-lg transition-colors">
                Apply
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-base text-gray-700">Subtotal</span>
                <span className="text-base font-semibold text-gray-900">₹ {subtotal.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-base text-gray-700">Shipping</span>
                <span className="text-base text-gray-500">Calculated at checkout</span>
              </div>

              {/* Add gift bag cost if added */}
              {giftBagAdded && (
                <div className="flex justify-between items-center">
                  <span className="text-base text-gray-700">Gift Bag</span>
                  <span className="text-base font-semibold text-gray-900">₹ 50</span>
                </div>
              )}

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-gray-900">
                    ₹ {(subtotal + (giftBagAdded ? 50 : 0)).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              {/* Checkout Button */}
              <button 
                onClick={handleCheckout}
                className="cursor-pointer w-full bg-yellow-500 text-white py-4 text-lg font-semibold hover:bg-yellow-600 rounded-lg transition-colors shadow-md hover:shadow-lg"
              >
                Proceed to Checkout
              </button>

              {/* Continue Shopping Button */}
              <button 
                onClick={handleContinueShopping}
                className="cursor-pointer w-full bg-gray-100 text-gray-800 py-4 text-lg font-semibold hover:bg-gray-200 rounded-lg transition-colors border border-gray-300"
              >
                Continue Shopping
              </button>

              {/* Close/Cancel Button */}
              <button 
                onClick={handleClose}
                className="cursor-pointer w-full bg-white text-gray-600 py-3 text-base font-medium hover:bg-gray-50 rounded-lg transition-colors border border-gray-300 hover:text-gray-800"
              >
                Cancel and Return to Home
              </button>
            </div>

            {/* Extra Info */}
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-sm text-gray-700 text-center">
                *Extra 5% off on Prepaid orders. Free shipping on orders above ₹2000.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddToCartPage;
