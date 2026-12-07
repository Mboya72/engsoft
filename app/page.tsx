import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center font-sans px-5">
      <div className="w-full max-w-8xl">
        <Navbar />
      </div>

      <main className="flex w-full max-w-8xl flex-1 flex-col items-center sm:items-start">
        <section id="hero" className="w-full h-[100vh]">
          {/* Hero content */}
        </section>

        <section id="about" className="w-full h-[100vh]">
          {/* About content */}
        </section>

        <section id="solutions" className="w-full h-[100vh]">
          {/* Solutions content */}
        </section>

        <section id="products" className="w-full h-[100vh]">
          {/* Products content */}
        </section>

        <section id="team" className="w-full h-[100vh]">
          {/* Team content */}
        </section>

        <section id="testimonials" className="w-full h-[100vh]">
          {/* Testimonials content */}
        </section>

        <section id="contact" className="w-full h-[100vh]">
          {/* Contact content */}
        </section>

        <footer className="w-full py-8 border-t border-gray-200">
          {/* Footer content */}
        </footer>
      </main>
    </div>
  );
}