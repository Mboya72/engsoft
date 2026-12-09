// app/sitemap.ts
import type { MetadataRoute } from "next";
import { solutions } from "./solutions/data";
import { products } from "./shop/data";
import { featured, posts } from "./blog/content";

const BASE_URL = "https://engsoft.co.ke";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, priority: 1.0 },
    { url: `${BASE_URL}/about`, lastModified: now, priority: 0.8 },
    { url: `${BASE_URL}/solutions`, lastModified: now, priority: 0.9 },
    { url: `${BASE_URL}/shop`, lastModified: now, priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: now, priority: 0.9 },
    { url: `${BASE_URL}/contact`, lastModified: now, priority: 0.7 },
  ];

  const solutionRoutes: MetadataRoute.Sitemap = solutions.map((s) => ({
    url: `${BASE_URL}/solutions/${s.slug}`,
    lastModified: now,
    priority: 0.8,
  }));

  const shopRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${BASE_URL}/shop/${p.id}`,
    lastModified: now,
    priority: 0.7,
  }));

  const blogRoutes = [featured, ...posts].map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.date ?? now),
    priority: 0.6,
  }));

  return [...staticRoutes, ...solutionRoutes, ...shopRoutes, ...blogRoutes];
}