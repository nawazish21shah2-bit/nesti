"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section id="cta" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1760067537293-6b30141d6a52?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-paper leading-[1.1]"
        >
          Your business deserves one window, not eleven tabs.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 font-body text-paper/75 leading-relaxed"
        >
          Book a 20-minute walkthrough and see your listings, leads, and contracts in one place —
          before you decide anything.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-9 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="work-email" className="sr-only">
            Work email
          </label>
          <input
            id="work-email"
            type="email"
            required
            placeholder="you@agency.com"
            className="flex-1 px-4 py-3 rounded-sm border border-white/20 bg-white/95 font-body text-sm text-ink placeholder:text-ink-soft/50 focus:border-brass outline-none"
          />
          <button
            type="submit"
            className="font-body text-sm font-medium px-5 py-3 rounded-sm bg-brass text-ink hover:bg-brass-light hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
          >
            Book a demo
          </button>
        </motion.form>

        <p className="mt-4 font-mono text-[11px] text-paper/50 uppercase tracking-wide">
          No credit card · 20-minute walkthrough · Cancel anytime
        </p>
      </div>
    </section>
  );
}
