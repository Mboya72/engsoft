import React from "react";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Shop Hardware | Engsoft",
  description:
    "Browse biometric terminals, card printers, and access control systems supplied and installed by Engsoft in Kenya.",
};

type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  tag?: string;
};

const products: Product[] = [
  {
    id: "hp3000",
    name: "HP3000 Biometric Hand Punch Reader",
    category: "Handpunch",
    price: "Request Quote",
    description: "High-capacity biometric hand geometry terminal for accurate, reliable time and attendance tracking.",
    tag: "Popular"
  },
  {
    id: "hp1000",
    name: "HP1000 Biometric Hand Punch Reader",
    category: "Handpunch",
    price: "Request Quote",
    description: "Entry-level hand punch reader. Eliminates buddy punching and integrates seamlessly with payroll.",
  },
  {
    id: "hp2000",
    name: "HP2000 Biometric Hand Punch Reader",
    category: "Handpunch",
    price: "Request Quote",
    description: "Advanced hand geometry recognition with Ethernet connectivity and expanded user capacity.",
  },
  {
    id: "hp4000",
    name: "HP4000 Biometric Hand Punch Reader",
    category: "Handpunch",
    price: "Request Quote",
    description: "Enterprise-grade biometric hand punch with robust security features and high reliability.",
  },
  {
    id: "zenius",
    name: "Evolis Zenius Card Printer",
    category: "Card Printers",
    price: "Request Quote",
    description: "Compact and reliable single-sided ID card printer for secure employee badges and access cards.",
    tag: "New"
  },
  {
    id: "biomini",
    name: "Suprema BioMini Plus 2 Fingerprint Reader",
    category: "Fingerprint Readers",
    price: "Request Quote",
    description: "Advanced USB fingerprint scanner with live finger detection (LFD) for secure identity verification.",
  },
  {
    id: "zkteco-speedface",
    name: "ZKTeco SpeedFace-V5L [QR]",
    category: "Face Recognition",
    price: "Request Quote",
    description: "Visible light facial recognition terminal for time attendance and access control with QR code support.",
    tag: "Best Seller"
  },
  {
    id: "zkteco-senseface",
    name: "ZKTeco SpeedFace, SenseFace & Horus H1 Review",
    category: "Face Recognition",
    price: "Request Quote",
    description: "Explore our range of ZKTeco intelligent facial recognition terminals for every scale of business.",
  },
];

const categories = [
  "All Products",
  "Handpunch",
  "Face Recognition",
  "Fingerprint Readers",
  "Card Printers",
];

export default function ShopPage() {
  return (
    <div className="w-full bg-[#fafafa] text-[#1d1d1f] flex flex-col min-h-screen">
      
      {/* Sticky Navbar Wrapper - constrained width */}
      <div className="sticky top-0 z-50 w-full bg-[#fbfbfd]/90 backdrop-blur-md border-b border-gray-200/50">
        <div className="mx-auto w-full max-w-8xl px-4 md:px-6">
          <Navbar />
        </div>
      </div>

      {/* Main Content - constrained width */}
      <main className="flex-1 mx-auto w-full max-w-8xl px-4 md:px-6 pb-20">
        {/* Compact Hero Section */}
        <section className="pt-12 pb-8 flex flex-col md:flex-row items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#031724]">
              Shop Hardware
            </h1>
            <p className="mt-4 text-lg text-gray-500 leading-relaxed">
              Browse our selection of industry-leading biometric, access control, and ID card hardware. Supplied, installed, and supported locally in Kenya.
            </p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <a
              href="/contact"
              className="rounded-full bg-[#031724] px-6 py-3 text-sm font-semibold text-white hover:bg-black transition-colors whitespace-nowrap shadow-sm"
            >
              Talk to Sales
            </a>
          </div>
        </section>

        {/* Category Filters */}
        <section className="py-6 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {categories.map((c, i) => (
              <span
                key={c}
                className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors cursor-default ${
                  i === 0
                    ? "bg-[#031724] text-white border-[#031724]"
                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                }`}
              >
                {c}
              </span>
            ))}
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div
                key={p.id}
                className="group flex flex-col bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-gray-200 transition-all duration-300"
              >
                {/* Image Placeholder */}
                <div className="relative w-full aspect-square bg-gray-50 rounded-2xl mb-5 flex items-center justify-center overflow-hidden">
                  <span className="text-gray-300 text-xs">Product Image</span>
                  
                  {/* Badges */}
                  {p.tag && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#031724] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm border border-gray-100">
                      {p.tag}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1">
                  <p className="text-[11px] font-semibold text-[#0D73B5] uppercase tracking-wider mb-1">
                    {p.category}
                  </p>
                  <h3 className="text-base font-bold text-[#031724] leading-snug line-clamp-2">
                    {p.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2 flex-1">
                    {p.description}
                  </p>
                  
                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <p className="text-sm font-semibold text-[#031724] mb-4">
                      {p.price}
                    </p>
                    <a
                      href={`/contact?product=${encodeURIComponent(p.name)}`}
                      className="block w-full text-center rounded-full bg-[#0D73B5] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors"
                    >
                      Request Product
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Support Features Row */}
        <section className="py-16 mt-12 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <svg className="w-8 h-8 text-[#031724] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
              <h3 className="font-semibold text-sm text-[#031724]">Free Delivery</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-[200px]">Free delivery within Nairobi for bulk orders.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <svg className="w-8 h-8 text-[#031724] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              <h3 className="font-semibold text-sm text-[#031724]">1 Year Warranty</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-[200px]">Manufacturer warranty for your peace of mind.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <svg className="w-8 h-8 text-[#031724] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <h3 className="font-semibold text-sm text-[#031724]">Local Installation</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-[200px]">Expert setup and training by our Nairobi team.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <svg className="w-8 h-8 text-[#031724] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
              <h3 className="font-semibold text-sm text-[#031724]">24/7 Support</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-[200px]">Get help anytime with our support team.</p>
            </div>
          </div>
        </section>

        {/* Note / CTA */}
        <section className="mt-8">
          <div className="rounded-3xl bg-[#031724] text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left shadow-lg">
            <div>
              <h2 className="text-2xl font-bold mb-2">Need a custom setup?</h2>
              <p className="text-sm text-white/70 max-w-xl">
                We provide end-to-end hardware sourcing, installation, and integration with your existing payroll or security systems.
              </p>
            </div>
            <a
              href="/contact"
              className="rounded-full bg-[#0D73B5] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors whitespace-nowrap"
            >
              Request a Quote
            </a>
          </div>
        </section>
      </main>

      {/* Footer - Full Width */}
      <div className="mx-auto w-full max-w-8xl px-4 mb-8 md:px-6">
        <Footer />
      </div>
      
    </div>
  );
}