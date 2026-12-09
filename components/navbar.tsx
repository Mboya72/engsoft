"use client";

import React, { useState, useRef, useEffect, useCallback, useId } from "react";
import { useRouter } from "next/navigation";

export type SearchItem = {
  id: string;
  title: string;
  description?: string;
  category: string;
  href: string;
  keywords?: string[];
};

export const Navbar = () => {
  const router = useRouter();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [searchIndex, setSearchIndex] = useState<SearchItem[]>([]);
  const [results, setResults] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isIndexLoaded, setIsIndexLoaded] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  // Fetch static JSON index on mount
  useEffect(() => {
    fetch("/search-index.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load index");
        return res.json();
      })
      .then((data: SearchItem[]) => {
        setSearchIndex(data);
        setIsIndexLoaded(true);
      })
      .catch((err) => {
        console.error("Failed to load search index:", err);
        setIsIndexLoaded(true);
      });
  }, []);

  useEffect(() => {
    if (isSearchOpen) inputRef.current?.focus();
  }, [isSearchOpen]);

  // Outside-click: ignore form AND listbox
  useEffect(() => {
    if (!isSearchOpen) return;
    const handle = (e: MouseEvent) => {
      const t = e.target as Node;
      if (formRef.current?.contains(t)) return;
      if (listboxRef.current?.contains(t)) return;
      setIsSearchOpen(false);
      setResults([]);
      setActiveIndex(-1);
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [isSearchOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Debounced client-side filtering
  useEffect(() => {
    if (!isSearchOpen || !isIndexLoaded) return;

    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) {
      setResults([]);
      setLoading(false);
      setActiveIndex(-1);
      return;
    }

    setLoading(true);
    const timer = setTimeout(() => {
      const filtered = searchIndex
        .filter((item) => {
          const titleMatch = item.title.toLowerCase().includes(q);
          const descMatch = item.description?.toLowerCase().includes(q);
          const keyMatch = item.keywords?.some((k) => k.toLowerCase().includes(q));
          const catMatch = item.category.toLowerCase().includes(q);
          return titleMatch || descMatch || keyMatch || catMatch;
        })
        .slice(0, 8);

      setResults(filtered);
      setLoading(false);
      setActiveIndex(-1);
    }, 150);

    return () => clearTimeout(timer);
  }, [searchQuery, isSearchOpen, searchIndex, isIndexLoaded]);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
    setSearchQuery("");
    setResults([]);
    setActiveIndex(-1);
  }, []);

  // ✅ Navigate with anchor, then scroll to section
  const goToItem = useCallback(
    (item: SearchItem) => {
      if (!item?.href) {
        console.error("goToItem: missing href", item);
        return;
      }

      // Parse href into path + hash
      const [path, explicitHash] = item.href.split("#");

      // If no explicit hash, derive anchor from last path segment
      // e.g. "/solutions/hr-payroll" → "hr-payroll"
      //      "/shop/cctv-camera" → "cctv-camera"
      //      "/about" → null (no anchor)
      let anchor: string | null = explicitHash ?? null;
      if (!anchor) {
        const segments = path.split("/").filter(Boolean);
        const last = segments[segments.length - 1];
        // Only use as anchor if it's a "detail" page (not top-level)
        if (segments.length >= 2 && last) {
          anchor = last;
        }
      }

      const targetUrl = anchor ? `${path}#${anchor}` : path;
      router.push(targetUrl);

      // Scroll to the section after navigation
      if (anchor) {
        // Try multiple times in case the page renders slowly
        const tryScroll = (attempt = 0) => {
          const el = document.getElementById(anchor!);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          } else if (attempt < 6) {
            // Retry every 150ms up to ~900ms
            setTimeout(() => tryScroll(attempt + 1), 150);
          }
        };
        setTimeout(() => tryScroll(0), 200);
      }

      setTimeout(closeSearch, 0);
    },
    [router, closeSearch]
  );

  const goToAllResults = useCallback(() => {
    const q = searchQuery.trim();
    if (!q) return;
    router.push(`/search?q=${encodeURIComponent(q)}`);
    setTimeout(closeSearch, 0);
  }, [router, searchQuery, closeSearch]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (activeIndex >= 0 && results[activeIndex]) {
      goToItem(results[activeIndex]);
      return;
    }
    goToAllResults();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      closeSearch();
      setIsMenuOpen(false);
      return;
    }
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    }
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/solutions", label: "Solutions" },
    { href: "/shop", label: "Shop" },
    { href: "/blog", label: "Blog" },
  ];

  const showPanel =
    isSearchOpen && (searchQuery.trim().length >= 2 || results.length > 0);

  return (
    <nav className="w-full mt-4 rounded-2xl bg-[#E7F1F8] border-b border-white text-[#031724] p-3">
      <div className="flex items-center justify-between gap-4">
        <a href="/">
          <img src="/logo.png" alt="Logo" className="h-9 w-auto" />
        </a>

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
          {/* Search container */}
          <div className="relative">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              onKeyDown={handleKeyDown}
              className="flex items-center"
              role="search"
            >
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isSearchOpen
                    ? "w-48 sm:w-60 lg:w-72 opacity-100 mr-2"
                    : "w-0 opacity-0"
                }`}
              >
                <input
                  ref={inputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, solutions…"
                  aria-label="Search"
                  aria-autocomplete="list"
                  aria-controls={listboxId}
                  aria-expanded={showPanel}
                  enterKeyHint="search"
                  autoComplete="off"
                  className="w-full rounded-lg bg-gray-700 px-3 py-1.5 text-sm text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-white"
                />
              </div>

              <button
                type="submit"
                onClick={() => {
                  if (!isSearchOpen) setIsSearchOpen(true);
                }}
                aria-label={isSearchOpen ? "Submit search" : "Open search"}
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

            {/* Dropdown is a SIBLING of the form */}
            {showPanel && (
              <div
                ref={listboxRef}
                id={listboxId}
                role="listbox"
                className="absolute right-0 top-full mt-2 w-[min(90vw,28rem)] rounded-xl border border-gray-200 bg-white shadow-xl z-50 overflow-hidden"
              >
                {loading && (
                  <div className="px-4 py-3 text-sm text-gray-500">
                    Searching…
                  </div>
                )}

                {!loading && results.length === 0 && isIndexLoaded && (
                  <div className="px-4 py-3 text-sm text-gray-500">
                    No results for &ldquo;{searchQuery}&rdquo;
                  </div>
                )}

                {!loading && results.length > 0 && (
                  <ul className="max-h-80 overflow-y-auto py-1">
                    {results.map((item, i) => (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          role="option"
                          aria-selected={i === activeIndex}
                          onMouseEnter={() => setActiveIndex(i)}
                          onClick={(e) => {
                            if (
                              e.metaKey ||
                              e.ctrlKey ||
                              e.shiftKey ||
                              e.button !== 0
                            )
                              return;
                            e.preventDefault();
                            goToItem(item);
                          }}
                          className={`block w-full text-left px-4 py-2.5 flex flex-col gap-0.5 transition-colors cursor-pointer ${
                            i === activeIndex ? "bg-[#E7F1F8]" : "hover:bg-gray-50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-semibold text-[#031724] truncate">
                              {highlight(item.title, searchQuery)}
                            </span>
                            <span className="text-[10px] uppercase tracking-wide text-[#0D73B5] shrink-0">
                              {item.category}
                            </span>
                          </div>
                          {item.description && (
                            <span className="text-xs text-gray-500 line-clamp-1">
                              {highlight(item.description, searchQuery)}
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {searchQuery.trim().length >= 2 && (
                  <button
                    type="button"
                    onClick={goToAllResults}
                    className="w-full border-t border-gray-100 bg-gray-50 px-4 py-2.5 text-sm font-medium text-[#0D73B5] hover:bg-gray-100 text-left"
                  >
                    See all results for &ldquo;{searchQuery}&rdquo; →
                  </button>
                )}
              </div>
            )}
          </div>

          <a
            href="/contact"
            className="hidden sm:inline-block rounded-lg bg-[#0D73B5] px-4.5 py-2 text-md font-medium text-white hover:bg-[#0A5A8C] transition-colors"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((p) => !p)}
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

function highlight(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-yellow-200 text-inherit rounded px-0.5">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}