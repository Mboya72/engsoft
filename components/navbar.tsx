"use client";
import React, { useState, useRef, useEffect } from "react";

export const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef(null);
  const formRef = useRef(null);

  // Focus the input when it opens
  useEffect(() => {
    if (isSearchOpen) inputRef.current?.focus();
  }, [isSearchOpen]);

  // Close search when clicking outside
  useEffect(() => {
    if (!isSearchOpen) return;
    const handleClickOutside = (e) => {
      if (formRef.current && !formRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isSearchOpen]);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    // TODO: wire up to your search logic / router
    console.log("Searching for:", searchQuery);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setIsSearchOpen(false);
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/solutions", label: "Solutions" },
    { href: "/shop", label: "Shop" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <nav className="w-full mt-4 rounded-2xl bg-[#E7F1F8] border-b border-white text-[#031724] p-3">
      <div className="flex items-center justify-between gap-4">
        <a href="/">
          <img src="/logo.png" alt="Logo" className="h-9 w-auto" />
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex gap-6 lg:gap-25">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-gray-500 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <form
            ref={formRef}
            onSubmit={handleSearch}
            onKeyDown={handleKeyDown}
            className="flex items-center"
          >
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isSearchOpen ? "w-32 sm:w-40 lg:w-56 opacity-100 mr-2" : "w-0 opacity-0"
              }`}
            >
              <input
                ref={inputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                aria-label="Search"
                className="w-full rounded-lg bg-gray-700 px-3 py-1.5 text-sm text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <button
              type={isSearchOpen ? "submit" : "button"}
              onClick={() => {
                if (!isSearchOpen) setIsSearchOpen(true);
              }}
              aria-label={isSearchOpen ? "Submit search" : "Open search"}
              aria-expanded={isSearchOpen}
              className="rounded-lg bg-white p-3 hover:bg-gray-200 transition-colors"
            >
              <svg
  xmlns="http://www.w3.org/2000/svg"
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
  className="h-4 w-4"
>
  <circle cx="11" cy="11" r="8" />
  <path d="m21 21-4.3-4.3" />
</svg>
            </button>
          </form>

          {/* Contact Us (hidden on small screens) */}
          <a
            href="/contact"
            className="hidden sm:inline-block rounded-lg bg-[#0D73B5] px-4.5 py-2 text-md font-medium text-white hover:bg-[#0A5A8C] transition-colors"
          >
            Contact Us
          </a>

          {/* Hamburger button (mobile only) */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden rounded-lg bg-white p-3 hover:bg-gray-200 transition-colors"
          >
            <div className="relative h-4 w-4">
              <span
                className={`absolute left-0 top-0.5 h-0.5 w-4 bg-[#031724] transition-transform duration-300 ${
                  isMenuOpen ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-4 bg-[#031724] transition-opacity duration-300 ${
                  isMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-2.5 h-0.5 w-4 bg-[#031724] transition-transform duration-300 ${
                  isMenuOpen ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 border-t border-[#031724]/10 pt-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/60 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/contact"
            onClick={() => setIsMenuOpen(false)}
            className="mt-2 rounded-lg bg-[#0D73B5] px-3 py-2 text-center font-medium text-white hover:bg-[#0A5A8C] transition-colors sm:hidden"
          >
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  );
};