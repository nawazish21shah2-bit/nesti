export default function DashboardMock() {
  return (
    <div className="flex h-[300px] sm:h-[360px]">
      {/* sidebar */}
      <div className="hidden sm:flex w-14 flex-col items-center gap-4 py-5 border-r border-line bg-paper-dim/60">
        <div className="w-6 h-6 rounded-sm bg-blueprint" />
        {["Listings", "Leads", "Contracts", "Reports"].map((_, i) => (
          <div key={i} className="w-6 h-6 rounded-sm bg-ink/10" />
        ))}
      </div>

      <div className="flex-1 p-4 sm:p-5 flex flex-col gap-4">
        {/* top bar */}
        <div className="flex items-center justify-between">
          <div className="font-mono text-[11px] tracking-[0.14em] text-ink-soft/70 uppercase">
            Pipeline — This Week
          </div>
          <div className="flex gap-1.5">
            <div className="w-16 h-6 rounded-sm bg-brass/20 border border-brass/40" />
            <div className="w-6 h-6 rounded-sm bg-ink/10" />
          </div>
        </div>

        {/* content grid */}
        <div className="grid grid-cols-3 gap-3 flex-1">
          <div className="col-span-2 rounded-sm border border-line bg-white/60 p-3 flex flex-col gap-2">
            <div className="flex items-end gap-1.5 h-20 sm:h-28">
              {[38, 62, 44, 78, 55, 90, 70].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-blueprint/70"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="font-mono text-[10px] text-ink-soft/60 uppercase tracking-wider">
              Leads by day
            </div>
          </div>
          <div className="rounded-sm border border-line bg-white/60 p-3 flex flex-col justify-between">
            <div className="font-mono text-[10px] text-ink-soft/60 uppercase tracking-wider">
              Closing rate
            </div>
            <div className="font-display text-2xl text-green">38%</div>
            <div className="h-1.5 w-full rounded-full bg-ink/10 overflow-hidden">
              <div className="h-full w-[38%] bg-green" />
            </div>
          </div>
        </div>

        {/* rows */}
        <div className="flex flex-col gap-1.5">
          {[
            ["Marina Heights — Unit 4B", "Offer sent"],
            ["Cedar Court Townhomes", "Viewing booked"],
            ["Lakeview Residences", "Contract signed"],
          ].map(([name, status], i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-sm border border-line/70 bg-white/40 px-3 py-1.5"
            >
              <span className="font-body text-xs text-ink-soft truncate">{name}</span>
              <span className="font-mono text-[10px] text-brass shrink-0 ml-2">{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
