"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

const STATS = [
  { value: 500, suffix: "+", label: "Agencies onboard" },
  { value: 2.1, decimals: 1, prefix: "$", suffix: "B", label: "Transactions coordinated" },
  { value: 40, suffix: "%", label: "Faster deal close" },
  { value: 4.9, decimals: 1, suffix: "/5", label: "Average team rating" },
];

const TESTIMONIALS = [
  {
    quote:
      "We went from three spreadsheets and a group chat to one dashboard our whole team actually opens every morning. Response time to new leads dropped from hours to minutes.",
    name: "Sana Iqbal",
    role: "Managing Director, Meridian Realty Group",
  },
  {
    quote:
      "The listing sync alone paid for itself. We used to lose a full day every week just keeping five portals in agreement with each other.",
    name: "Daniyal Farooq",
    role: "Founder, Harborline Properties",
  },
  {
    quote:
      "Contracts used to live in someone's inbox. Now every deal has a single source of truth, and new agents ramp up in days instead of weeks.",
    name: "Zara Chaudhry",
    role: "Operations Lead, Kestrel & Co.",
  },
];

const AGENCIES = ["Meridian Realty", "Harborline", "Kestrel & Co.", "Northgate Homes", "Aster Property", "Bellview Estates"];

export default function SocialProof() {
  return (
    <section id="trust" className="relative py-24 sm:py-32 text-paper overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/88" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/92 to-ink" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="font-mono text-[11px] tracking-[0.18em] text-brass-light uppercase mb-4">
          Why teams trust Nesti
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.15] max-w-xl">
          Real agencies. Real pipelines. Real numbers.
        </h2>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-ink p-6 sm:p-8"
            >
              <div className="font-display text-3xl sm:text-4xl text-brass-light">
                <AnimatedCounter
                  value={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  decimals={s.decimals ?? 0}
                />
              </div>
              <div className="font-mono text-[11px] text-paper/60 uppercase tracking-wide mt-2">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border border-white/10 rounded-sm p-6 flex flex-col transition-all duration-300 hover:border-brass/40 hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(0,0,0,0.4)]"
            >
              <p className="font-body text-sm text-paper/85 leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 pt-5 border-t border-white/10">
                <div className="font-body text-sm text-paper">{t.name}</div>
                <div className="font-mono text-[11px] text-paper/50 mt-0.5">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 -mx-6 px-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="marquee-track opacity-60">
            {[...AGENCIES, ...AGENCIES].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="font-display text-sm tracking-wide whitespace-nowrap px-8"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
