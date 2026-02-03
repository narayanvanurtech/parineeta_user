"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';

const ReturnRequestPage = () => {
  const router = useRouter();
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const items = [
    {
      id: 1,
      name: "Pareenita Crimson Romance Palazzo Set",
      size: "M",
      price: "₹6,999",
      eligible: true,
      message: "Eligible for return"
    },
    {
      id: 2,
      name: "Pareenita Royal Blue Anarkali Suit",
      size: "S",
      price: "₹5,500",
      eligible: false,
      message: "Custom tailored - Special conditions apply"
    }
  ];

  const toggleItem = (id: number) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selectedItems.length === 0) {
      return;
    }

    const selectedItemsData = items.filter(item => selectedItems.includes(item.id));
    localStorage.setItem('returnSelectedItems', JSON.stringify(selectedItemsData));
    
    router.push('/return-request2');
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
                  RETURN REQUEST
                </h1>
                <p className="text-xs text-gray-600">Select items you want to return</p>
              </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center space-x-4 md:space-x-6">
                {/* Step 1 */}
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-medium mb-1 text-xs">
                    1
                  </div>
                  <span className="text-xs text-gray-600">Select Items</span>
                </div>

                <div className="w-8 md:w-16 h-0.5 bg-gray-300 -mt-4"></div>

                {/* Step 2 */}
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-medium mb-1 text-xs">
                    2
                  </div>
                  <span className="text-xs text-gray-500">Reason & Details</span>
                </div>

                <div className="w-8 md:w-16 h-0.5 bg-gray-300 -mt-4"></div>

                {/* Step 3 */}
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-medium mb-1 text-xs">
                    3
                  </div>
                  <span className="text-xs text-gray-500">Return Method</span>
                </div>

                <div className="w-8 md:w-16 h-0.5 bg-gray-300 -mt-4"></div>

                {/* Step 4 */}
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-medium mb-1 text-xs">
                    4
                  </div>
                  <span className="text-xs text-gray-500">Review & Submit</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Section - Select Items */}
              <div className="lg:col-span-2">
                <h2 className="text-base font-medium text-gray-900 mb-4">Select Items to Return</h2>

                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="bg-white border border-gray-200 rounded p-4">
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(item.id)}
                          onChange={() => toggleItem(item.id)}
                          className="w-4 h-4 mt-0.5 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                        />
                        <div className="flex-1">
                          <h3 className="text-sm font-medium text-gray-900 mb-1">
                            {item.name}
                          </h3>
                          <p className="text-xs text-gray-600 mb-1">Size: {item.size}</p>
                          <p className="text-sm font-medium text-gray-900 mb-1">{item.price}</p>
                          <p className={`text-xs ${item.eligible ? 'text-green-600' : 'text-orange-600'}`}>
                            {item.message}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Warning Message */}
                {selectedItems.length === 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded p-3 mt-4">
                    <p className="text-xs text-amber-800">
                      Please select at least one item to continue with your return request.
                    </p>
                  </div>
                )}

                {/* Continue Button */}
                <button
                  onClick={handleContinue}
                  disabled={selectedItems.length === 0}
                  className={`mt-4 px-6 py-2 rounded text-sm font-medium transition-colors ${
                    selectedItems.length === 0
                      ? 'bg-amber-300 text-amber-800 cursor-not-allowed'
                      : 'bg-amber-600 text-white hover:bg-amber-700 cursor-pointer'
                  }`}
                >
                  Continue
                </button>
              </div>

              {/* Right Section - Order Summary & Policy */}
              <div className="space-y-4">
                {/* Order Summary */}
                <div className="bg-white border border-gray-200 rounded p-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Order Summary</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Order Number:</span>
                      <span className="text-gray-900 font-medium">PN67890123</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Order Date:</span>
                      <span className="text-gray-900">October 15, 2023</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Total Amount:</span>
                      <span className="text-gray-900 font-medium">₹12,499</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-3">
                    <h4 className="text-xs font-medium text-gray-900 mb-2">Items</h4>
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-gray-900">Pareenita Crimson Romance Palazzo Set</p>
                        <p className="text-xs text-gray-600">Size: M</p>
                        <p className="text-xs text-gray-900">₹6,999</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-900">Pareenita Royal Blue Anarkali Suit</p>
                        <p className="text-xs text-gray-600">Size: S</p>
                        <p className="text-xs text-gray-900">₹5,500</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Return Policy Highlights */}
                <div className="bg-white border border-gray-200 rounded p-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Return Policy Highlights</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-xs font-medium text-gray-900 mb-1">Return Window</h4>
                      <ul className="text-xs text-gray-600 space-y-0.5">
                        <li>• Regular items: 15 days from delivery</li>
                        <li>• Custom tailored items: 7 days, special conditions apply</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-medium text-gray-900 mb-1">Item Condition</h4>
                      <ul className="text-xs text-gray-600 space-y-0.5">
                        <li>• Unworn with original tags attached</li>
                        <li>• Original packaging required</li>
                        <li>• No signs of use, damage or alteration</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-medium text-gray-900 mb-1">Refund Timeline</h4>
                      <ul className="text-xs text-gray-600 space-y-0.5">
                        <li>• 5-7 business days after quality check</li>
                        <li>• Original payment method or store credit</li>
                      </ul>
                    </div>

                    <a href="#" className="text-xs text-amber-600 hover:text-amber-700 inline-block">
                      View Full Return Policy
                    </a>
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

export default ReturnRequestPage;