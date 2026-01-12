export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 md:px-8 py-24 overflow-hidden">
      {/* Hero content */}
      <div className="max-w-6xl mx-auto text-center animate-hero3D">

        {/* Badge */}
        <div className="mb-10 inline-block">
          <div className="glass px-5 py-2.5 rounded-full text-sm md:text-base font-medium text-blue-400 border border-blue-500/30
          transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20">
            🚀 Trusted by 500+ Companies • 50K+ Placements in 2024
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold mb-8 text-white leading-[1.05] tracking-tight">
          Place Your Next
          <span className="block text-gradient mt-3">
            Top Talent in Minutes
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-slate-300 mb-6 max-w-3xl mx-auto leading-relaxed">
          Connect with pre-vetted candidates using AI-powered matching.
          Build your dream team without the hiring headaches.
        </p>

        {/* Secondary text */}
        <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-14">
          Our intelligent platform reduces hiring time by 70% while maintaining
          98% placement success rates. From junior developers to C-suite
          executives, we match talent that fits your culture and technical
          requirements.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <button className="glass-premium px-10 py-4 rounded-xl text-white text-lg font-semibold
          relative overflow-hidden group transition-all duration-300 hover:scale-110 active:scale-95
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-950">
            <span className="relative z-10 flex items-center gap-3">
              Start Hiring Now
              <span className="inline-block transition-transform group-hover:translate-x-2">
                →
              </span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          <button className="glass px-10 py-4 rounded-xl text-blue-400 text-lg font-semibold
          transition-all duration-300 hover:scale-105 hover:text-blue-300 hover:border-blue-400/50
          focus:outline-none focus:ring-2 focus:ring-blue-500">
            Watch 3-min Demo
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 md:gap-10 mt-20">
          {[
            {
              value: "2.4x",
              label: "Faster Placements",
              sub: "vs traditional recruiting",
              color: "text-blue-400",
            },
            {
              value: "98%",
              label: "Success Rate",
              sub: "90-day retention",
              color: "text-purple-400",
            },
            {
              value: "5.0★",
              label: "Client Rated",
              sub: "1,200+ reviews",
              color: "text-pink-400",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="glass-light px-6 py-8 rounded-xl transition-all duration-300
              hover:glass-premium hover:-translate-y-3 hover:shadow-xl hover:shadow-blue-500/20"
            >
              <div className={`text-3xl md:text-4xl font-bold ${item.color} mb-3`}>
                {item.value}
              </div>
              <p className="text-sm md:text-base text-slate-400">
                {item.label}
              </p>
              <p className="text-xs md:text-sm text-slate-500 mt-1">
                {item.sub}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Floating cards */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:block animate-float3D">
        <div className="glass px-4 py-3 rounded-lg w-56 transform -rotate-12
        transition-all duration-500 hover:rotate-0 hover:scale-110">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600" />
            <div className="text-left">
              <p className="text-sm font-semibold text-white">Sarah Chen</p>
              <p className="text-xs text-slate-400">Senior Full-Stack Dev</p>
            </div>
          </div>
          <p className="text-xs text-slate-300">✅ Placed in 5 days</p>
          <p className="text-xs text-blue-300 mt-1">
            React • Node.js • AWS
          </p>
        </div>
      </div>

      <div
        className="absolute left-6 top-1/3 hidden lg:block animate-float3D"
        style={{ animationDelay: "1.5s" }}
      >
        <div className="glass px-4 py-3 rounded-lg w-56 transform rotate-6
        transition-all duration-500 hover:rotate-0 hover:scale-110">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600" />
            <div className="text-left">
              <p className="text-sm font-semibold text-white">
                Marcus Smith
              </p>
              <p className="text-xs text-slate-400">VP Product</p>
            </div>
          </div>
          <p className="text-xs text-slate-300">
            ✅ Matched successfully
          </p>
          <p className="text-xs text-purple-300 mt-1">
            SaaS • Team Leadership
          </p>
        </div>
      </div>
    </section>
  );
}
