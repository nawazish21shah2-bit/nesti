"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const cta = document.getElementById("cta");
      const ctaTop = cta ? cta.getBoundingClientRect().top + window.scrollY : Infinity;
      const pastHero = window.scrollY > window.innerHeight * 0.9;
      const beforeFinalCta = window.scrollY + window.innerHeight < ctaTop;
      setVisible(pastHero && beforeFinalCta);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 rounded-full border border-line bg-paper/95 backdrop-blur px-5 py-2.5 shadow-[0_12px_32px_-8px_rgba(20,24,31,0.25)]"
        >
          <span className="hidden sm:inline font-body text-sm text-ink-soft">
            Ready to see it on your listings?
          </span>
          <a
            href="#cta"
            className="font-body text-sm font-medium px-4 py-2 rounded-full bg-ink text-paper hover:bg-blueprint-deep hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
          >
            Book a demo
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
