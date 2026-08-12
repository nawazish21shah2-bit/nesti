"use client";

import { motion } from "framer-motion";
import RoiCalculator from "./RoiCalculator";

export default function RoiSection() {
  return (
    <section className="py-24 sm:py-32 bg-paper-dim/40 border-y border-line">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-xl mb-12">
          <div className="font-mono text-[11px] tracking-[0.18em] text-blueprint uppercase mb-4">
            See it in your numbers
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-[1.15]">
            What would one window be worth to your team?
          </h2>
          <p className="mt-5 font-body text-ink-soft leading-relaxed">
            Drag the sliders to match your team. This is a live estimate, not a sales pitch — see
            what faster response times and fewer dropped leads could mean for you.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <RoiCalculator />
        </motion.div>
      </div>
    </section>
  );
}
