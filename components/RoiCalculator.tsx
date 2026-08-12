"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import LiveNumber from "./LiveNumber";

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <label className="font-mono text-[11px] tracking-[0.1em] text-ink-soft/70 uppercase">
          {label}
        </label>
        <span className="font-display text-lg text-ink">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="roi-slider w-full"
        style={{ ["--pct" as string]: `${pct}%` }}
        aria-label={label}
      />
    </div>
  );
}

export default function RoiCalculator() {
  const [agents, setAgents] = useState(8);
  const [dealsPerAgent, setDealsPerAgent] = useState(3);
  const [commission, setCommission] = useState(6000);

  const additionalDealsPerMonth = agents * dealsPerAgent * 0.18;
  const additionalMonthlyRevenue = additionalDealsPerMonth * commission;
  const hoursSavedPerWeek = agents * 4.5;

  return (
    <div className="rounded-md border border-line bg-white/60 overflow-hidden shadow-[0_2px_8px_-2px_rgba(20,24,31,0.06),0_24px_48px_-12px_rgba(20,24,31,0.14)]">
      <div className="grid lg:grid-cols-[1fr_1px_1fr]">
        <div className="p-7 sm:p-9 flex flex-col gap-8">
          <Slider
            label="Agents on your team"
            value={agents}
            min={1}
            max={50}
            step={1}
            onChange={setAgents}
            format={(v) => `${v}`}
          />
          <Slider
            label="Avg. deals closed / agent / month"
            value={dealsPerAgent}
            min={1}
            max={10}
            step={1}
            onChange={setDealsPerAgent}
            format={(v) => `${v}`}
          />
          <Slider
            label="Avg. commission per deal"
            value={commission}
            min={1000}
            max={20000}
            step={500}
            onChange={setCommission}
            format={(v) => `$${v.toLocaleString()}`}
          />
        </div>

        <div className="hidden lg:block bg-line" />

        <div className="p-7 sm:p-9 bg-paper-dim/40 flex flex-col justify-center gap-7">
          <div>
            <div className="font-mono text-[11px] tracking-[0.14em] text-blueprint uppercase mb-2">
              Estimated impact with Nesti
            </div>
            <div className="font-display text-4xl sm:text-5xl text-ink leading-none">
              <LiveNumber value={additionalMonthlyRevenue} prefix="$" />
            </div>
            <div className="font-body text-sm text-ink-soft mt-2">
              in additional monthly revenue from faster lead response and fewer dropped deals
            </div>
          </div>

          <div className="pt-6 border-t border-line">
            <div className="font-display text-2xl text-green">
              <LiveNumber value={hoursSavedPerWeek} suffix=" hrs" />
            </div>
            <div className="font-mono text-[11px] text-ink-soft/60 uppercase tracking-wide mt-1">
              saved per week, team-wide
            </div>
          </div>

          <motion.a
            href="#cta"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-2 text-center font-body text-sm font-medium px-5 py-3 rounded-sm bg-ink text-paper hover:bg-blueprint-deep transition-colors"
          >
            Get this for your team
          </motion.a>
          <p className="font-mono text-[10px] text-ink-soft/50 leading-relaxed -mt-4">
            Illustrative estimate based on median customer results. Actual results vary by
            market and team.
          </p>
        </div>
      </div>
    </div>
  );
}
