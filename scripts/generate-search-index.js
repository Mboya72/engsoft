// scripts/generate-search-index.js
const fs = require("fs");
const path = require("path");
const cheerio = require("cheerio");
const pLimitModule = require("p-limit");
const pLimit = pLimitModule.default ?? pLimitModule;

const PORT = 3999;
const BASE_URL = `http://localhost:${PORT}`;
const OUTPUT_FILE = path.join(__dirname, "..", "public", "search-index.json");

// --- Routes to scrape ---
// Next.js doesn't expose a sitemap automatically unless you create app/sitemap.ts.
// Safer: hardcode your known routes here. Add new ones as you build them.
const STATIC_ROUTES = [
  { path: "/", category: "Page" },
  { path: "/about", category: "Page" },
  { path: "/solutions", category: "Solutions" },
  { path: "/shop", category: "Shop" },
  { path: "/blog", category: "Blog" },
  { path: "/contact", category: "Page" },
];

// If you have app/sitemap.ts, this will also fetch dynamic routes.
async function getSitemapRoutes() {
  try {
    const res = await fetch(`${BASE_URL}/sitemap.xml`);
    if (!res.ok) return [];
    const xml = await res.text();
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    return urls
      .filter((u) => !u.match(/\.(jpg|jpeg|png|gif|svg|pdf|zip|css|js|json|xml)$/i))
      .map((u) => {
        const p = new URL(u).pathname;
        let category = "Page";
        if (p.startsWith("/shop")) category = "Shop";
        else if (p.startsWith("/solutions")) category = "Solutions";
        else if (p.startsWith("/blog")) category = "Blog";
        return { path: p, category };
      });
  } catch {
    return [];
  }
}

async function scrapeRoute({ path: routePath, category }) {
  try {
    const res = await fetch(`${BASE_URL}${routePath}`);
    if (!res.ok) {
      console.warn(`  ⚠ ${routePath} → ${res.status}`);
      return null;
    }
    const html = await res.text();
    const $ = cheerio.load(html);

    // Remove non-content elements BEFORE extracting text
    $("script, style, noscript, nav, footer, header").remove();

    const title =
      $("title").first().text().trim() ||
      $("h1").first().text().trim() ||
      routePath;

    const h1 = $("h1").first().text().trim();
    const description = $('meta[name="description"]').attr("content") || "";

    // Extract all headings + first ~800 chars of body text as searchable content
    const headings = $("h2, h3")
      .map((_, el) => $(el).text().trim())
      .get()
      .filter(Boolean)
      .join(" ");

    const bodyText = $("main, body")
      .first()
      .text()
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 800);

    const keywords = [
      ...h1.split(/\s+/),
      ...headings.split(/\s+/),
      ...bodyText.split(/\s+/).slice(0, 40),
    ]
      .map((w) => w.replace(/[^\w-]/g, "").toLowerCase())
      .filter((w) => w.length > 2);

    // Dedupe keywords
    const uniqueKeywords = [...new Set(keywords)];

    console.log(`  ✓ ${routePath}`);

    return {
      id: routePath,
      title,
      description: description || h1 || bodyText.slice(0, 140) + "…",
      category,
      href: routePath,
      keywords: uniqueKeywords,
    };
  } catch (err) {
    console.warn(`  ✗ ${routePath} → ${err.message}`);
    return null;
  }
}

async function main() {
  console.log("\n🔍 Generating search index…\n");

  // 1. Ensure public folder exists
  const publicDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

  // 2. Merge static routes + sitemap routes, dedupe by path
  const sitemapRoutes = await getSitemapRoutes();
  const allRoutes = [...STATIC_ROUTES, ...sitemapRoutes];
  const seen = new Set();
  const routes = allRoutes.filter((r) => {
    if (seen.has(r.path)) return false;
    seen.add(r.path);
    return true;
  });

  console.log(`📄 Scraping ${routes.length} routes…\n`);

  // 3. Scrape with concurrency limit
  const limit = pLimit(4);
  const results = await Promise.all(
    routes.map((r) => limit(() => scrapeRoute(r)))
  );

  const valid = results.filter(Boolean);

  // 4. Write file
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(valid, null, 2));
  console.log(`\n✅ Wrote ${valid.length} entries to public/search-index.json\n`);
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});