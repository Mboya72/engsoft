import { Suspense } from "react";
import Link from "next/link";

// 1. Shape of a scraped entry (matches what scripts/generate-search-index.js writes)
type SearchItem = {
  id: string;
  title: string;
  description?: string;
  category: string;
  href: string;
  keywords?: string[];
};

// 2. Load the index server-side from /public
async function loadIndex(): Promise<SearchItem[]> {
  try {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const file = path.join(process.cwd(), "public", "search-index.json");
    const raw = await fs.readFile(file, "utf-8");
    return JSON.parse(raw) as SearchItem[];
  } catch {
    return [];
  }
}

// 3. Client-side renderer — receives the index and query as props
function SearchResults({
  index,
  query,
}: {
  index: SearchItem[];
  query: string;
}) {
  const q = query.toLowerCase().trim();

  const results = q
    ? index.filter((item) => {
        const titleMatch = item.title.toLowerCase().includes(q);
        const descMatch = item.description?.toLowerCase().includes(q);
        const keyMatch = item.keywords?.some((k) =>
          k.toLowerCase().includes(q)
        );
        return titleMatch || descMatch || keyMatch;
      })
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
          No results found for <strong>&quot;{query}&quot;</strong>.
        </div>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((item) => (
          <li
            key={item.id}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-[#0D73B5]">
              {item.category}
            </span>
            <h2 className="mt-1 text-lg font-bold text-[#031724]">
              {item.title}
            </h2>
            {item.description && (
              <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                {item.description}
              </p>
            )}
            {/* ✅ Use the real scraped href, not a guessed one */}
            <Link
              href={item.href}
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

// 4. Async resolver — reads searchParams + index, then hands them off
async function SearchResolver({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ q: rawQ }, index] = await Promise.all([
    searchParams,
    loadIndex(),
  ]);
  const query = (rawQ ?? "").trim();

  return <SearchResults index={index} query={query} />;
}

// 5. Default page wraps the resolver in Suspense (required by cacheComponents)
export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <main className="container mx-auto px-6 py-16 min-h-[60vh]">
      <h1 className="text-3xl md:text-4xl font-bold text-[#031724] mb-2">
        Search Results
      </h1>
      <Suspense fallback={<p className="text-gray-500">Loading results…</p>}>
        <SearchResolver searchParams={searchParams} />
      </Suspense>
    </main>
  );
}