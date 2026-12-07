import React from "react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "They tailored their HRMS and Payroll solutions to our specific needs, completely streamlining our operations.",
      name: "Denis Slavska",
      role: "HR Director",
      company: "Safari Tech",
      location: "Nairobi, Kenya",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    },
    {
      quote: "The biometric access control and CCTV installation was seamless. Their internal management was outstanding.",
      name: "Jahan Melad",
      role: "Operations Manager",
      company: "BuildWave",
      location: "Kampala, Uganda",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    },
    {
      quote: "Working with Engsoft to set up our PBX and call center was a great experience. Highly reliable support team.",
      name: "Jim Halpert",
      role: "IT Lead",
      company: "InHive",
      location: "Dar es Salaam, Tanzania",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
    },
    {
      quote: "Their Sacco software transformed how we manage our members. Fast deployment and excellent training.",
      name: "Sarah Jenkins",
      role: "CEO",
      company: "Unity Sacco",
      location: "Kigali, Rwanda",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
    },
  ];

  return (
    <section
      id="testimonials"
      className="w-full min-h-[80vh] rounded-2xl bg-white text-[#031724] p-6 md:p-10 xl:p-16 mt-6 flex flex-col justify-center"
    >
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-3">
            Our Reviews
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            What Our <span className="text-gray-300">Clients</span> Say
          </h2>
        </div>
        
        {/* Navigation Arrows (Decorative for now) */}
        <div className="flex gap-3">
          <button className="h-12 w-12 rounded-full bg-[#031724] text-white flex items-center justify-center hover:bg-[#0D73B5] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          </button>
          <button className="h-12 w-12 rounded-full bg-[#031724] text-white flex items-center justify-center hover:bg-[#0D73B5] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="flex flex-col justify-between rounded-3xl bg-[#F8F9FA] p-8 transition-all duration-300 hover:shadow-md"
          >
            {/* Top Row: Avatar & Logo */}
            <div className="flex items-center justify-between mb-8">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="h-12 w-12 rounded-full object-cover grayscale"
              />
              
              {/* Mock Company Logo Pill */}
              <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5">
                <div className="h-4 w-4 rounded-sm bg-gray-300"></div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  {testimonial.company}
                </span>
              </div>
            </div>

            {/* Quote Area */}
            <div className="flex-1 mb-10">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-4 opacity-50"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>
              
              <p className="text-lg md:text-xl font-medium leading-snug text-[#031724]">
                "{testimonial.quote}"
              </p>
            </div>

            {/* Bottom Row: Author Details */}
            <div className="border-l-2 border-gray-300 pl-4">
              <h4 className="font-semibold text-sm text-[#031724]">{testimonial.name}</h4>
              <p className="text-xs text-gray-500 mt-1">{testimonial.role}, {testimonial.company}</p>
              <p className="text-xs text-gray-400 mt-0.5">{testimonial.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}