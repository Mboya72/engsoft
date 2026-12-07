"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ProductsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<gsap.core.Timeline | null>(null);
  const currentIndexRef = useRef(0);

  const products = [
    { id: 1, name: "Scrambler", subName: "Fingerprint Terminal", price: "$199", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Jet Camo", subName: "Access Control", price: "$320", image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Chrome", subName: "Biometric Time Attendance", price: "$450", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Zero", subName: "IP CCTV Camera", price: "$120", image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800" },
    { id: 5, name: "Bali Re Dot", subName: "PBX Phone System", price: "$850", image: "https://images.unsplash.com/photo-1520923642038-b4259acecbd7?auto=format&fit=crop&q=80&w=800" },
  ];

  const loopedProducts = [...products, ...products, ...products, ...products, ...products];
  const spacing = 0.1;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".card-item") as HTMLElement[];
      
      function buildSequence(items: HTMLElement[], spacing: number) {
        let overlap = Math.ceil(1 / spacing);
        let loopTime = (items.length + overlap) * spacing + 1;
        let rawSequence = gsap.timeline({ paused: true });
        let l = items.length + overlap * 2;

        gsap.set(items, { xPercent: 400, opacity: 0, scale: 0 });

        for (let i = 0; i < l; i++) {
          let index = i % items.length;
          let item = items[index];
          let time = i * spacing;
          
          rawSequence
            .fromTo(item, 
              { scale: 0, opacity: 0 }, 
              { scale: 1, opacity: 1, zIndex: 100, duration: 0.5, yoyo: true, repeat: 1, ease: "power1.in", immediateRender: false }, 
              time
            )
            .fromTo(item, 
              { xPercent: 400 }, 
              { xPercent: -400, duration: 1, ease: "none", immediateRender: false }, 
              time
            );
        }
        
        return rawSequence;
      }

      const rawSequence = buildSequence(cards, spacing);
      loopRef.current = rawSequence;

      const centerIndex = Math.floor(loopedProducts.length / 2);
      currentIndexRef.current = centerIndex;
      
      rawSequence.time(centerIndex * spacing);

      gsap.to(".card-item img", { opacity: 1, duration: 1, delay: 0.1 });

    }, sectionRef);

    return () => ctx.revert(); 
  }, []);

  const moveCarousel = (direction: "next" | "prev") => {
    if (!loopRef.current) return;

    let newIndex = currentIndexRef.current + (direction === "next" ? 1 : -1);
    
    if (newIndex >= products.length * 4) {
      newIndex -= products.length; 
      loopRef.current.time(loopRef.current.time() - (products.length * spacing));
    } else if (newIndex < products.length) {
      newIndex += products.length;
      loopRef.current.time(loopRef.current.time() + (products.length * spacing));
    }
    
    currentIndexRef.current = newIndex;

    gsap.to(loopRef.current, { 
      time: newIndex * spacing, 
      duration: 0.6, 
      ease: "power2.out",
      overwrite: true
    });
  };

  return (
   <section 
  ref={sectionRef} 
  id="products" 
  className="relative w-full bg-white text-[#031724] min-h-[80vh] flex flex-col items-center justify-center overflow-hidden py-12"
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
      Discover our range of enterprise-grade hardware and software solutions designed to optimize operations, enhance security, and drive sustainable growth for your business.
    </p>
  </div>

  {/* Carousel Stage */}
  <div className="relative w-full h-[420px] md:h-[480px] flex items-center justify-center mt-8">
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
            <h3 className="font-bold text-lg md:text-xl text-[#031724]">{product.name}</h3>
            <p className="text-xs md:text-sm text-[#031724]/60 mt-1">{product.subName}</p>
            <p className="text-base md:text-lg font-bold mt-1 text-[#0D73B5]">{product.price}</p>
            <button className="mt-4 bg-[#031724] text-white text-xs md:text-sm font-medium px-6 py-2 rounded-full hover:bg-[#0D73B5] transition-colors">
              View Product
            </button>
          </div>
        </li>
      ))}
    </ul>
  </div>

  {/* Action Buttons */}
  <div className="mt-6 flex gap-4 z-10">
    <button 
      onClick={() => moveCarousel("prev")} 
      className="px-6 py-2.5 border-2 border-[#031724] text-[#031724] font-semibold rounded-full hover:bg-[#031724] hover:text-white transition-colors cursor-pointer text-sm"
    >
      Prev
    </button>
    <button 
      onClick={() => moveCarousel("next")} 
      className="px-6 py-2.5 bg-[#031724] text-white font-semibold rounded-full hover:bg-[#0D73B5] transition-colors cursor-pointer text-sm"
    >
      Next
    </button>
  </div>

  {/* View All Products Button */}
  <div className="mt-8 z-20">
    <button className="px-8 py-3 bg-[#0D73B5] text-white font-semibold rounded-full hover:bg-[#0A5A8C] transition-colors shadow-md text-sm">
      View all Products
    </button>
  </div>

</section>
  );
}