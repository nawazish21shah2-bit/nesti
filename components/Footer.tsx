import Link from "next/link";
import Logomark from "./Logomark";

const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Reviews", href: "#trust" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Help center", href: "#" },
      { label: "Privacy policy", href: "#" },
      { label: "Terms of service", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-dim/40">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <Link href="#top" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink">
              <Logomark className="w-5 h-5" />
              Nesti<span className="text-brass">.</span>
            </Link>
            <p className="mt-3 font-body text-sm text-ink-soft leading-relaxed max-w-xs">
              The one-window operating system for real estate businesses. Listings, leads,
              contracts, and analytics — unified.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <div className="font-mono text-[11px] tracking-[0.14em] text-ink-soft/60 uppercase mb-4">
                {col.heading}
              </div>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-sm text-ink-soft hover:text-ink transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-ink-soft/60">
            © {new Date().getFullYear()} Nesti. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-ink-soft/60">
            Built for real estate businesses that want to grow, not juggle.
          </p>
        </div>
      </div>
    </footer>
  );
}
