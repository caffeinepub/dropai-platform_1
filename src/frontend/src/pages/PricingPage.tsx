import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Check, Star } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    key: "free",
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    color: "border-gray-200",
    badge: null,
    accentClass: "text-gray-600",
    buttonClass: "bg-gray-100 text-gray-700 hover:bg-gray-200",
    features: [
      "5 products / month",
      "Basic filters",
      "1 ad generation / day",
      "Community support",
    ],
  },
  {
    key: "starter",
    name: "Starter",
    monthlyPrice: 49,
    yearlyPrice: 37,
    color: "border-blue-200",
    badge: null,
    accentClass: "text-blue-600",
    buttonClass: "bg-blue-600 text-white hover:bg-blue-700",
    features: [
      "50 products / month",
      "Advanced filters",
      "10 ad generations / day",
      "Email support",
      "Store builder (basic)",
    ],
  },
  {
    key: "pro",
    name: "Pro",
    monthlyPrice: 99,
    yearlyPrice: 74,
    color: "border-purple-500",
    badge: "Most Popular",
    accentClass: "text-purple-600",
    buttonClass: "gradient-purple text-white",
    features: [
      "Unlimited products",
      "AI-powered filters",
      "Unlimited ad generations",
      "Priority support",
      "Full store builder",
      "Custom domain",
      "Analytics dashboard",
    ],
  },
  {
    key: "premium",
    name: "Premium",
    monthlyPrice: 199,
    yearlyPrice: 149,
    color: "border-amber-400",
    badge: null,
    accentClass: "text-amber-600",
    buttonClass: "bg-amber-500 text-white hover:bg-amber-600",
    features: [
      "Everything in Pro",
      "White-label solution",
      "API access",
      "Dedicated account manager",
      "Custom integrations",
      "24/7 phone support",
    ],
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Full-time Dropshipper",
    quote:
      "DropAI helped me find my first winning product within 2 days. The AI ad generator saved me thousands in copywriting fees!",
    stars: 5,
  },
  {
    name: "Rahul Mehta",
    role: "E-commerce Entrepreneur",
    quote:
      "I went from zero to ₹50,000/month in just 6 weeks using the Store Builder and Product Finder. Absolutely incredible tool.",
    stars: 5,
  },
  {
    name: "Ananya Singh",
    role: "Side Hustle Creator",
    quote:
      "The Pro plan is worth every rupee. The analytics and unlimited ads feature alone paid for itself within the first week.",
    stars: 5,
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Simple, Transparent Pricing
        </h1>
        <p className="text-gray-500 text-sm">
          Choose the plan that fits your dropshipping journey
        </p>

        {/* Toggle */}
        <div
          className="inline-flex items-center gap-3 mt-5 bg-gray-100 rounded-full p-1"
          data-ocid="pricing.billing_toggle.panel"
        >
          <button
            type="button"
            onClick={() => setYearly(false)}
            data-ocid="pricing.monthly.toggle"
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              !yearly ? "bg-white shadow text-gray-900" : "text-gray-500"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setYearly(true)}
            data-ocid="pricing.yearly.toggle"
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              yearly ? "bg-white shadow text-gray-900" : "text-gray-500"
            }`}
          >
            Yearly
            <span className="ml-1.5 text-xs font-semibold text-green-600 bg-green-100 px-1.5 py-0.5 rounded-full">
              -25%
            </span>
          </button>
        </div>
      </div>

      {/* Plans */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-12"
        data-ocid="pricing.plans.list"
      >
        {plans.map((plan, idx) => {
          const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
          const isPro = plan.key === "pro";
          return (
            <div
              key={plan.key}
              data-ocid={`pricing.plan.${idx + 1}.card`}
              className={`bg-white rounded-2xl border-2 p-5 flex flex-col relative ${
                plan.color
              } ${isPro ? "glow-purple" : "shadow-sm"}`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  {plan.badge}
                </span>
              )}
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className={`text-3xl font-extrabold ${plan.accentClass}`}>
                  {price === 0 ? "Free" : `₹${price}`}
                </span>
                {price > 0 && (
                  <span className="text-xs text-gray-400">
                    /mo{yearly && " (billed yearly)"}
                  </span>
                )}
              </div>
              <ul className="space-y-2 flex-1 mb-5">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-gray-600"
                  >
                    <Check
                      size={14}
                      className="mt-0.5 flex-shrink-0 text-green-500"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/products">
                <button
                  type="button"
                  data-ocid={`pricing.plan.${idx + 1}.button`}
                  className={`w-full py-2 rounded-xl text-sm font-semibold transition-all ${plan.buttonClass}`}
                >
                  {plan.key === "free"
                    ? "Get Started Free"
                    : `Choose ${plan.name}`}
                </button>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Trust Section */}
      <div className="mb-10" data-ocid="pricing.testimonials.section">
        <h2 className="text-xl font-bold text-gray-900 text-center mb-6">
          What Our Users Say
        </h2>
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-5"
              data-ocid={`pricing.testimonial.${i + 1}.card`}
            >
              <div className="flex gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].slice(0, t.stars).map((n) => (
                  <Star
                    key={n}
                    size={14}
                    className="text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <Check size={14} className="text-green-500" /> Cancel anytime
          </span>
          <span className="flex items-center gap-1.5">
            <Check size={14} className="text-green-500" /> No hidden fees
          </span>
          <span className="flex items-center gap-1.5">
            <Check size={14} className="text-green-500" /> Secure payments via
            UPI, cards, net banking
          </span>
        </div>
      </div>

      {/* Footer CTA */}
      <div
        className="gradient-purple rounded-2xl p-8 text-white text-center"
        data-ocid="pricing.footer_cta.section"
      >
        <h2 className="text-2xl font-bold mb-2">
          Ready to Start Dropshipping?
        </h2>
        <p className="text-white/80 text-sm mb-5">
          Join 10,000+ entrepreneurs building their empire with DropAI.
        </p>
        <Link to="/products">
          <Button
            data-ocid="pricing.try_now.button"
            className="bg-white text-purple-700 font-bold px-8 py-2.5 hover:bg-white/90"
          >
            Try DropAI Now — It&apos;s Free
          </Button>
        </Link>
      </div>
    </div>
  );
}
