import { useState } from "react";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState("annual");

  const plans = [
    {
      name: "Startup",
      description: "Perfect for early-stage teams",
      price: billingCycle === "monthly" ? "2,999" : "29,990",
      period: billingCycle === "monthly" ? "/month" : "/year",
      highlight: false,
      features: [
        "Up to 5 hires per month",
        "AI candidate matching",
        "100+ vetted candidates",
        "Email support (24hrs)",
        "Basic analytics dashboard",
        "Dedicated consultant (2 hrs/month)",
        "30-day placement guarantee",
      ],
    },
    {
      name: "Growth",
      description: "For scaling teams",
      price: billingCycle === "monthly" ? "7,999" : "79,990",
      period: billingCycle === "monthly" ? "/month" : "/year",
      highlight: true,
      features: [
        "Up to 15 hires per month",
        "Advanced AI + skill matching",
        "50K+ candidate access",
        "Priority email & phone support (4hrs)",
        "Advanced analytics & reporting",
        "Dedicated consultant (10 hrs/month)",
        "60-day placement guarantee",
        "Salary benchmarking reports",
        "Custom job description optimization",
      ],
    },
    {
      name: "Enterprise",
      description: "For large organizations",
      price: "Custom",
      period: "",
      highlight: false,
      features: [
        "Unlimited hires",
        "Custom AI matching model",
        "Full candidate database access",
        "24/7 phone & VIP support",
        "Custom dashboards & integration",
        "Dedicated team (unlimited)",
        "90-day placement guarantee",
        "Executive search services",
        "White-label options",
        "API access & integrations",
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className="py-24 md:py-36 px-4 md:px-8 relative animate-section"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20 animate-stagger">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Transparent Pricing
          </h2>
          <p className="text-xl text-slate-400 mb-10">
            Choose the plan that fits your team. Pay only when you hire.
          </p>

          {/* Billing toggle */}
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
                billingCycle === "monthly"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "glass text-slate-400 hover:text-slate-300"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
                billingCycle === "annual"
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                  : "glass text-slate-400 hover:text-slate-300"
              }`}
            >
              Annual
              <span className="ml-2 text-xs bg-pink-500/20 px-2 py-1 rounded">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20 animate-stagger">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 transition-all duration-300 ${
                plan.highlight
                  ? "glass-premium border border-blue-500/30 scale-105 md:scale-110 shadow-xl shadow-blue-500/20"
                  : "glass-light hover:glass-premium hover:-translate-y-2"
              }`}
            >
              {/* Badge */}
              {plan.highlight && (
                <div className="inline-block mb-5 px-3 py-1 bg-blue-500/20 border border-blue-400 rounded-full">
                  <p className="text-xs text-blue-300 font-semibold">
                    Most Popular
                  </p>
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-2xl font-bold text-white mb-2">
                {plan.name}
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-8">
                <div className="text-4xl font-extrabold text-white mb-1">
                  {plan.price === "Custom" ? plan.price : `$${plan.price}`}
                </div>
                <p className="text-slate-400 text-sm">{plan.period}</p>
              </div>

              {/* CTA */}
              <button
                className={`w-full py-3 rounded-xl font-semibold mb-8 transition-all duration-300 ${
                  plan.highlight
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/50 active:scale-95"
                    : "glass text-blue-400 hover:text-blue-300 hover:glass-premium"
                }`}
              >
                {plan.price === "Custom" ? "Schedule Demo" : "Get Started"}
              </button>

              {/* Features */}
              <div className="space-y-3">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="text-blue-400 font-bold">✓</span>
                    <p className="text-slate-300 text-sm">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Extra Info */}
        <div className="glass-light p-10 rounded-2xl text-center animate-stagger">
          <p className="text-slate-300 mb-6">All plans include:</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="hover-lift">
              <p className="text-blue-400 font-semibold mb-1">No setup fees</p>
              <p className="text-xs text-slate-500">Start immediately</p>
            </div>
            <div className="hover-lift">
              <p className="text-purple-400 font-semibold mb-1">
                Money-back guarantee
              </p>
              <p className="text-xs text-slate-500">
                Not satisfied? Get refunded
              </p>
            </div>
            <div className="hover-lift">
              <p className="text-pink-400 font-semibold mb-1">
                Replacement guarantee
              </p>
              <p className="text-xs text-slate-500">
                12 months if hire leaves
              </p>
            </div>
            <div className="hover-lift">
              <p className="text-blue-400 font-semibold mb-1">
                Flexible contracts
              </p>
              <p className="text-xs text-slate-500">
                Cancel anytime, no penalties
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
