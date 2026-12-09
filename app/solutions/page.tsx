// app/solutions/page.tsx
import React from "react";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";
import { solutions } from "./data"; // ✅ import the shared data

export const metadata = {
  title: "Solutions | Engsoft",
  description:
    "HR & Payroll, biometric attendance, security & access control, SACCO, ERP, telephony and more — 18 systems from one vendor.",
};

export default function Solutions() {
  return (
    <div className="mx-auto w-full max-w-8xl px-4 md:px-6">
      <div className="sticky top-0 z-50 w-full">
        <Navbar />
      </div>
      <main className="w-full text-[#031724]">
        {/* Hero */}
        <section className="rounded-3xl bg-[#031724] text-white p-8 md:p-12 xl:p-16 mt-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#0D73B5]">
            Our Solutions
          </p>
          <h1 className="mt-3 text-3xl md:text-4xl xl:text-5xl font-bold leading-tight max-w-3xl">
            18 systems from one vendor, so software and hardware work together
          </h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg text-white/60">
            From people and payroll to security, business software and
            infrastructure — supplied, installed and supported by our Nairobi team.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block rounded-full bg-[#0D73B5] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors"
          >
            Request a Quote
          </a>
        </section>

        {/* Solution Grid — unchanged */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {solutions.map((s) => (
            <a
              key={s.slug}
              href={`/solutions/${s.slug}`}
              className="group flex flex-col rounded-3xl bg-white border border-gray-200 p-6 hover:border-[#0D73B5] hover:shadow-lg transition-all duration-300"
            >
              <h2 className="text-xl font-bold group-hover:text-[#0D73B5] transition-colors">
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-gray-500">{s.blurb}</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-600 flex-1">
                {s.bullets.slice(0, 3).map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D73B5]" />
                    {b}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-block text-sm font-semibold text-[#0D73B5]">
                Learn more →
              </span>
            </a>
          ))}
        </section>

        {/* CTA — unchanged */}
        <section className="mt-8 rounded-3xl bg-[#E7F1F8] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#031724]">
              Not sure which solution fits?
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#031724]/70">
              Talk to our Nairobi team for expert advice and a free quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:0737707501"
              className="rounded-full bg-[#031724] px-6 py-3 text-sm font-semibold text-white hover:bg-black transition-colors"
            >
              Call 0737 707 501
            </a>
            <a
              href="/contact"
              className="rounded-full bg-[#0D73B5] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors"
            >
              Contact Us
            </a>
          </div>
        </section>
      </main>
      <div className="mt-12">
        <Footer />
      </div>
    </div>
  );
}