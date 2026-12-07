import { Marquee } from "@/components/marquee";
import { Navbar } from "@/components/navbar";
import ProductsSection from "@/components/ProductsSection";
import SolutionsSection from "@/components/SolutionsSection";

const logos = [
  { src: "/logos/logo-1.svg", alt: "Client 1" },
  { src: "/logos/logo-2.svg", alt: "Client 2" },
  { src: "/logos/logo-3.svg", alt: "Client 3" },
  { src: "/logos/logo-4.svg", alt: "Client 4" },
  { src: "/logos/logo-5.svg", alt: "Client 5" },
  { src: "/logos/logo-6.svg", alt: "Client 6" },
];

const stats = [
  {
    value: "100+",
    label: "Clients",
    bg: "bg-[#E7F1F8]",
    text: "text-[#031724]",
    subtext: "text-[#031724]/70",
    border: "border-[#0D73B5]/15",
  },
  {
    value: "50+",
    label: "General Supplies",
    bg: "bg-[#031724]",
    text: "text-white",
    subtext: "text-white/70",
    border: "border-[#031724]",
  },
  {
    value: "20+",
    label: "Security Solutions",
    bg: "bg-[#0D73B5]",
    text: "text-white",
    subtext: "text-white/70",
    border: "border-[#0D73B5]",
  },
  {
    value: "10+",
    label: "Years of Experience",
    bg: "bg-[#0A5A8C]",
    text: "text-white",
    subtext: "text-white/70",
    border: "border-[#0A5A8C]",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center font-sans px-5">
      <div className="sticky top-0 z-50 w-full max-w-8xl mx-auto">
        <Navbar />
      </div>

      <main className="flex w-full max-w-8xl flex-1 flex-col items-center sm:items-start">
        <section
          id="hero"
          className="relative w-full h-[86vh] mt-6 mb-6 rounded-2xl overflow-hidden bg-[#f0f0f0] bg-cover bg-[length:auto_100%] sm:bg-cover bg-right bg-no-repeat flex flex-col justify-between"
          style={{ backgroundImage: "url('/hero.jpg')" }}
        >
          {/* Top content */}
          <div className="relative z-10 text-start text-[#031724] p-5 sm:p-6 md:p-8 lg:p-10 max-w-full sm:max-w-[85vw] md:max-w-[70vw] lg:max-w-[55vw] xl:max-w-[50vw] 2xl:max-w-[42vw]">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[80px] mb-10 font-bold leading-[1.05]">
              Powering Business Operations Through Technology
            </h1>

            <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl max-w-full md:max-w-[95%] lg:max-w-[85%]">
              Empowering businesses with integrated software, security, and
              infrastructure solutions that streamline operations, enhance
              productivity, and drive sustainable growth.
            </p>

            <p className="mt-6 md:mt-8 text-sm sm:text-base md:text-lg lg:text-xl">
              KENYA · UGANDA · TANZANIA · ETHIOPIA · RWANDA
            </p>

            <div className="flex flex-col sm:flex-row sm:justify-start gap-3 sm:gap-4 mt-4 sm:mt-6">
              <button className="mt-2 sm:mt-4 bg-[#031724] text-white text-sm sm:text-base md:text-lg lg:text-xl px-4 py-2 rounded-lg hover:bg-[#0A5A8C] transition-colors">
                Get A Quote
              </button>
              <button className="mt-2 sm:mt-4 text-white text-sm sm:text-base md:text-lg lg:text-xl px-4 py-2 border border-white rounded-lg hover:bg-[#0A5A8C] transition-colors">
                Discover More
              </button>
            </div>

            <p className="mt-6 md:mt-10 text-sm sm:text-base md:text-lg lg:text-xl">
              Trusted by over 1000+ businesses across East Africa
            </p>
          </div>

          {/* Marquee pinned to bottom */}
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
      {/* Section Label */}
      <div className="mb-8 flex items-center gap-4">
        <span className="text-sm font-semibold tracking-wider uppercase text-[#031724]/60">
          // About Us
        </span>
        <div className="h-px flex-1 bg-[#031724]/10"></div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-20">
        {/* Left: Image */}
        <div className="w-full lg:w-1/2">
          <img
            src="/about-tech.jpg" // Replace with your actual team/tech image
            alt="Our technology team"
            className="w-full h-[400px] lg:h-[500px] object-cover rounded-2xl"
          />
        </div>

        {/* Right: Text Content */}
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

          {/* Mission & Vision Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
              <h3 className="font-semibold text-[#031724] mb-2">Our Mission</h3>
              <p className="text-sm text-[#031724]/70 leading-relaxed">
                We combine industry knowledge, practical tech solutions, and innovation to drive your business operations forward.
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
              <h3 className="font-semibold text-[#031724] mb-2">Our Vision</h3>
              <p className="text-sm text-[#031724]/70 leading-relaxed">
                We provide innovative software and security solutions that address complex business challenges across East Africa.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <button className="bg-[#031724] text-white px-6 py-3 rounded-full flex items-center gap-3 hover:bg-[#0A5A8C] transition-colors group">
              <span className="font-medium">Discover More</span>
              <span className="bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition-colors">
                {/* SVG Arrow */}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`rounded-2xl ${stat.bg} ${stat.border} p-6 flex flex-col justify-between min-h-[160px] shadow-sm`}
          >
            <div className="flex items-start gap-2">
              <span className={`mt-1.5 h-1.5 w-1.5 rounded-full ${stat.dot}`} />
              <p className={`text-sm font-medium ${stat.subtext}`}>
                {stat.label}
              </p>
            </div>
            <p className={`text-4xl md:text-5xl font-semibold tracking-tight mt-4 ${stat.text}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </section>

        <SolutionsSection />

        <ProductsSection />

        <section
          id="team"
          className="w-full min-h-[100vh] rounded-2xl bg-[#0D73B5] text-white p-6 md:p-10 mt-6"
        >
          {/* Team content */}
        </section>

        <section
          id="testimonials"
          className="w-full min-h-[100vh] rounded-2xl bg-[#F5F9FC] text-[#031724] p-6 md:p-10 mt-6"
        >
          {/* Testimonials content */}
        </section>

        <section
          id="contact"
          className="w-full min-h-[100vh] rounded-2xl bg-[#0A5A8C] text-white p-6 md:p-10 mt-6"
        >
          {/* Contact content */}
        </section>

        <footer className="w-full mt-6 rounded-2xl bg-[#031724] text-white py-8 px-6 md:px-10">
          {/* Footer content */}
        </footer>
      </main>
    </div>
  );
}
