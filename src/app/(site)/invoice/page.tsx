"use client"
import React from 'react';

const InvoiceTemplatePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col lg:flex-row">
        {/* Main Content */}
        <main className="flex-1 p-2 md:p-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
              <div>
                <h1 className="text-lg font-normal tracking-widest mb-0.5">
                  INVOICE DETAILS
                </h1>
                <p className="text-xs text-gray-600">INV-PAR-2025-0847</p>
              </div>
            </div>

            {/* Invoice Content */}
            <div className="bg-white shadow-md">
              {/* Gold Header Bar */}
              <div className="h-0.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500"></div>

              {/* Main Invoice Content */}
              <div className="p-3 md:p-4">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start mb-4">
                  {/* Company Logo & Details */}
                  <div className="mb-3 md:mb-0">
                    <div className="flex items-center gap-1 mb-2">
                      <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center">
                        <span className="text-amber-600 font-bold text-xs">P</span>
                      </div>
                      <div>
                        <h1 className="text-base font-bold text-amber-600">PAREENITA</h1>
                        <p className="text-xs text-gray-500">Ethnic Wear Excellence</p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 space-y-0.5">
                      <p className="font-medium">Pareenita Ethnic Wear Pvt. Ltd.</p>
                      <p>Plot No. 123A, Banjara Anaan Road</p>
                      <p>Bhagatsingh - Odisha - 751024</p>
                      <p>GSTIN: 21AABCP1234F1Z5</p>
                    </div>
                  </div>

                  {/* Invoice Details */}
                  <div className="text-right">
                    <h2 className="text-lg font-bold text-gray-800 mb-2">INVOICE</h2>
                    <div className="text-xs space-y-0.5">
                      <p className="text-amber-600 font-semibold">INV-PAR-2025-0847</p>
                      <div className="flex justify-end gap-2 text-gray-600">
                        <span>Date:</span>
                        <span className="font-medium">15 Apr, 2025</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bill To & Ship To Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 bg-gray-50 p-3 rounded">
                  {/* Bill To */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-700 mb-1">Bill To</h3>
                    <div className="text-xs text-gray-600 space-y-0.5">
                      <p className="font-semibold text-gray-900">Priya Sharma</p>
                      <p>Flat No. 304, Sunset Apartments</p>
                      <p>Plot No. 45, Sahaed Nagar</p>
                      <p>Bhubaneswar - Odisha - 751007</p>
                    </div>
                  </div>

                  {/* Ship To */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-700 mb-1">Ship To</h3>
                    <div className="text-xs text-gray-600 space-y-0.5">
                      <p className="font-semibold text-gray-900">Priya Sharma</p>
                      <p>Flat No. 304, Sunset Apartments</p>
                      <p>Plot No. 45, Sahaed Nagar</p>
                      <p>Bhubaneswar - Odisha - 751007</p>
                    </div>
                  </div>
                </div>

                {/* Invoice Items Table */}
                <div className="mb-4 overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-gray-100 border-b border-gray-300">
                        <th className="text-left py-1 px-2 font-semibold text-gray-700">Product</th>
                        <th className="text-center py-1 px-2 font-semibold text-gray-700">HSN</th>
                        <th className="text-center py-1 px-2 font-semibold text-gray-700">Qty</th>
                        <th className="text-right py-1 px-2 font-semibold text-gray-700">Price</th>
                        <th className="text-right py-1 px-2 font-semibold text-gray-700">Disc</th>
                        <th className="text-right py-1 px-2 font-semibold text-gray-700">Taxable</th>
                        <th className="text-right py-1 px-2 font-semibold text-gray-700">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Item 1 */}
                      <tr className="border-b border-gray-200">
                        <td className="py-2 px-2">
                          <p className="font-medium text-gray-900 text-xs">Pareenita Crimson Romance Palazzo Set</p>
                          <p className="text-xs text-gray-500">Pure Silk | Size: M</p>
                        </td>
                        <td className="text-center py-2 px-2 text-gray-600">6204</td>
                        <td className="text-center py-2 px-2 text-gray-600">1</td>
                        <td className="text-right py-2 px-2 text-gray-600">₹6,999</td>
                        <td className="text-right py-2 px-2 text-gray-600">₹500</td>
                        <td className="text-right py-2 px-2 text-gray-600">₹6,499</td>
                        <td className="text-right py-2 px-2 font-semibold text-gray-900">₹7,670</td>
                      </tr>

                      {/* Item 2 */}
                      <tr className="border-b border-gray-200">
                        <td className="py-2 px-2">
                          <p className="font-medium text-gray-900 text-xs">Pareenita Crimson Romance Palazzo Set</p>
                          <p className="text-xs text-gray-500">Pure Silk | Size: M</p>
                        </td>
                        <td className="text-center py-2 px-2 text-gray-600">6204</td>
                        <td className="text-center py-2 px-2 text-gray-600">1</td>
                        <td className="text-right py-2 px-2 text-gray-600">₹6,999</td>
                        <td className="text-right py-2 px-2 text-gray-600">₹500</td>
                        <td className="text-right py-2 px-2 text-gray-600">₹6,499</td>
                        <td className="text-right py-2 px-2 font-semibold text-gray-900">₹7,670</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Payment & Invoice Summary Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  {/* Payment & Order Details */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-800 mb-2">Payment Details</h3>
                    
                    <div className="text-xs text-gray-600 space-y-1">
                      <div className="flex justify-between">
                        <span>Method:</span>
                        <span className="font-medium">UPI</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="font-medium">Paid</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Txn ID:</span>
                        <span className="font-medium">UPI/2578342024</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Order No:</span>
                        <span className="font-medium">ORD-PAR-2025-2145</span>
                      </div>
                    </div>
                  </div>

                  {/* Invoice Summary */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-800 mb-2">Invoice Summary</h3>
                    <div className="bg-gray-50 p-3 rounded space-y-1">
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>Subtotal:</span>
                        <span className="font-medium">₹13,998</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>Discount:</span>
                        <span className="font-medium text-green-600">-₹500</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>Taxable Amt:</span>
                        <span className="font-medium">₹13,697</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>GST (18%):</span>
                        <span className="font-medium">₹1,620</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-gray-900 pt-1 border-t border-gray-300">
                        <span>Grand Total:</span>
                        <span>₹15,118</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-gray-200">
                  {/* Return Policy */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-800 mb-1">Return Policy</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      15-day return policy for unused items in original packaging.
                    </p>
                  </div>

                  {/* Customer Support */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-800 mb-1">Support</h3>
                    <div className="text-xs text-gray-600 space-y-0.5">
                      <p>WhatsApp: +91 98765 43210</p>
                      <p>Email: support@pareenita.com</p>
                    </div>
                  </div>
                </div>

                {/* Thank You Message */}
                <div className="mt-3 text-center">
                  <p className="text-amber-600 font-medium mb-1 text-xs">
                    Thank you for choosing Pareenita
                  </p>
                  <div className="flex justify-center gap-2 text-xs text-gray-500">
                    <a href="#" className="hover:text-amber-600">www.pareenita.com</a>
                    <a href="#" className="hover:text-amber-600">@pareenita.official</a>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Digitally generated invoice
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default InvoiceTemplatePage;