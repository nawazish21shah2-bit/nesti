"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    price: "$49",
    period: "/ agent / month",
    description: "For small teams ready to leave spreadsheets behind.",
    features: ["Unified lead inbox", "Listing sync (up to 3 portals)", "Basic contract templates", "Mobile app access"],
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$89",
    period: "/ agent / month",
    description: "For agencies scaling their pipeline and their team.",
    features: [
      "Everything in Starter",
      "Unlimited portal sync",
      "Automated follow-ups",
      "Client self-serve portal",
      "Performance analytics",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For multi-branch brokerages with custom workflows.",
    features: [
      "Everything in Growth",
      "Custom integrations",
      "Dedicated onboarding",
      "Role-based permissions",
      "Priority support",
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-xl mb-14">
          <div className="font-mono text-[11px] tracking-[0.18em] text-blueprint uppercase mb-4">
            What you get
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-[1.15]">
            Priced to pay for itself in the first closed deal.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`rounded-sm p-7 flex flex-col transition-all duration-300 hover:-translate-y-1.5 ${
                plan.highlighted
                  ? "border-2 border-blueprint bg-white relative shadow-[0_16px_40px_-12px_rgba(43,69,112,0.25)] hover:shadow-[0_24px_48px_-12px_rgba(43,69,112,0.35)]"
                  : "border border-line bg-white/50 hover:border-ink/30 hover:shadow-[0_16px_32px_-12px_rgba(20,24,31,0.12)]"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-7 font-mono text-[10px] tracking-wider uppercase bg-blueprint text-paper px-2.5 py-1 rounded-full">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-lg text-ink">{plan.name}</h3>
              <p className="font-body text-sm text-ink-soft mt-2 leading-relaxed">
                {plan.description}
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-3xl text-ink">{plan.price}</span>
                <span className="font-mono text-xs text-ink-soft/60">{plan.period}</span>
              </div>

              <ul className="mt-6 flex flex-col gap-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 font-body text-sm text-ink-soft">
                    <Check className="w-4 h-4 text-green shrink-0 mt-0.5" strokeWidth={2} />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-8 text-center font-body text-sm font-medium px-5 py-3 rounded-sm transition-colors ${
                  plan.highlighted
                    ? "bg-blueprint text-paper hover:bg-blueprint-deep"
                    : "border border-line text-ink hover:border-ink"
                }`}
              >
                {plan.price === "Custom" ? "Contact sales" : "Book a demo"}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
