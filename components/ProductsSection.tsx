"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useRouter } from "next/navigation";
import { products } from "@/app/shop/data";

export default function ProductsSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<gsap.core.Timeline | null>(null);
  const currentIndexRef = useRef(0);
  const [activeDot, setActiveDot] = useState(0);
  const autoPlayInterval = useRef<NodeJS.Timeout | null>(null);

  const CAROUSEL_IDS = [
    "horus-h1",
    "zenius",
    "biometric-time-attendance",
    "suprema-biomini-plus-2",
    "senseface-2a-05",
  ] as const;

  const carouselProducts = CAROUSEL_IDS.map((id) =>
    products.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => p !== undefined);

  // Use 5 copies to create the infinite loop buffer
  const loopedProducts = [
    ...carouselProducts,
    ...carouselProducts,
    ...carouselProducts,
    ...carouselProducts,
    ...carouselProducts,
  ];
  const spacing = 0.1;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".card-item") as HTMLElement[];

      // This is the exact logic from your ORIGINAL code.
      // It scales the card UP when it hits the center (opacity 1), 
      // and scales it DOWN as it moves away (opacity 0).
      function buildSequence(items: HTMLElement[], spacing: number) {
        const overlap = Math.ceil(1 / spacing);
        const rawSequence = gsap.timeline({ paused: true });
        const l = items.length + overlap * 2;

        gsap.set(items, { xPercent: 400, opacity: 0, scale: 0 });

        for (let i = 0; i < l; i++) {
          const index = i % items.length;
          const item = items[index];
          const time = i * spacing;

          rawSequence
            .fromTo(
              item,
              { scale: 0, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                zIndex: 100,
                duration: 0.5,
                yoyo: true,
                repeat: 1,
                ease: "power1.in",
                immediateRender: false,
              },
              time
            )
            .fromTo(
              item,
              { xPercent: 400 },
              {
                xPercent: -400,
                duration: 1,
                ease: "none",
                immediateRender: false,
              },
              time
            );
        }

        return rawSequence;
      }

      const rawSequence = buildSequence(cards, spacing);
      loopRef.current = rawSequence;

      const centerIndex = Math.floor(loopedProducts.length / 2);
      currentIndexRef.current = centerIndex;
      setActiveDot(centerIndex % carouselProducts.length);

      rawSequence.time(centerIndex * spacing).pause();

      gsap.to(".card-item img", { opacity: 1, duration: 1, delay: 0.1 });
    }, sectionRef);

    return () => {
      ctx.revert();
      stopAutoPlay();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loopedProducts.length]);

  const stopAutoPlay = () => {
    if (autoPlayInterval.current) {
      clearInterval(autoPlayInterval.current);
      autoPlayInterval.current = null;
    }
  };

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayInterval.current = setInterval(() => {
      moveCarousel("next");
    }, 3500);
  };

  const moveCarousel = (direction: "next" | "prev") => {
    if (!loopRef.current) return;

    const total = loopedProducts.length;
    let newIndex = currentIndexRef.current + (direction === "next" ? 1 : -1);

    // Infinite wrap-around logic
    if (newIndex >= total - 1) {
      newIndex -= carouselProducts.length;
      loopRef.current.time(newIndex * spacing);
    } else if (newIndex < 1) {
      newIndex += carouselProducts.length;
      loopRef.current.time(newIndex * spacing);
    }

    currentIndexRef.current = newIndex;
    setActiveDot(newIndex % carouselProducts.length);

    gsap.to(loopRef.current, {
      time: newIndex * spacing,
      duration: 0.7,
      ease: "power3.out",
      overwrite: true,
    });
  };

  const goToProduct = (id: string) => {
    router.push(`/shop/${id}`);
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="products"
      className="relative w-full bg-white text-[#031724] min-h-[85vh] flex flex-col items-center justify-center overflow-hidden py-12"
    >
      {/* Section Label & Intro */}
      <div className="w-full max-w-8xl flex flex-col gap-3 z-10 px-6 md:px-10">
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold tracking-wider uppercase text-[#031724]/60">
            // Our Products
          </span>
          <div className="h-px flex-1 bg-[#031724]/10"></div>
        </div>
        <p className="text-sm md:text-base text-[#031724]/70 max-w-2xl leading-relaxed">
          Discover our range of enterprise-grade hardware and software solutions
          designed to optimize operations, enhance security, and drive
          sustainable growth for your business.
        </p>
      </div>

      {/* Carousel Stage */}
      <div 
        className="relative w-full h-[450px] md:h-[480px] flex items-center justify-center mt-8"
        onMouseEnter={stopAutoPlay}
        onMouseLeave={startAutoPlay}
      >
        <ul className="relative w-0 h-0 list-none p-0 m-0">
          {loopedProducts.map((product, index) => (
            <li
              key={`${product.id}-${index}`}
              className="card-item absolute top-1/2 left-1/2 w-72 h-[22rem] md:w-80 md:h-[24rem] rounded-2xl bg-[#F8F9FA] shadow-2xl flex flex-col items-center justify-center p-6"
              style={{ marginLeft: "-9rem", marginTop: "-12rem", opacity: 0 }}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 md:h-48 object-contain mix-blend-multiply mb-4 opacity-0"
              />
              <div className="text-center w-full">
                <h3 className="font-bold text-lg md:text-xl text-[#031724] line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-xs md:text-sm text-[#031724]/60 mt-1">
                  {product.category}
                </p>
                <p className="text-base md:text-lg font-bold mt-1 text-[#0D73B5]">
                  {product.price}
                </p>
                <button
                  type="button"
                  onClick={() => goToProduct(product.id)}
                  className="mt-4 bg-[#031724] text-white text-xs md:text-sm font-medium px-6 py-2 rounded-full hover:bg-[#0D73B5] transition-colors"
                >
                  View Product
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Carousel Controls */}
      <div className="mt-8 flex flex-col items-center gap-6 z-10">
        
        <div className="flex items-center gap-6">
          <button
            onClick={() => moveCarousel("prev")}
            className="w-10 h-10 rounded-full bg-[#031724]/5 flex items-center justify-center text-[#031724] hover:bg-[#031724] hover:text-white transition-all duration-300"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>

          <div className="flex gap-2">
            {carouselProducts.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  stopAutoPlay();
                  const currentCenter = currentIndexRef.current;
                  const currentMod = currentCenter % carouselProducts.length;
                  let diff = idx - currentMod;
                  
                  if (diff > Math.floor(carouselProducts.length / 2)) diff -= carouselProducts.length;
                  if (diff < -Math.floor(carouselProducts.length / 2)) diff += carouselProducts.length;

                  const targetIndex = currentCenter + diff;
                  currentIndexRef.current = targetIndex;
                  setActiveDot(idx);
                  
                  gsap.to(loopRef.current, {
                    time: targetIndex * spacing,
                    duration: 0.7,
                    ease: "power3.out",
                  });
                  startAutoPlay();
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeDot === idx ? "w-6 bg-[#0D73B5]" : "w-1.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => moveCarousel("next")}
            className="w-10 h-10 rounded-full bg-[#031724]/5 flex items-center justify-center text-[#031724] hover:bg-[#031724] hover:text-white transition-all duration-300"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>

        <button
          type="button"
          onClick={() => router.push("/shop")}
          className="mt-2 px-8 py-3 bg-[#0D73B5] text-white font-semibold rounded-full hover:bg-[#0A5A8C] transition-colors shadow-md text-sm"
        >
          View all Products
        </button>
      </div>
    </section>
  );
}