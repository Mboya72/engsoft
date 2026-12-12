import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AutoCarousel from "@/components/ImageCarousel";
import ImageCarousel from "@/components/ImageCarousel";
import { Marquee } from "@/components/marquee";
import { Navbar } from "@/components/navbar";
import ProductsSection from "@/components/ProductsSection";
import SolutionsSection from "@/components/SolutionsSection";
import TeamSection from "@/components/TeamSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import type { Metadata } from "next";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Engsoft | Business Software, Security & Infrastructure in Kenya",
  description:
    "Engsoft supplies, installs and supports HR, Payroll, Biometric Attendance, Security, CCTV, SACCO and ERP software and hardware across Kenya and East Africa.",
  keywords: [
    "business software Kenya",
    "HR payroll software Nairobi",
    "biometric attendance Kenya",
    "CCTV installation Nairobi",
    "SACCO software Kenya",
    "security systems East Africa",
    "access control Kenya",
    "ERP software Kenya",
  ],
  authors: [{ name: "Engsoft Limited" }],
  creator: "Engsoft Limited",
  publisher: "Engsoft Limited",
  metadataBase: new URL("https://engsoft.co.ke"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://engsoft.co.ke",
    siteName: "Engsoft",
    title: "Engsoft | Business Software, Security & Infrastructure in Kenya",
    description:
      "Empowering businesses with integrated software, security, and infrastructure solutions across East Africa.",
    images: [
      {
        url: "/og-image.jpg", // Create a 1200x630px image at /public/og-image.jpg
        width: 1200,
        height: 630,
        alt: "Engsoft - Powering Business Operations Through Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engsoft | Business Software, Security & Infrastructure in Kenya",
    description:
      "Empowering businesses with integrated software, security, and infrastructure solutions across East Africa.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const logos = [
  { src: "/clients/clinton foundation.svg", alt: "Clinton Foundation" },
  { src: "/clients/credit bank.svg", alt: "Credit Bank" },
  { src: "/clients/cytonn-investments.svg", alt: "Cytonn Investments" },
  { src: "/clients/liquid-telecom.svg", alt: "Liquid Telecom" },
  { src: "/clients/posta.svg", alt: "Posta Kenya" },
  { src: "/clients/sidian bank.svg", alt: "Sidian Bank" },
  { src: "/clients/standard-group.svg", alt: "Standard Group" },
  { src: "/clients/bidco.svg", alt: "Bidco Africa" },
];

const stats = [
  {
    value: "100+",
    label: "Clients",
    bg: "bg-[#E7F1F8]",
    text: "text-[#031724]",
    subtext: "text-[#031724]/70",
    border: "border-[#0D73B5]/15",
    dot: "bg-[#0D73B5]",
  },
  {
    value: "50+",
    label: "General Supplies",
    bg: "bg-[#031724]",
    text: "text-white",
    subtext: "text-white/70",
    border: "border-[#031724]",
    dot: "bg-white",
  },
  {
    value: "20+",
    label: "Security Solutions",
    bg: "bg-[#0D73B5]",
    text: "text-white",
    subtext: "text-white/70",
    border: "border-[#0D73B5]",
    dot: "bg-white",
  },
  {
    value: "10+",
    label: "Years of Experience",
    bg: "bg-[#0A5A8C]",
    text: "text-white",
    subtext: "text-white/70",
    border: "border-[#0A5A8C]",
    dot: "bg-white",
  },
];

export default function Home() {
  // --- STRUCTURED DATA (JSON-LD) ---
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Engsoft Limited",
    image: "https://engsoft.co.ke/logo.png",
    "@id": "https://engsoft.co.ke",
    url: "https://engsoft.co.ke",
    telephone: "+254737707501",
    email: "info@engsoft.co.ke",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Repen Complex, Mombasa Road – Katani Road Junction",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -1.326863, // Approximate coordinates for Katani Road Junction
      longitude: 36.897329,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:00",
      },
    ],
    sameAs: [
      "https://www.facebook.com/engsoft",
      "https://www.linkedin.com/company/engsoft",
      "https://twitter.com/engsoft",
    ],
  };

  return (
    <div className="flex flex-col flex-1 items-center font-sans px-5">
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="sticky top-0 z-50 w-full max-w-8xl mx-auto">
        <Navbar />
      </div>

      <main className="flex w-full max-w-8xl flex-1 flex-col items-center sm:items-start">
        {/* ... Keep your existing sections ... */}
        <section
  id="hero"
  className="relative w-full lg:h-auto h-[85vh] lg:min-h-[86vh] mt-6 mb-6 rounded-2xl overflow-hidden bg-[linear-gradient(180deg,#0D73B5_0%,#0A5A8C_25%,#062D4A_55%,#031724_80%)] flex flex-col justify-between"
>
          {/* TOP ROW: text + card deck */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 p-5 sm:p-6 md:p-8 lg:p-10">
            {/* LEFT: text block */}
            <div className="text-start text-[#ffffff] max-w-full lg:max-w-[55vw] xl:max-w-[50vw]">
              <h1 className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-[80px] mb-10 font-bold leading-[1.05]">
                <span className="text-[#F2A235] ">Powering</span> Business
                Operations Through Technology
              </h1>

              <p className="mt-4 text-md sm:text-base md:text-lg lg:text-xl max-w-full md:max-w-[95%] lg:max-w-[85%]">
                Empowering businesses with integrated software, security, and
                infrastructure solutions that streamline operations, enhance
                productivity, and drive sustainable growth.
              </p>

              <p className="mt-6 md:mt-8 text-sm sm:text-base md:text-lg lg:text-xl">
                KENYA · UGANDA · TANZANIA · ETHIOPIA · RWANDA
              </p>

              <div className="flex flex-col sm:flex-row sm:justify-start gap-3 sm:gap-36 mt-4 sm:mt-6">
                <a
                  href="/contact"
                  className="mt-2 sm:mt-4 bg-[#F2A235] text-white text-sm sm:text-base md:text-lg lg:text-lg px-4 py-2 rounded-lg hover:bg-[#0A5A8C] transition-colors text-center"
                >
                  Get A Quote
                </a>
                <a
                  href="/solutions"
                  className="mt-2 sm:mt-4 text-[#ffffff] text-sm sm:text-base md:text-lg lg:text-lg px-4 py-2 border border-[#ffffff] rounded-lg hover:bg-[#0A5A8C] hover:text-white transition-colors text-center"
                >
                  Discover More
                </a>
              </div>

              {/* Trusted Customers Block */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex -space-x-3" aria-hidden="true">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 border-2 border-white shadow-sm"
                    />
                  ))}
                </div>

                <div className="text-sm mt-8">
                  <p className="font-bold text-[#ffffff] leading-tight">
                    Trusted by 2.1k+ Customers
                  </p>
                  <p className="text-yellow-500 text-xs flex items-center gap-1">
                    <span aria-label="Rated 5 out of 5 stars">★★★★★</span>
                    <span className="text-gray-600 ml-1">20+ Reviews</span>
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT: Solutions Carousel */}
            <div className="hidden lg:flex items-center justify-center w-[700px] h-[500px] shrink-0">
              <AutoCarousel />
            </div>
          </div>
          {/* BOTTOM: marquee */}
          <div className="relative z-10 w-full pb-4 sm:pb-5">
            <Marquee speed={40} spaceBetween={80} className="mt-4">
              {logos.map((logo) => (
                <div
                  key={logo.src}
                  className="marquee-slide shrink-0 flex items-center justify-center"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-6 sm:h-7 md:h-8 w-auto opacity-70"
                  />
                </div>
              ))}
            </Marquee>
          </div>
        </section>

        <section
          id="about"
          className="w-full min-h-[100vh] rounded-2xl text-[#031724] bg-white pb-10 md:pt-10 xl:pt-16 mt-6 flex flex-col justify-center"
        >
          <div className="mb-8 flex items-center gap-4">
            <span className="text-sm font-semibold tracking-wider uppercase text-[#031724]/60">
              // About Us
            </span>
            <div className="h-px flex-1 bg-[#031724]/10"></div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-20">
            <div className="w-full lg:w-1/2">
              <img
                src="/about.jpg"
                alt="Engsoft team providing technology solutions in Nairobi"
                className="w-full h-[400px] lg:h-[500px] object-cover rounded-2xl"
              />
            </div>

            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight">
                Experience the Difference of Professional Technology
              </h2>

              <p className="mt-6 text-base md:text-lg text-[#031724]/70 leading-relaxed">
                Empowering businesses with integrated software, security, and
                infrastructure solutions that streamline operations, enhance
                productivity, and drive sustainable growth. We are dedicated to
                providing exceptional technology services that make every
                organization efficient, secure, and future-ready.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                  <h3 className="font-semibold text-[#031724] mb-2">
                    Our Mission
                  </h3>
                  <p className="text-sm text-[#031724]/70 leading-relaxed">
                    We combine industry knowledge, practical tech solutions, and
                    innovation to drive your business operations forward.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                  <h3 className="font-semibold text-[#031724] mb-2">
                    Our Vision
                  </h3>
                  <p className="text-sm text-[#031724]/70 leading-relaxed">
                    We provide innovative software and security solutions that
                    address complex business challenges across East Africa.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="/about"
                  className="inline-flex bg-[#031724] text-white px-6 py-3 rounded-full items-center gap-3 hover:bg-[#0A5A8C] transition-colors group"
                >
                  <span className="font-medium">Discover More</span>
                  <span className="bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition-colors">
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
                    >
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`rounded-2xl ${stat.bg} ${stat.border} p-6 flex flex-col justify-between min-h-[160px] shadow-sm`}
              >
                <div className="flex items-start gap-2">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 rounded-full ${stat.dot}`}
                  />
                  <p className={`text-sm font-medium ${stat.subtext}`}>
                    {stat.label}
                  </p>
                </div>
                <p
                  className={`text-4xl md:text-5xl font-semibold tracking-tight mt-4 ${stat.text}`}
                >
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SolutionsSection />
        <ProductsSection />
        <TeamSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <div className="w-full max-w-8xl">
        <Footer />
      </div>
    </div>
  );
}

{
  /* <section
  id="hero"
  className="relative w-full min-h-[86vh] mt-6 mb-6 rounded-2xl overflow-hidden bg-[linear-gradient(180deg,#0A5C91_0%,#09517F_25%,#052E48_55%,#031724_80%)] flex flex-col justify-between"
></section> */
}
