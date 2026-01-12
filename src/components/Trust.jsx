export default function Trust() {
  const companies = [
    { name: "TechVenture", logo: "🚀", color: "from-blue-400 to-blue-600" },
    { name: "Innovate Labs", logo: "💡", color: "from-purple-400 to-purple-600" },
    { name: "GlobalTech", logo: "🌐", color: "from-pink-400 to-pink-600" },
    { name: "DataFlow", logo: "📊", color: "from-cyan-400 to-cyan-600" },
    { name: "CloudScale", logo: "☁️", color: "from-blue-400 to-purple-600" },
    { name: "AI Systems", logo: "🤖", color: "from-purple-400 to-pink-600" },
  ];

  const stats = [
    { number: "500+", label: "Companies Hiring", icon: "🏢" },
    { number: "50K+", label: "Placements Made", icon: "✅" },
    { number: "98%", label: "Success Rate", icon: "⭐" },
    { number: "150+", label: "Countries Covered", icon: "🌍" },
  ];

  const reviews = [
    { source: "G2", rating: 4.9, reviews: "1,200+", badge: "⭐ Leader" },
    { source: "Capterra", rating: 4.8, reviews: "850+", badge: "🏆 Top Rated" },
    { source: "Trustpilot", rating: 4.7, reviews: "600+", badge: "✨ Excellent" },
  ];

  return (
    <section
      id="trust"
      className="py-24 md:py-36 px-4 md:px-8 relative animate-section"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20 animate-stagger">
          <h2 className="text-4xl md:text-4xl font-extrabold text-white mb-4">
            Trusted by Leading Companies
          </h2>
          <p className="text-xl text-slate-400">
            From startups to Fortune 500, companies worldwide rely on TalentFlow
          </p>
        </div>

        {/* Logos */}
        <div className="glass-light p-10 rounded-2xl mb-20 animate-stagger">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {companies.map((company, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-3
                transition-all duration-300 hover:-translate-y-2 hover:scale-105"
              >
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${company.color}
                  flex items-center justify-center text-3xl
                  transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/40`}
                >
                  {company.logo}
                </div>
                <p className="text-sm text-slate-400 transition-colors hover:text-white">
                  {company.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 animate-stagger">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-light p-10 rounded-2xl text-center
              transition-all duration-300 hover:glass-premium hover:-translate-y-2"
            >
              <p className="text-5xl mb-4">{stat.icon}</p>
              <p className="text-3xl font-extrabold text-gradient mb-2">
                {stat.number}
              </p>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 animate-stagger">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="glass-light p-8 rounded-2xl text-center
              transition-all duration-300 hover:glass-premium hover:-translate-y-2"
            >
              <p className="text-lg font-bold text-white mb-3">
                {review.source}
              </p>

              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-2xl font-bold text-blue-400 mb-1">
                {review.rating}
              </p>
              <p className="text-sm text-slate-400 mb-4">
                Based on {review.reviews} reviews
              </p>

              <div className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full">
                <p className="text-xs text-blue-300 font-semibold">
                  {review.badge}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Compliance */}
        <div className="glass-light p-12 rounded-2xl animate-stagger">
          <h3 className="text-2xl font-bold text-white mb-10 text-center">
            Enterprise-Grade Security & Compliance
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="hover-lift">
              <p className="text-3xl mb-3">🔒</p>
              <p className="text-sm text-slate-300">
                SOC 2 Type II Certified
              </p>
            </div>
            <div className="hover-lift">
              <p className="text-3xl mb-3">🛡️</p>
              <p className="text-sm text-slate-300">
                GDPR Compliant
              </p>
            </div>
            <div className="hover-lift">
              <p className="text-3xl mb-3">✅</p>
              <p className="text-sm text-slate-300">
                ISO 27001 Certified
              </p>
            </div>
            <div className="hover-lift">
              <p className="text-3xl mb-3">🔐</p>
              <p className="text-sm text-slate-300">
                Enterprise SSO
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
