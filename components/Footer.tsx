'use client';

import React, { useState, useEffect } from "react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026); // Fallback value

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full rounded-2xl bg-[#031724] text-white p-8 md:p-12 xl:p-16 mt-6">
      {/* Top Section: Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
        
        {/* Column 1: Brand & Info */}
        <div className="flex flex-col gap-4">
          <a href="/" className="inline-block">
            {/* Replace with your actual white logo if you have one */}
            <img src="/logo.png" alt="Engsoft Logo" className="h-8 w-auto" />
          </a>
          <p className="text-sm text-white/60 leading-relaxed mt-2 max-w-xs">
            Empowering businesses with integrated software, security, and infrastructure solutions across East Africa.
          </p>
          
          {/* Regional Badges */}
          <div className="flex flex-wrap gap-2 mt-4">
            {["Kenya", "Uganda", "Tanzania", "Ethiopia", "Rwanda"].map((country) => (
              <span 
                key={country}
                className="rounded-full border border-white/20 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-white/80 uppercase tracking-wider"
              >
                {country}
              </span>
            ))}
          </div>
        </div>

        {/* Column 2: Solutions */}
        <div>
          <h4 className="text-base font-semibold mb-4 text-white">Solutions</h4>
          <ul className="space-y-2.5 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">HR & Payroll</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Security & Access</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Telephony & PBX</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Enterprise ERP</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Sacco Software</a></li>
          </ul>
        </div>

        {/* Column 3: Quick Links */}
        <div>
          <h4 className="text-base font-semibold mb-4 text-white">Company</h4>
          <ul className="space-y-2.5 text-sm text-white/60">
            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#team" className="hover:text-white transition-colors">Our Team</a></li>
            <li><a href="#products" className="hover:text-white transition-colors">Products</a></li>
            <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* Column 4: Newsletter / Contact */}
        <div>
          <h4 className="text-base font-semibold mb-4 text-white">Stay Connected</h4>
          <p className="text-sm text-white/60 mb-4">
            Subscribe to our newsletter for the latest tech insights and updates.
          </p>
          
          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#0D73B5] transition-colors"
            />
            <button
              type="submit"
              className="w-full rounded-md bg-[#0D73B5] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A5A8C]"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

            {/* Bottom Section: Legal & Socials */}
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Copyright & Credits */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs text-white/50 text-center md:text-left">
          <p>&copy; {currentYear} Engsoft. All rights reserved.</p>
          <span className="hidden sm:inline text-white/20">|</span>
          <p>
            Designed & Managed by{" "}
            <a 
              href="https://32technologies.com" // Replace with the actual URL
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white/80 hover:text-white font-medium transition-colors hover:underline underline-offset-2"
            >
              32 Technologies
            </a>
            {" "}"Teching Care Of You"
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-6">
          <a href="#" className="text-xs text-white/50 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-white/50 hover:text-white transition-colors">Terms of Service</a>
          
          {/* Social Icons */}
          <div className="flex items-center gap-4 ml-0 md:ml-4 border-l border-white/20 pl-0 md:pl-6">
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}