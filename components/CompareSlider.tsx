"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import ChaosMock from "./ChaosMock";
import DashboardMock from "./DashboardMock";

export default function CompareSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(50);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.min(96, Math.max(4, raw)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3 font-mono text-[11px] tracking-[0.14em] uppercase text-ink-soft/60">
        <span>Six tools</span>
        <span className="flex items-center gap-1.5 text-brass">
          <MoveHorizontal className="w-3.5 h-3.5" />
          drag to compare
        </span>
        <span>One window</span>
      </div>

      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="relative select-none touch-none rounded-md border border-line overflow-hidden cursor-ew-resize shadow-[0_2px_8px_-2px_rgba(20,24,31,0.08),0_24px_48px_-12px_rgba(20,24,31,0.18)]"
      >
        {/* base layer: chaos */}
        <div className="pointer-events-none">
          <ChaosMock />
        </div>

        {/* overlay layer: nesti, clipped */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          <div className="bg-paper h-full">
            <DashboardMock />
          </div>
        </div>

        {/* handle */}
        <motion.div
          className="absolute top-0 bottom-0 flex items-center justify-center"
          style={{ left: `${pct}%`, x: "-50%" }}
        >
          <div className="w-px h-full bg-blueprint/70" />
          <div className="absolute w-9 h-9 rounded-full bg-blueprint text-paper flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4" strokeWidth={2.5} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
