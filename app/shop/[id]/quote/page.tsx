"use client";

import React, { useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { products } from "@/app/shop/data"; // Ensure this path is correct

function QuoteContent() {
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
        <Link href="/shop" className="text-[#0D73B5] font-semibold hover:underline">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // ✅ THE FIX: Combine the form data with the selected product details
    const submissionData = {
      productId: product.id,
      productName: product.name,
      productCategory: product.category,
      productPrice: product.price,
      ...formData, // Spreads name, email, phone, company, message
    };

    // This is what you would send to your backend / API / Email service
    console.log("Quote Request Submitted:", submissionData);
    
    // You would normally do something like:
    // await fetch('/api/quote', { method: 'POST', body: JSON.stringify(submissionData) })

    setIsSubmitted(true);
  };

  // Success State
  if (isSubmitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fafafa] px-6">
        <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
          </div>
          <h2 className="text-2xl font-bold text-[#031724] mb-2">Request Received</h2>
          <p className="text-gray-500 mb-8">
            Thank you, {formData.name}. We have received your quote request for <strong className="text-[#031724]">{product.name}</strong>. Our team will contact you shortly.
          </p>
          <Link href={`/shop/${product.id}`} className="block w-full bg-[#031724] text-white font-semibold py-3 rounded-lg hover:bg-[#0D73B5] transition-colors">
            Back to Product
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#fafafa] text-[#1d1d1f] flex flex-col min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto w-full">
        
        {/* Breadcrumb / Back Link */}
        <Link href={`/shop/${product.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#0D73B5] mb-8 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back to {product.name}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-3 bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100">
            <h1 className="text-3xl font-bold text-[#031724] mb-2">Request a Quote</h1>
            <p className="text-gray-500 mb-8">
              Fill out the form below and our sales team will get back to you with pricing and availability.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#031724] mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#0D73B5] focus:ring-2 focus:ring-[#0D73B5]/20 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#031724] mb-1.5">Company Name</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#0D73B5] focus:ring-2 focus:ring-[#0D73B5]/20 transition-all"
                    placeholder="Acme Corp"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#031724] mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#0D73B5] focus:ring-2 focus:ring-[#0D73B5]/20 transition-all"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#031724] mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#0D73B5] focus:ring-2 focus:ring-[#0D73B5]/20 transition-all"
                    placeholder="+254 700 000 000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#031724] mb-1.5">Additional Details</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#0D73B5] focus:ring-2 focus:ring-[#0D73B5]/20 transition-all resize-none"
                  placeholder="Tell us about your requirements, quantity, or any specific questions..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#031724] text-white font-semibold py-3.5 rounded-lg hover:bg-[#0D73B5] transition-all duration-300 shadow-md hover:shadow-lg mt-2"
              >
                Submit Quote Request
              </button>
            </form>
          </div>

          {/* Right Column: Product Summary */}
          <div className="lg:col-span-2">
            <div className="bg-[#F8F9FA] p-8 rounded-2xl border border-gray-200 sticky top-24">
              <h3 className="font-semibold text-[#031724] mb-6 uppercase tracking-wider text-sm">You are requesting a quote for:</h3>
              
              <div className="flex items-start gap-4 mb-6">
                <div className="w-20 h-20 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center p-2 shrink-0">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain mix-blend-multiply" 
                  />
                </div>
                <div>
                  <h4 className="font-bold text-[#031724] leading-tight mb-1">{product.name}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{product.category}</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 pb-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-500 text-sm">Price:</span>
                  <span className="font-bold text-[#0D73B5] text-lg">{product.price}</span>
                </div>
                <p className="text-xs text-gray-400 mt-4 leading-relaxed">
                  * Final pricing may vary based on configuration, installation requirements, and delivery location. Submit the form for an accurate quotation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductQuotePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#fafafa]">
          <p className="text-gray-500">Loading quote form…</p>
        </div>
      }
    >
      <QuoteContent />
    </Suspense>
  );
}