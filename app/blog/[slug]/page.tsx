import React from "react";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { featured, posts } from "../content"; // ✅ correct import

const allPosts = [featured, ...posts];

// ✅ This is the fix — tells Next.js which slugs to prerender
export async function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = allPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: `${post.title} | Engsoft Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = allPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="w-full bg-white text-[#1d1d1f] flex flex-col min-h-screen">
      {/* Article Top Navigation */}
      <div className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-200/50">
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6 h-16 flex items-center justify-between">
          <a
            href="/blog"
            className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-[#031724] transition-colors"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              ></path>
            </svg>
            Back to Blog
          </a>

          <a
            href="/"
            className="text-lg font-bold text-[#031724] hidden sm:block"
          >
            Engsoft
          </a>

          <a
            href="/contact"
            className="rounded-full bg-[#031724] px-5 py-2 text-xs font-semibold text-white hover:bg-black transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>

      <main className="flex-1 w-full pb-20">
        {/* Article Header */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-8 text-center">
          <div className="mb-6 flex items-center justify-center gap-3 text-xs md:text-sm font-semibold uppercase tracking-wider text-[#0D73B5]">
            <span>{post.category}</span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-[#031724] leading-tight mb-6">
            {post.title}
          </h1>

          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-center gap-3 text-sm text-gray-500 font-medium">
            <span>By Engsoft Editorial Team</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
        </section>

        {/* Hero Image */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-12">
          <div className="w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden bg-gray-100 shadow-sm border border-gray-100">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Article Content */}
        <section className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="prose prose-lg prose-gray max-w-none prose-headings:text-[#031724] prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-a:text-[#0D73B5] prose-li:my-1">
            {post.content.map((block, index) => (
              <div
                key={index}
                dangerouslySetInnerHTML={{ __html: block }}
              />
            ))}
          </div>

          {/* Author Box / CTA */}
          <div className="mt-16 pt-8 border-t border-gray-200 bg-[#fafafa] p-8 rounded-3xl text-center">
            <h3 className="text-xl font-bold text-[#031724] mb-2">
              Need help implementing this?
            </h3>
            <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">
              Engsoft provides expert advice, software, and hardware for all
              the topics we cover. Talk to our team today.
            </p>
            <a
              href="/contact"
              className="inline-block rounded-full bg-[#031724] px-6 py-3 text-sm font-semibold text-white hover:bg-black transition-colors"
            >
              Contact Engsoft
            </a>
          </div>
        </section>

        {/* Back to Blog Link */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 mt-12">
          <a
            href="/blog"
            className="inline-flex items-center text-sm font-semibold text-[#0D73B5] hover:text-[#0A5A8C] transition-colors"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              ></path>
            </svg>
            Back to all articles
          </a>
        </div>
      </main>
    </div>
  );
}