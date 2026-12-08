"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";

function QuoteForm() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    product: productParam || "General Inquiry",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Update product if URL param changes after initial load
  useEffect(() => {
    if (productParam) {
      setFormData((prev) => ({ ...prev, product: productParam }));
    }
  }, [productParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this data to an API or Server Action here.
    console.log("Quote Request Submitted:", formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="rounded-3xl bg-white p-8 md:p-12 shadow-sm border border-gray-100 text-center max-w-2xl mx-auto mt-12">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-[#031724] mb-2">Request Received</h2>
        <p className="text-gray-500 mb-8">
          Thank you, {formData.name}. Our sales team will review your request for <strong>{formData.product}</strong> and get back to you within 24 hours.
        </p>
        <a
          href="/shop"
          className="inline-block rounded-full bg-[#031724] px-6 py-3 text-sm font-semibold text-white hover:bg-black transition-colors"
        >
          Return to Shop
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-12 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
      
      {/* Left Side - Contact Info */}
      <div className="md:w-2/5 bg-[#031724] text-white p-8 md:p-12 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-4">Let's build your solution.</h2>
          <p className="text-white/60 text-sm leading-relaxed mb-8">
            Whether you need a single biometric terminal or a full enterprise ERP implementation, our Nairobi-based team is ready to help.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <svg className="w-5 h-5 text-[#0D73B5] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              <div>
                <p className="text-sm font-semibold">Call or WhatsApp</p>
                <a href="tel:0737707501" className="text-sm text-white/60 hover:text-white transition-colors">0737 707 501</a>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <svg className="w-5 h-5 text-[#0D73B5] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              <div>
                <p className="text-sm font-semibold">Email Us</p>
                <a href="mailto:info@engsoft.co.ke" className="text-sm text-white/60 hover:text-white transition-colors">info@engsoft.co.ke</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <svg className="w-5 h-5 text-[#0D73B5] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <div>
                <p className="text-sm font-semibold">Visit Us</p>
                <p className="text-sm text-white/60">Repen Complex, Mombasa Road – Katani Road Junction, Nairobi.</p>
                <p className="text-xs text-white/40 mt-1">Mon–Fri 8:00–17:00, Sat 9:00–13:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="md:w-3/5 p-8 md:p-12">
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
            <label htmlFor="product" className="block text-sm font-medium text-[#031724] mb-1.5">Product / Solution Interested In</label>
            <select
              id="product"
              value={formData.product}
              onChange={(e) => setFormData({ ...formData, product: e.target.value })}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#0D73B5] focus:ring-1 focus:ring-[#0D73B5] transition-all bg-gray-50 focus:bg-white appearance-none"
            >
              <option value="General Inquiry">General Inquiry</option>
              <option value="HP3000 Biometric Hand Punch Reader">HP3000 Biometric Hand Punch Reader</option>
              <option value="HP1000 Biometric Hand Punch Reader">HP1000 Biometric Hand Punch Reader</option>
              <option value="HP2000 Biometric Hand Punch Reader">HP2000 Biometric Hand Punch Reader</option>
              <option value="HP4000 Biometric Hand Punch Reader">HP4000 Biometric Hand Punch Reader</option>
              <option value="Evolis Zenius Card Printer">Evolis Zenius Card Printer</option>
              <option value="Suprema BioMini Plus 2 Fingerprint Reader">Suprema BioMini Plus 2 Fingerprint Reader</option>
              <option value="ZKTeco SpeedFace-V5L [QR]">ZKTeco SpeedFace-V5L [QR]</option>
              <option value="ZKTeco SpeedFace, SenseFace & Horus H1">ZKTeco SpeedFace, SenseFace & Horus H1</option>
              <option value="HR & Payroll Software">HR & Payroll Software</option>
              <option value="Security & Access Control">Security & Access Control</option>
              <option value="SACCO Software">SACCO Software</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-[#031724] mb-1.5">Tell us about your project *</label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#0D73B5] focus:ring-1 focus:ring-[#0D73B5] transition-all bg-gray-50 focus:bg-white resize-none"
              placeholder="How many terminals do you need? Do you need installation..."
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
  );
}

export default function ContactPage() {
  return (
    <div className="w-full bg-[#fafafa] text-[#1d1d1f] flex flex-col min-h-screen">
      <div className="sticky top-0 z-50 w-full bg-[#fbfbfd]/90 backdrop-blur-md border-b border-gray-200/50">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
          <Navbar />
        </div>
      </div>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 md:px-6 pb-24">
        <div className="text-center max-w-2xl mx-auto pt-12 pb-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#031724]">
            Request a Quote
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Fill out the form below and our team will get back to you with pricing, availability, and installation timelines.
          </p>
        </div>

        {/* Suspense is required in Next.js when using useSearchParams in a Client Component */}
        <Suspense fallback={<div className="text-center mt-12 text-gray-500">Loading form...</div>}>
          <QuoteForm />
        </Suspense>
        <div className="w-full">
        <Footer />
      </div>
      </main>
    </div>
  );
}