'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import Link from 'next/link';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(Draggable);
}

const solutions = [
  {
    id: 'hr-payroll',
    title: 'HR & Payroll',
    description: 'Manage your people from hire to payday with HRMS, recruitment and payroll.',
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 'attendance',
    title: 'Biometric Time Attendance',
    description: 'Accurate clocking with biometrics, integrated into payroll.',
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 'security',
    title: 'Security & Access Control',
    description: 'Protect premises with biometric access, alarms, CCTV and barriers.',
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 'erp',
    title: 'Enterprise ERP',
    description: 'Run finance, inventory and operations from one platform.',
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 'sacco',
    title: 'SACCO Software',
    description: 'Member management, savings, loans and reporting for SACCOs.',
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 'telephony',
    title: 'Telephony & PBX',
    description: 'PABX, VoIP and call centre systems with billing and recording.',
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 'pos-hospitality',
    title: 'POS, Hotels & Restaurants',
    description: 'Point of sale and hospitality management for service businesses.',
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 'weighbridge',
    title: 'Weighbridge Software',
    description: 'Automated weighing, ticketing and reporting for weighbridges.',
    image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c813a1?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure & Power',
    description: 'HVAC, solar and power backup, plus general supplies.',
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=600&q=80",
  },
];

export default function AutoCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLLIElement[]>([]);
  
  // Refs to hold the GSAP logic so buttons can access them
  const seamlessLoopRef = useRef<gsap.core.Timeline | null>(null);
  const stepRef = useRef<{ forward: () => void, backward: () => void } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const spacing = 0.1; 
    const pauseDuration = 2.5; 
    const cards = cardsRef.current;
    
    gsap.set(cards, { xPercent: 400, opacity: 0, scale: 0 });

    const animateFunc = (element: HTMLElement) => {
      const tl = gsap.timeline();
      tl.fromTo(element, 
        { scale: 0, opacity: 0 }, 
        { scale: 1, opacity: 1, zIndex: 100, duration: 0.5, yoyo: true, repeat: 1, ease: "power1.in", immediateRender: false }
      ).fromTo(element, 
        { xPercent: 400 }, 
        { xPercent: -400, duration: 1, ease: "none", immediateRender: false }, 
        0
      );
      return tl;
    };

    const buildSeamlessLoop = (items: HTMLElement[], spacing: number, animateFunc: (el: HTMLElement) => gsap.core.Timeline) => {
      let overlap = Math.ceil(1 / spacing);
      let startTime = items.length * spacing + 0.5;
      let loopTime = (items.length + overlap) * spacing + 1;
      let rawSequence = gsap.timeline({ paused: true });
      let seamlessLoop = gsap.timeline({
        paused: true,
        repeat: -1,
        onRepeat() {
          // @ts-ignore
          this._time === this._dur && (this._tTime += this._dur - 0.01);
        }
      });

      let l = items.length + overlap * 2;

      for (let i = 0; i < l; i++) {
        let index = i % items.length;
        let time = i * spacing;
        rawSequence.add(animateFunc(items[index]), time);
      }

      rawSequence.time(startTime);
      seamlessLoop.to(rawSequence, {
        time: loopTime,
        duration: loopTime - startTime,
        ease: "none"
      }).fromTo(rawSequence, 
        { time: overlap * spacing + 1 }, 
        { time: startTime, duration: startTime - (overlap * spacing + 1), immediateRender: false, ease: "none" }
      );
      return seamlessLoop;
    };

    const seamlessLoop = buildSeamlessLoop(cards, spacing, animateFunc);
    seamlessLoopRef.current = seamlessLoop;
    
    const wrapTime = gsap.utils.wrap(0, seamlessLoop.duration());

    let timeoutId: NodeJS.Timeout;
    let currentStep = 0; // Use a counter to prevent double-firing during rapid clicks

    const stopAutoPlay = () => {
      clearTimeout(timeoutId);
      gsap.killTweensOf(seamlessLoop);
    };

    const startAutoPlay = () => {
      timeoutId = setTimeout(() => {
        slideTo(1); // Automatically move forward
      }, pauseDuration * 1000);
    };

    const slideTo = (direction: 1 | -1) => {
      stopAutoPlay();
      
      const targetTime = seamlessLoop.time() + (spacing * direction);
      
      gsap.to(seamlessLoop, {
        time: targetTime,
        duration: 0.6, 
        ease: "power2.inOut",
        onComplete: () => {
          startAutoPlay(); // Start timer for the next auto-slide
        }
      });
    };

    // Expose slide functions to the buttons
    stepRef.current = {
      forward: () => slideTo(1),
      backward: () => slideTo(-1)
    };

    // Start the auto-play on load
    startAutoPlay();

    const draggable = Draggable.create(".drag-proxy", {
      type: "x",
      trigger: ".cards-container",
      onPress() {
        stopAutoPlay();
        // @ts-ignore
        this.startTime = seamlessLoop.time();
        this.startX = this.x;
      },
      onDrag() {
        const delta = (this.startX - this.x) * 0.001;
        // @ts-ignore
        seamlessLoop.time(wrapTime(this.startTime + delta));
      },
      onDragEnd() {
        const snapped = gsap.utils.snap(spacing)(seamlessLoop.time());
        seamlessLoop.time(wrapTime(snapped));
        startAutoPlay(); 
      }
    });

    return () => {
      stopAutoPlay();
      draggable[0].kill();
    };
  }, []);

  return (
    <div className="relative w-full h-[650px] flex flex-col items-center justify-center">
      
      {/* Carousel Viewport */}
      <div ref={containerRef} className="relative w-full h-[500px] overflow-hidden flex items-center justify-center">
        <ul className="cards-container absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[17rem] h-[24rem]">
          {[...solutions, ...solutions].map((solution, i) => (
            <li
              key={`${solution.id}-${i}`}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="absolute top-0 left-0 w-[17rem] h-[24rem] rounded-2xl overflow-hidden shadow-2xl group/card bg-[#031724]"
            >
              <Link 
                href={`/solutions/${solution.id}`}
                className="block w-full h-full relative"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover/card:scale-110"
                  style={{ backgroundImage: `url(${solution.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031724] via-[#031724]/60 to-transparent opacity-90" />
                
                <div className="absolute bottom-0 left-0 w-full p-5 text-white flex flex-col justify-end h-full">
                  <h3 className="font-bold text-xl leading-tight mb-2">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-gray-300 line-clamp-3 leading-relaxed mb-4">
                    {solution.description}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#25A7DF] transition-transform duration-300 group-hover/card:translate-x-1">
                    Learn more
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="drag-proxy invisible absolute" />
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center gap-4 mt-6 z-50">
        <button
          onClick={() => stepRef.current?.backward()}
          className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 transition-all border border-white/20 backdrop-blur-sm cursor-pointer"
          aria-label="Previous slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        
        <button
          onClick={() => stepRef.current?.forward()}
          className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 transition-all border border-white/20 backdrop-blur-sm cursor-pointer"
          aria-label="Next slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  );
}