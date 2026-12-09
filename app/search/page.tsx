import { Suspense } from "react";
import Link from "next/link";

// Your existing mock data
const ALL_ITEMS: any[] = [
  // ... your items
];

// 1. Move the component that uses searchParams here
function SearchResults({ query }: { query: string }) {
  const q = query.toLowerCase();

  const results = q
    ? ALL_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
    : [];

  return (
    <>
      <p className="text-gray-600 mb-8">
        {query
          ? `Showing ${results.length} result${results.length === 1 ? "" : "s"} for "${query}"`
          : "Enter a search term in the navbar to get started."}
      </p>

      {query && results.length === 0 && (
        <div className="rounded-xl bg-gray-50 p-8 text-center text-gray-600">
          No results found for <strong>"{query}"</strong>.
        </div>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((item) => (
          <li
            key={item.slug}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-[#0D73B5]">
              {item.category}
            </span>
            <h2 className="mt-1 text-lg font-bold text-[#031724]">{item.title}</h2>
            <Link
              href={`/${item.category.toLowerCase()}/${item.slug}`}
              className="mt-3 inline-block text-sm font-medium text-[#0D73B5] hover:underline"
            >
              View →
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

// 2. The default page component wraps it in Suspense
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q: rawQ } = await searchParams;
  const query = (rawQ ?? "").trim();

  return (
    <main className="container mx-auto px-6 py-16 min-h-[60vh]">
      <h1 className="text-3xl md:text-4xl font-bold text-[#031724] mb-2">
        Search Results
      </h1>
      {/* Fallback shows while the client resolves the search params */}
      <Suspense fallback={<p className="text-gray-500">Loading results…</p>}>
        <SearchResults query={query} />
      </Suspense>
    </main>
  );
}