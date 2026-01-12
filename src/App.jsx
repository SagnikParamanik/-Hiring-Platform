import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Trust from "./components/Trust";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-slate-950 text-white overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <section className="scroll-mt-24">
        <Hero />
      </section>

      {/* TRUST */}
      <section className="scroll-mt-24">
        <Trust />
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="scroll-mt-24"
      >
        <Features />
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how"
        className="scroll-mt-24"
      >
        <HowItWorks />
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        className="scroll-mt-24"
      >
        <Pricing />
      </section>

      {/* TESTIMONIALS */}
      <section
        id="testimonials"
        className="scroll-mt-24"
      >
        <Testimonials />
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24"
      >
        <FAQ />
      </section>

      {/* CTA */}
      <section className="scroll-mt-24">
        <CTA />
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
