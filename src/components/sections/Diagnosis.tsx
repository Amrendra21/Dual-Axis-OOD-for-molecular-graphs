"use client";

import { Section } from "@/components/common/Section";
import { ControlBChart } from "@/components/viz/ControlBChart";
import { SizeScatter } from "@/components/viz/SizeScatter";
import { useValScores } from "@/lib/useValScores";
import { REGISTRY } from "@/data/results";

export function Diagnosis() {
  const scores = useValScores();
  return (
    <Section
      id="diagnosis"
      eyebrow="Root-cause analysis"
      title="Why novelty evaluation is unreliable here"
      description="Three structural confounds explain why Mahalanobis novelty collapses under controlled evaluation and why id_val is an unsuitable reference set."
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Panel A: Size confounding scatter */}
        <div className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
            (a) Size confounding · Fig. 5
          </p>
          <h3 className="mt-1 text-[16px] font-semibold text-[var(--ink)]">
            Mahalanobis tracks heavy-atom count
          </h3>
          <div className="mt-3">
            <SizeScatter points={scores} />
          </div>
          <p className="mt-3 text-[12.5px] leading-[1.55] text-[var(--ink-muted)]">
            Mean+sum pooling encodes molecule size, driving strong correlation with heavy-atom count
            instead of core scaffold topology.
          </p>
        </div>

        {/* Panel B: Control B bar chart */}
        <div className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
              (b) Control B · Table VIII
            </p>
            <h3 className="mt-1 text-[16px] font-semibold text-[var(--ink)]">
              Matched scaffold novelty AUROC
            </h3>
            <div className="mt-5">
              <ControlBChart
                items={[
                  {
                    label: "ECFP4",
                    sublabel: "1 − max Tanimoto",
                    value: REGISTRY.cbEcfp4ScaffoldMatched.value,
                    std: REGISTRY.cbEcfp4ScaffoldMatched.std,
                    color: "var(--validity)",
                  },
                  {
                    label: "Mahalanobis",
                    sublabel: "retrained GINE",
                    value: REGISTRY.cbMahalScaffoldMatched.value,
                    std: REGISTRY.cbMahalScaffoldMatched.std,
                    color: "var(--weak)",
                  },
                  {
                    label: "Graph Size",
                    sublabel: "heavy atoms",
                    value: REGISTRY.cbSizeScaffoldMatched.value,
                    std: REGISTRY.cbSizeScaffoldMatched.std,
                    color: "#6B7280",
                  },
                ]}
              />
            </div>
          </div>
          <p className="mt-4 text-[12.5px] leading-[1.55] text-[var(--ink-muted)]">
            ECFP4 also separates Control B from <code className="font-mono text-[11px]">id_val</code> at{" "}
            <span className="font-mono tabular-nums">{REGISTRY.cbEcfp4IdValMatched.value.toFixed(4)}</span>—it
            largely measures analog availability.
          </p>
        </div>

        {/* Panel C: Split design artifact */}
        <div className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
              (c) Reference artifact · Fig. 2
            </p>
            <h3 className="mt-1 text-[16px] font-semibold text-[var(--ink)]">
              Why id_val is not train-like
            </h3>
            <div className="mt-4 space-y-2.5">
              <div className="rounded border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-mono font-semibold text-[var(--ink)]">id_train (5,432)</span>
                  <span className="font-mono text-[var(--ink-subtle)]">25.0% acyclic</span>
                </div>
                <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                  Source of cyclic scaffolds used to fit Mahalanobis &amp; toxicity backbone.
                </p>
              </div>
              <div className="rounded border p-3" style={{ backgroundColor: "var(--weak-bg)", borderColor: "var(--weak-border)" }}>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-mono font-semibold text-[var(--ink)]">id_val (679)</span>
                  <span className="font-mono" style={{ color: "var(--weak)" }}>0% cyclic overlap</span>
                </div>
                <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                  All 509 cyclic molecules have unseen scaffolds; 170 acyclic share empty scaffold.
                </p>
              </div>
              <div className="rounded border p-3" style={{ backgroundColor: "var(--novelty-bg)", borderColor: "var(--novelty-border)" }}>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-mono font-semibold text-[var(--ink)]">novel_scaffold_val (408)</span>
                  <span className="font-mono" style={{ color: "var(--novelty)" }}>0% acyclic</span>
                </div>
                <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
                  Comparing id_val vs novel_scaffold_val pits two unseen cyclic scaffold sets against each other.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-[12.5px] leading-[1.55] text-[var(--ink-muted)]">
            Control B draws 1,168 holdout molecules sharing training scaffolds from <code className="font-mono text-[11px]">id_train</code>.
          </p>
        </div>
      </div>
    </Section>
  );
}
