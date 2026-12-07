"use client";
import { useEffect, useRef } from "react";

type MarqueeProps = {
  speed?: number; // seconds for one full loop
  direction?: "ltr" | "rtl";
  spaceBetween?: number;
  className?: string;
  children: React.ReactNode; // the original slides
};

export function Marquee({
  speed = 40,
  direction = "ltr",
  spaceBetween = 60,
  className = "",
  children,
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const wrapper = wrapperRef.current;
    if (!container || !wrapper) return;

    let rafId = 0;
    let destroyed = false;
    let resizeTimer: ReturnType<typeof setTimeout>;

    const init = () => {
      // Cleanup previous clones
      wrapper.querySelectorAll('[data-clone="true"]').forEach((n) => n.remove());
      const origSlides = Array.from(
        wrapper.querySelectorAll<HTMLElement>(".marquee-slide")
      );
      if (!origSlides.length) return;

      const gap = container.clientWidth >= 1200 ? spaceBetween : 60;

      // Apply spacing via marginRight (mirrors Swiper's spaceBetween)
      origSlides.forEach((s) => {
        s.style.marginRight = `${gap}px`;
      });

      const computeWidth = (nodes: HTMLElement[]) =>
        nodes.reduce((acc, n) => {
          const r = n.getBoundingClientRect();
          const cs = getComputedStyle(n);
          return (
            acc +
            Math.round(
              r.width +
                parseFloat(cs.marginLeft || "0") +
                parseFloat(cs.marginRight || "0")
            )
          );
        }, 0);

      const singleWidth = computeWidth(origSlides);
      if (!singleWidth) return;

      // Clone enough copies so the wrapper is at least 2x container + one set wide
      const maxCopies = Math.max(
        2,
        Math.ceil((container.clientWidth * 2 + singleWidth) / singleWidth)
      );
      let safety = 0;
      while (
        wrapper.scrollWidth < container.clientWidth * 2 + singleWidth &&
        safety++ < maxCopies * 5
      ) {
        origSlides.forEach((s) => {
          const cl = s.cloneNode(true) as HTMLElement;
          cl.setAttribute("data-clone", "true");
          cl.setAttribute("aria-hidden", "true");
          wrapper.appendChild(cl);
        });
        if (wrapper.childElementCount > origSlides.length * 40) break;
      }

      const pxPerSec = singleWidth / speed;
      const dirSign = direction === "rtl" ? 1 : -1;

      let x = 0;
      let last = performance.now();
      wrapper.style.transition = "none";
      wrapper.style.willChange = "transform";

      const step = (now: number) => {
        if (destroyed) return;
        const dt = now - last;
        last = now;
        x += dirSign * pxPerSec * (dt / 1000);
        if (Math.abs(x) >= singleWidth) x += x < 0 ? singleWidth : -singleWidth;
        wrapper.style.transform = `translate3d(${x}px,0,0)`;
        rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    };

    init();

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        destroyed = true;
        cancelAnimationFrame(rafId);
        // Reset
        wrapper.style.transform = "translate3d(0,0,0)";
        wrapper.querySelectorAll('[data-clone="true"]').forEach((n) => n.remove());
        destroyed = false;
        init();
      }, 150);
    };

    window.addEventListener("resize", onResize);

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      wrapper.querySelectorAll('[data-clone="true"]').forEach((n) => n.remove());
    };
  }, [speed, direction, spaceBetween]);

  return (
    <div ref={containerRef} className={`overflow-hidden w-full ${className}`}>
      <div ref={wrapperRef} className="flex w-max">
        {children}
      </div>
    </div>
  );
}