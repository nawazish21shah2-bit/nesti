"use client";

import { motion } from "framer-motion";
import CompareSlider from "./CompareSlider";

const PROBLEMS = [
  {
    tool: "WhatsApp",
    problem: "A lead messages at 9pm. It sits unread until someone happens to check their phone.",
  },
  {
    tool: "Spreadsheets",
    problem: "Two agents update the same deal differently. Nobody knows which version is true.",
  },
  {
    tool: "Listing portals",
    problem: "A price changes. Someone forgets to update it on three of the five sites you post to.",
  },
  {
    tool: "Email threads",
    problem: "The signed contract is buried under forty replies titled 'Re: Re: Re: Offer'.",
  },
];

export default function Problem() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-xl">
          <div className="font-mono text-[11px] tracking-[0.18em] text-blueprint uppercase mb-4">
            The cost of scattered tools
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-[1.15]">
            Your business runs in six tabs. None of them talk to each other.
          </h2>
          <p className="mt-5 font-body text-ink-soft leading-relaxed">
            Every switch between apps is a place a lead goes cold, a detail gets lost, or a
            deal slips a day. It isn&apos;t any one tool&apos;s fault — it&apos;s that they were
            never built to work together.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 gap-px bg-line border border-line rounded-sm overflow-hidden">
          {PROBLEMS.map((item, i) => (
            <motion.div
              key={item.tool}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-paper p-7 sm:p-8"
            >
              <div className="font-mono text-[11px] tracking-wider text-brass uppercase mb-3">
                {item.tool}
              </div>
              <p className="font-body text-ink leading-relaxed">{item.problem}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <p className="font-display text-xl sm:text-2xl text-ink text-center mb-8">
            Nesti brings it back into <span className="text-blueprint">one window.</span>
          </p>
          <CompareSlider />
        </motion.div>
      </div>
    </section>
  );
}
