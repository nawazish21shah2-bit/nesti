const TOOLS = [
  { label: "spreadsheet.xlsx", top: "8%", left: "4%", rotate: -6, w: "42%" },
  { label: "WhatsApp — 14 unread", top: "42%", left: "2%", rotate: 4, w: "40%" },
  { label: "listings-portal.com", top: "6%", left: "52%", rotate: 3, w: "44%" },
  { label: "Re: Re: Re: Offer", top: "58%", left: "48%", rotate: -3, w: "46%" },
  { label: "CRM — untitled tab (12)", top: "28%", left: "30%", rotate: -8, w: "40%" },
  { label: "contract_v4_FINAL.pdf", top: "70%", left: "12%", rotate: 5, w: "38%" },
];

export default function ChaosMock() {
  return (
    <div className="relative h-[300px] sm:h-[360px] bg-paper-dim/50 overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      {TOOLS.map((t) => (
        <div
          key={t.label}
          className="absolute rounded-sm border border-line bg-white shadow-md px-3 py-2"
          style={{ top: t.top, left: t.left, width: t.w, transform: `rotate(${t.rotate}deg)` }}
        >
          <div className="flex items-center gap-1 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-ink/20" />
            <span className="w-1.5 h-1.5 rounded-full bg-ink/20" />
            <span className="w-1.5 h-1.5 rounded-full bg-ink/20" />
          </div>
          <div className="font-mono text-[10px] text-ink-soft/70 truncate">{t.label}</div>
          <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-ink/10" />
        </div>
      ))}
    </div>
  );
}
