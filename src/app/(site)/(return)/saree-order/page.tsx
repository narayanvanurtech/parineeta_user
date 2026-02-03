"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';

const OrderDetailsPage = () => {
  const router = useRouter();

  const handleViewInvoiceClick = () => {
    router.push('/recent-invoice');
  };

  const handleEditAddressClick = () => {
    router.push('/address/edit');
  };

  const handleEditShippingClick = () => {
    router.push('/shipping/edit');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col lg:flex-row">
        <Sidebar />
        
        {/* Main Content */}
        <main className="flex-1 p-3 md:p-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h1 className="text-xl font-normal tracking-widest mb-1">
                  ORDER #54879
                </h1>
                <p className="text-xs text-gray-600">Order placed on March 22, 2021</p>
              </div>
              <button 
                onClick={handleViewInvoiceClick}
                className="text-blue-600 text-xs mt-1 md:mt-0 hover:underline cursor-pointer transition-colors"
              >
                View Invoice →
              </button>
            </div>

            {/* Product Card */}
            <div className="bg-white rounded-lg shadow-sm mb-4">
              <div className="p-4">
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Product Image */}
                  <div className="w-full md:w-24 flex-shrink-0">
                    <div className="bg-gray-100 rounded aspect-[3/4] flex items-center justify-center overflow-hidden">
                      <img
                        src="/Images/lehenga/lehenga-1.jpg"
                        alt="Grey Dress"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <h2 className="text-base font-medium mb-1">Grey Dress</h2>
                        <p className="text-base font-medium mb-1">₹3500.00</p>
                        <p className="text-xs text-gray-600 leading-tight line-clamp-3">
                          Lorem ipsum dolor sit amet consectetur. Amet amet orci semper et diam ut sagittis cras diam. Sed malesuada libero et dapibus penatibus imperdiet placerat sapien.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xs font-medium mb-1">Delivery address</h3>
                        <p className="text-xs text-gray-600">Floyd Miles</p>
                        <p className="text-xs text-gray-600">7363 Cynthia Pass</p>
                        <p className="text-xs text-gray-600">Toronto, ON N3Y 4H8</p>
                        <button 
                          onClick={handleEditAddressClick}
                          className="text-red-800 text-xs mt-1 hover:underline cursor-pointer transition-colors"
                        >
                          Edit
                        </button>
                      </div>

                      <div>
                        <h3 className="text-xs font-medium mb-1">Shipping updates</h3>
                        <p className="text-xs text-gray-600">olivia@untitledui.com</p>
                        <p className="text-xs text-gray-600">9291021033</p>
                        <button 
                          onClick={handleEditShippingClick}
                          className="text-red-800 text-xs mt-1 hover:underline cursor-pointer transition-colors"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Bar */}
                <div className="mt-6">
                  <p className="text-xs text-gray-600 mb-3">Preparing to ship on March 24, 2021</p>
                  
                  <div className="relative">
                    {/* Progress Bar */}
                    <div className="h-1 bg-gray-200 rounded">
                      <div className="h-1 bg-red-800 rounded w-2/3"></div>
                    </div>

                    {/* Status Points */}
                    <div className="flex justify-between mt-3">
                      <div className="text-center">
                        <div className="text-xs font-medium text-red-900 mb-1">Order placed</div>
                        <div className="text-xs text-gray-500">12th Aug, 2024</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xs font-medium text-red-900 mb-1">Processing</div>
                        <div className="text-xs text-gray-500">15th Aug, 2024</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xs font-medium text-gray-400 mb-1">Shipped</div>
                        <div className="text-xs text-gray-400">16th Aug, 2024</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xs font-medium text-gray-400 mb-1">Delivery</div>
                        <div className="text-xs text-gray-400">18th Aug, 2024</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Billing and Payment Section */}
            <div className="bg-amber-50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Billing Address */}
                <div>
                  <h3 className="font-medium mb-2 text-sm">Billing address</h3>
                  <p className="text-xs text-gray-600">Floyd Miles</p>
                  <p className="text-xs text-gray-600">7363 Cynthia Pass</p>
                  <p className="text-xs text-gray-600">Toronto, ON N3Y 4H8</p>
                </div>

                {/* Payment Information */}
                <div>
                  <h3 className="font-medium mb-2 text-sm">Payment information</h3>
                  <div className="flex items-center gap-2">
                    <div className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                      VISA
                    </div>
                    <span className="text-xs text-gray-600">Ending with 4242</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Expires 02 / 24</p>
                </div>
              </div>

              {/* Order Summary */}
              <div className="border-t border-amber-200 pt-4">
                <div className="max-w-sm ml-auto space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900">₹ 34000.00</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Shipping</span>
                    <span className="text-gray-900">₹ 500.00</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Tax</span>
                    <span className="text-gray-900">₹ 500.00</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium pt-2 border-t border-amber-200">
                    <span className="text-gray-900">Order total</span>
                    <span className="text-red-600">₹3500.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default OrderDetailsPage;