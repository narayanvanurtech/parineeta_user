"use client";
import React, { useState } from 'react';
import { Copy, Check, Sparkles, Gift } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: string;
  category: 'saree' | 'jewellery' | 'both';
  validUntil: string;
  minPurchase?: string;
  gradient: string;
}

const CouponsPage: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const coupons: Coupon[] = [
    {
      id: '1',
      code: 'SAREE50',
      title: 'Festive Saree Sale',
      description: 'Get 50% off on all designer sarees',
      discount: '50% OFF',
      category: 'saree',
      validUntil: 'Dec 31, 2025',
      minPurchase: '₹2,999',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      id: '2',
      code: 'JEWEL30',
      title: 'Gold Jewellery Bonanza',
      description: 'Flat 30% off on gold and diamond jewellery',
      discount: '30% OFF',
      category: 'jewellery',
      validUntil: 'Dec 25, 2025',
      minPurchase: '₹5,999',
      gradient: 'from-amber-500 to-yellow-500'
    },
    {
      id: '3',
      code: 'WEDDING20',
      title: 'Wedding Collection',
      description: 'Save 20% on bridal sarees and jewellery sets',
      discount: '20% OFF',
      category: 'both',
      validUntil: 'Jan 15, 2026',
      minPurchase: '₹10,000',
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const getCategoryBadge = (category: string) => {
    const badges = {
      saree: 'bg-pink-100 text-pink-700',
      jewellery: 'bg-amber-100 text-amber-700',
      both: 'bg-purple-100 text-purple-700'
    };
    return badges[category as keyof typeof badges];
  };

  const getCategoryIcon = (category: string) => {
    return category === 'both' ? <Gift className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col lg:flex-row">
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-3 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full mb-4 shadow-lg">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Exclusive Coupons
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Save more on your favorite sarees and jewellery with our special discount codes
              </p>
            </div>

            {/* Coupons Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coupons.map((coupon) => (
                <div
                  key={coupon.id}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-dashed border-gray-200 hover:border-purple-300 transform hover:-translate-y-1"
                >
                  {/* Discount Badge */}
                  <div className={`bg-gradient-to-r ${coupon.gradient} text-white px-4 py-3`}>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">{coupon.discount}</span>
                      <div className={`px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${getCategoryBadge(coupon.category)}`}>
                        {getCategoryIcon(coupon.category)}
                        <span className="uppercase">{coupon.category}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {coupon.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      {coupon.description}
                    </p>

                    {/* Details */}
                    <div className="space-y-1 mb-4 text-xs">
                      <div className="flex justify-between text-gray-500">
                        <span>Valid Until:</span>
                        <span className="font-semibold text-gray-700">{coupon.validUntil}</span>
                      </div>
                      {coupon.minPurchase && (
                        <div className="flex justify-between text-gray-500">
                          <span>Min Purchase:</span>
                          <span className="font-semibold text-gray-700">{coupon.minPurchase}</span>
                        </div>
                      )}
                    </div>

                    {/* Coupon Code */}
                    <div className="relative">
                      <div className="flex items-center justify-between bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg px-3 py-2">
                        <span className="text-lg font-mono font-bold text-gray-900 tracking-wider">
                          {coupon.code}
                        </span>
                        <button
                          onClick={() => copyToClipboard(coupon.code)}
                          className="p-1 hover:bg-white rounded transition-colors duration-200 group"
                          aria-label="Copy coupon code"
                        >
                          {copiedCode === coupon.code ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-500 group-hover:text-purple-600" />
                          )}
                        </button>
                      </div>
                      {copiedCode === coupon.code && (
                        <span className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-xs text-green-600 font-semibold">
                          Copied!
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Note */}
            <div className="mt-8 text-center">
              <div className="inline-block bg-white rounded-lg shadow px-6 py-3 border border-purple-100">
                <p className="text-gray-600 text-sm">
                  🎁 <span className="font-semibold">Pro Tip:</span> Click on any coupon code to copy it instantly!
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CouponsPage;