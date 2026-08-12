"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Inbox, Bell, Users, Smartphone, Plug, ShieldCheck } from "lucide-react";
import WindowFrame from "./WindowFrame";

const FEATURES = [
  {
    icon: Inbox,
    title: "Unified inbox",
    body: "Every WhatsApp, email, and call lands in one thread per client — never lost, never duplicated.",
  },
  {
    icon: Bell,
    title: "Automated follow-ups",
    body: "Nesti nudges cold leads and reminds agents before a viewing, so nothing depends on memory.",
  },
  {
    icon: Users,
    title: "Client portal",
    body: "Buyers and tenants track their own offer, documents, and next steps without calling your office.",
  },
  {
    icon: Smartphone,
    title: "Built for the field",
    body: "Full functionality on mobile, so agents can update a listing or log a viewing from the doorstep.",
  },
  {
    icon: Plug,
    title: "Works with what you have",
    body: "Connects to the portals, payment tools, and calendars your team already relies on.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based permissions",
    body: "Owners see everything. Agents see their pipeline. Nobody sees what they shouldn't.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_360px] gap-10 items-end mb-14">
          <div className="max-w-xl">
            <div className="font-mono text-[11px] tracking-[0.18em] text-blueprint uppercase mb-4">
              Underneath the window
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-[1.15]">
              Everything a growing agency needs — nothing it doesn&apos;t.
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <WindowFrame>
              <div className="relative h-40 w-full">
                <Image
                  src="https://images.unsplash.com/photo-1681184024244-b8c2220824cf?auto=format&fit=crop&w=800&q=80"
                  alt="Agent working in Nesti"
                  fill
                  className="object-cover"
                  sizes="360px"
                />
                <div className="absolute inset-0 bg-blueprint-deep/25 mix-blend-multiply" />
              </div>
            </WindowFrame>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative bg-paper p-7 transition-all duration-300 hover:bg-white hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(20,24,31,0.15)] hover:z-10"
            >
              <span className="absolute top-0 left-0 h-[2px] w-0 bg-brass transition-all duration-300 group-hover:w-full" />
              <f.icon className="w-5 h-5 text-brass transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
              <h3 className="font-display text-base text-ink mt-4">{f.title}</h3>
              <p className="font-body text-sm text-ink-soft leading-relaxed mt-2">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
