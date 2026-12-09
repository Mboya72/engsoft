"use client";

import React, { useState, Suspense } from "react";
import { useParams } from "next/navigation";
import { products } from "../../data";

// 1. Move everything that uses useParams into this child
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
      {/* ... YOUR EXISTING JSX, UNCHANGED ... */}
      {/* Copy everything from the original return( ... ) block here */}
    </div>
  );
}

// 2. Default export wraps it in Suspense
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