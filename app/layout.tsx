import type { Metadata } from "next";

// Self-hosted fonts (real font files via @fontsource, bundled at install time).
// This avoids any live fetch to Google Fonts at build time, which fails on
// networks/CI environments that can't reach fonts.gstatic.com.
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";

import "./globals.css";

export const metadata: Metadata = {
  title: "Nesti — The One-Window Operating System for Real Estate",
  description:
    "Nesti brings listings, leads, contracts, and analytics into a single window. Stop switching tabs. Start closing deals. The all-in-one platform built for real estate businesses.",
  keywords: [
    "real estate software",
    "real estate CRM",
    "property management platform",
    "real estate lead management",
    "Nesti",
  ],
  openGraph: {
    title: "Nesti — The One-Window Operating System for Real Estate",
    description:
      "Every tool your real estate business needs, in one window. Listings, leads, contracts, and analytics — unified.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nesti — The One-Window Operating System for Real Estate",
    description: "Every tool your real estate business needs, in one window.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-paper text-ink relative">
        <svg
          aria-hidden
          className="pointer-events-none fixed inset-0 w-full h-full opacity-[0.035] z-[999] mix-blend-multiply"
        >
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
        {children}
      </body>
    </html>
  );
}
