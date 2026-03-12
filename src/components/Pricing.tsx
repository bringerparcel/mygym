import Link from "next/link";

const plans = [
  {
    name: "Single Location",
    price: "49",
    period: "/mo",
    description: "Access to one gym location",
    features: [
      "Full gym floor & cardio access",
      "All group classes included",
      "Pool, sauna & spa access",
      "Locker rooms & showers",
      "Free WiFi",
      "Free parking",
    ],
    cta: "Join Now",
    featured: false,
  },
  {
    name: "Multi-Location",
    price: "199",
    period: "/mo",
    description: "Access to all gym locations",
    features: [
      "Everything in Single Location",
      "Access to all locations",
      "Guest privileges",
      "Priority class booking",
      "Premium locker",
      "Towel service",
    ],
    cta: "Join Now",
    featured: true,
    badge: "Best Value",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-14 sm:py-20 md:py-28 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-bold text-sm tracking-widest uppercase mb-3">
            Simple Pricing
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-navy">
            Choose Your Plan
          </h2>
          <p className="mt-4 text-gray-mid max-w-2xl mx-auto text-lg">
            No hidden fees. Cancel anytime. Straightforward membership plans.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-6 sm:p-8 ${
                plan.featured
                  ? "bg-navy text-white shadow-2xl md:scale-105 order-first md:order-none"
                  : "bg-white border border-gray-100 shadow-sm"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-bold px-4 py-1.5 rounded-full">
                  {plan.badge}
                </div>
              )}

              <h3
                className={`text-xl font-bold mb-1 ${
                  plan.featured ? "text-white" : "text-navy"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`text-sm mb-6 ${
                  plan.featured ? "text-gray-400" : "text-gray-mid"
                }`}
              >
                {plan.description}
              </p>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-extrabold">${plan.price}</span>
                <span
                  className={`text-lg ${
                    plan.featured ? "text-gray-400" : "text-gray-mid"
                  }`}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 flex-shrink-0 text-accent"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span
                      className={`text-sm ${
                        plan.featured ? "text-gray-300" : "text-gray-mid"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/join"
                className={`block text-center px-6 py-3.5 rounded-full font-bold transition-colors ${
                  plan.featured
                    ? "bg-accent text-white hover:bg-accent-hover"
                    : "bg-navy text-white hover:bg-navy-light"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
