
"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';

const ReturnReasonDetailsPage = () => {
  const router = useRouter();
  const [returnReason, setReturnReason] = useState('Size/Fit Issues');
  const [specification, setSpecification] = useState('Too tight');
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).slice(0, 5 - uploadedImages.length);
      setUploadedImages([...uploadedImages, ...newImages.map(() => 'uploaded')]);
    }
  };

  const handleContinue = () => {
    const returnData = {
      returnReason,
      specification,
      additionalDetails,
      uploadedImages
    };
    localStorage.setItem('returnReasonData', JSON.stringify(returnData));
    
    router.push('/return-request3');
  };

  const handleBack = () => {
    router.push('/return-request');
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
                <p className="text-xs text-gray-600">Reason & Details</p>
              </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center w-full max-w-3xl">
                {/* Step 1 */}
                <div className="flex flex-col items-center flex-1">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-medium mb-1 text-xs">
                    1
                  </div>
                  <span className="text-xs text-gray-900">Select Items</span>
                </div>

                <div className="flex-1 h-0.5 bg-amber-500 -mt-4"></div>

                {/* Step 2 */}
                <div className="flex flex-col items-center flex-1">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-medium mb-1 text-xs">
                    2
                  </div>
                  <span className="text-xs text-gray-900">Reason & Details</span>
                </div>

                <div className="flex-1 h-0.5 bg-gray-300 -mt-4"></div>

                {/* Step 3 */}
                <div className="flex flex-col items-center flex-1">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-medium mb-1 text-xs">
                    3
                  </div>
                  <span className="text-xs text-gray-500">Return Method</span>
                </div>

                <div className="flex-1 h-0.5 bg-gray-300 -mt-4"></div>

                {/* Step 4 */}
                <div className="flex flex-col items-center flex-1">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-medium mb-1 text-xs">
                    4
                  </div>
                  <span className="text-xs text-gray-500">Review & Submit</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Section - Return Reason Form */}
              <div className="lg:col-span-2">
                <h2 className="text-base font-medium text-gray-900 mb-4">Return Reason & Details</h2>

                {/* Product Info */}
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-1">
                    Pareenita Crimson Romance Palazzo Set
                  </h3>
                  <p className="text-xs text-gray-600">Size: M</p>
                </div>

                {/* Return Reason Dropdown */}
                <div className="mb-4">
                  <label className="block text-xs text-gray-900 mb-2">
                    Return Reason*
                  </label>
                  <select
                    value={returnReason}
                    onChange={(e) => setReturnReason(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                  >
                    <option>Size/Fit Issues</option>
                    <option>Quality Issues</option>
                    <option>Wrong Item Received</option>
                    <option>Damaged Product</option>
                    <option>Changed Mind</option>
                  </select>
                </div>

                {/* Specification Dropdown */}
                <div className="mb-4">
                  <label className="block text-xs text-gray-900 mb-2">
                    Please specify:
                  </label>
                  <select
                    value={specification}
                    onChange={(e) => setSpecification(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                  >
                    <option>Too tight</option>
                    <option>Too loose</option>
                    <option>Too long</option>
                    <option>Too short</option>
                  </select>
                </div>

                {/* Additional Details */}
                <div className="mb-4">
                  <label className="block text-xs text-gray-900 mb-2">
                    Additional Details
                  </label>
                  <textarea
                    value={additionalDetails}
                    onChange={(e) => setAdditionalDetails(e.target.value)}
                    placeholder="Please provide more details about your return reason..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none text-sm"
                  />
                </div>

                {/* Image Upload Section */}
                <div className="bg-white border border-gray-200 rounded p-4 mb-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    Help us understand your concern better
                  </h3>
                  <p className="text-xs text-gray-600 mb-3">
                    Please upload clear photos showing the issue, including close-ups of any defects and fit concerns.
                  </p>

                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      id="file-upload"
                      multiple
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <div className="flex flex-col items-center">
                        <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <p className="text-xs text-gray-600 mb-1">
                          Drag and drop your images here, or click to browse
                        </p>
                        <p className="text-xs text-gray-500">
                          Maximum 5 images, up to 5MB each
                        </p>
                      </div>
                    </label>
                  </div>

                  <p className="text-xs text-gray-500 mt-3 text-center">
                    For fit-related returns, we understand the personal nature of ethnic wear sizing. Photos help our team provide better assistance with exchanges or future purchases.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button 
                    onClick={handleBack}
                    className="px-6 py-2 border border-gray-300 rounded text-gray-900 hover:bg-gray-50 text-sm font-medium transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handleContinue}
                    className="px-6 py-2 bg-amber-600 rounded text-white hover:bg-amber-700 text-sm font-medium transition-colors cursor-pointer"
                  >
                    Continue
                  </button>
                </div>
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

export default ReturnReasonDetailsPage;