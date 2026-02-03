
"use client"
import React from 'react';
import Image from 'next/image';

export default function JewelryLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 p-3 xs:p-4 sm:p-5 md:p-20">
      <div className="max-w-7xl mx-auto">
        {/* Top Row - 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-5 md:gap-6 mb-4 xs:mb-5 sm:mb-6">
          {/* Left Large Card */}
          <div className="lg:col-span-2 rounded-lg xs:rounded-xl sm:rounded-2xl shadow-lg overflow-hidden h-[160px] xs:h-[180px] sm:h-[220px] md:h-[260px] lg:h-[300px] relative bg-gradient-to-br from-amber-50 to-orange-50">
            {/* Decorative Frame - Top Left Corner */}
            <div className="absolute top-1 left-1 z-20 w-[80px] h-[80px] xs:w-[100px] xs:h-[100px] sm:w-[120px] sm:h-[120px] md:w-[140px] md:h-[140px] lg:w-[160px] lg:h-[160px] ml-1">
              <Image
                src="/Group-1.png"
                alt="Decorative Frame"
                fill
                className="object-contain object-top-left"
                priority
              />
            </div>

            {/* Main Background Image */}
            <div className="relative w-full h-full">
              <Image
                src="/frame-add.tsx.png"
                alt="Main Jewelry Collection"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 480px) 100vw, (max-width: 768px) 80vw, (max-width: 1024px) 66vw, 60vw"
              />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 z-10 p-4 sm:p-6 md:p-8 lg:p-10 flex items-center">
              <div className="max-w-md pl-1 sm:pl-4 md:pl-6 lg:pl-8">
                <h1 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif leading-tight text-gray-800 mb-1">
                  Elevate Your <span className="italic font-light">Glow</span> Where
                </h1>
                <h2 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif leading-tight text-gray-800 mb-1 sm:mb-2">
                  heritage <span className="italic font-light">shines</span> with edge
                </h2>
                <p className="text-[9px] xs:text-[10px] sm:text-xs text-gray-600 mb-2 sm:mb-3 max-w-sm leading-relaxed">
                  Discover ethnic couture reimagined for modern icons. Limited drops. Unmatched artistry.
                </p>
                <button className="bg-gray-800 hover:bg-gray-900 text-white px-2.5 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 text-[9px] xs:text-[10px] sm:text-xs font-medium transition-colors flex items-center gap-1 sm:gap-1.5 shadow-md">
                  Shop New Arrivals
                  <svg className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right Card - New Season */}
          <div className="rounded-lg xs:rounded-xl sm:rounded-2xl shadow-lg overflow-hidden h-[160px] xs:h-[180px] sm:h-[220px] md:h-[260px] lg:h-[300px] relative">
            <div className="relative w-full h-full">
              <Image
                src="/Frame (1).png"
                alt="New Season Jewelry"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 480px) 100vw, (max-width: 768px) 80vw, (max-width: 1024px) 33vw, 30vw"
              />
            </div>
          </div>
        </div>

        {/* Bottom Row - 3:1 width ratio (50% stats, 25% + 25% images) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
          {/* Stats Card - Takes 50% width (2 out of 4 columns) */}
          <div className="lg:col-span-2 rounded-lg xs:rounded-xl sm:rounded-2xl shadow-lg overflow-hidden h-[140px] xs:h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px] relative bg-gradient-to-br from-orange-50 to-amber-50">
            {/* Top Decorative Frame */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 w-[140px] h-[20px] xs:w-[160px] xs:h-[24px] sm:w-[180px] sm:h-[28px] md:w-[200px] md:h-[32px] lg:w-[600px] lg:h-[36px]">
              <Image
                src="/Group15.png"
                alt="Top Decorative Frame"
                fill
                className="object-contain"
              />
            </div>

            {/* Stats Content - CHANGED: Full width layout */}
            <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
              <div className="text-center w-full">
                <div className="flex justify-between items-center w-full px-2 sm:px-4 md:px-6 lg:px-8">
                  <div className="flex-1">
                    <div className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800">3M+</div>
                    <div className="text-[9px] xs:text-[10px] sm:text-xs md:text-sm text-gray-600 mt-1">Women Celebrating<br />in Parsenita</div>
                  </div>
                  <div className="flex-1">
                    <div className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800">15K+</div>
                    <div className="text-[9px] xs:text-[10px] sm:text-xs md:text-sm text-gray-600 mt-1">Handcrafted<br />Products</div>
                  </div>
                  <div className="flex-1">
                    <div className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 flex items-center justify-center gap-1">
                      4.9
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-amber-400 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                    <div className="text-[9px] xs:text-[10px] sm:text-xs md:text-sm text-gray-600 mt-1">Average Customer<br />Joy</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Decorative Frame */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 w-[180px] h-[20px] xs:w-[180px] xs:h-[24px] sm:w-[180px] sm:h-[28px] md:w-[300px] md:h-[32px] lg:w-[600px] lg:h-[46px]">
              <Image
                src="/Group15.png"
                alt="Bottom Decorative Frame"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Second Bottom Card - Takes 25% width (1 out of 4 columns) */}
          <div className="lg:col-span-1 rounded-lg xs:rounded-xl sm:rounded-2xl shadow-lg overflow-hidden h-[140px] xs:h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px] relative">
            <div className="relative w-full h-full">
              <Image
                src="/Frame (2).png"
                alt="Elegant Bracelet"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          </div>

          {/* Third Bottom Card - Takes 25% width (1 out of 4 columns) */}
          <div className="lg:col-span-1 rounded-lg xs:rounded-xl sm:rounded-2xl shadow-lg overflow-hidden h-[140px] xs:h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px] relative">
            <div className="relative w-full h-full">
              <Image
                src="/Frame (3).png"
                alt="Golden Bangle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}