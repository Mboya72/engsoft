import React from "react";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Engsoft | Business Software, Biometric & Security Solutions in Kenya",
  description:
    "Business infrastructure solutions for organisations in Kenya and East Africa, from one supplier and installer. 10 years, 100+ clients, 8 countries, 18 systems.",
};

const stats = [
  { value: "10 years", label: "delivering business systems" },
  { value: "100+ clients", label: "across sectors" },
  { value: "8 countries", label: "served in Africa" },
  { value: "18 systems", label: "from one vendor" },
];

const solutions = [
  {
    title: "HR, Payroll & Attendance",
    items: [
      "Biometric Time Attendance Systems",
      "Payroll Management Software",
      "Human Resource Software Solutions (HRMS)",
      "Recruitment and Applicant Tracking Platform",
      "Field and Mobile Workforce Management System",
      "Canteen & meal management system for the cafeteria",
    ],
  },
  {
    title: "Security & Access Control",
    items: [
      "Biometric Access Control",
      "Intruder Alarms and Electric Fences",
      "Biometric Locks, Barriers, Turnstiles, and Parking Systems",
      "Walkthrough & handheld metal detectors and Body Scanners",
      "Visitor management systems",
      "CCTV and integrated security systems",
    ],
  },
  {
    title: "Business Software & Telephony",
    items: [
      "SACCO management software",
      "Ticket management and helpdesk System",
      "Project Management Software",
      "Property management Software",
      "Hotels, POS, and Restaurant Management systems",
      "Weighbridge software for weigh scales and weighbridges",
      "Fixed Asset Management, Anodized Aluminium asset tags, Barcode & QR-coded tags",
      "PABX Telephone Systems, VoIP, IP telephony, and conference systems",
      "PABX Call Management, Call center software, billing System & Voice recording",
      "HVAC, Solar and Power Backup Solutions",
      "General Infrastructural Supplies",
    ],
  },
];

const faqs = [
  {
    q: "What does Engsoft do?",
    a: "Engsoft supplies, installs and supports business software and infrastructure in Kenya: HRMS, payroll, biometric time attendance and access control, security systems, telephony, asset tagging, Sacco, POS, school, property, project and weighbridge software, and general hardware supplies.",
  },
  {
    q: "Where is Engsoft located?",
    a: "Our office is at Repen Complex, Mombasa Road – Katani Road Junction, Nairobi, Kenya.",
  },
  {
    q: "Do you work outside Kenya?",
    a: "Yes. We support businesses and non-profit organisations in Kenya and the wider East Africa region, and have served clients in 8 African countries.",
  },
  {
    q: "Do you provide training and support after installation?",
    a: "Yes. Our Nairobi team handles implementation, training and ongoing support for the systems we supply.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-8xl px-4 md:px-6">
      <div className="sticky top-0 z-50 w-full max-w-8xl mx-auto">
        <Navbar />
      </div>
      <main className="w-full text-[#031724]">
        {/* Hero */}
        <section className="rounded-2xl bg-[#E7F1F8] p-8 md:p-12 xl:p-16 mt-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#0D73B5]">
            About Engsoft
          </p>
          <h1 className="mt-3 text-3xl md:text-4xl xl:text-5xl font-bold leading-tight max-w-3xl">
            Business software, biometric and security solutions in Kenya
          </h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg text-[#031724]/70">
            Business infrastructure solutions for organisations in Kenya and East
            Africa — from one supplier and installer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/contact"
              className="rounded-lg bg-[#0D73B5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors"
            >
              Talk to Us
            </a>
            <a
              href="tel:0737707501"
              className="rounded-lg border border-[#031724]/20 bg-white px-5 py-2.5 text-sm font-semibold hover:bg-white/70 transition-colors"
            >
              Call 0737 707 501
            </a>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-[#031724] text-white p-6">
              <p className="text-2xl md:text-3xl font-bold">{s.value}</p>
              <p className="mt-1 text-xs md:text-sm text-white/60">{s.label}</p>
            </div>
          ))}
        </section>

        {/* Who We Are / What We Do */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div className="rounded-2xl bg-white border border-[#031724]/10 p-8">
            <h2 className="text-xl md:text-2xl font-bold">Who We Are</h2>
            <p className="mt-3 text-sm md:text-base text-[#031724]/70 leading-relaxed">
              Engsoft supplies and installs business infrastructure solutions such
              as biometric time attendance and access control, payroll, HRMS
              software, telephony, asset tagging, ticket management, project
              management, canteen management software, CCTV, SACCO management,
              workforce management, and recruitment software.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#031724]/10 p-8">
            <h2 className="text-xl md:text-2xl font-bold">What We Do</h2>
            <p className="mt-3 text-sm md:text-base text-[#031724]/70 leading-relaxed">
              Engsoft Limited helps manage your people from hire to payday with
              HRMS, recruitment, biometric time attendance, payroll, field
              workforce and canteen management systems. We protect your premises
              with biometric access control, visitor management, locks, barriers,
              turnstiles and parking systems, metal detectors and body scanners,
              and intruder alarms and electric fences.
            </p>
            <p className="mt-3 text-sm md:text-base text-[#031724]/70 leading-relaxed">
              We also power everyday operations with SACCO, property, project,
              hotel, POS and restaurant, weighbridge and helpdesk software, along
              with fixed asset management and asset tagging, and we install HVAC,
              solar and power backup systems. For communications, we offer PABX,
              VoIP and conference systems and call centre, call billing and voice
              recording. Our general supplies range from ID card printers to
              fingerprint readers.
            </p>
          </div>
        </section>

        {/* Solution Portfolio */}
        <section className="mt-6 rounded-2xl bg-[#E7F1F8] p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold">Our Solution Portfolio</h2>
          <p className="mt-2 text-sm md:text-base text-[#031724]/70 max-w-2xl">
            We support businesses and non-profit organisations in Kenya and the
            larger East Africa.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {solutions.map((group) => (
              <div
                key={group.title}
                className="rounded-xl bg-white border border-[#031724]/10 p-6"
              >
                <h3 className="text-base font-semibold text-[#0D73B5]">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#031724]/70">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D73B5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose */}
        <section className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#031724] text-white p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold">
              Why Organisations Choose Engsoft
            </h2>
            <ul className="mt-6 space-y-3 text-sm md:text-base text-white/70">
              <li>10 years delivering business systems</li>
              <li>
                100+ clients across sectors, from SACCOs and schools to factories,
                hospitals and NGOs
              </li>
              <li>8 countries served in Africa</li>
              <li>
                18 systems from one vendor, so software and hardware work together
              </li>
              <li>
                Local support from our Nairobi team for installation, training and
                maintenance
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-[#031724]/10 p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold">Visit Our Nairobi Office</h2>
            <p className="mt-4 text-sm md:text-base text-[#031724]/70 leading-relaxed">
              Engsoft Limited, Repen Complex, Mombasa Road – Katani Road Junction,
              Nairobi. Open Monday to Friday 8:00–17:00 and Saturday 9:00–13:00.
            </p>
            <div className="mt-4 space-y-1 text-sm md:text-base">
              <p>
                Call or WhatsApp{" "}
                <a href="tel:0737707501" className="font-semibold text-[#0D73B5]">
                  0737 707 501
                </a>
              </p>
              <p>
                Email{" "}
                <a
                  href="mailto:info@engsoft.co.ke"
                  className="font-semibold text-[#0D73B5]"
                >
                  info@engsoft.co.ke
                </a>
              </p>
            </div>
            <a
              href="/contact"
              className="mt-6 inline-block rounded-lg bg-[#0D73B5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors"
            >
              Request a Quote
            </a>
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-6 rounded-2xl bg-white border border-[#031724]/10 p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold">FAQs</h2>
          <div className="mt-6 space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-[#031724]/10 p-4 md:p-5"
              >
                <summary className="cursor-pointer list-none font-semibold text-[#031724] flex items-center justify-between">
                  {f.q}
                  <span className="text-[#0D73B5] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm md:text-base text-[#031724]/70 leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}