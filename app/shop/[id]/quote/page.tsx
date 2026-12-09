"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { products } from "../../data"; // Import the product data

export default function ProductQuotePage() {
  const params = useParams();
  const product = products.find((p) => p.id === params.id);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fafafa]">
        <h1 className="text-2xl font-bold text-[#031724] mb-4">Product Not Found</h1>
        <a href="/shop" className="text-[#0D73B5] font-semibold hover:underline">
          Return to Shop
        </a>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Quote Request Submitted for:", product.name, formData);
    setIsSubmitted(true);
  };

  return (
    <div className="w-full bg-[#fafafa] text-[#1d1d1f] flex flex-col min-h-screen">
      
      {/* Simple Top Navigation - Moved outside main for proper sticky behavior */}
      <div className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-200/50">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6 h-16 flex items-center justify-between">
          {/* Fixed the syntax here: use backticks for string interpolation */}
          <a href={`/shop/${product.id}`} className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#031724] transition-colors">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Back to product
          </a>
          <span className="text-sm font-bold text-[#031724]">Engsoft Hardware</span>
        </div>
      </div>

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 md:px-6 py-12 md:py-20">
        {isSubmitted ? (
          <div className="rounded-3xl bg-white p-8 md:p-12 shadow-sm border border-gray-100 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#031724] mb-2">Request Received</h2>
            <p className="text-gray-500 mb-8">
              Thank you, {formData.name}. Our sales team will review your request for the <strong>{product.name}</strong> and get back to you within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/shop"
                className="inline-block rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-[#031724] hover:bg-gray-50 transition-colors"
              >
                Return to Shop
              </a>
              <a
                href={`/shop/${product.id}`}
                className="inline-block rounded-full bg-[#031724] px-6 py-3 text-sm font-semibold text-white hover:bg-black transition-colors"
              >
                Back to Product
              </a>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
            
            {/* Left Side: Product Summary */}
            <div className="md:w-2/5 bg-[#031724] text-white p-8 md:p-10 flex flex-col">
              <h2 className="text-xl font-bold mb-6 text-white/90">Product Summary</h2>
              
              <div className="rounded-2xl overflow-hidden bg-white/5 border border-white/10 mb-6 aspect-square relative flex items-center justify-center">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="object-cover w-full h-full opacity-90"
                />
              </div>

              <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
              <p className="text-[#0D73B5] font-semibold mb-4 text-sm bg-white/10 inline-block px-3 py-1 rounded-full w-fit">
                {product.category}
              </p>
              <p className="text-white/60 text-sm leading-relaxed mb-6 flex-1">
                {product.description}
              </p>
              
              <div className="border-t border-white/10 pt-4 mt-auto">
                <p className="text-xs text-white/50 mb-1">Price</p>
                <p className="text-xl font-bold text-white">{product.price}</p>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="md:w-3/5 p-8 md:p-12 bg-white">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#031724] mb-2">Request a Quote</h2>
                <p className="text-gray-500 text-sm">Fill out the form below and our team will get back to you with pricing, availability, and installation timelines.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#031724] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#0D73B5] focus:ring-1 focus:ring-[#0D73B5] transition-all bg-gray-50 focus:bg-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-[#031724] mb-1.5">Company Name</label>
                    <input
                      type="text"
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#0D73B5] focus:ring-1 focus:ring-[#0D73B5] transition-all bg-gray-50 focus:bg-white"
                      placeholder="Your Organisation"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#031724] mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#0D73B5] focus:ring-1 focus:ring-[#0D73B5] transition-all bg-gray-50 focus:bg-white"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#031724] mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#0D73B5] focus:ring-1 focus:ring-[#0D73B5] transition-all bg-gray-50 focus:bg-white"
                      placeholder="+254 700 000 000"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#031724] mb-1.5">Quantity & Requirements *</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#0D73B5] focus:ring-1 focus:ring-[#0D73B5] transition-all bg-gray-50 focus:bg-white resize-none"
                    placeholder="How many units do you need? Do you need installation..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0D73B5] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors shadow-sm"
                >
                  Submit Request
                </button>
                <p className="text-xs text-center text-gray-400 mt-4">
                  We typically respond within 24 business hours. Your data is safe with us.
                </p>
              </form>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}