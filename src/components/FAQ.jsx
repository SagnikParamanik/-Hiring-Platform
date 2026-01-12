import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          q: "How long does the onboarding process take?",
          a: "Our onboarding process takes 1-2 days. After you sign up, a dedicated consultant will conduct a discovery call to understand your hiring needs, culture, and requirements. You'll have access to candidates within 24 hours.",
        },
        {
          q: "What industries do you specialize in?",
          a: "We place talent across all major industries: Technology, Finance, Healthcare, E-commerce, SaaS, Consulting, Manufacturing, and more. Our network spans 150+ countries with expertise in every major market.",
        },
        {
          q: "Do you work with startups or only established companies?",
          a: "We work with companies at every stage—from pre-seed startups to Fortune 500 enterprises. Our Startup plan is specifically designed for early-stage teams with flexible hiring needs.",
        },
      ],
    },
    {
      category: "Quality & Matching",
      questions: [
        {
          q: "How are candidates vetted?",
          a: "Every candidate undergoes a rigorous 3-layer vetting process: (1) Technical skills assessment with coding challenges, (2) Background checks and work history verification, (3) Soft skills evaluation and cultural fit analysis.",
        },
        {
          q: "What if I don't find a match in the AI results?",
          a: "If our AI results don't match your needs, our human recruitment team can conduct a custom search. We access our full network of 100K+ candidates and can usually find alternatives within 2-3 days at no additional cost.",
        },
        {
          q: "How accurate is the AI matching?",
          a: "Our AI achieves a 94% match accuracy rate across 50+ dimensions including skills, experience, salary expectations, and cultural fit.",
        },
      ],
    },
    {
      category: "Pricing & Guarantees",
      questions: [
        {
          q: 'What does "pay only when you hire" mean?',
          a: "You only pay once an offer is accepted and the candidate starts. No upfront fees or hidden costs.",
        },
        {
          q: "What's included in the replacement guarantee?",
          a: "If a placed candidate leaves within 12 months, we'll find a replacement at no extra cost.",
        },
        {
          q: "Can I negotiate pricing for multiple hires?",
          a: "Yes! We offer volume discounts for companies hiring multiple roles.",
        },
      ],
    },
    {
      category: "Candidates & Interviews",
      questions: [
        {
          q: "How many candidates do I get to interview?",
          a: "We typically present 3–5 pre-screened candidates per role.",
        },
        {
          q: "Can I request additional candidates?",
          a: "Yes, we provide additional candidates at no extra cost until you're satisfied.",
        },
        {
          q: "How long is the interview process?",
          a: "Usually 3–5 days. Most offers are made within a week.",
        },
      ],
    },
    {
      category: "Support & Success",
      questions: [
        {
          q: "What support do I get after hire?",
          a: "We provide 90 days of post-hire support including onboarding and weekly check-ins.",
        },
        {
          q: "Do you help with visa sponsorship?",
          a: "Yes, we coordinate visa sponsorship and immigration support worldwide.",
        },
        {
          q: "What about salary negotiation?",
          a: "We handle salary negotiations and provide market benchmarking.",
        },
      ],
    },
  ];

  return (
    <section
      id="faq"
      className="py-24 md:py-36 px-4 md:px-8 relative animate-section"
    >
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20 animate-stagger">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-slate-400">
            Everything you need to know about TalentFlow
          </p>
        </div>

        {/* FAQ Content */}
        <div className="space-y-10">
          {faqs.map((category, catIndex) => (
            <div key={catIndex} className="animate-stagger">

              {/* Category */}
              <h3 className="text-xl font-bold text-blue-400 mb-5 pb-3 border-b border-slate-700/60">
                {category.category}
              </h3>

              <div className="space-y-4">
                {category.questions.map((item, qIndex) => {
                  const globalIndex = catIndex * 100 + qIndex;
                  const isOpen = openIndex === globalIndex;

                  return (
                    <div
                      key={qIndex}
                      className="glass-light rounded-xl transition-all duration-300 hover:glass-premium"
                    >
                      {/* Question */}
                      <button
                        onClick={() =>
                          setOpenIndex(isOpen ? -1 : globalIndex)
                        }
                        className="w-full px-6 py-5 text-left flex items-start justify-between gap-6
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <span className="text-slate-300 font-semibold leading-snug">
                          {item.q}
                        </span>

                        <span
                          className={`text-blue-400 text-xl transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        >
                          ▼
                        </span>
                      </button>

                      {/* Answer */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-out ${
                          isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="px-6 pb-5 border-t border-slate-700/50">
                          <p className="text-slate-400 leading-relaxed mt-4">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-20 glass-premium p-10 rounded-2xl text-center animate-hero3D">
          <h3 className="text-3xl font-bold text-white mb-4">
            Still have questions?
          </h3>

          <p className="text-lg text-slate-300 mb-8">
            Our team typically responds within 4 hours.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600
              text-white font-semibold transition-all duration-300
              hover:scale-105 hover:shadow-lg hover:shadow-blue-500/40 active:scale-95"
            >
              Schedule a Call
            </button>

            <button
              className="px-8 py-3 rounded-xl glass text-blue-400 font-semibold
              transition-all duration-300 hover:scale-105"
            >
              Email Us
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
