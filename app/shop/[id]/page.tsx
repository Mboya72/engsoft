import React from "react";
import { notFound } from "next/navigation";
import { products } from "../data"; 

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} | Engsoft Shop`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div className="w-full bg-white text-[#1d1d1f] flex flex-col min-h-screen">
      
      {/* Simple Top Navigation */}
      <div className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-200/50">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6 h-16 flex items-center justify-between">
          <a href="/shop" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#031724] transition-colors">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Back to Shop
          </a>
          <span className="text-sm font-bold text-[#031724]">Engsoft Hardware</span>
        </div>
      </div>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 md:px-6 py-12 md:py-20">
        
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-gray-500 mb-8">
          <a href="/shop" className="hover:text-[#031724] transition-colors">Shop</a>
          <span className="mx-2">/</span>
          <span className="text-gray-400">{product.category}</span>
          <span className="mx-2">/</span>
          <span className="font-semibold text-[#031724]">{product.name}</span>
        </nav>

        {/* Product Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left Column: Image */}
          <div className="rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 aspect-square relative flex items-center justify-center">
             <img 
               src={product.image} 
               alt={product.name} 
               className="object-cover w-full h-full"
             />
             {product.tag && (
                <span className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm text-[#031724] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm border border-gray-100">
                  {product.tag}
                </span>
              )}
          </div>

          {/* Right Column: Details */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#0D73B5] uppercase tracking-wider mb-2">
              {product.category}
            </p>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-[#031724] leading-tight mb-6">
              {product.name}
            </h1>
            
            <p className="text-2xl font-semibold text-[#031724] mb-6">
              {product.price}
            </p>

            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Long Description */}
            <div className="prose prose-gray mb-10 text-gray-600">
              <p>{product.longDescription || "Contact us for detailed specifications and pricing on this product."}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`/shop/${product.id}/quote`}
                className="flex-1 text-center rounded-full bg-[#0D73B5] px-8 py-4 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors shadow-sm"
              >
                Request a Quote
              </a>
              <a
                href="tel:0737707501"
                className="flex-1 text-center rounded-full border border-[#031724] bg-transparent px-8 py-4 text-sm font-semibold text-[#031724] hover:bg-gray-50 transition-colors"
              >
                Call to Buy
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 pt-8 border-t border-gray-200 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-[#0D73B5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                <span className="text-sm font-medium text-gray-600">1 Year Warranty</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-[#0D73B5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span className="text-sm font-medium text-gray-600">Local Installation</span>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}