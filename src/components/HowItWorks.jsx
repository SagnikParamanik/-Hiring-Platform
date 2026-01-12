export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Tell Us Your Needs",
      description:
        "Share your job description, required technical skills, soft skills, and culture fit preferences. Our consultants help refine requirements to ensure precision.",
      image: "👥",
      details: [
        "Complete our smart intake form",
        "Video call with hiring consultant",
        "Define success metrics",
      ],
    },
    {
      step: "02",
      title: "AI Matches Candidates",
      description:
        "Our algorithm instantly analyzes your requirements against our global talent pool of 100K+ pre-vetted candidates to identify perfect matches.",
      image: "🤖",
      details: [
        "Ranked by fit score (0-100)",
        "Instant skill analysis",
        "Culture alignment check",
      ],
    },
    {
      step: "03",
      title: "Review & Interview",
      description:
        "Review candidate profiles, portfolios, and past projects. Schedule video interviews with technical assessments and deep-dive conversations with decision makers.",
      image: "📹",
      details: [
        "Video interview scheduling",
        "Technical skills testing",
        "Reference verification",
      ],
    },
    {
      step: "04",
      title: "Hire & Onboard",
      description:
        "Finalize offers with our support. We handle negotiations, paperwork, background checks, visa sponsorship if needed, and ensure smooth 30-day onboarding.",
      image: "🎉",
      details: [
        "Offer negotiation support",
        "Onboarding checklist",
        "90-day success tracking",
      ],
    },
  ];

  return (
    <section
      id="how"
      className="py-24 md:py-36 px-4 md:px-8 relative animate-section"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20 animate-stagger">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-slate-400">
            A streamlined 4-step process designed for speed and quality
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-stagger">
          {steps.map((item, index) => (
            <div key={index} className="relative">

              {/* Connector */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-28 left-full w-10 h-px
                bg-gradient-to-r from-blue-500/60 to-transparent" />
              )}

              {/* Step Card */}
              <div
                className="glass-light p-8 rounded-2xl h-full
                transition-all duration-300 group
                hover:glass-premium hover:-translate-y-3
                hover:shadow-xl hover:shadow-blue-500/20"
              >
                {/* Step Number */}
                <div className="text-5xl font-bold text-blue-500/30 mb-4
                transition-colors group-hover:text-blue-500/50">
                  {item.step}
                </div>

                {/* Icon */}
                <div className="text-6xl mb-6 transition-transform duration-300
                group-hover:scale-110 group-hover:rotate-6">
                  {item.image}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Details */}
                <div className="pt-4 border-t border-slate-700/50">
                  <ul className="space-y-2">
                    {item.details.map((detail, i) => (
                      <li
                        key={i}
                        className="text-xs text-slate-300 flex gap-2"
                      >
                        <span className="text-blue-400">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mt-20 glass-light p-10 rounded-2xl animate-stagger">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="hover-lift">
              <p className="text-3xl font-bold text-blue-400 mb-2">1–2 days</p>
              <p className="text-sm text-slate-400">Intake & consultation</p>
            </div>
            <div className="hover-lift">
              <p className="text-3xl font-bold text-purple-400 mb-2">1–3 days</p>
              <p className="text-sm text-slate-400">Candidate matching</p>
            </div>
            <div className="hover-lift">
              <p className="text-3xl font-bold text-pink-400 mb-2">3–5 days</p>
              <p className="text-sm text-slate-400">Interview rounds</p>
            </div>
            <div className="hover-lift">
              <p className="text-3xl font-bold text-blue-400 mb-2">2–3 days</p>
              <p className="text-sm text-slate-400">Onboarding setup</p>
            </div>
          </div>

          <p className="text-center text-slate-400 text-sm mt-8">
            Total time: 7–13 days average | Traditional hiring: 60–90 days
          </p>
        </div>

      </div>
    </section>
  );
}
