"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import Logomark from "./Logomark";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#trust", label: "Reviews" },
  { href: "#pricing", label: "Pricing" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.2 });

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      
      return () => {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        window.scrollTo(0, scrollY);
      };
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => !!el
    );
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur border-b border-line" : "border-b border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink"
        >
          <Logomark className="w-5 h-5" />
          Nesti
          <span className="text-brass">.</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative font-body text-sm transition-colors ${
                  active === link.href ? "text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {link.label}
                {active === link.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-[21px] left-0 right-0 h-[2px] bg-ink"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#cta"
            className="hidden sm:block font-body text-sm font-medium px-4 py-2 rounded-sm bg-ink text-paper hover:bg-blueprint-deep hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
          >
            Book a demo
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-sm border border-line hover:bg-ink/5 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 text-ink" />
            ) : (
              <Menu className="w-4 h-4 text-ink" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 bg-ink/50 backdrop-blur-sm z-[9999]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-paper z-[10000] shadow-2xl overflow-y-auto"
            >
              <div className="h-16 flex items-center justify-between px-6 border-b border-line sticky top-0 bg-paper z-10">
                <div className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink">
                  <Logomark className="w-5 h-5" />
                  Nesti
                  <span className="text-brass">.</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-sm hover:bg-ink/5 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5 text-ink" />
                </button>
              </div>

              <nav className="p-6">
                <ul className="flex flex-col gap-1">
                  {LINKS.map((link, index) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <a
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block font-body text-sm py-3 px-4 rounded-sm transition-colors ${
                          active === link.href
                            ? "bg-brass/10 text-brass font-medium"
                            : "text-ink-soft hover:bg-ink/5 hover:text-ink"
                        }`}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-line">
                  <a
                    href="#cta"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center font-body text-sm font-medium px-4 py-3 rounded-sm bg-ink text-paper hover:bg-blueprint-deep transition-colors"
                  >
                    Book a demo
                  </a>
                </div>

                <div className="mt-6 text-center">
                  <p className="font-mono text-[10px] text-ink-soft/60 uppercase tracking-wider">
                    Real estate operations, unified
                  </p>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <motion.div className="h-[2px] bg-brass origin-left" style={{ scaleX: progress }} />
    </header>
  );
}
