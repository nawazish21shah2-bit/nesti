"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from "framer-motion";
import WindowFrame from "./WindowFrame";
import DashboardMock from "./DashboardMock";
import AnimatedCounter from "./AnimatedCounter";

const SCATTERED = [
  { label: "Spreadsheet", x: -230, y: -70, rotate: -8, delay: 0.1 },
  { label: "WhatsApp thread", x: 210, y: -110, rotate: 6, delay: 0.22 },
  { label: "Listing portal", x: -260, y: 90, rotate: 5, delay: 0.34 },
  { label: "Email inbox", x: 230, y: 60, rotate: -6, delay: 0.46 },
  { label: "Contract PDF", x: -190, y: 190, rotate: -4, delay: 0.58 },
  { label: "CRM tab", x: 200, y: 200, rotate: 7, delay: 0.7 },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  // cursor-reactive 3D tilt on the hero window
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 20,
  });
  const glowX = useTransform(mouseX, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], ["20%", "80%"]);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (reduce || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-16 sm:pt-24 pb-20">
      {/* faint blueprint grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 20%, black 40%, transparent 90%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[11px] tracking-[0.18em] text-blueprint uppercase mb-5"
          >
            Real estate operations, unified
          </motion.div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight text-ink">
            {"Run your whole business through one window.".split(" ").map((word, i) => (
              <span key={i} className="inline-block overflow-hidden align-top mr-[0.28em]">
                <motion.span
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.65, delay: 0.1 + i * 0.045, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 font-body text-lg text-ink-soft leading-relaxed"
          >
            Nesti replaces the CRM tab, the spreadsheet, the WhatsApp thread, and the listing
            portal with a single workspace — built for real estate teams who want to grow, not
            juggle.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#cta"
              className="group relative font-body text-sm font-medium px-5 py-3 rounded-sm bg-ink text-paper overflow-hidden transition-all duration-200 hover:bg-blueprint-deep hover:scale-[1.03] active:scale-[0.98]"
            >
              <span className="relative z-10">Book a live demo</span>
            </a>
            <a
              href="#how-it-works"
              className="font-body text-sm font-medium px-5 py-3 rounded-sm border border-line text-ink hover:border-ink hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
            >
              See how it works ↓
            </a>
          </motion.div>
        </div>
      </div>

      {/* the signature moment: scattered tools converging into one window, with cursor tilt */}
      <div className="relative max-w-6xl mx-auto px-6 mt-16 sm:mt-20" style={{ perspective: 1400 }}>
        <div
          ref={frameRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative flex justify-center"
        >
          {!reduce &&
            SCATTERED.map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: item.x, y: item.y + 40, rotate: item.rotate }}
                animate={{ opacity: [0, 0.9, 0.55], x: item.x, y: item.y, rotate: item.rotate }}
                transition={{ duration: 0.9, delay: item.delay, ease: "easeOut" }}
                className="hidden md:block absolute top-1/2 left-1/2 font-mono text-[11px] px-3 py-1.5 rounded-sm border border-line bg-white/70 text-ink-soft/80 shadow-sm whitespace-nowrap"
                style={{ marginLeft: -60, marginTop: -14 }}
              >
                {item.label}
              </motion.div>
            ))}

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease: "easeOut" }}
            style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative z-10 w-full max-w-3xl"
          >
            {!reduce && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -inset-6 rounded-2xl opacity-70 blur-2xl"
                style={{
                  background: `radial-gradient(400px circle at ${glowX} ${glowY}, rgba(169,129,79,0.25), transparent 70%)`,
                }}
              />
            )}
            <WindowFrame label="nesti — one window" chrome>
              <DashboardMock />
            </WindowFrame>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-3 font-mono text-[11px] tracking-wide text-ink-soft/70 uppercase"
        >
          <span>
            <AnimatedCounter value={500} suffix="+" /> agencies onboard
          </span>
          <span className="text-line">·</span>
          <span>
            <AnimatedCounter value={2.1} decimals={1} prefix="$" suffix="B" /> coordinated in
            transactions
          </span>
          <span className="text-line">·</span>
          <span>
            <AnimatedCounter value={2.3} decimals={1} suffix="x" /> faster lead response
          </span>
        </motion.div>
      </div>
    </section>
  );
}
