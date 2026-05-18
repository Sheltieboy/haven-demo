"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Private Individual",
    price: "£499",
    period: "/month",
    description: "For individuals and couples managing properties, staff and personal administration.",
    features: [
      "Up to 4 properties",
      "Up to 8 staff members",
      "Document vault with expiry alerts",
      "Travel brief generation",
      "Asset registry (up to 30 assets)",
      "AI Concierge",
      "2 user access (principal + PA)",
      "Priority support",
    ],
    cta: "Request Access",
    highlight: false,
  },
  {
    name: "Family Office",
    price: "£1,500",
    period: "/month",
    description: "For family offices, estate managers and UHNW households with complex operations.",
    features: [
      "Unlimited properties",
      "Unlimited staff members",
      "Full document intelligence suite",
      "Advanced travel coordination",
      "Unlimited asset registry",
      "AI Concierge with priority processing",
      "Up to 10 user access with role control",
      "Dedicated account manager",
      "Quarterly review calls",
      "White-glove onboarding (£5k setup)",
    ],
    cta: "Request Access",
    highlight: true,
  },
  {
    name: "White Glove",
    price: "Bespoke",
    period: "",
    description: "For multi-generational families, institutional family offices and sovereign principals.",
    features: [
      "Everything in Family Office",
      "Custom integrations",
      "Dedicated implementation team",
      "On-site setup and training",
      "SLA guarantee",
      "Custom security review",
      "Bespoke onboarding",
      "Named account director",
    ],
    cta: "Speak to Our Team",
    highlight: false,
  },
];

export function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-ivory-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="haven-label mb-4">Investment</p>
          <h2 className="font-serif text-4xl lg:text-5xl font-medium tracking-tight text-charcoal-900 mb-5">
            Priced for those who value their time
          </h2>
          <p className="text-lg text-charcoal-500 max-w-2xl mx-auto leading-relaxed">
            Haven is a premium service for clients who understand that operational
            clarity is not a luxury — it is a necessity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              onMouseEnter={() => setHoveredPlan(i)}
              onMouseLeave={() => setHoveredPlan(null)}
              className={cn(
                "relative rounded-2xl border p-8 flex flex-col transition-all duration-300",
                plan.highlight
                  ? "border-navy-300 bg-navy-800 text-ivory-50 shadow-haven-xl"
                  : "border-stone-200 bg-white text-charcoal-800 shadow-haven-sm",
                hoveredPlan === i && !plan.highlight && "shadow-haven-lg border-stone-300"
              )}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex rounded-full bg-gold-500 px-3.5 py-1 text-xs font-semibold text-charcoal-900">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={cn(
                    "font-serif text-xl font-medium mb-2",
                    plan.highlight ? "text-ivory-50" : "text-charcoal-800"
                  )}
                >
                  {plan.name}
                </h3>
                <p
                  className={cn(
                    "text-xs leading-relaxed",
                    plan.highlight ? "text-ivory-300/70" : "text-charcoal-500"
                  )}
                >
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span
                    className={cn(
                      "font-serif text-4xl font-medium",
                      plan.highlight ? "text-ivory-50" : "text-charcoal-900"
                    )}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={cn(
                        "text-sm",
                        plan.highlight ? "text-ivory-300/60" : "text-charcoal-400"
                      )}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className={cn(
                        "h-4 w-4 flex-shrink-0 mt-0.5",
                        plan.highlight ? "text-gold-400" : "text-navy-500"
                      )}
                      strokeWidth={2}
                    />
                    <span
                      className={cn(
                        "text-sm leading-relaxed",
                        plan.highlight ? "text-ivory-200" : "text-charcoal-600"
                      )}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={cn(
                  "w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium transition-all duration-200 group",
                  plan.highlight
                    ? "bg-ivory-50 text-navy-800 hover:bg-white"
                    : "bg-navy-700 text-ivory-50 hover:bg-navy-800"
                )}
              >
                {plan.cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center text-sm text-charcoal-400 mt-10"
        >
          All plans include a private onboarding consultation. Setup fees from £5,000 depending on complexity.
        </motion.p>
      </div>
    </section>
  );
}
