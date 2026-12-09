import React from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";
import { solutions } from "../page"; // Import the data from the parent page

// Generate metadata for SEO dynamically
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);

  if (!solution) {
    return { title: "Solution Not Found" };
  }

  return {
    title: `${solution.title} | Engsoft Solutions`,
    description: solution.blurb,
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);

  if (!solution) {
    notFound(); // Shows a 404 page if the URL doesn't match a solution
  }

  return (
    <div className="w-full bg-[#fafafa] text-[#1d1d1f]">
      <div className="sticky top-0 z-50 w-full bg-[#fbfbfd]/90 backdrop-blur-md border-b border-gray-200/50">
      </div>

      <main className="mx-auto w-full max-w-7xl px-4 md:px-6 pb-20">
        {/* Back Button */}
        <div className="pt-8">
          <a href="/solutions" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#031724] transition-colors">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Back to all solutions
          </a>
        </div>

        {/* Page Hero */}
        <section className="py-12 md:py-20 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#031724] leading-tight">
            {solution.title}
          </h1>
          <p className="mt-6 text-xl text-gray-500 leading-relaxed">
            {solution.blurb}
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href={`/contact?product=${encodeURIComponent(solution.title)}`}
              className="rounded-full bg-[#0D73B5] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors shadow-sm"
            >
              Request a Quote
            </a>
          </div>
        </section>

        {/* Main Content Layout */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-gray-200 pt-12">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-2 space-y-6">
            {solution.content.map((paragraph, index) => (
              <p key={index} className="text-base md:text-lg text-gray-600 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Right Column: Features Sidebar */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm h-fit sticky top-28">
            <h3 className="text-lg font-bold text-[#031724] mb-6">What's Included</h3>
            <ul className="space-y-4">
              {solution.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#0D73B5] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                  <span className="text-sm font-medium text-gray-700">{b}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-4">Need help choosing the right modules?</p>
              <a
                href="tel:0737707501"
                className="block text-center w-full rounded-full border border-[#031724] px-4 py-2.5 text-sm font-semibold text-[#031724] hover:bg-gray-50 transition-colors"
              >
                Call 0737 707 501
              </a>
            </div>
          </div>

        </section>

        {/* Bottom CTA */}
        <section className="mt-24 rounded-3xl bg-[#031724] text-white p-8 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to implement {solution.title}?
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto mb-8 text-lg">
            Our Nairobi team handles the sourcing, installation, training, and ongoing support so you can focus on running your business.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={`/contact?product=${encodeURIComponent(solution.title)}`}
              className="rounded-full bg-[#0D73B5] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors"
            >
              Get a Free Quote
            </a>
            <a
              href="/shop"
              className="rounded-full border border-white/20 bg-transparent px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Browse Hardware
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}