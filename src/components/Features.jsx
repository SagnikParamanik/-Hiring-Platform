export default function Features() {
  const features = [
    {
      icon: "🎯",
      title: "AI-Powered Matching",
      description:
        "Our proprietary algorithm analyzes 50+ skill dimensions, cultural fit indicators, and career progression patterns to identify ideal candidates in seconds.",
      metrics: "Accuracy: 94% match rate",
    },
    {
      icon: "⚡",
      title: "Instant Placements",
      description:
        "Skip 8-12 weeks of traditional recruiting. Access a pre-screened talent pool and receive qualified candidates ready to onboard within 24-48 hours.",
      metrics: "10x faster than averages",
    },
    {
      icon: "✅",
      title: "Pre-Vetted Talent",
      description:
        "Every candidate undergoes comprehensive background checks, technical assessments, soft-skill evaluation, and cultural fit analysis before matching.",
      metrics: "3+ screening layers",
    },
    {
      icon: "📊",
      title: "Real-Time Analytics",
      description:
        "Track pipeline progress, candidate performance metrics, team integration scores, and ROI dashboards with detailed insights and predictive analytics.",
      metrics: "40+ data points per candidate",
    },
    {
      icon: "🤝",
      title: "Dedicated Support",
      description:
        "Our senior recruitment consultants guide you through every step—from requirements gathering to onboarding success and 90-day check-ins.",
      metrics: "4-6 hour response time",
    },
    {
      icon: "🌍",
      title: "Global Talent Pool",
      description:
        "Access 100K+ vetted candidates across 150+ countries, all industries, seniority levels, and specializations from entry-level to C-suite.",
      metrics: "1,000+ new candidates weekly",
    },
  ];

  return (
    <section
      id="features"
      className="py-24 md:py-36 px-4 md:px-8 relative animate-section"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20 animate-stagger">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Why Choose TalentFlow
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Experience the future of recruitment with enterprise-grade features
            that deliver measurable results
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-stagger">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-light group p-8 rounded-2xl cursor-pointer
              transition-all duration-300 hover:glass-premium
              hover:-translate-y-3 hover:shadow-xl hover:shadow-blue-500/20"
            >
              {/* Icon */}
              <div className="text-4xl mb-5 transition-transform duration-300 group-hover:scale-125">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                {feature.description}
              </p>

              {/* Metrics */}
              <div className="pt-4 border-t border-slate-700/50">
                <p className="text-xs text-blue-300 font-medium">
                  {feature.metrics}
                </p>
              </div>

              {/* Accent bar */}
              <div className="mt-4 h-1 w-8 bg-gradient-to-r from-blue-500 to-purple-500
              rounded-full scale-x-0 origin-left transition-transform duration-300
              group-hover:scale-x-100" />
            </div>
          ))}
        </div>

        {/* Extra Sections */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-2 gap-10 animate-stagger">
          {/* Hiring Managers */}
          <div className="glass-light p-10 rounded-2xl transition-all duration-300 hover:glass-premium">
            <h3 className="text-2xl font-bold text-white mb-6">
              Why Hiring Managers Love Us
            </h3>
            <ul className="space-y-4">
              {[
                "Zero upfront fees—pay only when you hire",
                "Replacement guarantee for 12 months",
                "24/7 dedicated recruitment support",
                "Transparent pricing with no hidden costs",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-300">
                  <span className="text-blue-400 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Candidates */}
          <div className="glass-light p-10 rounded-2xl transition-all duration-300 hover:glass-premium">
            <h3 className="text-2xl font-bold text-white mb-6">
              Why Candidates Choose Us
            </h3>
            <ul className="space-y-4">
              {[
                "Matched with companies aligned with career goals",
                "Fast-tracked interviews with decision makers",
                "Salary negotiation support and advocacy",
                "Career growth tracking and mentorship",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-300">
                  <span className="text-purple-400 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
