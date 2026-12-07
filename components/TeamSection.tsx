import React from "react";

export default function TeamSection() {
  const team = [
    {
      name: "David Ochieng",
      role: "Managing Director",
      description: "Leads Engsoft's strategic vision and expansion across East Africa.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Sarah Mwangi",
      role: "Head of Software",
      description: "Oversees custom software development, HRMS, and ERP implementations.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "James Kiprop",
      role: "Security Solutions Lead",
      description: "Expert in physical security, CCTV, and biometric access control systems.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Amina Hassan",
      role: "Client Success Manager",
      description: "Ensures seamless onboarding and ongoing support for all Engsoft clients.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <section
      id="team"
      className="w-full max-h-[80vh] rounded-2xl text-[#031724] p-6  flex flex-col "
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
        {team.map((member, index) => (
          <div
            key={index}
            className="group relative flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
          >
            {/* Image Container - Grayscale by default, color on hover */}
            <div className="relative aspect-square overflow-hidden bg-gray-100">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
            </div>

            {/* Content Box */}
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

              {/* Arrow Action at Bottom Right */}
              <div className="mt-auto pt-5 flex justify-end">
                <a
                  href="#"
                  className="inline-flex items-center justify-center text-[#0D73B5] transition-transform group-hover:translate-x-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}