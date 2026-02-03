"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';

const ReturnReviewSubmitPage = () => {
  const router = useRouter();
  const [agreedToReturn, setAgreedToReturn] = useState(false);
  const [agreedToDataProcessing, setAgreedToDataProcessing] = useState(false);

  const handleBackClick = () => {
    router.push('/return-request2');
  };

  const handleSubmitReturnRequest = () => {
    if (!agreedToReturn || !agreedToDataProcessing) {
      return;
    }

    const returnRequestData = {
      agreedToReturn,
      agreedToDataProcessing,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('returnRequestData', JSON.stringify(returnRequestData));
    
    router.push('/return/confirmation');
  };

  const handleViewReturnPolicy = () => {
    router.push('/return-policy');
  };

  const handleViewPrivacyPolicy = () => {
    router.push('/privacy-policy');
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
                <p className="text-xs text-gray-600">Review & Submit</p>
              </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center w-full max-w-3xl">
                {/* Step 1 */}
                <div className="flex flex-col items-center flex-1">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-medium mb-1 text-xs">
                    ✓
                  </div>
                  <span className="text-xs text-gray-900">Select Items</span>
                </div>

                <div className="flex-1 h-0.5 bg-amber-500 -mt-4"></div>

                {/* Step 2 */}
                <div className="flex flex-col items-center flex-1">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-medium mb-1 text-xs">
                    ✓
                  </div>
                  <span className="text-xs text-gray-900">Reason & Details</span>
                </div>

                <div className="flex-1 h-0.5 bg-amber-500 -mt-4"></div>

                {/* Step 3 */}
                <div className="flex flex-col items-center flex-1">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-medium mb-1 text-xs">
                    ✓
                  </div>
                  <span className="text-xs text-gray-900">Return Method</span>
                </div>

                <div className="flex-1 h-0.5 bg-amber-500 -mt-4"></div>

                {/* Step 4 */}
                <div className="flex flex-col items-center flex-1">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-medium mb-1 text-xs">
                    4
                  </div>
                  <span className="text-xs text-gray-900">Review & Submit</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Section - Review & Submit */}
              <div className="lg:col-span-2">
                <h2 className="text-base font-medium text-gray-900 mb-4">Review & Submit</h2>

                {/* Items to Return */}
                <div className="bg-white border border-gray-200 rounded p-4 mb-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Items to Return</h3>
                  
                  <div>
                    <h4 className="text-sm text-gray-900 mb-1">Pareenita Crimson Romance Palazzo Set</h4>
                    <p className="text-xs text-gray-600 mb-1">Size: M</p>
                    <p className="text-sm text-gray-900 mb-2">₹6,999</p>
                    <p className="text-xs text-gray-600">
                      <span className="font-medium">Return Reason:</span> Size/Fit Issues
                    </p>
                  </div>
                </div>

                {/* Return Details */}
                <div className="bg-white border border-gray-200 rounded p-4 mb-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Return Details</h3>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Return Method:</span>
                      <span className="text-xs text-gray-900 font-medium">Schedule Pickup</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Refund Preference:</span>
                      <span className="text-xs text-gray-900 font-medium">Original Payment Method</span>
                    </div>
                  </div>
                </div>

                {/* Estimated Refund */}
                <div className="bg-white border border-gray-200 rounded p-4 mb-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Estimated Refund</h3>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Subtotal:</span>
                      <span className="text-xs text-gray-900">₹6,999</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Pickup Fee:</span>
                      <span className="text-xs text-red-600">-₹100</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                      <span className="text-sm font-medium text-gray-900">Estimated Refund Total:</span>
                      <span className="text-sm font-medium text-gray-900">₹6,899</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-3 italic">
                    Final refund amount may vary based on item condition assessment.
                  </p>
                </div>

                {/* Agreement Checkboxes */}
                <div className="space-y-3 mb-4">
                  <label className="flex items-start cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreedToReturn}
                      onChange={(e) => setAgreedToReturn(e.target.checked)}
                      className="w-4 h-4 mt-0.5 mr-3 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                    />
                    <span className="text-xs text-gray-700">
                      I confirm that the items being returned are in original condition, unworn, with all tags attached, and in original packaging. I have read and agree to the{' '}
                      <button 
                        onClick={handleViewReturnPolicy}
                        className="text-amber-600 hover:text-amber-700 underline transition-colors"
                      >
                        Return Policy
                      </button>.
                    </span>
                  </label>

                  <label className="flex items-start cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreedToDataProcessing}
                      onChange={(e) => setAgreedToDataProcessing(e.target.checked)}
                      className="w-4 h-4 mt-0.5 mr-3 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                    />
                    <span className="text-xs text-gray-700">
                      I consent to the processing of my personal data for handling this return request in accordance with the{' '}
                      <button 
                        onClick={handleViewPrivacyPolicy}
                        className="text-amber-600 hover:text-amber-700 underline transition-colors"
                      >
                        Privacy Policy
                      </button>.
                    </span>
                  </label>
                </div>

                {/* Next Steps */}
                <div className="bg-amber-50 border border-amber-200 rounded p-4 mb-4">
                  <div className="flex items-start">
                    <svg className="w-4 h-4 text-amber-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div className="flex-1">
                      <h3 className="text-xs font-medium text-amber-900 mb-2">Next Steps</h3>
                      <ul className="text-xs text-amber-800 space-y-1">
                        <li>Submit your return request</li>
                        <li>Receive confirmation email with return details</li>
                        <li>Prepare items and wait for pickup</li>
                        <li>We will process your return after quality check</li>
                        <li>Receive your refund within 5-7 business days</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Need Help */}
                <div className="bg-gray-50 border border-gray-200 rounded p-3 mb-4">
                  <p className="text-xs text-gray-700 mb-1">
                    <span className="font-medium">Need help?</span> Contact our dedicated return support team.
                  </p>
                  <p className="text-xs text-amber-600">WhatsApp: +91 98765 43210</p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button 
                    onClick={handleBackClick}
                    className="px-6 py-2 border border-gray-300 rounded text-gray-900 hover:bg-gray-50 text-sm font-medium transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handleSubmitReturnRequest}
                    disabled={!agreedToReturn || !agreedToDataProcessing}
                    className={`flex-1 px-6 py-2 rounded text-sm font-medium transition-colors ${
                      agreedToReturn && agreedToDataProcessing
                        ? 'bg-amber-600 text-white hover:bg-amber-700 cursor-pointer'
                        : 'bg-amber-300 text-amber-800 cursor-not-allowed'
                    }`}
                  >
                    Submit Return Request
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

                    <button 
                      onClick={handleViewReturnPolicy}
                      className="text-xs text-amber-600 hover:text-amber-700 inline-block transition-colors"
                    >
                      View Full Return Policy
                    </button>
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

export default ReturnReviewSubmitPage;