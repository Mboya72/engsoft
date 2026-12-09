"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, Suspense } from "react"; // Import Suspense
import Link from "next/link";

// --- Mock Data (Keep your existing ALL_ITEMS array here) ---
const ALL_ITEMS: { title: string; category: string }[] = [
  // ... your existing items
];

// 1. The actual modal component that uses the hook
function SearchModalContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim();
  const q = query.toLowerCase();
  const panelRef = useRef<HTMLDivElement>(null);

  // ... (Keep all your existing useEffect hooks and logic for closing on Esc/Backdrop)

  const results = q
    ? ALL_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
    : [];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 backdrop-blur-sm p-4 pt-24"
      onClick={(e) => {
        if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
          router.back();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Search results"
    >
      <div
        ref={panelRef}
        className="w-full max-w-3xl rounded-2xl bg-white shadow-2xl max-h-[80vh] flex flex-col overflow-hidden"
      >
        {/* ... (Keep your existing header, close button, and results list UI) */}
        <div className="p-6">
            <h1>Results for {query}</h1>
            {/* Render your results here */}
        </div>
      </div>
    </div>
  );
}

// 2. The default export wraps it in Suspense
export default function SearchModal() {
  return (
    <Suspense fallback={null}>
      <SearchModalContent />
    </Suspense>
  );
}