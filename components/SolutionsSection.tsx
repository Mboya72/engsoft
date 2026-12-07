import React from "react";

export default function SolutionsSection() {
  const services = [
    { title: "Payroll Software", icon: "💼" },
    { title: "HRMS Software", icon: "👥" },
    { title: "Biometric Time Attendance", icon: "⏱️" },
    { title: "Access Control", icon: "🔐" },
    { title: "CCTV & Surveillance", icon: "📹" },
    { title: "Telephony & PBX", icon: "📞" },
    { title: "Call Centers", icon: "🎧" },
    { title: "Asset Tagging", icon: "🏷️" },
    { title: "Canteen Management", icon: "🍽️" },
    { title: "Ticket & Helpdesk", icon: "🎫" },
    { title: "Field Workforce Mgt", icon: "🚙" },
    { title: "Sacco Software", icon: "🏦" },
    { title: "Project Management", icon: "📊" },
    { title: "Property Management", icon: "🏢" },
    { title: "Biometric Locks", icon: "🔒" },
    { title: "Barriers & Turnstiles", icon: "🚧" },
    { title: "Parking Systems", icon: "🅿️" },
    { title: "ERP Systems", icon: "⚙️" },
  ];

  return (
    <section
      id="solutions"
      className="w-full bg-white text-[#031724] rounded-2xl p-6 md:p-10 flex flex-col lg:h-[100vh] overflow-hidden"
    >
      {/* Section Label */}
      <div className="mb-6 flex items-center gap-4 shrink-0">
        <span className="text-sm font-semibold tracking-wider uppercase text-[#031724]/60">
          // Our Services
        </span>
        <div className="h-px flex-1 bg-[#031724]/10"></div>
      </div>

      {/* Header Area */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-8 shrink-0">
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            Integrated Business Solutions
          </h2>
          <p className="mt-4 text-base md:text-lg text-[#031724]/70 leading-relaxed">
            Engsoft supplies and installs business infrastructure solutions bringing together the best technologies, skills, and expertise to help clients optimize efficiency and maximize returns on technology investment.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 flex-1 min-h-0 overflow-y-auto pr-2 pb-2">
        {services.map((service, index) => (
          <div
            key={index}
            className="group flex flex-col items-center justify-center text-center rounded-xl border border-gray-200 bg-[#F9FAFB] p-3 md:p-4 transition-all duration-300 hover:border-[#0D73B5]/40 hover:bg-white hover:shadow-md cursor-pointer"
          >
            {/* Icon */}
            <div className="text-3xl md:text-4xl mb-3 opacity-80 group-hover:scale-110 transition-transform duration-300">
              {service.icon}
            </div>
            
            {/* Title */}
            <h3 className="text-xs md:text-sm font-semibold leading-tight text-[#031724] group-hover:text-[#0D73B5] transition-colors">
              {service.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}