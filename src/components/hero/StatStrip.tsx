"use client";

import { REGISTRY } from "@/data/results";
import { CountUp } from "@/components/ui/CountUp";
import { VerdictChip } from "@/components/common/VerdictChip";

const STATS = [
  {
    value: REGISTRY.validityValAuroc.value,
    decimals: 4,
    suffix: "",
    label: "Validity AUROC (val)",
    sub: "corrupt_val vs id_val",
    chip: "Works",
    variant: "works" as const,
  },
  {
    value: REGISTRY.validityTestFamCAuroc.value,
    decimals: 4,
    suffix: "",
    label: "Held-out Family C (test)",
    sub: "C→O valence swap",
    chip: "Held-out",
    variant: "works" as const,
  },
  {
    value: REGISTRY.routeCorruptTotalQuarantine.value,
    decimals: 1,
    suffix: "%",
    label: "Corrupted graphs routed",
    sub: "534 / 543 quarantined",
    chip: "Quarantined",
    variant: "works" as const,
  },
  {
    value: REGISTRY.routeNovelScaffoldFlagged.value,
    decimals: 1,
    suffix: "%",
    label: "Novel scaffolds flagged",
    sub: "13 / 408 under 95% id_val",
    chip: "Negative",
    variant: "weak" as const,
  },
];

export function StatStrip() {
  return (
    <div className="mt-10 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
      <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0 md:grid-cols-4 md:divide-x">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`p-5 ${i < 2 ? "sm:border-b sm:border-[var(--border)] md:border-b-0" : ""} ${
              i % 2 === 0 ? "sm:border-r sm:border-[var(--border)] md:border-r-0" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[1.75rem] font-semibold leading-none tracking-[-0.02em] text-[var(--ink)] tabular-nums">
                <CountUp to={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              </p>
              <VerdictChip variant={stat.variant}>{stat.chip}</VerdictChip>
            </div>
            <p className="mt-2.5 text-[13px] font-semibold text-[var(--ink)]">{stat.label}</p>
            <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-subtle)]">{stat.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
