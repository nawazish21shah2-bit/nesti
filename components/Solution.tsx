"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WindowFrame from "./WindowFrame";
import Image from "next/image";
import { RefreshCw, Cloud, MessageCircle, FileText, BarChart3, Phone, Globe, User, Layers, Home } from "lucide-react";

const TABS = [
  {
    key: "listings",
    label: "Listings",
    headline: "Post once. Sync everywhere.",
    body: "Update a price, a photo, or a status in Nesti and it pushes to every portal you list on — automatically, in seconds.",
  },
  {
    key: "leads",
    label: "Leads & CRM",
    headline: "Every lead, one inbox.",
    body: "WhatsApp, calls, web forms, and walk-ins land in a single pipeline, auto-assigned to the right agent by rule, not by chance.",
  },
  {
    key: "contracts",
    label: "Contracts",
    headline: "From offer to signature, tracked.",
    body: "Generate, send, and e-sign contracts without leaving the workspace. No more searching email for the latest version.",
  },
  {
    key: "analytics",
    label: "Analytics",
    headline: "See what's actually working.",
    body: "Response times, conversion by agent, revenue by listing source — the numbers that tell you where to spend your next hour.",
  },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function ListingsMock() {
  const propertyImages = [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80",
  ];

  const platforms = [
    { name: "Zillow", icon: Cloud },
    { name: "PortalX", icon: Cloud },
    { name: "OwnHome", icon: Home },
  ];

  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {[
        ["Marina Heights 4B", "$412,000", "Active"],
        ["Cedar Court", "$298,500", "Active"],
        ["Lakeview Res.", "$560,000", "Pending"],
      ].map(([name, price, status], i) => (
        <div key={i} className="rounded-sm border border-line bg-white/60 p-3">
          <div className="h-24 sm:h-16 rounded-sm bg-blueprint/10 mb-2 relative overflow-hidden">
            <Image
              src={propertyImages[i]}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
          <div className="font-body text-xs text-ink truncate">{name}</div>
          <div className="font-mono text-[11px] text-brass mt-1">{price}</div>
          <div className="font-mono text-[10px] text-ink-soft/60 uppercase mt-0.5">{status}</div>
        </div>
      ))}
      <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex flex-wrap items-center gap-2 pt-1">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <RefreshCw className="w-4 h-4 text-green" strokeWidth={2} />
        </motion.div>
        <span className="font-mono text-[10px] text-ink-soft/60 uppercase">Syncing to</span>
        {platforms.map((p) => (
          <span key={p.name} className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-green/10 text-green flex items-center gap-1">
            <p.icon className="w-3 h-3" strokeWidth={2} />
            {p.name} ✓
          </span>
        ))}
      </div>
    </div>
  );
}

function LeadsMock() {
  const leadImages = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
  ];

  const getSourceIcon = (source: string) => {
    switch (source) {
      case "WhatsApp": return MessageCircle;
      case "Web form": return Globe;
      case "Call": return Phone;
      default: return User;
    }
  };

  return (
    <div className="p-5 flex flex-col gap-2">
      {[
        ["Aisha R.", "WhatsApp", "New inquiry — 2BR downtown", "Unassigned"],
        ["Farhan T.", "Web form", "Requested viewing Sat 4pm", "→ Ayesha"],
        ["Bilal K.", "Call", "Follow-up re: financing", "→ Omar"],
      ].map(([name, source, note, assign], i) => {
        const SourceIcon = getSourceIcon(source);
        return (
          <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-sm border border-line bg-white/50 px-3 py-2.5 gap-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blueprint/10 relative overflow-hidden shrink-0">
                <Image
                  src={leadImages[i]}
                  alt={name}
                  fill
                  className="object-cover"
                  sizes="32px"
                />
              </div>
              <div>
                <div className="font-body text-xs text-ink">{name} <span className="text-ink-soft/50 font-mono text-[10px]">· {source}</span></div>
                <div className="font-body text-[11px] text-ink-soft mt-0.5">{note}</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-blueprint shrink-0 sm:ml-3">{assign}</span>
          </div>
        );
      })}
    </div>
  );
}

function ContractsMock() {
  return (
    <div className="p-5 flex flex-col gap-2.5">
      {[
        ["Sale Agreement — Marina Heights 4B", "Awaiting signature", 65],
        ["Lease — Cedar Court Unit 2", "Signed", 100],
        ["Offer Letter — Lakeview Res.", "Draft", 20],
      ].map(([name, status, pct], i) => (
        <div key={i} className="rounded-sm border border-line bg-white/50 p-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-sm bg-brass/10 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-brass" strokeWidth={1.5} />
              </div>
              <span className="font-body text-xs text-ink">{name}</span>
            </div>
            <span className="font-mono text-[10px] text-brass">{status}</span>
          </div>
          <div className="h-1 w-full rounded-full bg-ink/10 overflow-hidden">
            <div className="h-full bg-blueprint" style={{ width: `${pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function AnalyticsMock() {
  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="col-span-1 sm:col-span-2 rounded-sm border border-line bg-white/50 p-3">
        <div className="flex items-center gap-2 mb-2">
          <BarChart3 className="w-4 h-4 text-brass" strokeWidth={1.5} />
          <div className="font-mono text-[10px] text-ink-soft/60 uppercase">Revenue by source</div>
        </div>
        <div className="flex items-end gap-2 h-24">
          {[30, 55, 40, 80, 65].map((h, i) => (
            <div key={i} className="flex-1 rounded-t-sm bg-brass/60" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="flex flex-row sm:flex-col gap-3">
        <div className="flex-1 rounded-sm border border-line bg-white/50 p-3">
          <div className="flex items-center gap-1 mb-1">
            <Layers className="w-3 h-3 text-blueprint" strokeWidth={1.5} />
            <div className="font-mono text-[10px] text-ink-soft/60 uppercase">Avg. response</div>
          </div>
          <div className="font-display text-xl text-ink mt-1">4m 12s</div>
        </div>
        <div className="flex-1 rounded-sm border border-line bg-white/50 p-3">
          <div className="flex items-center gap-1 mb-1">
            <Home className="w-3 h-3 text-green" strokeWidth={1.5} />
            <div className="font-mono text-[10px] text-ink-soft/60 uppercase">Close rate</div>
          </div>
          <div className="font-display text-xl text-green mt-1">38%</div>
        </div>
      </div>
    </div>
  );
}

const MOCKS: Record<TabKey, () => React.ReactElement> = {
  listings: ListingsMock,
  leads: LeadsMock,
  contracts: ContractsMock,
  analytics: AnalyticsMock,
};

export default function Solution() {
  const [active, setActive] = useState<TabKey>("listings");
  const activeTab = TABS.find((t) => t.key === active)!;
  const MockComponent = MOCKS[active];

  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-paper-dim/40 border-y border-line">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-xl mb-14">
          <div className="font-mono text-[11px] tracking-[0.18em] text-blueprint uppercase mb-4">
            One window. Every workflow.
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-[1.15]">
            How Nesti actually works.
          </h2>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-10">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActive(tab.key)}
                className={`text-left shrink-0 lg:shrink px-4 py-3 rounded-sm border transition-colors font-body text-sm whitespace-nowrap ${
                  active === tab.key
                    ? "border-ink bg-ink text-paper"
                    : "border-line text-ink-soft hover:border-ink/40"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-display text-xl text-ink mb-2">{activeTab.headline}</h3>
                <p className="font-body text-ink-soft leading-relaxed mb-6 max-w-lg">
                  {activeTab.body}
                </p>
                <WindowFrame chrome>
                  <MockComponent />
                </WindowFrame>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
