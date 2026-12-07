import React from "react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="w-full h-[80vh] rounded-2xl bg-white text-[#031724] p-6 md:p-10 mt-6 flex flex-col  "
    >
      {/* Main Heading */}
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-[#031724]">
        Contact Us
      </h2>

      {/* Two Column Layout */}
      <div className="w-full max-w-8xl grid grid-cols-1 lg:grid-cols-2  justify-between gap-8 lg:gap-12">
        
        {/* Left Column: Form */}
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold mb-3">Send Us A Message</h3>
          <p className="text-sm text-[#031724]/70 mb-8 leading-relaxed max-w-md">
            Our diverse team brings together expertise from various technological
            disciplines to provide comprehensive and personalized solutions for
            our clients.
          </p>

          <form className="space-y-5">
            {/* First Name & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5">First Name</label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="w-full rounded-md border border-[#031724] bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#031724] placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Last Name</label>
                <input
                  type="text"
                  placeholder="Enter your Last name"
                  className="w-full rounded-md border border-[#031724] bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#031724] placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Email & Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input
                  type="email"
                  placeholder="Enter your Email"
                  className="w-full rounded-md border border-[#031724] bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#031724] placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Contact Details</label>
                <input
                  type="tel"
                  placeholder="Enter your Contact Number"
                  className="w-full rounded-md border border-[#031724] bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#031724] placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium mb-1.5">Message</label>
              <textarea
                rows={5}
                placeholder="Enter your message"
                className="w-full rounded-md border border-[#031724] bg-transparent px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#031724] placeholder:text-gray-400 resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-[#0D73B5] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A5A8C]"
              >
                Send Message
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/40">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Info Card & OR Button */}
        <div className="flex flex-col sm:flex-row w-full items-center justify-end lg:items-stretch gap-6 lg:gap-15 h-full">
          
          {/* Blue Info Card */}
          <div className="w-full sm:w-2/3 lg:w-full max-w-sm rounded-2xl bg-[#0D73B5] p-8 text-white flex flex-col justify-between h-full">
            <div>
              <h3 className="text-xl md:text-2xl font-medium mb-8 leading-snug">
                Hi! We are always here to help you.
              </h3>

              <div className="space-y-4">
                {/* Hotline */}
                <div className="flex items-center gap-4 rounded-xl bg-white/20 p-4">
                  <div className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
                  </div>
                  <div>
                    <p className="text-sm text-white/80">Hotline:</p>
                    <p className="text-sm font-semibold">+254 71 234 5678</p>
                  </div>
                </div>

                {/* SMS/WhatsApp */}
                <div className="flex items-center gap-4 rounded-xl bg-white/20 p-4">
                  <div className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  </div>
                  <div>
                    <p className="text-sm text-white/80">SMS/Whatsapp</p>
                    <p className="text-sm font-semibold">+254 71 234 5678</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-4 rounded-xl bg-white/20 p-4">
                  <div className="shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </div>
                  <div>
                    <p className="text-sm text-white/80">Email:</p>
                    <p className="text-sm font-semibold">info@engsoft.co.ke</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-8 border-t border-white/30 pt-6">
              <p className="text-sm mb-4">Connect with us</p>
              <div className="flex gap-4 text-white">
                {/* Facebook */}
                <a href="#" className="hover:text-gray-200 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
                {/* Instagram */}
                <a href="#" className="hover:text-gray-200 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
                {/* LinkedIn */}
                <a href="#" className="hover:text-gray-200 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
                {/* TikTok */}
                <a href="#" className="hover:text-gray-200 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></a>
                {/* X (Twitter) */}
                <a href="#" className="hover:text-gray-200 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
              </div>
            </div>
          </div>

          {/* OR & Get A Quote Button */}
          <div className="w-full sm:w-1/3 lg:w-auto flex flex-row items-center justify-end gap-4 sm:gap-8 lg:gap-12 shrink-0">
            <span className="text-3xl lg:text-4xl font-bold text-[#031724]">OR</span>
            <button className="flex items-center justify-center gap-2 rounded-lg bg-[#0D73B5] px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-[#0A5A8C] whitespace-nowrap">
              Get A Quote
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}