import { NextResponse } from "next/server";
import { searchIndex, type SearchItem } from "@/lib/searchIndex";


// Simple scoring: title match > keyword match > description match
function scoreItem(item: SearchItem, q: string): number {
  const query = q.toLowerCase();
  let score = 0;

  if (item.title.toLowerCase().includes(query)) score += 10;
  if (item.keywords?.some((k) => k.toLowerCase().includes(query))) score += 6;
  if (item.description?.toLowerCase().includes(query)) score += 3;
  if (item.category.toLowerCase().includes(query)) score += 2;

  // Prefer prefix matches on the title (like most e-commerce search)
  if (item.title.toLowerCase().startsWith(query)) score += 5;

  return score;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim();

  if (!q) {
    return NextResponse.json({ query: q, results: [] });
  }

  const results = searchIndex
    .map((item) => ({ item, score: scoreItem(item, q) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8) // cap for the dropdown
    .map((r) => r.item);

  return NextResponse.json({ query: q, results });
}