import { useState } from "react";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitted(true);
    setTimeout(() => {
      setEmail("");
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <section className="py-24 md:py-36 px-4 md:px-8 relative animate-section">
      <div className="max-w-4xl mx-auto">
        <div className="glass-premium p-12 md:p-16 rounded-2xl text-center border border-blue-500/20
        transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">

          {!isSubmitted ? (
            <div className="animate-stagger">

              {/* Heading */}
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                Ready to Transform Your Hiring?
              </h2>

              {/* Subheading */}
              <p className="text-xl text-slate-300 mb-4">
                Join 500+ companies already using TalentFlow to build exceptional teams.
              </p>

              {/* Description */}
              <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
                Stop wasting time on bad hires and lengthy recruiting processes.
                Our AI-powered platform reduces your hiring timeline by 70% while
                improving placement quality.
              </p>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-10"
              >
                <input
                  type="email"
                  placeholder="you@yourcompany.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-5 py-4 rounded-xl bg-slate-800/50 border border-slate-700
                  text-white placeholder-slate-500 focus:outline-none focus:ring-2
                  focus:ring-blue-500 transition-all min-h-[48px]"
                />

                <button
                  type="submit"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600
                  text-white text-lg font-semibold transition-all duration-300
                  hover:scale-105 hover:shadow-lg hover:shadow-blue-500/40
                  active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Get Started
                </button>
              </form>

              {/* Trust line */}
              <p className="text-slate-500 text-sm mb-12">
                ✓ No credit card required • First match in 48 hours • Full onboarding support
              </p>

              {/* Benefits */}
              <div className="pt-12 border-t border-slate-700/50 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="hover-lift">
                  <p className="text-blue-400 font-semibold mb-2">Free Consultation</p>
                  <p className="text-sm text-slate-400">
                    30-min call with a recruitment expert
                  </p>
                </div>

                <div className="hover-lift">
                  <p className="text-purple-400 font-semibold mb-2">Instant Matching</p>
                  <p className="text-sm text-slate-400">
                    AI-powered selection within 24 hours
                  </p>
                </div>

                <div className="hover-lift">
                  <p className="text-pink-400 font-semibold mb-2">Money-Back Guarantee</p>
                  <p className="text-sm text-slate-400">
                    Full refund within 30 days
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Success State */
            <div className="animate-hero3D">
              <div className="text-6xl mb-6">✅</div>

              <h3 className="text-3xl font-bold text-white mb-4">
                Welcome to TalentFlow!
              </h3>

              <p className="text-lg text-slate-300 mb-8">
                Check your email for your onboarding link.
              </p>

              <div className="glass-light px-6 py-4 rounded-xl inline-block hover-lift">
                <p className="text-sm text-slate-300">
                  <span className="text-blue-400 font-semibold">Next step:</span>{" "}
                  Complete your company profile
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
