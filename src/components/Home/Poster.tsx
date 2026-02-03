"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Hero() {
  const slides = [
    {
      id: 1,
      image: "/banner-pareeniti.png",
      title: "Sparkle",
      subtitle: "Redefined",
      tagline: "From Whispers To Wonders",
      cta: "Shop Now",
      quote:
        "“Jewellery That Dances With Your Dreams, Far Beyond Ordinary Sparkle”",
      author: "– Pareenita Visionaries",
    },
    {
      id: 2,
      image: "/banner-pareeniti.png",
      title: "Elegance",
      subtitle: "That Speaks",
      tagline: "Every Piece Tells a Story",
      cta: "Explore Now",
      quote: "“Grace in every curve, beauty in every shine”",
      author: "– Pareenita Visionaries",
    },
    {
      id: 3,
      image: "/banner-pareeniti.png",
      title: "Timeless",
      subtitle: "Charm",
      tagline: "For Every Beautiful Moment",
      cta: "Discover More",
      quote: "“Crafted with passion, designed to shine forever”",
      author: "– Pareenita Visionaries",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Infinite auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000); // slide every 4 seconds
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative w-full h-[80vh] md:h-[80vh] overflow-hidden">
      {/* Mention line - "Exquisite Jewellery Collection" */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-30">
        <p className="text-sm md:text-base uppercase tracking-widest text-black font-light border-b border-black pb-1">
          {/* Exquisite Jewellery Collection */}
        </p>
      </div>

      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
            index === currentSlide ? "opacity-100 z-20" : "opacity-0 z-10"
          }`}
        >
          {/* Background Image */}
          <Image
            src={slide.image || "/placeholder.jpg"}
            alt={slide.title}
            fill
            className="object-cover object-center"
            priority={index === 0}
          />

          {/* Subtle overlay - Lightened to make black text more readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/5 to-transparent" />

          {/* Left side text */}
          <div className="absolute left-[5%] top-[12%] text-black">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif italic">
              {slide.title}
            </h1>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
              {slide.subtitle}
            </h2>

            <p className="mt-3 text-xs md:text-base uppercase tracking-widest text-gray-800">
              {slide.tagline}
            </p>

            <button className="mt-4 md:mt-6 px-5 md:px-8 py-1.5 md:py-2.5 border border-black text-black text-xs md:text-base rounded-full transition-all duration-500 hover:bg-black hover:text-white hover:shadow-lg cursor-pointer">
              {slide.cta}
            </button>
          </div>

          {/* Right-side quote */}
          <div className="absolute right-[8%] bottom-[15%] max-w-xs text-right text-black italic leading-relaxed">
            <p className="text-xs md:text-sm">{slide.quote}</p>
            <p className="mt-1 font-serif text-xs md:text-sm text-gray-800">
              {slide.author}
            </p>
          </div>
        </div>
      ))}

      {/* Dots Indicator - Positioned outside the banner */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? "bg-black scale-125"
                : "bg-gray-300 border border-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}