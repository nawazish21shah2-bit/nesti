import { ReactNode } from "react";

export default function WindowFrame({
  children,
  className = "",
  label,
  chrome = false,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
  chrome?: boolean;
}) {
  return (
    <div className={`relative ${className}`}>
      {label && (
        <div className="font-mono text-[11px] tracking-[0.18em] text-ink-soft/70 mb-2 uppercase">
          {label}
        </div>
      )}
      <div className="relative border border-line rounded-md bg-paper shadow-[0_2px_8px_-2px_rgba(20,24,31,0.08),0_24px_48px_-12px_rgba(20,24,31,0.18)] overflow-hidden">
        {/* corner ticks */}
        <span className="absolute -top-[3px] -left-[3px] w-[7px] h-[7px] border-t border-l border-blueprint/50 z-10" />
        <span className="absolute -top-[3px] -right-[3px] w-[7px] h-[7px] border-t border-r border-blueprint/50 z-10" />
        <span className="absolute -bottom-[3px] -left-[3px] w-[7px] h-[7px] border-b border-l border-blueprint/50 z-10" />
        <span className="absolute -bottom-[3px] -right-[3px] w-[7px] h-[7px] border-b border-r border-blueprint/50 z-10" />

        {chrome && (
          <div className="relative flex items-center gap-1.5 px-3.5 py-2.5 border-b border-line bg-paper-dim/50">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
            <span className="ml-3 font-mono text-[10px] text-ink-soft/50 tracking-wide">
              app.nesti.ca
            </span>
          </div>
        )}

        {/* mullion cross */}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-2 grid-rows-2">
          <div className="border-r border-b border-line/70" />
          <div className="border-b border-line/70" />
          <div className="border-r border-line/70" />
          <div />
        </div>

        <div className="relative">{children}</div>
      </div>
    </div>
  );
}
