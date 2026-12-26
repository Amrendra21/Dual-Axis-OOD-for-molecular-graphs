"use client";

import { Section } from "@/components/common/Section";
import { VerdictChip } from "@/components/common/VerdictChip";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { REGISTRY } from "@/data/results";
import { fmt, fmtCI, fmtPct } from "@/lib/format";

const TEST_FAMILIES = [
  { label: "Fam A", val: REGISTRY.validityTestFamAAuroc.value, color: "var(--works)" },
  { label: "Fam B", val: REGISTRY.validityTestFamBAuroc.value, color: "var(--validity)" },
  { label: "Fam C*", val: REGISTRY.validityTestFamCAuroc.value, color: "var(--works)" },
];

export function Headline() {
  return (
    <Section
      id="headline"
      eyebrow="Key empirical takeaways"
      title="Headline results"
      description="Positive and negative results carry equal weight: strong validity detection coexists with weak, size-confounded novelty scoring."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Card 1: Validity works */}
        <SpotlightCard accent="works" className="flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[15px] font-semibold text-[var(--ink)]">Validity works</h3>
              <VerdictChip variant="works">Works</VerdictChip>
            </div>
            <div className="mt-4 space-y-2.5">
              <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-2">
                <span className="font-mono text-[12px] text-[var(--ink-muted)]">RDKit rule</span>
                <span className="font-mono text-[18px] font-semibold tabular-nums" style={{ color: "var(--works)" }}>
                  {fmt(REGISTRY.rdkitValAuroc.value)}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[12px] text-[var(--ink-muted)]">GINE V (val)</span>
                <span className="font-mono text-[18px] font-semibold tabular-nums" style={{ color: "var(--validity)" }}>
                  {fmt(REGISTRY.validityValAuroc.value)}
                </span>
              </div>
              <p className="font-mono text-[11px] text-[var(--ink-subtle)] text-right tabular-nums">
                95% CI {fmtCI(REGISTRY.validityValAuroc.ci!)}
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-[var(--border)] pt-3">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
              Test families (* held-out)
            </p>
            <div className="grid grid-cols-3 gap-2">
              {TEST_FAMILIES.map((f) => (
                <div key={f.label} className="text-center">
                  <div className="h-8 w-full overflow-hidden rounded-sm bg-[var(--surface-muted)] flex items-end">
                    <div
                      className="w-full rounded-sm"
                      style={{
                        height: `${Math.max(20, (f.val - 0.95) * 2000)}%`,
                        backgroundColor: f.color,
                      }}
                    />
                  </div>
                  <p className="mt-1 font-mono text-[10px] font-semibold text-[var(--ink)] tabular-nums">
                    {fmt(f.val, 4)}
                  </p>
                  <p className="font-mono text-[10px] text-[var(--ink-subtle)]">{f.label}</p>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Card 2: Single scores fail */}
        <SpotlightCard accent="weak" className="flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[15px] font-semibold text-[var(--ink)]">Single scores fail</h3>
              <VerdictChip variant="weak">Near chance</VerdictChip>
            </div>
            <div className="mt-4 space-y-2.5">
              <div className="rounded border px-3 py-2 flex items-baseline justify-between" style={{ backgroundColor: "var(--weak-bg)", borderColor: "var(--weak-border)" }}>
                <span className="font-mono text-[12px] text-[var(--ink-muted)]">MSP-like</span>
                <span className="font-mono text-[18px] font-semibold tabular-nums" style={{ color: "var(--weak)" }}>
                  {fmt(REGISTRY.mspCorruptVal.value)}
                </span>
              </div>
              <div className="rounded border px-3 py-2 flex items-baseline justify-between" style={{ backgroundColor: "var(--weak-bg)", borderColor: "var(--weak-border)" }}>
                <span className="font-mono text-[12px] text-[var(--ink-muted)]">Energy-like</span>
                <span className="font-mono text-[18px] font-semibold tabular-nums" style={{ color: "var(--weak)" }}>
                  {fmt(REGISTRY.energyCorruptVal.value)}
                </span>
              </div>
            </div>
          </div>
          <p className="mt-5 border-t border-[var(--border)] pt-3 text-[12px] leading-[1.5] text-[var(--ink-muted)]">
            Both confidence baselines hover around 0.50 on <code className="font-mono text-[11px]">corrupt_val</code>{" "}
            and fail to detect valence violations.
          </p>
        </SpotlightCard>

        {/* Card 3: Novelty is hard */}
        <SpotlightCard accent="weak" className="flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[15px] font-semibold text-[var(--ink)]">Novelty is hard</h3>
              <VerdictChip variant="weak">Confounded</VerdictChip>
            </div>
            <div className="mt-4 space-y-2.5">
              <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-2">
                <span className="font-mono text-[12px] text-[var(--ink-muted)]">Mahalanobis</span>
                <span className="font-mono text-[18px] font-semibold tabular-nums" style={{ color: "var(--weak)" }}>
                  {fmt(REGISTRY.cbMahalScaffoldMatched.value)}
                </span>
              </div>
              <p className="font-mono text-[10px] text-[var(--ink-subtle)] text-right -mt-1.5 tabular-nums">
                ± {fmt(REGISTRY.cbMahalScaffoldMatched.std!, 4)} (matched)
              </p>
              <div className="flex items-baseline justify-between">
                <span
                  className="font-mono text-[12px] text-[var(--ink-muted)] underline decoration-dotted cursor-help"
                  title="Analog availability caveat: ECFP4 distinguishes Control B from id_val at 0.7571 ± 0.0049 because Control B shares training scaffolds while id_val does not."
                >
                  ECFP4
                </span>
                <span className="font-mono text-[18px] font-semibold tabular-nums" style={{ color: "var(--validity)" }}>
                  {fmt(REGISTRY.cbEcfp4ScaffoldMatched.value)}
                </span>
              </div>
              <p className="font-mono text-[10px] text-[var(--ink-subtle)] text-right -mt-1.5 tabular-nums">
                ± {fmt(REGISTRY.cbEcfp4ScaffoldMatched.std!, 4)} (matched)
              </p>
            </div>
          </div>
          <p className="mt-5 border-t border-[var(--border)] pt-3 text-[12px] leading-[1.5] text-[var(--ink-muted)]">
            Hover <span className="underline decoration-dotted">ECFP4</span> for the analog-availability caveat: it
            scores{" "}
            <span className="font-mono tabular-nums">{fmt(REGISTRY.cbEcfp4IdValMatched.value)}</span> on Control B vs{" "}
            <code className="font-mono text-[11px]">id_val</code>.
          </p>
        </SpotlightCard>

        {/* Card 4: Routing reality */}
        <SpotlightCard accent="novelty" className="flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[15px] font-semibold text-[var(--ink)]">Routing reality</h3>
              <VerdictChip variant="neutral">Asymmetric</VerdictChip>
            </div>
            <div className="mt-4 space-y-2.5">
              <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-2">
                <span className="font-mono text-[12px] text-[var(--ink-muted)]">Corrupted</span>
                <span className="font-mono text-[18px] font-semibold tabular-nums" style={{ color: "var(--works)" }}>
                  {fmtPct(REGISTRY.routeCorruptTotalQuarantine.value)}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[12px] text-[var(--ink-muted)]">Novel scaffold</span>
                <span className="font-mono text-[18px] font-semibold tabular-nums" style={{ color: "var(--weak)" }}>
                  {fmtPct(REGISTRY.routeNovelScaffoldFlagged.value)}
                </span>
              </div>
            </div>
          </div>
          <p className="mt-5 border-t border-[var(--border)] pt-3 text-[12px] leading-[1.5] text-[var(--ink-muted)]">
            98.34% of <code className="font-mono text-[11px]">corrupt_val</code> is routed to a corrupted route,
            while only 3.19% of novel scaffolds are flagged.
          </p>
        </SpotlightCard>
      </div>
    </Section>
  );
}
