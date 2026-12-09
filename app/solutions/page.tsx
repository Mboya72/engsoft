import React from "react";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Solutions | Engsoft",
  description:
    "HR & Payroll, biometric attendance, security & access control, SACCO, ERP, telephony and more — 18 systems from one vendor.",
};

// Exporting the data so the dynamic page can use it
export type Solution = {
  slug: string;
  title: string;
  blurb: string;
  bullets: string[];
  content: string[]; // Added detailed paragraphs for the single page
};

export const solutions: Solution[] = [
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
    content: [
      "Engsoft's HR & Payroll solutions are designed to eliminate the administrative burden of managing a workforce. From the moment a candidate applies to the day they receive their final payslip, our integrated HRMS covers every step of the employee lifecycle.",
      "Our Payroll Management Software is fully compliant with Kenyan statutory deductions (PAYE, NSSF, SHIF, Housing Levy). It automates complex calculations, generates payslips, and integrates directly with our biometric attendance systems to ensure you only pay for actual hours worked.",
      "With our Applicant Tracking System (ATS), your HR team can source, screen, and onboard talent faster, while the Field & Mobile Workforce module allows you to track the attendance and performance of off-site employees using GPS and mobile check-ins.",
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
    content: [
      "Manual timesheets and buddy punching cost East African businesses millions in lost productivity every year. Engsoft supplies, installs, and supports industry-leading biometric time attendance systems that guarantee you are paying for the time your employees are actually at work.",
      "We offer a range of terminals including fingerprint, facial recognition (like the ZKTeco SpeedFace series), and hand geometry readers. These devices eliminate fraud and provide real-time data.",
      "The true power lies in our software. Our Time & Attendance rules engine handles complex shift rotations, overtime, and lateness policies. This data seamlessly syncs with your payroll system, saving your HR team days of manual data entry each month.",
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
    content: [
      "Protecting your people, assets, and intellectual property requires a layered security approach. Engsoft provides end-to-end physical security solutions, from the perimeter fence to the server room door.",
      "Our Biometric Access Control systems ensure that only authorized personnel can enter restricted areas. We integrate this with Visitor Management systems so you have a complete digital log of everyone on your premises at any given time.",
      "For comprehensive surveillance, our CCTV and Integrated Security solutions allow you to monitor multiple branches from a single dashboard. We also supply and install physical deterrents including Intruder Alarms, Electric Fences, Walkthrough Metal Detectors, and heavy-duty Turnstiles, Barriers, and Parking systems.",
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
    content: [
      "When your business runs on spreadsheets, data silos hold you back. Engsoft's Enterprise Resource Planning (ERP) solutions unify your entire operation into a single, powerful platform.",
      "Our ERP systems cover core Finance & Accounting, Inventory, and Procurement, giving you real-time visibility into your cash flow and stock levels. We also specialize in Fixed Asset Management, providing both the software and the physical Anodized Aluminium or Barcode asset tags to ensure your physical and digital registers match perfectly.",
      "For project-based businesses and property managers, our ERP includes dedicated modules for tracking project costs, timelines, and tenant relationships, ensuring every department works from the same accurate data.",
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
    content: [
      "SACCOs require highly specialized software that balances strict financial compliance with ease of use for members. Engsoft provides robust SACCO Management Software designed to modernize how you handle member deposits, loans, and shares.",
      "Our platform automates loan origination, approval workflows, and interest calculations, reducing manual errors and processing time. Members can view their savings, loan balances, and guarantor statuses through secure portals.",
      "With built-in compliance and financial reporting, your board and management have the real-time data needed to make sound decisions, ensuring the financial health and growth of your SACCO.",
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
    content: [
      "Communication is the backbone of customer service. Engsoft supplies and installs modern Telephony solutions that keep your teams connected and your customers happy.",
      "Whether you require a traditional PABX system or a modern cloud-based VoIP and IP Telephony setup, we design the infrastructure to fit your scale. We also install boardroom Conference Systems for seamless internal collaboration.",
      "For sales and support teams, our Call Center Software includes advanced Call Billing, Voice Recording, and analytics, allowing you to monitor agent performance, resolve disputes, and ensure high-quality customer interactions.",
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
    content: [
      "In the fast-paced hospitality industry, speed and accuracy are everything. Engsoft provides Point of Sale (POS) and Hotel Management systems built for restaurants, bars, lodges, and hotels.",
      "Our Restaurant POS handles table management, split billing, and direct integration with Kitchen Management systems, ensuring orders are prepared quickly and accurately. For hotels, our property management software manages reservations, check-ins, and room status.",
      "We also integrate Stock Management to track ingredient usage and reduce shrinkage, alongside Customer Loyalty features that help you retain your best diners and guests.",
    ],
  },
  {
    slug: "weighbridge",
    title: "Weighbridge Software",
    blurb: "Automated weighing, ticketing and reporting for weighbridges.",
    bullets: ["Weighbridge Integration", "Ticketing & Invoicing", "Reporting & Audit Trails"],
    content: [
      "For manufacturing, logistics, and agricultural businesses, manual weighbridge operations are slow and prone to human error or fraud.",
      "Engsoft's Weighbridge Software automates the entire process. It integrates directly with your physical weighbridge hardware to capture accurate weights automatically.",
      "The system instantly generates tickets and invoices, eliminating bottlenecks at the gate. Crucially, it maintains strict Audit Trails, preventing unauthorized adjustments and ensuring complete transparency in your supply chain.",
    ],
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
    content: [
      "Software and security systems require a robust physical foundation. Engsoft provides the supporting infrastructure to keep your business running 24/7.",
      "We supply and install HVAC (Heating, Ventilation, and Air Conditioning) systems to keep your server rooms and offices cool, alongside Solar and Power Backup solutions to protect against grid outages.",
      "Additionally, we are your one-stop shop for General Infrastructural Supplies, including ID Card Printers for staff badging and USB Fingerprint Readers for desktop authentication.",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <div className="mx-auto w-full max-w-8xl px-4 md:px-6">
      <div className="sticky top-0 z-50 w-full">
        <Navbar />
      </div>
      <main className="w-full text-[#031724]">
        {/* Hero */}
        <section className="rounded-3xl bg-[#031724] text-white p-8 md:p-12 xl:p-16 mt-6">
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
            className="mt-8 inline-block rounded-full bg-[#0D73B5] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors"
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
              className="group flex flex-col rounded-3xl bg-white border border-gray-200 p-6 hover:border-[#0D73B5] hover:shadow-lg transition-all duration-300"
            >
              <h2 className="text-xl font-bold group-hover:text-[#0D73B5] transition-colors">
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-gray-500">{s.blurb}</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-600 flex-1">
                {s.bullets.slice(0, 3).map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D73B5]" />
                    {b}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-block text-sm font-semibold text-[#0D73B5]">
                Learn more →
              </span>
            </a>
          ))}
        </section>

        {/* CTA */}
        <section className="mt-8 rounded-3xl bg-[#E7F1F8] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#031724]">
              Not sure which solution fits?
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#031724]/70">
              Talk to our Nairobi team for expert advice and a free quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:0737707501"
              className="rounded-full bg-[#031724] px-6 py-3 text-sm font-semibold text-white hover:bg-black transition-colors"
            >
              Call 0737 707 501
            </a>
            <a
              href="/contact"
              className="rounded-full bg-[#0D73B5] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A5A8C] transition-colors"
            >
              Contact Us
            </a>
          </div>
        </section>
      </main>
      <div className="mt-12">
        <Footer />
      </div>
    </div>
  );
}