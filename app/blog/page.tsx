import React from "react";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Latest Articles & Guides | Engsoft",
  description:
    "Discover the latest insights, tutorials, and industry updates on HR, payroll, biometrics, security and business software in East Africa.",
};

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string; // URL for the background image
};

const featured: Post = {
  slug: "biometric-attendance-roi",
  title: "Choosing the Best Biometric Attendance System for Security, Speed, and Payroll in 2026",
  excerpt:
    "With workforce compliance becoming more important than ever, Biometric Time Attendance systems have grown into essential tools for businesses in Kenya...",
  date: "Sep 15, 2026",
  category: "Attendance",
  readTime: "8 min read",
  // Replace with a real image of a biometric terminal or your dashboard
  image: "https://images.unsplash.com/photo-1555567744-15e6a9e5d8a1?auto=format&fit=crop&q=80&w=800",
};

const posts: Post[] = [
  {
    slug: "payroll-compliance-kenya",
    title: "Payroll compliance in Kenya: a practical checklist for 2026",
    excerpt:
      "PAYE, NSSF, SHIF and housing levy — what a compliant payroll run should include, and the common gaps we see in audits.",
    date: "Sep 15, 2026",
    category: "Payroll",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600",
  },
  {
    slug: "sacco-software-migration",
    title: "Migrating a SACCO to new software without losing your ledger",
    excerpt:
      "A phased migration plan for SACCOs moving off spreadsheets or legacy systems, with data validation checkpoints at each step.",
    date: "Sep 15, 2026",
    category: "SACCO",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600",
  },
  {
    slug: "cctv-access-control-integration",
    title: "Why CCTV and access control should share one platform",
    excerpt:
      "Linking video to door events turns footage into evidence. What integration actually means in practice for your premises.",
    date: "Sep 15, 2026",
    category: "Security",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600",
  },
  {
    slug: "pabx-vs-voip",
    title: "PABX vs VoIP: choosing telephony for a multi-branch business",
    excerpt:
      "Cost, call quality, recording and scale — a side-by-side comparison for organisations weighing traditional PABX against VoIP.",
    date: "Sep 15, 2026",
    category: "Telephony",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600",
  },
  {
    slug: "asset-tagging-audit",
    title: "Asset tagging that survives an audit and improves tracking",
    excerpt:
      "Barcode vs QR vs anodized aluminium tags: durability, scanning range and reporting for fixed asset registers.",
    date: "Sep 15, 2026",
    category: "Asset Tagging",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c508b0?auto=format&fit=crop&q=80&w=600",
  },
  {
    slug: "choosing-erp-sme",
    title: "Choosing an ERP when you're not an enterprise",
    excerpt:
      "The modules an SME actually needs first, and the ones that can wait until you've outgrown spreadsheets.",
    date: "Sep 15, 2026",
    category: "ERP",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
  },
];

export default function BlogPage() {
  return (
    <div className="mx-auto w-full max-w-8xl px-4 md:px-6 bg-[#fafafa]">
      <Navbar />
      
      <main className="w-full text-[#031724] pb-12">
        {/* Header Section */}
        <section className="pt-16 pb-8 text-center flex flex-col items-center">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Latest <br className="md:hidden" />
            <span className="text-[#f59e0b]">Articles & Guides</span>
          </h1>
          <p className="mt-4 text-sm md:text-base text-gray-500 max-w-lg mx-auto leading-relaxed">
            Discover the latest insights, tutorials, and industry updates to help you manage your business smarter and stay secure.
          </p>
        </section>

        {/* Search & Filter Section */}
        <section className="relative z-10 max-w-4xl mx-auto -mb-12">
          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-2">
            <div className="flex items-center px-4 py-3 border-b border-gray-100">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
              <input 
                type="text" 
                placeholder="Search Articles" 
                className="w-full ml-3 bg-transparent outline-none text-sm text-[#031724] placeholder-gray-400"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 p-3">
              <span className="text-sm font-medium px-4 py-2 text-[#031724]">Browse by Category</span>
              <div className="hidden sm:block w-px h-6 bg-gray-200 mx-2"></div>
              <button className="rounded-full bg-[#031724] text-white px-5 py-2 text-xs font-medium">All Posts</button>
              <button className="rounded-full text-gray-500 hover:bg-gray-100 px-5 py-2 text-xs font-medium transition-colors">Privacy Tips</button>
              <button className="rounded-full text-gray-500 hover:bg-gray-100 px-5 py-2 text-xs font-medium transition-colors">Security News</button>
              <button className="rounded-full text-gray-500 hover:bg-gray-100 px-5 py-2 text-xs font-medium transition-colors">VPN Reviews</button>
            </div>
          </div>
        </section>

        {/* Featured Article Card */}
        <section className="max-w-8xl mx-auto mt-24">
          <div className="relative overflow-hidden rounded-[2rem] bg-white border border-gray-100 shadow-sm flex flex-col md:flex-row items-center">
            {/* Left Content */}
            <div className="p-8 md:p-12 md:w-3/5 z-10">
              <span className="inline-block bg-[#E7F1F8] text-[#0D73B5] px-3 py-1 rounded-full text-xs font-semibold mb-6">
                Featured Article
              </span>
              <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-4 text-[#031724]">
                {featured.title}
              </h2>
              <p className="text-gray-500 text-sm md:text-base mb-8 max-w-md line-clamp-3">
                {featured.excerpt}
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href={`/blog/${featured.slug}`}
                  className="rounded-xl bg-[#f59e0b] hover:bg-[#d97706] text-white px-6 py-3 text-sm font-semibold transition-colors shadow-sm"
                >
                  Read Full Article
                </a>
                <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    {featured.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    {featured.readTime}
                  </span>
                </div>
              </div>
            </div>
            {/* Right Background Image (Mocking the gauge graphic) */}
            <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 opacity-10 md:opacity-100 pointer-events-none">
              <div 
                className="w-full h-full bg-cover bg-center" 
                style={{ backgroundImage: `url(${featured.image})`, maskImage: "linear-gradient(to right, transparent, black 40%)", WebkitMaskImage: "linear-gradient(to right, transparent, black 40%)" }}
              ></div>
            </div>
          </div>
        </section>

        {/* Recent Posts Section */}
        <section className="max-w-8xl mx-auto mt-24">
          <div className="flex items-center justify-center gap-3 mb-10">
            <h2 className="text-3xl font-semibold text-[#031724]">Recent Posts</h2>
            <div className="p-2 bg-white rounded-lg border border-gray-100 shadow-sm">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-3xl bg-white border border-gray-100 p-4 hover:shadow-lg transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 mb-5">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${post.image})` }}
                  ></div>
                  {/* Category Pill overlay on image */}
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[10px] font-bold text-[#031724] uppercase tracking-wide">
                    # {post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 px-2">
                  <h3 className="text-lg font-bold leading-snug text-[#031724] group-hover:text-[#0D73B5] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-500 line-clamp-3 leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  
                  {/* Bottom Meta */}
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        {post.readTime}
                      </span>
                    </div>
                    {/* Arrow Icon */}
                    <div className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#0D73B5] transition-colors">
                      <svg className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}