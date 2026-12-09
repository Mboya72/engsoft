"use client";

import React, { useState, useEffect } from "react";

type TeamMember = {
  name: string;
  role: string;
  description: string;
  image: string;
  longBio: string;
  email?: string;
  phone?: string;
};

const TEAM: TeamMember[] = [
  {
    name: "David Ochieng",
    role: "Managing Director",
    description: "Leads Engsoft's strategic vision and expansion across East Africa.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
    longBio:
      "David has over 15 years of experience building technology companies across East Africa. He founded Engsoft to bridge the gap between world-class software and the local businesses that need it most. He oversees strategy, partnerships, and the company's expansion into Uganda, Tanzania, Rwanda, and Ethiopia.",
    email: "david@engsoft.co.ke",
    phone: "+254 737 707 501",
  },
  {
    name: "Sarah Mwangi",
    role: "Head of Software",
    description: "Oversees custom software development, HRMS, and ERP implementations.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
    longBio:
      "Sarah leads a team of 20+ engineers delivering HRMS, ERP, SACCO, and payroll solutions. She holds a MSc in Computer Science from the University of Nairobi and has personally architected systems used by over 100 organisations. She is passionate about clean code and mentorship.",
    email: "sarah@engsoft.co.ke",
  },
  {
    name: "James Kiprop",
    role: "Security Solutions Lead",
    description: "Expert in physical security, CCTV, and biometric access control systems.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600",
    longBio:
      "James has designed and installed security infrastructure for banks, schools, and government facilities across the region. He is certified in ZKTeco, Hikvision, and Suprema systems, and leads Engsoft's access control, CCTV, and biometric attendance projects from survey to handover.",
    email: "james@engsoft.co.ke",
    phone: "+254 737 707 502",
  },
  {
    name: "Amina Hassan",
    role: "Client Success Manager",
    description: "Ensures seamless onboarding and ongoing support for all Engsoft clients.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
    longBio:
      "Amina is the first voice most Engsoft clients hear. She manages onboarding, training, and after-sales support, ensuring every deployment delivers measurable results. She coordinates with the engineering and field teams to resolve issues quickly and keep long-term client relationships strong.",
    email: "amina@engsoft.co.ke",
  },
];

export default function TeamSection() {
  const [selected, setSelected] = useState<TeamMember | null>(null);

  // Close on Escape
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected]);

  // Lock scroll while modal open
  useEffect(() => {
    if (selected) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [selected]);

  return (
    <section
      id="team"
      className="w-full rounded-2xl text-[#031724] p-6 flex flex-col"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Our Team
        </h2>
        <p className="text-sm text-[#031724]/60 leading-relaxed">
          Our team of dedicated professionals brings together the best
          technologies, skills, and expertise to help clients optimize
          efficiency and maximize returns on technology investment across East
          Africa.
        </p>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-8xl mx-auto w-full">
        {TEAM.map((member) => (
          <button
            key={member.name}
            type="button"
            onClick={() => setSelected(member)}
            className="group relative flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 text-left cursor-pointer"
          >
            {/* Image */}
            <div className="relative aspect-square overflow-hidden bg-gray-100">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1 bg-white text-[#031724]">
              <div>
                <h3 className="text-lg font-bold leading-tight">{member.name}</h3>
                <p className="text-xs font-medium text-[#0D73B5] mt-1">
                  {member.role}
                </p>
                <p className="text-xs text-[#031724]/60 mt-3 leading-relaxed">
                  {member.description}
                </p>
              </div>

              {/* Arrow */}
              <div className="mt-auto pt-5 flex justify-end">
                <span className="inline-flex items-center justify-center text-[#0D73B5] transition-transform group-hover:translate-x-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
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
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* ✅ Popup Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} profile`}
        >
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 rounded-full bg-white/90 backdrop-blur p-2 shadow-md hover:bg-gray-100 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            {/* Modal layout */}
            <div className="flex flex-col md:flex-row">
              {/* Image side */}
              <div className="md:w-2/5 aspect-square md:aspect-auto md:min-h-[420px] relative bg-gray-100">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Text side */}
              <div className="md:w-3/5 p-6 md:p-8 flex flex-col">
                <h2 className="text-2xl md:text-3xl font-bold text-[#031724]">
                  {selected.name}
                </h2>
                <p className="text-sm font-semibold text-[#0D73B5] mt-1">
                  {selected.role}
                </p>

                <div className="mt-5 text-sm text-gray-600 leading-relaxed space-y-3">
                  <p>{selected.longBio}</p>
                </div>

                {/* Contact links */}
                {(selected.email || selected.phone) && (
                  <div className="mt-6 pt-5 border-t border-gray-100 space-y-2 text-sm">
                    {selected.email && (
                      <a
                        href={`mailto:${selected.email}`}
                        className="flex items-center gap-2 text-[#0D73B5] hover:underline"
                      >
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
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        {selected.email}
                      </a>
                    )}
                    {selected.phone && (
                      <a
                        href={`tel:${selected.phone.replace(/\s/g, "")}`}
                        className="flex items-center gap-2 text-[#0D73B5] hover:underline"
                      >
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
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        {selected.phone}
                      </a>
                    )}
                  </div>
                )}

                {/* CTA */}
                <div className="mt-auto pt-6">
                  <a
                    href="/contact"
                    className="inline-block rounded-full bg-[#031724] px-6 py-3 text-sm font-semibold text-white hover:bg-black transition-colors"
                  >
                    Contact {selected.name.split(" ")[0]}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}