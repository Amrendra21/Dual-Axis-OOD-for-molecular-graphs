"use client";

import { fmt } from "@/lib/format";

interface BarItem {
  label: string;
  sublabel: string;
  value: number;
  std?: number;
  color: string;
}

export function ControlBChart({ items }: { items: BarItem[] }) {
  return (
    <div className="space-y-3.5">
      {items.map((item) => {
        const pct = Math.max(0, Math.min(100, item.value * 100));
        return (
          <div key={item.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[var(--ink)] leading-tight">{item.label}</p>
                <p className="font-mono text-[10.5px] text-[var(--ink-subtle)]">{item.sublabel}</p>
              </div>
              <span
                className="shrink-0 font-mono text-[12.5px] font-semibold tabular-nums whitespace-nowrap"
                style={{ color: item.color }}
              >
                {fmt(item.value, 4)}
                {item.std != null ? ` ± ${item.std.toFixed(4)}` : ""}
              </span>
            </div>
            <div className="relative h-2.5 w-full overflow-hidden rounded-sm bg-[var(--surface-muted)]">
              <div
                className="h-full rounded-sm transition-all duration-500"
                style={{ width: `${pct}%`, backgroundColor: item.color }}
              />
              {/* Chance baseline at 0.50 */}
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 w-px bg-[var(--ink)]/50"
                style={{ left: "50%" }}
              />
            </div>
          </div>
        );
      })}
      <p className="pt-1 font-mono text-[11px] text-[var(--ink-subtle)]">
        Vertical rule marks chance (AUROC = 0.5000). Mean ± SD across seeds 0–2.
      </p>
    </div>
  );
}
