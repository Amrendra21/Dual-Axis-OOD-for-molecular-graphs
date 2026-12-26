"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Section } from "@/components/common/Section";
import { BENCHMARK_SPLITS, REGISTRY } from "@/data/results";
import type { EquationGroup } from "@/lib/equations";

export function Method({ equations }: { equations: EquationGroup[] }) {
  const [openId, setOpenId] = useState<string>("eq7-9");

  return (
    <Section
      id="method"
      eyebrow="Architecture & benchmark"
      title="Method and pipeline"
      description="Raw molecular graphs pass through a shared GINE encoder into decoupled validity (V) and novelty (N) scorers before four-box routing."
    >
      {/* Horizontal Pipeline Diagram */}
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6 min-w-0 max-w-full overflow-hidden">
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
            Dual-axis inference pipeline
          </p>
          <span className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-subtle)]">
            5-stage flow
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.35fr_auto_1fr]">
          <div className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3.5">
            <p className="font-mono text-[10px] uppercase text-[var(--ink-subtle)]">01 · Input</p>
            <p className="mt-1 text-[14px] font-semibold text-[var(--ink)]">SMILES</p>
            <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">Tox21 + SIDER</p>
          </div>
          <ArrowRight className="mx-auto hidden h-4 w-4 text-[var(--ink-subtle)] md:block" aria-hidden="true" />
          <div className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3.5">
            <p className="font-mono text-[10px] uppercase text-[var(--ink-subtle)]">02 · Featurize</p>
            <p className="mt-1 text-[14px] font-semibold text-[var(--ink)]">Graph tensor</p>
            <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-muted)]">30 atom / 6 bond</p>
          </div>
          <ArrowRight className="mx-auto hidden h-4 w-4 text-[var(--ink-subtle)] md:block" aria-hidden="true" />
          <div className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3.5">
            <p className="font-mono text-[10px] uppercase text-[var(--ink-subtle)]">03 · Encoder</p>
            <p className="mt-1 text-[14px] font-semibold text-[var(--ink)]">GINE (4 layers)</p>
            <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-muted)]">128d · mean+sum → 256d</p>
          </div>
          <ArrowRight className="mx-auto hidden h-4 w-4 text-[var(--ink-subtle)] md:block" aria-hidden="true" />
          <div className="space-y-2">
            <div
              className="rounded-md border p-3"
              style={{ backgroundColor: "var(--validity-bg)", borderColor: "var(--validity-border)" }}
            >
              <p className="font-mono text-[10px] font-semibold uppercase" style={{ color: "var(--validity)" }}>
                04a · Axis 1 · Validity V
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">Fine-tuned GINE head / RDKit ref.</p>
            </div>
            <div
              className="rounded-md border p-3"
              style={{ backgroundColor: "var(--novelty-bg)", borderColor: "var(--novelty-border)" }}
            >
              <p className="font-mono text-[10px] font-semibold uppercase" style={{ color: "var(--novelty)" }}>
                04b · Axis 2 · Novelty N
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">Ledoit–Wolf Mahalanobis</p>
            </div>
          </div>
          <ArrowRight className="mx-auto hidden h-4 w-4 text-[var(--ink-subtle)] md:block" aria-hidden="true" />
          <div className="rounded-md border border-[var(--border-strong)] bg-[var(--surface)] p-3.5">
            <p className="font-mono text-[10px] uppercase text-[var(--ink-subtle)]">05 · Route</p>
            <p className="mt-1 text-[14px] font-semibold text-[var(--ink)]">Four-box router</p>
            <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
              tV={REGISTRY.tV.value.toFixed(4)} · tN={REGISTRY.tN.value.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Benchmark Table I strip */}
      <div className="mt-6 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-muted)] px-5 py-3">
          <h3 className="text-[14px] font-semibold text-[var(--ink)]">
            Benchmark partitions — Table I (<code className="font-mono text-[12px]">processed_v3</code>)
          </h3>
          <span className="font-mono text-[12px] font-semibold tabular-nums text-[var(--ink)]">
            {REGISTRY.totalGraphs.value.toLocaleString()} graphs
          </span>
        </div>
        <div className="overflow-x-auto px-5 py-3">
          <table className="w-full border-collapse text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                <th className="pb-2 pr-4 font-semibold">Split</th>
                <th className="pb-2 pr-4 text-right font-semibold">Graphs</th>
                <th className="pb-2 pr-4 font-semibold">Regime</th>
                <th className="pb-2 pr-4 text-right font-semibold">% Acyclic</th>
                <th className="pb-2 font-semibold">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {BENCHMARK_SPLITS.map((sp) => (
                <tr key={sp.name}>
                  <td className="py-2 pr-4 font-mono text-[12px] text-[var(--ink)]">{sp.name}</td>
                  <td className="py-2 pr-4 text-right font-mono tabular-nums text-[var(--ink)]">
                    {sp.count.toLocaleString()}
                  </td>
                  <td className="py-2 pr-4 text-[var(--ink-muted)] whitespace-nowrap">{sp.shift}</td>
                  <td className="py-2 pr-4 text-right font-mono tabular-nums text-[var(--ink-subtle)]">
                    {sp.acyclicPct.toFixed(1)}%
                  </td>
                  <td className="py-2 text-[var(--ink-muted)]">{sp.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Collapsible Equations */}
      <div className="mt-6 space-y-2.5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
          Mathematical formulation (Eq. 1–12)
        </p>
        {equations.map((eq) => {
          const isOpen = openId === eq.id;
          return (
            <div
              key={eq.id}
              className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? "" : eq.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[var(--surface-muted)]"
              >
                <div>
                  <p className="text-[14px] font-semibold text-[var(--ink)]">{eq.title}</p>
                  <p className="mt-0.5 text-[12px] text-[var(--ink-muted)]">{eq.summary}</p>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--ink-subtle)] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="space-y-3 border-t border-[var(--border)] bg-[var(--bg)] p-5">
                  {eq.formulas.map((f) => (
                    <div
                      key={f.label}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
                    >
                      <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
                        {f.label}
                      </p>
                      <div
                        className="overflow-x-auto text-[var(--ink)]"
                        dangerouslySetInnerHTML={{ __html: f.html }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
