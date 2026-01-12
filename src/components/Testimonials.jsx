export default function Testimonials() {
  const testimonials = [
    {
      name: "Jennifer Wu",
      role: "Chief People Officer",
      company: "TechVenture Inc",
      companySize: "150-200 employees",
      quote:
        "TalentFlow cut our hiring time from 3 months to just 2 weeks. The quality of candidates is exceptional, and our retention rate improved from 82% to 96%.",
      avatar: "👩‍💼",
      rating: 5,
      result: "Hired 8 engineers",
    },
    {
      name: "David Rodriguez",
      role: "Founder & CEO",
      company: "Innovate Labs",
      companySize: "50-75 employees",
      quote:
        "We filled 12 critical positions in a single quarter. The ROI has been outstanding and well worth it. Our team quality improved significantly.",
      avatar: "👨‍💼",
      rating: 5,
      result: "Scaled by 40%",
    },
    {
      name: "Emma Thompson",
      role: "VP of Talent",
      company: "GlobalTech Solutions",
      companySize: "500+ employees",
      quote:
        "The AI matching is incredibly accurate. We found our perfect CTO through this platform. Best decision ever! No more wasted interview time.",
      avatar: "👩‍💻",
      rating: 5,
      result: "Hired C-level exec",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-24 md:py-36 px-4 md:px-8 relative animate-section"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20 animate-stagger">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Loved by Hiring Teams
          </h2>
          <p className="text-xl text-slate-400">
            See how companies are transforming their recruitment with TalentFlow
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 animate-stagger">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass-light p-8 rounded-2xl transition-all duration-300
              hover:glass-premium hover:-translate-y-3 hover:shadow-xl hover:shadow-blue-500/20"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-300 text-sm italic mb-8 leading-relaxed">
                “{testimonial.quote}”
              </p>

              {/* Result */}
              <div className="inline-block mb-6 px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full">
                <p className="text-xs text-blue-300 font-semibold">
                  {testimonial.result}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500
                flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-slate-400 text-xs">
                    {testimonial.role}
                  </p>
                  <p className="text-slate-500 text-xs mt-1">
                    {testimonial.company}
                  </p>
                  <p className="text-slate-600 text-xs">
                    {testimonial.companySize}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="glass-light p-12 rounded-2xl animate-stagger">
          <h3 className="text-2xl font-bold text-white mb-10 text-center">
            Proven Results Across Industries
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div className="hover-lift">
              <p className="text-4xl font-extrabold text-blue-400 mb-2">
                50K+
              </p>
              <p className="text-slate-300 text-sm">
                Successful placements
              </p>
              <p className="text-slate-500 text-xs">
                Across 150+ countries
              </p>
            </div>

            <div className="hover-lift">
              <p className="text-4xl font-extrabold text-purple-400 mb-2">
                98%
              </p>
              <p className="text-slate-300 text-sm">
                90-day retention
              </p>
              <p className="text-slate-500 text-xs">
                Industry-leading success rate
              </p>
            </div>

            <div className="hover-lift">
              <p className="text-4xl font-extrabold text-pink-400 mb-2">
                $2.4M+
              </p>
              <p className="text-slate-300 text-sm">
                Client ROI saved
              </p>
              <p className="text-slate-500 text-xs">
                vs traditional recruiting
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
