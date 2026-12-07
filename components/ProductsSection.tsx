"use client";
import React, { useState } from "react";

export default function ProductsSection() {
  const products = [
    {
      id: 1,
      name: "Scrambler",
      subName: "Fingerprint Terminal",
      price: "$199",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: 2,
      name: "Jet Camo",
      subName: "Access Control",
      price: "$320",
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: 3,
      name: "Chrome",
      subName: "Biometric Time Attendance",
      price: "$450",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 4,
      name: "Zero",
      subName: "IP CCTV Camera",
      price: "$120",
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: 5,
      name: "Bali Re Dot",
      subName: "PBX Phone System",
      price: "$850",
      image: "https://images.unsplash.com/photo-1520923642038-b4259acecbd7?auto=format&fit=crop&q=80&w=400",
    },
  ];

  // Start with the center item (index 2) active
  const [activeIndex, setActiveIndex] = useState(2);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
  id="products"
  className="w-full min-h-[100vh] rounded-2xl bg-white text-[#031724] p-6 mt-6 flex flex-col items-center overflow-hidden"
>
  {/* Section Label */}
  <div className="w-full max-w-8xl mb-12 flex items-center gap-4 shrink-0">
    <span className="text-sm font-semibold tracking-wider uppercase text-[#031724]/60">
      // Our Products
    </span>
    <div className="h-px flex-1 bg-[#031724]/10"></div>
  </div>

  {/* Interactive Carousel Area */}
  <div className="relative flex items-center justify-center w-full max-w-8xl mx-auto">
    {/* Left Arrow */}
    <button 
      onClick={handlePrev}
      className="absolute left-0 sm:left-4 z-20 p-3 text-gray-400 hover:text-[#031724] transition-colors bg-white/80 rounded-full backdrop-blur-sm"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
    </button>

    {/* Carousel Items */}
    <div className="flex items-end justify-center gap-2 sm:gap-6 lg:gap-10 w-full px-12 sm:px-24">
      {products.map((product, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={product.id}
            onClick={() => setActiveIndex(index)}
            className={`flex flex-col items-center cursor-pointer transition-all duration-500 ease-out ${
              isActive ? "scale-105 opacity-100 z-10" : "scale-90 opacity-40 hover:opacity-80"
            }`}
          >
            {/* Image Box */}
            <div className={`relative flex items-center justify-center transition-all duration-500 ${
              isActive ? "h-64 w-64 sm:h-80 sm:w-80 lg:h-[380px] lg:w-[380px]" : "h-24 w-24 sm:h-36 sm:w-36 lg:h-44 lg:w-44"
            }`}>
              <img
                src={product.image}
                alt={product.name}
                className="object-contain w-full h-full mix-blend-multiply"
              />
            </div>

            {/* Text Details */}
            <div className="text-center mt-6 transition-all duration-300 w-full">
              {/* Vertical line indicator for active item */}
              <div className={`mx-auto mb-2 bg-[#031724] transition-all duration-300 ${
                isActive ? "h-8 w-px opacity-100" : "h-0 w-px opacity-0"
              }`}></div>
              
              <p className={`font-bold transition-all duration-300 ${isActive ? "text-2xl sm:text-3xl" : "text-sm sm:text-base"}`}>
                {product.name}
              </p>
              
              {isActive ? (
                <>
                  <p className="text-base text-[#031724]/70 mt-1">{product.subName}</p>
                  <p className="text-lg font-bold mt-1">{product.price}</p>
                  <button className="mt-5 bg-[#0D73B5] text-white text-sm font-medium px-8 py-2.5 rounded-full hover:bg-[#0A5A8C] transition-colors shadow-md">
                    Read More
                  </button>
                </>
              ) : (
                <p className="text-xs sm:text-sm text-[#031724]/60 mt-1">{product.subName}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>

    {/* Right Arrow */}
    <button 
      onClick={handleNext}
      className="absolute right-0 sm:right-4 z-20 p-3 text-gray-400 hover:text-[#031724] transition-colors bg-white/80 rounded-full backdrop-blur-sm"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
    </button>
  </div>
  <button className="mt-15 bg-[#0D73B5] text-white font-medium px-8 py-2.5 rounded-2xl hover:bg-[#0A5A8C] transition-colors shadow-md">
    View all Products
  </button>
</section>
  );
}