import React from "react";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Solutions | Engsoft",
  description:
    "HR & Payroll, biometric attendance, security & access control, SACCO, ERP, telephony and more — 18 systems from one vendor.",
};

type Solution = {
  slug: string;
  title: string;
  blurb: string;
  bullets: string[];
};

const solutions: Solution[] = [
  {
    slug: "hr-payroll",
    title: "HR & Payroll",
    blurb: "Manage your people from hire to payday with HRMS, recruitment and payroll.",
    bullets: [
      "Human Resource Software (HRMS)",
      "Payroll Management Software",
      "Recruitment & Applicant Tracking",
      "Field & Mobile Workforce Management",
      "Canteen & Meal Management",
    ],
  },
  {
    slug: "attendance",
    title: "Biometric Time Attendance",
    blurb: "Accurate clocking with biometrics, integrated into payroll.",
    bullets: [
      "Fingerprint & face recognition terminals",
      "Time & attendance rules engine",
      "Payroll integration",
      "Remote & multi-branch clocking",
    ],
  },
  {
    slug: "security",
    title: "Security & Access Control",
    blurb: "Protect premises with biometric access, alarms, CCTV and barriers.",
    bullets: [
      "Biometric Access Control",
      "CCTV & Integrated Security",
      "Intruder Alarms & Electric Fences",
      "Locks, Barriers, Turnstiles & Parking",
      "Visitor Management",
      "Metal Detectors & Body Scanners",
    ],
  },
  {
    slug: "erp",
    title: "Enterprise ERP",
    blurb: "Run finance, inventory and operations from one platform.",
    bullets: [
      "Finance & Accounting",
      "Inventory & Procurement",
      "Fixed Asset Management & Tagging",
      "Project Management",
      "Property Management",
    ],
  },
  {
    slug: "sacco",
    title: "SACCO Software",
    blurb: "Member management, savings, loans and reporting for SACCOs.",
    bullets: [
      "Member & Share Management",
      "Savings & Deposits",
      "Loan Origination & Tracking",
      "Financial Reporting",
    ],
  },
  {
    slug: "telephony",
    title: "Telephony & PBX",
    blurb: "PABX, VoIP and call centre systems with billing and recording.",
    bullets: [
      "PABX & IP Telephony",
      "VoIP & Conference Systems",
      "Call Center Software",
      "Call Billing & Voice Recording",
    ],
  },
  {
    slug: "pos-hospitality",
    title: "POS, Hotels & Restaurants",
    blurb: "Point of sale and hospitality management for service businesses.",
    bullets: [
      "Restaurant POS",
      "Hotel Management",
      "Stock & Kitchen Management",
      "Loyalty & Reporting",
    ],
  },
  {
    slug: "weighbridge",
    title: "Weighbridge Software",
    blurb: "Automated weighing, ticketing and reporting for weighbridges.",
    bullets: ["Weighbridge Integration", "Ticketing & Invoicing", "Reporting & Audit Trails"],
  },
  {
    slug: "infrastructure",
    title: "Infrastructure & Power",
    blurb: "HVAC, solar and power backup, plus general supplies.",
    bullets: [
      "HVAC Systems",
      "Solar & Power Backup",
      "ID Card Printers & Fingerprint Readers",
      "General Infrastructural Supplies",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <div className="mx-auto w-full max-w-8xl px-4 md:px-6">
      <div className="sticky top-0 z-50 w-full max-w-8xl mx-auto">
        <Navbar />
      </div>
      <main className="w-full text-[#031724]">
        {/* Hero */}
        <section className="rounded-2xl bg-[#031724] text-white p-8 md:p-12 xl:p-16 mt-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#0D73B5]">
            Our Solutions
          </p>
          <h1 className="mt-3 text-3xl md:text-4xl xl:text-5xl font-bold leading-tight max-w-3xl">
            18 systems from one vendor, so software and hardware work together
          </h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg text-white/60">
            From people and payroll to security, business software and
            infrastructure — supplied, installed and supported by our Nairobi team.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-[#0D73B5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors"
          >
            Request a Quote
          </a>
        </section>

        {/* Solution Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {solutions.map((s) => (
            <a
              key={s.slug}
              href={`/solutions/${s.slug}`}
              className="group rounded-2xl bg-white border border-[#031724]/10 p-6 hover:border-[#0D73B5] hover:shadow-sm transition-all"
            >
              <h2 className="text-lg font-bold group-hover:text-[#0D73B5] transition-colors">
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-[#031724]/70">{s.blurb}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-[#031724]/60">
                {s.bullets.slice(0, 3).map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D73B5]" />
                    {b}
                  </li>
                ))}
              </ul>
              <span className="mt-4 inline-block text-sm font-semibold text-[#0D73B5]">
                Learn more →
              </span>
            </a>
          ))}
        </section>

        {/* CTA */}
        <section className="mt-6 rounded-2xl bg-[#E7F1F8] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              Not sure which solution fits?
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#031724]/70">
              Talk to our Nairobi team for expert advice and a free quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:0737707501"
              className="rounded-lg bg-[#031724] px-5 py-2.5 text-sm font-semibold text-white hover:bg-black transition-colors"
            >
              Call 0737 707 501
            </a>
            <a
              href="/contact"
              className="rounded-lg bg-[#0D73B5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors"
            >
              Contact Us
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}